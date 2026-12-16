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

  setUp(() {
    LocaleSettings.setLocale(AppLocale.tr);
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
}
