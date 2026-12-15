import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import { prisma } from "../../config/db.js";
import { HttpError } from "../../utils/httpError.js";
import { toPublicUser, userPublicSelect } from "./userPublic.js";

const AVATAR_DIR = "uploads/avatars";

/**
 * Uploads/updates a user's profile picture.
 * @param {string} userId
 * @param {Object} file - Multer file object (in memory)
 * @returns {Promise<Object>} Updated public user object
 */
export async function uploadProfilePictureService(userId, file) {
  if (!file) {
    throw new HttpError(400, "Lütfen bir dosya yükleyin.");
  }

  // Validate mime type
  const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];
  if (!allowedMimeTypes.includes(file.mimetype)) {
    throw new HttpError(400, "Desteklenmeyen dosya türü. Sadece JPG, PNG veya GIF yükleyebilirsiniz.");
  }

  // Validate size (5MB limit)
  const maxSizeBytes = 5 * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    throw new HttpError(400, "Dosya boyutu çok büyük. Maksimum 5MB yükleyebilirsiniz.");
  }

  // Ensure directory exists
  await fs.mkdir(AVATAR_DIR, { recursive: true });

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, profilePicture: true },
  });

  if (!user) {
    throw new HttpError(404, "Kullanıcı bulunamadı.");
  }

  // Define unique filename
  const extension = file.mimetype === "image/gif" ? "gif" : "jpg";
  const filename = `avatar-${userId}-${Date.now()}.${extension}`;
  const destPath = path.join(AVATAR_DIR, filename);

  // Gerçek görüntü çözümlemesi: istemcinin bildirdiği MIME'a güvenmeyiz [SEC-19].
  // Her biçim sharp ile yeniden kodlanır; görüntü olmayan içerik 400 ile reddedilir.
  try {
    if (file.mimetype === "image/gif") {
      // Animasyonu koruyarak yeniden kodla
      await sharp(file.buffer, { animated: true }).gif().toFile(destPath);
    } else {
      // Resize and optimize JPG/PNG to 512x512 JPEG
      await sharp(file.buffer)
        .resize(512, 512, {
          fit: "cover",
          withoutEnlargement: true,
        })
        .jpeg({ quality: 85 })
        .toFile(destPath);
    }
  } catch {
    await fs.unlink(destPath).catch(() => {});
    throw new HttpError(400, "Geçersiz görsel dosyası. Lütfen JPG, PNG veya GIF yükleyin.");
  }

  // Delete old avatar only after the new one is safely written
  if (user.profilePicture) {
    const oldPath = path.join(AVATAR_DIR, user.profilePicture);
    await fs.unlink(oldPath).catch(() => {
      // Ignore error if file doesn't exist on disk
    });
  }

  // Update DB
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { profilePicture: filename },
    select: userPublicSelect,
  });

  return toPublicUser(updatedUser);
}

/**
 * Deletes a user's profile picture.
 * @param {string} userId
 * @returns {Promise<Object>} Updated public user object
 */
export async function deleteProfilePictureService(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, profilePicture: true },
  });

  if (!user) {
    throw new HttpError(404, "Kullanıcı bulunamadı.");
  }

  if (user.profilePicture) {
    const filePath = path.join(AVATAR_DIR, user.profilePicture);
    await fs.unlink(filePath).catch(() => {
      // Ignore error if file doesn't exist on disk
    });
  }

  // Update DB
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { profilePicture: null },
    select: userPublicSelect,
  });

  return toPublicUser(updatedUser);
}

/**
 * Auth korumalı profil fotoğrafı dosyasını döndürür (public static mount alternatifi).
 * @param {string} userId
 * @returns {Promise<{absolutePath: string, mimeType: string}|null>}
 */
export async function getProfilePictureFileService(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, profilePicture: true },
  });

  if (!user || !user.profilePicture) {
    return null;
  }

  const ext = path.extname(user.profilePicture).toLowerCase();
  const mimeType =
    ext === ".gif" ? "image/gif" :
    ext === ".png" ? "image/png" :
    "image/jpeg";

  const absolutePath = path.resolve(AVATAR_DIR, user.profilePicture);

  // Dosyanın diskte var olduğunu kontrol et
  try {
    await fs.access(absolutePath);
  } catch {
    return null;
  }

  return { absolutePath, mimeType };
}

function avatarMimeType(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === ".gif") return "image/gif";
  if (ext === ".png") return "image/png";
  return "image/jpeg";
}

/**
 * Başkasının profil fotoğrafı [SEC-06]. Erişim: kendisi, sakinin bina yöneticisi
 * veya yöneticinin binasındaki sakin. Başka herkes için 404 (varlık sızdırmaz).
 * @returns {Promise<{absolutePath: string, mimeType: string}|null>}
 */
export async function getAvatarFileForViewerService(viewerId, filename) {
  const safe = path.basename(String(filename ?? ""));
  if (!safe) return null;

  const owner = await prisma.user.findFirst({
    where: { profilePicture: safe, deletedAt: null },
    select: {
      id: true,
      apartment: { select: { building: { select: { managerId: true } } } },
    },
  });
  if (!owner) return null;

  let allowed = owner.id === viewerId || owner.apartment?.building?.managerId === viewerId;
  if (!allowed) {
    const viewer = await prisma.user.findUnique({
      where: { id: viewerId },
      select: { apartment: { select: { building: { select: { managerId: true } } } } },
    });
    allowed = viewer?.apartment?.building?.managerId === owner.id;
  }
  if (!allowed) return null;

  return { absolutePath: path.resolve(AVATAR_DIR, safe), mimeType: avatarMimeType(safe) };
}
