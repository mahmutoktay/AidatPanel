import { prisma } from "../../config/db.js";
import { HttpError } from "../../utils/httpError.js";
import {
  anonymizeUserInTx,
  finalizeAnonymization,
} from "./accountAnonymizationService.js";
/**
 * KVKK: kayıt silinmez; PII anonimleştirilir, oturumlar silinir, avatar/talep eki
 * dosyaları ve Firebase kullanıcısı temizlenir [SEC-07].
 * Yöneticinin en az bir yönettiği bina varsa 409.
 */
export async function softDeleteAccountService(userId) {
  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
    include: {
      _count: { select: { managedBuildings: true } },
    },
  });
  if (!user) {
    throw new HttpError(401, "Kullanıcı bulunamadı.");
  }
  if (user._count.managedBuildings > 0) {
    throw new HttpError(
      409,
      "Yönettiğiniz bina kayıtları varken hesap kapatılamaz. Önce binaları silin veya başka yöneticiye devredin."
    );
  }

  const cleanup = await prisma.$transaction((tx) => anonymizeUserInTx(tx, user));
  await finalizeAnonymization(cleanup);
}
