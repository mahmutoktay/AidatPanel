import 'package:flutter_test/flutter_test.dart';
import 'package:aidatpanel/core/network/api_exception.dart';
import 'package:aidatpanel/core/utils/api_user_message.dart';
import 'package:aidatpanel/core/utils/user_error_message.dart';
import 'package:aidatpanel/l10n/strings.g.dart';

String map(
  String message, {
  int? code,
  ApiMessageContext context = ApiMessageContext.general,
  Map<String, dynamic>? data,
}) =>
    mapApiUserMessage(
      ApiException(message: message, statusCode: code, responseData: data),
      context: context,
    );

void main() {
  late Translations t;

  setUp(() async {
    await LocaleSettings.setLocale(AppLocale.tr);
    t = LocaleSettings.instance.currentTranslations;
  });

  group('503 / 409 bağlama göre [ERR-01, ERR-02]', () {
    test('genel 503 dekont dosyası metnine dönmez', () {
      final out = map(
        'Kimlik doğrulama şu anda yapılamıyor. Lütfen daha sonra tekrar deneyin.',
        code: 503,
      );
      expect(out, t.common.api.serviceUnavailable);
      expect(out, isNot(t.features.dekont.errorFileDownload));
    });

    test('dekont dosyası hazırlanıyor (503, dekont bağlamı)', () {
      expect(
        map(
          'Dekont dosyası henüz hazırlanıyor. Lütfen kısa süre sonra tekrar deneyin.',
          code: 503,
          context: ApiMessageContext.dekont,
        ),
        t.features.dekont.errorFileDownload,
      );
    });

    test('aidat 409 mesajları mükerrer dekont metnine dönmez', () {
      expect(map('Bu aidat zaten ödenmiş.', code: 409), t.common.api.dueAlreadyPaid);
      expect(
        map('Bu aidat başka bir işlemle güncellendi. Listeyi yenileyip tekrar deneyin.',
            code: 409),
        t.common.api.recordChanged,
      );
      expect(map('Bu aidatın kalan borcu yok.', code: 409), t.common.api.dueNothingToPay);
      expect(map('Muaf aidat ödendi işaretlenemez.', code: 409), t.common.api.dueWaived);
      expect(
        map('Yalnızca açık taleplere görsel eklenebilir.', code: 409),
        t.common.api.ticketAttachmentClosed,
      );
      expect(map('Bilinmeyen çakışma', code: 409), t.common.api.recordChanged);
    });

    test('dekont onay 409 mesajları kendi metnine gider', () {
      expect(
        map('Bu dekont için ödeme zaten işlenmiş.',
            code: 409, context: ApiMessageContext.dekont),
        t.features.dekont.errorReviewPaymentDone,
      );
      expect(
        map('Reddedilmiş dekont onaylanamaz.',
            code: 409, context: ApiMessageContext.dekont),
        t.features.dekont.errorReviewRejected,
      );
      expect(
        map('Seçilen aidatların kalan borcu yok.',
            code: 409, context: ApiMessageContext.dekont),
        t.common.api.dueNothingToPay,
      );
    });

    test('mükerrer dekont yalnız mesajla tanınır', () {
      expect(
        map('Bu dekont dosyası daha önce yüklenmiş.',
            code: 409, context: ApiMessageContext.dekont),
        t.features.dekont.errorUploadDuplicate,
      );
      expect(
        isDekontDuplicateError(ApiException(message: 'x', statusCode: 409)),
        isFalse,
      );
    });
  });

  test('telefon doğrulaması geçersiz → yeni kod iste [ERR-03]', () {
    expect(
      map('Telefon doğrulaması geçersiz veya süresi dolmuş. Yeni kod isteyin.',
          code: 401),
      t.common.api.phoneVerificationInvalid,
    );
  });

  test('bina hakkı / abonelik 403 [ERR-04]', () {
    final quota = ApiException(
      message:
          'Bina hakkınız doldu (3/3). Daha fazla bina eklemek için aboneliğinizi yükseltin.',
      statusCode: 403,
    );
    expect(mapApiUserMessage(quota), t.common.api.buildingQuotaReached);
    expect(isSubscriptionLimitError(quota), isTrue);
    expect(
      map('Yeni bina eklemek için abonelik gerekiyor. Abonelik ekranından bir plan seçin.',
          code: 403),
      t.common.api.subscriptionRequired,
    );
    expect(
      isSubscriptionLimitError(
        ApiException(message: 'Bu işlem için yetkiniz yok.', statusCode: 403),
      ),
      isFalse,
    );
  });

  test('daire + aidat mesajları bina silme metnine dönmez [ERR-05]', () {
    expect(
      map('Bu dairede kayıtlı sakin yok; aidat ödendi olarak işaretlenemez.',
          code: 400),
      t.common.api.duePaidNeedsResident,
    );
    expect(
      map('Seçtiğiniz aidat bu daireye ait değil.', code: 403),
      t.common.api.dueNotInApartment,
    );
    expect(
      map('Seçilen aidatlar aynı daireye ait olmalıdır.', code: 400),
      t.common.api.duesSameApartment,
    );
  });

  test('çevrilmiş (userFacing) hata yeniden eşleşmez', () {
    final wrapped = wrapAsyncStateError(
      ApiException(
        message: 'Bina hakkınız doldu (1/1). Daha fazla bina eklemek için aboneliğinizi yükseltin.',
        statusCode: 403,
      ),
    ) as ApiException;
    expect(wrapped.userFacing, isTrue);
    expect(userFacingError(wrapped), t.common.api.buildingQuotaReached);
  });

  group('genel hata sözleşmesi [ERR-06, ERR-07, ERR-08, ERR-24, ERR-26]', () {
    test('P2002 409 → kayıt zaten mevcut', () {
      expect(map('Bu kayıt zaten mevcut.', code: 409), t.common.api.recordConflict);
    });

    test('P2003 → bağlı kayıt bulunamadı', () {
      expect(
        map('Bağlı kayıt bulunamadı. Listeyi yenileyip tekrar deneyin.', code: 400),
        t.common.api.relatedRecordMissing,
      );
    });

    test('Türkçe alan hataları gösterilir, tekrarlar birleşir', () {
      expect(
        map('Girdiğiniz bilgilerde hata var.', code: 400, data: {
          'errors': [
            {'field': 'name', 'message': 'Bu alan boş bırakılamaz.'},
            {'field': 'title', 'message': 'Bu alan boş bırakılamaz.'},
            {'field': 'body', 'message': 'En fazla 3 karakter girebilirsiniz.'},
          ],
        }),
        'Bu alan boş bırakılamaz.\nEn fazla 3 karakter girebilirsiniz.',
      );
    });

    test('İngilizce/teknik alan hatası sızmaz', () {
      expect(
        map('Validasyon hatası', code: 400, data: {
          'errors': [
            {'field': 'name', 'message': 'Required'},
          ],
        }),
        t.common.api.validationError,
      );
      expect(
        map('Girdiğiniz bilgilerde hata var.', code: 400, data: {
          'errors': [
            {'field': 'cursor', 'message': 'Geçersiz cursor'},
          ],
        }),
        t.common.api.validationError,
      );
    });

    test('İngilizce arayüzde Türkçe alan hatası yerine genel metin', () async {
      await LocaleSettings.setLocale(AppLocale.en);
      final en = LocaleSettings.instance.currentTranslations;
      expect(
        map('Girdiğiniz bilgilerde hata var.', code: 400, data: {
          'errors': [
            {'field': 'name', 'message': 'Bu alan boş bırakılamaz.'},
          ],
        }),
        en.common.api.validationError,
      );
    });

    test('oturum ve hesap kapalı', () {
      expect(
        map('Oturumunuz sona erdi. Tekrar giriş yapın.', code: 401),
        t.common.api.unauthorized,
      );
      expect(
        map('Hesabınız bulunamadı veya kapatılmış. Giriş yapın ya da yeni hesap oluşturun.',
            code: 401),
        t.common.api.accountClosed,
      );
    });

    test('404 adres ve genel 500', () {
      expect(map('İstenen adres bulunamadı.', code: 404), t.common.api.serviceUnavailable);
      expect(
        map('Bir sorun oluştu. Biraz sonra tekrar deneyin.', code: 500),
        t.common.api.serverError,
      );
    });
  });

  group('alan mesajları [ERR-09..ERR-12, ERR-15, ERR-16, ERR-18, ERR-22, ERR-23]', () {
    test('fotoğraf boyut/tür/okunamadı dekont metnine dönmez', () {
      expect(map('Fotoğraf en fazla 5 MB olabilir.', code: 400), t.common.api.photoTooLarge);
      expect(
        map('Yalnızca JPG veya PNG fotoğraf yükleyebilirsiniz.', code: 400),
        t.common.api.photoTypeUnsupported,
      );
      expect(
        map('Görsel okunamadı. Başka bir fotoğraf seçin.', code: 400),
        t.common.api.photoUnreadable,
      );
      expect(
        map('Dosya boyutu çok büyük. Daha küçük bir dosya seçin.', code: 413),
        t.common.api.fileTooLarge,
      );
    });

    test('daire yetkisi: yalnız sakin çıkarma özel metin', () {
      expect(
        map('Bu daireden sakin çıkarma yetkiniz yok.', code: 403),
        t.common.residentRemoveForbidden,
      );
      expect(
        map('Bu daireyi silme yetkiniz yok.', code: 403),
        t.common.api.apartmentForbidden,
      );
    });

    test('gider ön koşulları', () {
      expect(
        map('Sitede henüz daire yok. Önce blok ekleyin.', code: 400),
        t.common.api.siteHasNoApartments,
      );
      expect(
        map('Binada henüz daire yok. Önce daire ekleyin.', code: 400),
        t.common.api.buildingHasNoApartments,
      );
      expect(
        map('Gideri aylara bölmek için önce makbuz yükleyin.', code: 400),
        t.common.api.expenseSplitNeedsReceipt,
      );
    });

    test('talep kısıtı', () {
      expect(
        map('Talep gönderme hakkınız geçici olarak kısıtlandı. Ayrıntı için yöneticinizle görüşün.',
            code: 403),
        t.common.api.ticketRestricted,
      );
    });

    test('davet, şifre, iletişim, SMS', () {
      expect(
        map('Davet kodu geçersiz veya süresi dolmuş. Yöneticinizden yeni kod isteyin.',
            code: 400),
        t.common.api.invalidInviteCode,
      );
      expect(
        map('Mevcut şifreniz hatalı. Kontrol edip tekrar deneyin.', code: 400),
        t.common.changePasswordWrongCurrent,
      );
      expect(
        map('Telefon veya e-posta değiştirmek için mevcut şifrenizi girin.', code: 400),
        t.common.api.currentPasswordRequired,
      );
      expect(
        map('En az bir iletişim bilgisi (e-posta veya telefon) kayıtlı olmalıdır.',
            code: 400),
        t.common.api.contactRequired,
      );
      expect(
        map('SMS gönderilemedi. Lütfen biraz sonra tekrar deneyin.', code: 503),
        t.common.api.smsSendFailed,
      );
      expect(
        map('E-posta, telefon veya şifre hatalı.', code: 401),
        t.common.api.invalidCredentials,
      );
    });

    test('dekont tutar / dağıtım', () {
      expect(
        map('Bu dekonttan tutar okunamadı. Onaylamak için ödenen tutarı elle girin.',
            code: 400, context: ApiMessageContext.dekont),
        t.features.dekont.errorReviewNeedAmount,
      );
      expect(
        map('Seçilen aidatlarda ödenecek tutar kalmadı. Listeyi yenileyin.',
            code: 400, context: ApiMessageContext.dekont),
        t.common.api.dueNothingToPay,
      );
      expect(
        map('Bu dekont şu an onaylanamaz. Dekont henüz işleniyor olabilir; biraz sonra tekrar deneyin.',
            code: 409, context: ApiMessageContext.dekont),
        t.features.dekont.errorReviewStatus,
      );
    });
  });

  test('eksik hata anahtarları çevrilir, ham anahtar gösterilmez [ERR-17]', () {
    const keys = [
      'due_transactions_fetch_failed',
      'invite_invalid',
      'otp_send_failed',
      'otp_verify_failed',
      'ticket_report_failed',
      'ticket_restriction_fetch_failed',
      'ticket_restriction_create_failed',
      'ticket_restriction_lift_failed',
      'invalid_expense_response',
    ];
    for (final k in keys) {
      final out = map(k);
      expect(out, isNot(k));
      expect(out, isNot(t.common.api.genericError), reason: k);
    }
  });
}
