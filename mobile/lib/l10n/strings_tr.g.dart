///
/// Generated file. Do not edit.
///
// coverage:ignore-file
// ignore_for_file: type=lint, unused_import
// dart format off

import 'package:flutter/widgets.dart';
import 'package:intl/intl.dart';
import 'package:slang/generated.dart';
import 'strings.g.dart';

// Path: <root>
class TranslationsTr with BaseTranslations<AppLocale, Translations> implements Translations {
	/// You can call this constructor and build your own translation instance of this locale.
	/// Constructing via the enum [AppLocale.build] is preferred.
	TranslationsTr({Map<String, Node>? overrides, PluralResolver? cardinalResolver, PluralResolver? ordinalResolver, TranslationMetadata<AppLocale, Translations>? meta})
		: assert(overrides == null, 'Set "translation_overrides: true" in order to enable this feature.'),
		  $meta = meta ?? TranslationMetadata(
		    locale: AppLocale.tr,
		    overrides: overrides ?? {},
		    cardinalResolver: cardinalResolver,
		    ordinalResolver: ordinalResolver,
		  ) {
		$meta.setFlatMapFunction(_flatMapFunction);
	}

	/// Metadata for the translations of <tr>.
	@override final TranslationMetadata<AppLocale, Translations> $meta;

	/// Access flat map
	@override dynamic operator[](String key) => $meta.getTranslation(key);

	late final TranslationsTr _root = this; // ignore: unused_field

	@override 
	TranslationsTr $copyWith({TranslationMetadata<AppLocale, Translations>? meta}) => TranslationsTr(meta: meta ?? this.$meta);

	// Translations
	@override late final _Translations$common$tr common = _Translations$common$tr._(_root);
	@override late final _Translations$validation$tr validation = _Translations$validation$tr._(_root);
	@override late final _Translations$features$tr features = _Translations$features$tr._(_root);
	@override late final _Translations$legal$tr legal = _Translations$legal$tr._(_root);
	@override late final _Translations$db_context$tr db_context = _Translations$db_context$tr._(_root);
}

// Path: common
class _Translations$common$tr implements Translations$common$en {
	_Translations$common$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get logout => 'Çıkış Yap';
	@override String get cancel => 'İptal';
	@override String get confirm => 'Onayla';
	@override String get ok => 'Tamam';
	@override String get save => 'Kaydet';
	@override String get delete => 'Sil';
	@override String get edit => 'Düzenle';
	@override String get close => 'Kapat';
	@override String get showPassword => 'Şifreyi göster';
	@override String get previousMonth => 'Önceki ay';
	@override String get nextMonth => 'Sonraki ay';
	@override String get hidePassword => 'Şifreyi gizle';
	@override String get download => 'İndir';
	@override String get refresh => 'Yenile';
	@override String get yes => 'Evet';
	@override String get no => 'Hayır';
	@override String get register => 'Kaydol';
	@override String get login => 'Giriş Yap';
	@override String get join => 'Katıl';
	@override String get confirmMessage => 'Emin misiniz?';
	@override String get logoutConfirm => 'Çıkış yapmak istediğinize emin misiniz?';
	@override String get logoutSuccess => 'Başarıyla çıkış yaptınız.';
	@override String get logoutAllDevices => 'Diğer cihazlardan çıkış';
	@override String get logoutAllDevicesConfirm => 'Diğer telefon ve tabletlerdeki oturumlar kapanır. Bu cihazda girişiniz devam eder.';
	@override String get logoutAllDevicesSuccess => 'Diğer cihazlardaki oturumlar başarıyla kapatıldı.';
	@override String get logoutAllDevicesFailed => 'İşlem tamamlanamadı. Tekrar deneyin.';
	@override String get thisDevice => 'Bu cihaz';
	@override String signedInAt({required Object date}) => 'Giriş: ${date}';
	@override String get removeSession => 'Çıkar';
	@override String get removeSessionConfirm => 'Bu cihazdaki oturum kapatılacak. Devam etmek istiyor musunuz?';
	@override String get removeAllOtherSessions => 'Diğer tüm cihazlardan çık';
	@override String get removeAllOtherSessionsConfirm => 'Diğer telefon ve tabletlerdeki oturumlar kapanır. Bu cihazda girişiniz devam eder.';
	@override String get sessionRemoved => 'Oturum kapatıldı.';
	@override String get noOtherSessions => 'Başka aktif cihaz oturumu yok.';
	@override String get sessionsScreenHint => 'Hesabınıza giriş yapmış cihazları buradan görebilir ve istediğinizi kapatabilirsiniz.';
	@override String get sessionExpired => 'Bu cihazdaki oturumunuz başka bir cihazdan sonlandırıldı.';
	@override String get account => 'Hesap';
	@override String get editProfile => 'Profili Düzenle';
	@override String get changePassword => 'Şifre Değiştir';
	@override String get language => 'Dil';
	@override String get theme => 'Tema';
	@override String get themeLight => 'Açık';
	@override String get themeDark => 'Koyu';
	@override String get themeSystem => 'Sistem';
	@override String get themeSheetDescription => 'Uygulamanın görünümünü buradan değiştirebilirsiniz.';
	@override String get themeLightSubtitle => 'Light';
	@override String get themeDarkSubtitle => 'Dark';
	@override String get themeSystemSubtitle => 'System';
	@override String get turkish => 'Türkçe';
	@override String get notifications => 'Bildirimler';
	@override String get info => 'Bilgi';
	@override String get privacyPolicy => 'Gizlilik Politikası';
	@override String get kvkk => 'KVKK';
	@override String get helpSupport => 'Yardım ve Destek';
	@override String get about => 'Hakkında';
	@override String get comingSoon => 'Bu özellik yakında eklenecek';
	@override String get multiLanguageComingSoon => 'Çoklu dil desteği yakında eklenecek';
	@override String get copyright => ' 2026 AidatPanel\nTüm hakları saklıdır.';
	@override String get aboutDescription => 'Türk apartman ve site yöneticileri için aidat yönetim platformu.';
	@override String get manager => 'Yönetici';
	@override String get resident => 'Sakin';
	@override String get tokenExpiryTest => 'Token Süresi Kontrol (Test)';
	@override String get tokenExpired => 'Token süresi DOLMUŞ! Login ekranına atılıyorsunuz.';
	@override String get tokenActive => 'Token aktif! Kalan süre';
	@override String get pressBackAgainToExit => 'Çıkmak için geri tuşuna tekrar basın';
	@override String get loading => 'Yükleniyor…';
	@override String get loadingBuildings => 'Binalar yükleniyor…';
	@override String get loadFailed => 'Yüklenemedi';
	@override String get unexpectedError => 'İşlem tamamlanamadı. Tekrar deneyin.';
	@override late final _Translations$common$api$tr api = _Translations$common$api$tr._(_root);
	@override String get rateLimitHint => 'Sunucu şu an yoğun görünüyor. Kısa süre sonra yeniden denenecek.';
	@override String get tryAgain => 'Tekrar Dene';
	@override late final _Translations$common$documentPreview$tr documentPreview = _Translations$common$documentPreview$tr._(_root);
	@override late final _Translations$common$filePick$tr filePick = _Translations$common$filePick$tr._(_root);
	@override String get home => 'Ana Sayfa';
	@override String get buildings => 'Binalar';
	@override String get dues => 'Aidatlar';
	@override String get settings => 'Ayarlar';
	@override String get user => 'Kullanıcı';
	@override String get welcome => 'Hoş Geldiniz';
	@override String get welcomeBack => 'Tekrar Hoş Geldiniz';
	@override String get managedBuildings => 'Yönetilen Binalar';
	@override String get issues => 'Talepler';
	@override String get issuesTab => 'Talepler Sekmesi';
	@override String get apartment => 'Daire';
	@override String get addBuilding => 'Bina Ekle';
	@override String get inviteCode => 'Davet Kodu';
	@override String get myBuildings => 'Binalarım';
	@override String get apartments => 'Daireler';
	@override String get collection => 'Tahsilat';
	@override String get duesTab => 'Aidatlar Sekmesi';
	@override String get totalApartments => 'Toplam Daire';
	@override String get occupiedApartments => 'Dolu Daire';
	@override String get duesCollection => 'Aidat Tahsilatı';
	@override String get totalDues => 'Toplam Aidat';
	@override String get recentTransactions => 'Son İşlemler';
	@override String get recentMovements => 'Son Hareketler';
	@override String get seeAll => 'Tümünü Gör';
	@override String get payDue => 'Aidat Öde';
	@override String get noCurrentDebt => 'Güncel borcunuz bulunmuyor ✓';
	@override String get announcements => 'Duyurular';
	@override String get paid => 'Ödendi';
	@override String get pending => 'Beklemede';
	@override String get overdue => 'Gecikmiş';
	@override String get balance => 'Bakiye';
	@override String get amountDue => 'Ödenmesi Gereken';
	@override String get lastPayment => 'Son Ödeme';
	@override String get makePayment => 'Ödeme Yap';
	@override String get bills => 'Faturalar';
	@override String get support => 'Destek';
	@override String get quickActions => 'Hızlı İşlemler';
	@override String get myApplications => 'Başvurularım';
	@override String get myAnnouncements => 'Duyurularım';
	@override String get debtAndPay => 'Borç ve Öde';
	@override String get duesStatus => 'Aidat Durumu';
	@override String get accountSummary => 'Hesap Özeti';
	@override String get accountSummarySubtitle => 'Dönem özetini ve detay';
	@override String get myReceiptsSubtitle => 'Ödeme dekontlarınız';
	@override String get myPaymentRequestSubtitle => 'Ödeme talebi oluşturun';
	@override String get mySettings => 'Ayarlarım';
	@override String get myReceipts => 'Dekontlarım';
	@override String get myPaymentRequest => 'Ödeme Talebi';
	@override String get duesHistory => 'Geçmişler';
	@override String get addRequest => 'Talep Oluştur';
	@override String get payDebt => 'Borcu Öde';
	@override String get tabAll => 'Tümü';
	@override String get tabFaults => 'Arızalar';
	@override String get tabRequests => 'Talepler';
	@override String get apartmentNo => 'Daire No';
	@override String get fullName => 'Ad Soyad';
	@override String get debtAmount => 'Borç';
	@override String get lastDueDate => 'Son Ödeme Tarihi';
	@override String get residentName => 'Sakin Adı';
	@override String get addBuildingNew => 'Yeni Bina Ekle';
	@override String get basicInfo => 'Temel Bilgiler';
	@override String get buildingName => 'Bina Adı';
	@override String get buildingNameHint => 'Örn: Güneş Apartmanı';
	@override String get location => 'Konum';
	@override String get streetAddress => 'Sokak / Cadde Adresi';
	@override String get streetAddressHint => 'Örn: Bağdat Cad. No: 123';
	@override String get details => 'Detaylar';
	@override String get floorCount => 'Kat Sayısı';
	@override String get floorCountHint => '1 ile 200 arası';
	@override String get apartmentsPerFloor => 'Kattaki Daire';
	@override String get apartmentsPerFloorHint => '1 ile 50 arası';
	@override String get floorRangeError => 'Kat sayısı 1 ile 200 arasında olmalı';
	@override String get apartmentsPerFloorRangeError => 'Kat başına daire 1 ile 50 arasında olmalı';
	@override String get buildingAddFailed => 'Bina eklenemedi. Tekrar deneyin.';
	@override String get monthlyDues => 'Aylık Aidat';
	@override String get monthlyDuesLabel => 'Aylık Aidat (₺)';
	@override String get monthlyDuesHint => 'Örn: 1000';
	@override String get createBuilding => 'Bina Oluştur';
	@override String get cancelBtn => 'Vazgeç';
	@override String get cityRequired => 'Şehir *';
	@override String get selectCity => 'Şehir seçin';
	@override String get districtRequired => 'İlçe *';
	@override String get selectDistrict => 'İlçe seçin';
	@override String get selectCityFirst => 'Önce şehir seçin';
	@override String get selectCityTitle => 'Şehir Seçin';
	@override String get selectDistrictTitle => 'İlçe Seçin';
	@override String get neighborhoodRequired => 'Mahalle *';
	@override String get selectNeighborhood => 'Mahalle seçin';
	@override String get selectNeighborhoodTitle => 'Mahalle Seçin';
	@override String get selectDistrictFirst => 'Önce ilçe seçin';
	@override String get wizardNext => 'İleri';
	@override String get wizardBack => 'Geri';
	@override String get wizardMore => 'Daha Fazla';
	@override String get wizardEnterNumber => 'Sayı girin';
	@override String get wizardBackToGrid => 'Listeye dön';
	@override String get wizardNumberRangeError => 'Sayı {min} ile {max} arasında olmalı';
	@override String get wizardLocationLoadFailed => 'İl ve ilçe listesi yüklenemedi. Tekrar deneyin.';
	@override String get wizardNeighborhoodLoadFailed => 'Mahalle listesi yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.';
	@override String get wizardStepBuildingName => 'Bina Adı';
	@override String get wizardStepSiteName => 'Site Adı';
	@override String get wizardStepBlockInfo => 'Blok';
	@override String get wizardStepLocation => 'İl / İlçe';
	@override String get wizardStepNeighborhoodAddress => 'Mahalle';
	@override String get wizardStepFloors => 'Kat';
	@override String get wizardStepApartments => 'Daire';
	@override String get wizardStepDues => 'Aidat';
	@override String get wizardStepRecipient => 'Alıcı';
	@override String get wizardStepSiteOverrides => 'Ayarlar';
	@override String get wizardPickFloorCount => 'Kat sayısını seçin';
	@override String get wizardPickApartmentCount => 'Kattaki daire sayısını seçin';
	@override String get search => 'Ara...';
	@override String get noResults => 'Sonuç bulunamadı';
	@override String get fieldRequired => 'boş bırakılamaz';
	@override String get fillRequiredFields => 'Lütfen zorunlu alanları doldurun';
	@override String get selectCityAndDistrict => 'Şehir ve ilçe seçmelisiniz';
	@override String get floorApartmentMustBePositive => 'Kat sayısı ve daire sayısı 0\'dan büyük olmalı';
	@override String get buildingAddedSuccess => 'Bina başarıyla eklendi';
	@override String get createInviteCode => 'Davet Kodu Oluştur';
	@override String get whichBuildingForCode => 'Hangi binadan kod üretilecek?';
	@override String get whichSiteForCode => 'Hangi siteden kod üretilecek?';
	@override String get inviteStandaloneBuildings => 'Tekil binalar';
	@override String get whichApartmentForCode => 'Hangi daire için kod üretilecek?';
	@override String get noApartmentsInBuilding => 'Bu binaya henüz daire eklenmemiş';
	@override String get activeCodeBadge => 'Aktif Kod';
	@override String get occupiedBadge => 'Dolu';
	@override String get emptyBadge => 'Boş';
	@override String get activeCodePrefix => 'Aktif kod';
	@override String get residentPrefix => 'Sakin';
	@override String get emptyApartment => 'Boş daire';
	@override String get pendingInviteStatus => 'Davet bekliyor';
	@override String get viewInvite => 'Daveti Gör';
	@override String get codeRevoked => 'Kod iptal edildi';
	@override String get codeCopied => 'Kod kopyalandı';
	@override String get clipboardCopied => 'Mesaj panoya kopyalandı';
	@override String get expiresAtPrefix => 'Son kullanma';
	@override String get remainingPrefix => 'Kalan';
	@override String get buildingDetail => 'Bina Detayı';
	@override String get residents => 'Sakinler';
	@override String get apartmentsBadge => 'Daire';
	@override String get emptyApartmentText => 'Boş Daire';
	@override String get emptyApartmentAwaitingResident => 'Bu daireye henüz sakin atanmadı';
	@override String get inviteResident => 'Davet Et';
	@override String get vacantBadge => 'Boş';
	@override String get phoneNotShared => 'Telefon paylaşılmadı';
	@override String get residentDetailsLink => 'Detayları Gör';
	@override String get duesPaidStatus => 'Aidat Ödendi';
	@override String get duesPendingStatus => 'Aidat Bekliyor';
	@override String get duesOverdueStatus => 'Aidat Gecikmiş';
	@override String get noResidentInApartment => 'Sakin atanmadı';
	@override String get residentDetailsSheetTitle => 'Sakin bilgileri';
	@override String get apartmentDetailsSheetTitle => 'Daire bilgileri';
	@override String get noResidentAssigned => 'Sakin atanmamış';
	@override String get noApartmentsYet => 'Henüz daire eklenmemiş';
	@override String get paidStatus => 'Ödendi';
	@override String get pendingStatus => 'Bekliyor';
	@override String get overdueStatus => 'Gecikmiş';
	@override String get waivedStatus => 'Muaf';
	@override String get all => 'Tümü';
	@override String get status => 'Durum';
	@override String get month => 'Ay';
	@override String get dayLabel => 'Gün';
	@override String get pickDate => 'Tarih seçin';
	@override String get monthJanuary => 'Ocak';
	@override String get monthFebruary => 'Şubat';
	@override String get monthMarch => 'Mart';
	@override String get monthApril => 'Nisan';
	@override String get monthMay => 'Mayıs';
	@override String get monthJune => 'Haziran';
	@override String get monthJuly => 'Temmuz';
	@override String get monthAugust => 'Ağustos';
	@override String get monthSeptember => 'Eylül';
	@override String get monthOctober => 'Ekim';
	@override String get monthNovember => 'Kasım';
	@override String get monthDecember => 'Aralık';
	@override String get allMonths => 'Tüm aylar';
	@override String get year => 'Yıl';
	@override String get allYears => 'Tüm yıllar';
	@override String get note => 'Not';
	@override String get myDuesHistory => 'Aidat Geçmişim';
	@override String get currentPeriodDue => 'Güncel aidat';
	@override String get myPastDues => 'Geçmiş aidatlarım';
	@override String get buildingDues => 'Bina Aidatları';
	@override String get noDuesYet => 'Henüz aidat kaydı yok';
	@override String get residentNoDuesYet => 'Size atanmış bir aidat kaydı yok';
	@override String get duesUpdated => 'Aidat durumu güncellendi';
	@override String get amount => 'Tutar';
	@override String get updateDueAmount => 'Aidat Tutarını Güncelle';
	@override String get dueSettings => 'Aidat Ayarları';
	@override String get dueLatePaymentBadge => '{days} gün geç';
	@override String get viewPaymentHistory => 'Ödeme Geçmişini Gör';
	@override String get paymentHistoryTitle => 'Ödeme Geçmişi';
	@override String get dueAmountUpdated => 'Aidat tutarı güncellendi';
	@override String get dueAmountUpdateFailed => 'Aidat tutarı güncellenemedi';
	@override String get dueDay => 'Aidat Günü (1-28)';
	@override String get selectDueDay => 'Gün seçin';
	@override String get affectCurrentDues => 'Bekleyen aidatlara da uygula';
	@override String get affectCurrentDuesHint => 'Açık aidatların (bekleyen ve gecikmiş) tutarı ve vade günü yeni değerlere göre güncellenir. Vade henüz gelmemişse gecikmiş durum kalkar.';
	@override String get dueUpdateNeedAmountOrDay => 'Güncellemek için tutar girin veya aidat günü seçin.';
	@override String get dueUpdateNeedStoredAmount => 'Bu bina için kayıtlı tutar yok. Aidat gününü güncellemek için önce tutar yazın.';
	@override String get dueAmountInvalidPositive => 'Geçerli bir tutar yazın.';
	@override String get dueDayOutOfRange => 'Aidat günü 1 ile 28 arasında olmalıdır.';
	@override String get update => 'Güncelle';
	@override String get filter => 'Filtrele';
	@override String get apply => 'Uygula';
	@override String get overdueDays => 'gün gecikmiş';
	@override String get dueMetaOverdueDelay => '{days} gün gecikti';
	@override String get dueStatusOverdueWithDays => '{days} gün gecikti';
	@override String get duePaidSummaryLate => '{date} - {days} gün gecikti';
	@override String get dueMetaPendingDueDate => 'son ödeme {day} {month}';
	@override String get payShort => 'Öde';
	@override String get dekontShort => 'Dekont';
	@override String get monthChipLabel => 'AY';
	@override String get yearChipLabel => 'YIL';
	@override String get dueDateLabel => 'Son ödeme';
	@override String get perMonth => '/ ay';
	@override String get floorLabel => 'KAT';
	@override String get apartmentLabel => 'DAİRE';
	@override String get turkishLanguage => 'Türkçe';
	@override String get englishLanguage => 'English';
	@override String get turkishLanguageSubtitle => 'Turkish';
	@override String get englishLanguageSubtitle => 'İngilizce';
	@override String get stepSite => 'Site';
	@override String get stepBuilding => 'Bina';
	@override String get stepApartment => 'Daire';
	@override String get stepCode => 'Kod';
	@override String get editBuilding => 'Binayı Düzenle';
	@override String get deleteBuilding => 'Binayı Sil';
	@override String get buildingUpdated => 'Bina güncellendi';
	@override String get buildingDeleted => 'Bina silindi';
	@override String get buildingUpdateFailed => 'Bina güncellenemedi';
	@override String get buildingDeleteFailed => 'Bina silinemedi';
	@override String get buildingDeleteFailedFK => 'Bu binayı silemezsiniz: daire, sakin veya aidat kayıtları var.';
	@override String get deleteBuildingHeader => 'Bu işlem geri alınamaz.';
	@override String get deleteBuildingTypeHint => 'Onaylamak için aşağıya bina adını aynen yazın:';
	@override String get deleteBuildingTypeFieldLabel => 'Bina adı';
	@override String get buildingNameMismatch => 'Yazdığınız metin bina adıyla aynı değil.';
	@override String get deleteSite => 'Siteyi Sil';
	@override String get siteDeleted => 'Site silindi';
	@override String get siteDeleteFailed => 'Site silinemedi';
	@override String get deleteSiteHeader => 'Bu işlem geri alınamaz. Site altındaki bloklar da etkilenir.';
	@override String get deleteSiteTypeHint => 'Onaylamak için aşağıya site adını aynen yazın:';
	@override String get deleteSiteTypeFieldLabel => 'Site adı';
	@override String get siteNameMismatch => 'Yazdığınız metin site adıyla aynı değil.';
	@override String get editApartment => 'Daireyi Düzenle';
	@override String get deleteApartment => 'Daireyi Sil';
	@override String get addApartment => 'Daire Ekle';
	@override String get apartmentUpdated => 'Daire güncellendi';
	@override String get apartmentCreated => 'Daire eklendi';
	@override String get apartmentDeleted => 'Daire silindi';
	@override String get apartmentUpdateFailed => 'Daire güncellenemedi';
	@override String get apartmentDeleteFailed => 'Daire silinemedi';
	@override String get apartmentDeleteFailedFK => 'Bu daireyi silemezsiniz: sakin veya aidat kayıtları var.';
	@override String get deleteApartmentConfirm => 'Daireyi silmek istediğinize emin misiniz?';
	@override String get apartmentNumberLabel => 'Daire No (örn. 5)';
	@override String get floorLabel2 => 'Kat (opsiyonel)';
	@override String get floorOptional => 'Kat (-5 ile 200 arası)';
	@override String get buildingNameField => 'Bina adı';
	@override String get buildingAddressField => 'Adres';
	@override String get buildingCityField => 'Şehir';
	@override String get monthlyDuesPerApartment => 'Aylık aidat / daire';
	@override String get remove => 'Çıkar';
	@override String get removeResident => 'Sakini Çıkar';
	@override String get removeResidentConfirm => 'Bu sakini daireden çıkarmak istediğinize emin misiniz?';
	@override String get removeResidentNote => 'Sakinin hesabı silinmez, sadece bu daireden bağlantısı kopar. Geçmiş aidat kayıtları korunur. Sakin başka bir daireye davet kodu ile tekrar katılabilir.';
	@override String get residentRemoved => 'Sakin daireden çıkarıldı';
	@override String get residentRemoveFailed => 'Sakin çıkarılamadı';
	@override String get residentRemoveForbidden => 'Bu işlem için yetkiniz yok. Yalnızca binanın yöneticisi sakin çıkarabilir.';
	@override String get residentRemoveNotFound => 'Bu dairede çıkarılacak sakin bulunamadı.';
	@override String get multiSelectResidents => 'Çoklu seç';
	@override String get multiSelectTapHint => 'Seçmek için karta dokunun';
	@override String get selectTriggerShort => 'Seç';
	@override String get selectedCountLabel => 'seçili';
	@override String get selectionRemoveHint => 'Çıkarmak istediğiniz sakinleri seçin';
	@override String get selectionDeleteIbanHint => 'Silmek istediğiniz IBAN\'ları seçin';
	@override String get removeSelectedResidents => 'Seçilenleri çıkar';
	@override String get removeSelectedResidentsTitle => 'Seçilen sakinleri çıkar';
	@override String get removeSelectedResidentsMessage => 'Aşağıda listelenen dairelerde oturan sakinler daireden çıkarılır. Hesapları silinmez; yalnızca bu binadaki bağlantıları kalkar. Geçmiş aidat kayıtları korunur.';
	@override String get removeSelectedResidentsAffectedListTitle => 'Etkilenecek daireler';
	@override String get removeSelectedResidentsListUnavailable => 'Daire listesi şu an gösterilemiyor. Seçilen daire sayısı aşağıda; onaylarsanız işlem yine de uygulanır.';
	@override String get pickResidentsFirst => 'Önce listeden en az bir dolu daire seçin';
	@override String get noResidentsToRemoveInBuilding => 'Bu binada çıkarılacak sakin bulunmuyor.';
	@override String get removeSelectedProgress => 'İşlem yapılıyor…';
	@override String get removeSelectedSuccess => 'Seçilen sakinler dairelerden çıkarıldı';
	@override String get removeSelectedFailed => 'Seçilenleri çıkarma tamamlanamadı';
	@override String get currentPassword => 'Mevcut Şifre';
	@override String get newPassword => 'Yeni Şifre';
	@override String get newPasswordConfirm => 'Yeni Şifre (Tekrar)';
	@override String get currentPasswordRequired => 'Mevcut şifrenizi girin';
	@override String get passwordsMustDiffer => 'Yeni şifre eski şifre ile aynı olamaz';
	@override String get changePasswordTitle => 'Şifre Değiştir';
	@override String get changePasswordSubtitle => 'Güvenliğiniz için şifrenizi düzenli olarak değiştirin.';
	@override String get changePasswordSuccess => 'Şifreniz başarıyla değiştirildi.';
	@override String get changePasswordFailed => 'Şifre değiştirilemedi. Tekrar deneyin.';
	@override String get changePasswordWrongCurrent => 'Mevcut şifre hatalı.';
	@override String get languageSheetDescription => 'Uygulama dilini buradan değiştirebilirsiniz.';
	@override late final _Translations$common$friendlyError$tr friendlyError = _Translations$common$friendlyError$tr._(_root);
	@override String get newPasswordHint => 'En az 6 karakter; harf ve rakam. Özel karakter isteğe bağlı';
	@override String get passwordStrengthUnspecified => 'Belirtilmemiş';
	@override String get passwordStrengthWeak => 'Zayıf';
	@override String get passwordStrengthMedium => 'Orta';
	@override String get passwordStrengthStrong => 'Güçlü';
	@override String get passwordStrengthLabel => 'Yeni şifre güvenlik seviyesi: {level}';
	@override String get deleteAccount => 'Hesabımı Kapat';
	@override String get deleteAccountTitle => 'Hesabınızı kapatmak istiyor musunuz?';
	@override String get deleteAccountWarning => 'Bu işlem geri alınamaz. Kişisel bilgileriniz silinir, ancak yasal nedenlerle bazı kayıtlar (aidat geçmişi gibi) anonim olarak saklanır.';
	@override String get deleteAccountTypeHint => 'Onaylamak için aşağıya "HESABIMI KAPAT" yazın:';
	@override String get deleteAccountTypePhrase => 'HESABIMI KAPAT';
	@override String get deleteAccountTypeMismatch => 'Yazdığınız metin eşleşmiyor.';
	@override String get deleteAccountConfirmButton => 'Hesabımı Kapat';
	@override String get deleteAccountSuccess => 'Hesabınız başarıyla kapatıldı.';
	@override String get deleteAccountFailed => 'Hesap kapatılamadı. Tekrar deneyin.';
	@override String get deleteAccountFailedManager => 'Önce yönettiğiniz binaları silmeniz veya başka bir yöneticiye devretmeniz gerekiyor.';
	@override String get dangerZone => 'Tehlikeli Bölge';
	@override String get forgotPassword => 'Şifremi Unuttum';
	@override String get forgotPasswordTitle => 'Şifremi Unuttum';
	@override String get forgotPasswordSubtitle => 'Kayıtlı e-posta veya telefonunuzu girin; sıfırlama kodunu size gönderelim.';
	@override String get forgotPasswordSuccess => 'Kod başarıyla gönderildi.';
	@override String get forgotPasswordSuccessEmail => 'Kod e-postanıza başarıyla gönderildi.';
	@override String get forgotPasswordSuccessSms => 'Kod SMS ile başarıyla gönderildi.';
	@override String get forgotPasswordSmsFallback => 'Kod gelmedi mi? SMS ile gönder';
	@override String get forgotPasswordSmsFallbackSuccess => 'Kod SMS ile başarıyla gönderildi.';
	@override String get sendResetCode => 'Kodu Gönder';
	@override String get iHaveACode => 'Zaten kodum var';
	@override String get resetPasswordTitle => 'Yeni Şifre Belirle';
	@override String get resetPasswordSubtitle => 'Size gelen 6 karakterlik kodu ve yeni şifrenizi girin.';
	@override String get resetPasswordSubtitleEmail => 'E-postanıza gelen 6 karakterlik kodu ve yeni şifrenizi girin.';
	@override String get resetPasswordSubtitleSms => 'SMS ile gelen 6 karakterlik kodu ve yeni şifrenizi girin.';
	@override String get resetCode => 'Sıfırlama Kodu';
	@override String get resetCodeHint => 'ABC123';
	@override String get resetCodeRequired => 'Sıfırlama kodu gerekli';
	@override String get resetCodeInvalid => 'Kod 6 karakter olmalı';
	@override String get resetPasswordSuccess => 'Şifreniz başarıyla sıfırlandı.';
	@override String get resetPasswordFailed => 'Şifre sıfırlanamadı. Kod hatalı veya süresi dolmuş olabilir.';
	@override String get resetPasswordSubmit => 'Şifreyi Sıfırla';
	@override String get backToLogin => 'Giriş ekranına dön';
	@override String get select => 'Seç';
	@override String get kNew => 'Yeni';
	@override late final _Translations$common$errorKeys$tr errorKeys = _Translations$common$errorKeys$tr._(_root);
	@override String get clearField => 'Temizle';
}

// Path: validation
class _Translations$validation$tr implements Translations$validation$en {
	_Translations$validation$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get emailRequired => 'E-posta adresi boş bırakılamaz';
	@override String get emailInvalid => 'Geçerli bir e-posta adresi giriniz';
	@override String get emailTooLong => 'E-posta adresi çok uzun';
	@override String get phoneRequired => 'Telefon numarası boş bırakılamaz';
	@override String get phoneInvalid => 'Telefon numarası 10 haneli olmalıdır';
	@override String get passwordRequired => 'Şifre boş bırakılamaz';
	@override String get passwordTooShort => 'Şifre en az 6 karakter olmalıdır';
	@override String get passwordTooLong => 'Şifre çok uzun';
	@override String get passwordAlphanumericRequired => 'Şifre en az bir harf ve bir rakam içermelidir';
	@override String get passwordUppercaseRequired => 'Şifrede en az 1 büyük harf olmalıdır';
	@override String get passwordLowercaseRequired => 'Şifrede en az 1 küçük harf olmalıdır';
	@override String get passwordLetterRequired => 'Şifrede en az 1 harf olmalıdır';
	@override String get passwordNumberRequired => 'Şifrede en az 1 rakam olmalıdır';
	@override String get passwordSpecialCharRequired => 'Şifrede en az 1 özel karakter olmalıdır';
	@override String get field_required => 'Bu alan boş bırakılamaz';
	@override String get field_too_short => 'Girilen değer çok kısa';
	@override String get field_too_long => 'Girilen değer çok uzun';
	@override String get field_invalid => 'Geçerli bir değer giriniz';
	@override String get nameRequired => 'Ad soyad boş bırakılamaz';
	@override String get nameTooShort => 'Ad soyad en az 2 karakter olmalıdır';
	@override String get nameTooLong => 'Ad soyad en fazla 50 karakter olabilir';
	@override String get nameInvalid => 'Ad soyad yalnızca harf ve boşluk içermelidir';
}

// Path: features
class _Translations$features$tr implements Translations$features$en {
	_Translations$features$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override late final _Translations$features$buildings$tr buildings = _Translations$features$buildings$tr._(_root);
	@override late final _Translations$features$sites$tr sites = _Translations$features$sites$tr._(_root);
	@override late final _Translations$features$auth$tr auth = _Translations$features$auth$tr._(_root);
	@override late final _Translations$features$apartments$tr apartments = _Translations$features$apartments$tr._(_root);
	@override late final _Translations$features$tickets$tr tickets = _Translations$features$tickets$tr._(_root);
	@override late final _Translations$features$dekont$tr dekont = _Translations$features$dekont$tr._(_root);
	@override late final _Translations$features$expenses$tr expenses = _Translations$features$expenses$tr._(_root);
	@override late final _Translations$features$notifications$tr notifications = _Translations$features$notifications$tr._(_root);
	@override late final _Translations$features$profile$tr profile = _Translations$features$profile$tr._(_root);
	@override late final _Translations$features$subscription$tr subscription = _Translations$features$subscription$tr._(_root);
	@override late final _Translations$features$reports$tr reports = _Translations$features$reports$tr._(_root);
	@override late final _Translations$features$dashboard$tr dashboard = _Translations$features$dashboard$tr._(_root);
	@override late final _Translations$features$dues$tr dues = _Translations$features$dues$tr._(_root);
	@override late final _Translations$features$faz2$tr faz2 = _Translations$features$faz2$tr._(_root);
	@override late final _Translations$features$welcome$tr welcome = _Translations$features$welcome$tr._(_root);
	@override late final _Translations$features$featureTour$tr featureTour = _Translations$features$featureTour$tr._(_root);
}

// Path: legal
class _Translations$legal$tr implements Translations$legal$en {
	_Translations$legal$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get companyName => 'Vefa Yazılım';
	@override String get contactEmail => 'store@vefayazilim.com';
	@override String get contactBlock => 'Veri sorumlusu: Vefa Yazılım\nE-posta: store@vefayazilim.com';
	@override String get updatedLabel => 'Son güncelleme';
	@override String get updatedDate => 'Haziran 2026';
	@override String get privacyIntro => 'Bu metin, Vefa Yazılım tarafından sunulan AidatPanel mobil uygulamasını kullanırken kişisel verilerinizin nasıl işlendiğini açıklar. Uygulamayı kullanmaya devam ederek bu politikayı okuduğunuzu kabul etmiş sayılırsınız.';
	@override String get privacyS1Title => '1. Veri sorumlusu';
	@override String get privacyS1Body => 'AidatPanel hizmeti kapsamında kişisel verileriniz, veri sorumlusu Vefa Yazılım tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuata uygun olarak işlenir. KVKK ve gizlilik talepleriniz için: store@vefayazilim.com';
	@override String get privacyS2Title => '2. Toplanan veriler';
	@override String get privacyS2Body => 'Hesap bilgileri (ad, e-posta, telefon, dil tercihi), apartman ve daire ilişkisi, aidat ve ödeme kayıtları, destek talepleri, duyuru ve bildirim tercihleri, dekont ve makbuz görselleri (yüklediğinizde), cihaz bildirim anahtarı (FCM) ve güvenli oturum bilgileri (şifrelenmiş token) işlenebilir.';
	@override String get privacyS3Title => '3. İşleme amaçları';
	@override String get privacyS3Body => 'Verileriniz; aidat ve gider yönetimi, tahsilat ve dekont süreçleri, apartman içi iletişim ve duyurular, kimlik doğrulama, hizmet güvenliği, yasal yükümlülükler ve size bildirim göndermek amacıyla işlenir.';
	@override String get privacyS4Title => '4. Saklama ve güvenlik';
	@override String get privacyS4Body => 'Veriler güvenli sunucularda saklanır; iletişim HTTPS ile şifrelenir. Oturum bilgileri cihazınızda güvenli depolamada tutulur. Yasal zorunluluklar dışında veriler, hizmet ilişkisi süresince ve mevzuattaki süreler boyunca muhafaza edilir.';
	@override String get privacyS5Title => '5. Paylaşım';
	@override String get privacyS5Body => 'Kişisel verileriniz üçüncü taraflara satılmaz. Yalnızca hizmetin sunulması için gerekli altyapı sağlayıcıları (barındırma, bildirim servisi vb.) ve kanunen yetkili kurumlarla, mevzuata uygun şekilde paylaşılabilir.';
	@override String get privacyS6Title => '6. Haklarınız';
	@override String get privacyS6Body => 'KVKK kapsamında verilerinize erişme, düzeltme, silme, işlemeyi kısıtlama ve itiraz etme haklarına sahipsiniz. Hesap kapatma (soft delete) Ayarlar üzerinden yapılabilir; yasal saklama gerektiren kayıtlar anonimleştirilerek tutulabilir. Başvurularınızı store@vefayazilim.com adresine iletebilirsiniz.';
	@override String get kvkkIntro => '6698 sayılı Kanun uyarınca Vefa Yazılım tarafından işlenen kişisel verilerinize ilişkin aydınlatma metnidir.';
	@override String get kvkkS1Title => 'Veri sorumlusu ve iletişim';
	@override String get kvkkS1Body => 'AidatPanel kapsamındaki kişisel veri işleme faaliyetleri için veri sorumlusu Vefa Yazılım’dır. KVKK taleplerinizi store@vefayazilim.com adresine veya uygulamada kayıtlı e-posta adresinizle iletebilirsiniz.';
	@override String get kvkkS2Title => 'İşlenen veri kategorileri';
	@override String get kvkkS2Body => 'Kimlik ve iletişim, müşteri işlem (aidat, ödeme, gider), görsel kayıt (dekont), işlem güvenliği (log, token) ve pazarlama/iletişim (bildirim izni) kategorilerinde veri işlenebilir.';
	@override String get kvkkS3Title => 'İşleme amaçları ve hukuki sebepler';
	@override String get kvkkS3Body => 'Verileriniz; sözleşmenin kurulması ve ifası, hukuki yükümlülük, meşru menfaat ve açık rızanız (bildirimler gibi) kapsamında işlenir.';
	@override String get kvkkS4Title => 'Aktarım';
	@override String get kvkkS4Body => 'Veriler, yurt içinde barındırma ve teknik hizmet sağlayıcılarına, hizmetin gerektirdiği ölçüde aktarılabilir. Aktarım yapılan taraflarla gerekli güvenlik önlemleri alınır.';
	@override String get kvkkS5Title => 'Toplama yöntemi';
	@override String get kvkkS5Body => 'Veriler; uygulama formları, otomatik kayıtlar, yüklediğiniz belgeler ve bildirim altyapısı aracılığıyla elektronik ortamda toplanır.';
	@override String get kvkkS6Title => 'İlgili kişi hakları';
	@override String get kvkkS6Body => 'Kanunun 11. maddesi kapsamındaki haklarınızı kullanmak için talebinizi Vefa Yazılım’a (store@vefayazilim.com) iletebilirsiniz; başvurularınız mevzuattaki sürelerde yanıtlanır.';
	@override String get helpIntro => 'Yardım merkezi hazırlanıyor';
	@override String get helpBody => 'Sık sorulan sorular, adım adım rehberler ve destek kanalları yakında bu bölümde yer alacak. Uygulama desteği için: store@vefayazilim.com (Vefa Yazılım). Acil apartman işleri için yöneticiniz veya site yönetiminizle iletişime geçebilirsiniz.';
}

// Path: db_context
class _Translations$db_context$tr implements Translations$db_context$en {
	_Translations$db_context$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get user_entry => 'Kayıt: {value}';
	@override String get building_name => 'Bina: {value}';
	@override String get apartment_label => 'Daire: {value}';
	@override String get code_value => 'Kod: {value}';
	@override String get expiry_date => 'Son kullanma: {value}';
}

// Path: common.api
class _Translations$common$api$tr implements Translations$common$api$en {
	_Translations$common$api$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get networkError => 'İnternet bağlantınızı kontrol edip tekrar deneyin.';
	@override String get serverError => 'Sunucuya ulaşılamadı. Biraz sonra tekrar deneyin.';
	@override String get validationError => 'Girdiğiniz bilgileri kontrol edin.';
	@override String get notFound => 'İstenen kayıt bulunamadı.';
	@override String get unauthorized => 'Oturumunuz sona erdi. Tekrar giriş yapın.';
	@override String get rateLimit => 'Çok fazla deneme yaptınız. Lütfen kısa süre bekleyip tekrar deneyin.';
	@override String get forbidden => 'Bu işlem için yetkiniz yok.';
	@override String get genericError => 'İşlem tamamlanamadı. Tekrar deneyin.';
	@override String get invalidCredentials => 'E-posta, telefon veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.';
	@override String get duplicateEmail => 'Bu e-posta adresi zaten kayıtlı. Giriş yapmayı deneyin.';
	@override String get duplicatePhone => 'Bu telefon numarası zaten kayıtlı.';
	@override String get accountNotFoundEmail => 'Bu e-posta adresiyle kayıtlı hesap bulunamadı. Bilgilerinizi kontrol edin veya kayıt olun.';
	@override String get accountNotFoundPhone => 'Bu telefon numarasıyla kayıtlı hesap bulunamadı. Bilgilerinizi kontrol edin veya kayıt olun.';
	@override String get identifierCheckFailed => 'E-posta veya telefon doğrulanamadı. Tekrar deneyin.';
	@override String get invalidInviteCode => 'Davet kodu geçersiz. Kodu kontrol edip tekrar deneyin.';
	@override String get inviteCodeUsed => 'Bu davet kodu daha önce kullanılmış.';
	@override String get inviteCodeExpired => 'Davet kodunun süresi dolmuş. Yöneticinizden yeni kod isteyin.';
	@override String get resetTokenInvalid => 'Kod hatalı veya süresi dolmuş. Yeni kod isteyip tekrar deneyin.';
	@override String get recordConflict => 'Bu kayıt zaten mevcut.';
	@override String get relatedRecordMissing => 'İşlem için gerekli bağlı kayıt bulunamadı.';
	@override String get buildingAccessDenied => 'Bina bulunamadı veya bu binaya erişim yetkiniz yok.';
	@override String get invalidIban => 'IBAN geçersiz. TR ile başlayan 26 haneli IBAN girin.';
	@override String get apartmentNoResident => 'Bu dairede çıkarılacak sakin yok.';
	@override String get ticketClosedNote => 'Kapalı veya sonuçlanmış talebe not eklenemez.';
	@override String get ticketClosedStatus => 'Kapatılmış talebin durumu değiştirilemez.';
	@override String get ticketInvalidStatus => 'Bu durum geçişi yapılamıyor. Listeyi yenileyip tekrar deneyin.';
	@override String get serviceUnavailable => 'İşlem şu an yapılamıyor. Biraz sonra tekrar deneyin.';
	@override String get fileUploadError => 'Dosya yüklenemedi. Tekrar deneyin.';
	@override String get fileContentMismatch => 'Dosya türü ile içerik uyuşmuyor. Başka bir dosya seçin.';
	@override String get invalidPdf => 'PDF dosyası okunamadı veya bozuk. Başka bir dosya deneyin.';
	@override String get notificationNotFound => 'Bildirim bulunamadı.';
	@override String get invalidCursor => 'Liste yenilenemedi. Sayfayı yenileyip tekrar deneyin.';
	@override String get expenseNotFound => 'Gider kaydı bulunamadı.';
	@override String get dueNotFound => 'Aidat kaydı bulunamadı.';
	@override String get dekontNotFound => 'Dekont bulunamadı.';
	@override String get noApartmentForPayment => 'Ödeme bilgisi için önce bir daireye atanmanız gerekir.';
	@override String get alreadyLinkedToApartment => 'Zaten bir daireye bağlısınız.';
	@override String get apartmentAlreadyOccupied => 'Bu dairede zaten bir sakin kayıtlı.';
}

// Path: common.documentPreview
class _Translations$common$documentPreview$tr implements Translations$common$documentPreview$en {
	_Translations$common$documentPreview$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Belge görüntüle';
	@override String get share => 'Paylaş';
	@override String get pdfUnavailable => 'PDF bu cihazda açılamadı. Paylaş ile başka bir uygulamada açabilirsiniz.';
	@override String get pinchHint => 'İki parmakla yakınlaştırıp kaydırın';
}

// Path: common.filePick
class _Translations$common$filePick$tr implements Translations$common$filePick$en {
	_Translations$common$filePick$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get sourceTitle => 'Dosya seçin';
	@override String get gallery => 'Galeriden fotoğraf';
	@override String get camera => 'Kamera ile çek';
	@override String get pdf => 'PDF dosyası';
}

// Path: common.friendlyError
class _Translations$common$friendlyError$tr implements Translations$common$friendlyError$en {
	_Translations$common$friendlyError$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get networkTitle => 'İnternet bağlantısı yok';
	@override String get networkMessage => 'Telefonunuzun internete bağlı olduğundan emin olup tekrar deneyin.';
	@override String get unauthorizedTitle => 'Oturum sona erdi';
	@override String get unauthorizedMessage => 'Lütfen uygulamayı kapatıp tekrar giriş yapın.';
	@override String get serverTitle => 'Sunucuya ulaşılamıyor';
	@override String get serverMessage => 'Biraz sonra tekrar deneyebilir misiniz?';
	@override String get genericTitle => 'Bu sayfa açılamadı';
	@override String get genericMessage => 'Lütfen uygulamayı kapatıp tekrar açın.';
	@override String get debugOnlyLabel => 'Sadece geliştirici görür (debug):';
}

// Path: common.errorKeys
class _Translations$common$errorKeys$tr implements Translations$common$errorKeys$en {
	_Translations$common$errorKeys$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get authLoginFailed => 'Giriş sırasında bir sorun oluştu. Tekrar deneyin.';
	@override String get authRegisterFailed => 'Kayıt sırasında bir sorun oluştu. Tekrar deneyin.';
	@override String get authJoinFailed => 'Katılım sırasında bir sorun oluştu. Tekrar deneyin.';
	@override String get authLogoutAllDevicesFailed => 'Diğer cihazlardan çıkış yapılamadı. Tekrar deneyin.';
	@override String get authForgotPasswordRequestFailed => 'İstek gönderilemedi. Tekrar deneyin.';
	@override String get authResetPasswordFailed => 'Şifre sıfırlanamadı. Tekrar deneyin.';
	@override String get dashboardSummaryFetchFailed => 'Özet yüklenemedi. Tekrar deneyin.';
	@override String get dashboardCollectionFetchFailed => 'Tahsilat özeti alınamadı. Tekrar deneyin.';
	@override String get buildingFetchFailed => 'Binalar yüklenemedi. Tekrar deneyin.';
	@override String get collectionPresetsFetchFailed => 'Tahsilat önerileri yüklenemedi. Tekrar deneyin.';
	@override String get buildingCreateFailed => 'Bina eklenemedi. Tekrar deneyin.';
	@override String get buildingUpdateFailed => 'Bina güncellenemedi. Tekrar deneyin.';
	@override String get buildingCollectionUpdateFailed => 'Tahsilat bilgileri güncellenemedi. Tekrar deneyin.';
	@override String get collectionPresetNotFound => 'Güncellenecek veya silinecek IBAN kaydı bulunamadı.';
	@override String get collectionPresetSaveFailed => 'IBAN kaydedilemedi. Tekrar deneyin.';
	@override String get collectionPresetDeleteFailed => 'IBAN silinemedi. Tekrar deneyin.';
	@override String get buildingDeleteFailed => 'Bina silinemedi. Tekrar deneyin.';
	@override String get inviteCodeCreateFailed => 'Davet kodu oluşturulamadı. Tekrar deneyin.';
	@override String get apartmentsFetchFailed => 'Daireler yüklenemedi. Tekrar deneyin.';
	@override String get apartmentCreateFailed => 'Daire eklenemedi. Tekrar deneyin.';
	@override String get apartmentUpdateFailed => 'Daire güncellenemedi. Tekrar deneyin.';
	@override String get apartmentDeleteFailed => 'Daire silinemedi. Tekrar deneyin.';
	@override String get residentRemoveFailed => 'Sakin çıkarılamadı. Tekrar deneyin.';
	@override String get rejoinFailed => 'Binaya katılım tamamlanamadı. Tekrar deneyin.';
	@override String get buildingDuesFetchFailed => 'Aidat listesi alınamadı. Tekrar deneyin.';
	@override String get dueTransactionsFetchFailed => 'Aidat işlem geçmişi alınamadı. Tekrar deneyin.';
	@override String get myDuesFetchFailed => 'Aidatlarınız alınamadı. Tekrar deneyin.';
	@override String get dueStatusUpdateFailed => 'Aidat durumu güncellenemedi. Tekrar deneyin.';
	@override String get dueAmountUpdateFailed => 'Aidat tutarı güncellenemedi. Tekrar deneyin.';
	@override String get dueReminderFailed => 'Hatırlatma gönderilemedi. Tekrar deneyin.';
	@override String get myTicketsFetchFailed => 'Talepler alınamadı. Tekrar deneyin.';
	@override String get buildingTicketsFetchFailed => 'Bina talepleri alınamadı. Tekrar deneyin.';
	@override String get ticketDetailFetchFailed => 'Talep detayı alınamadı. Tekrar deneyin.';
	@override String get ticketCreateFailed => 'Talep oluşturulamadı. Tekrar deneyin.';
	@override String get ticketNoteAddFailed => 'Not eklenemedi. Tekrar deneyin.';
	@override String get ticketStatusUpdateFailed => 'Talep durumu güncellenemedi. Tekrar deneyin.';
	@override String get expensesFetchFailed => 'Gider listesi alınamadı. Tekrar deneyin.';
	@override String get expenseSummaryFetchFailed => 'Gider özeti alınamadı. Tekrar deneyin.';
	@override String get expenseCreateFailed => 'Gider kaydedilemedi. Tekrar deneyin.';
	@override String get expenseUpdateFailed => 'Gider güncellenemedi. Tekrar deneyin.';
	@override String get expenseDeleteFailed => 'Gider silinemedi. Tekrar deneyin.';
	@override String get expenseReceiptsUploadFailed => 'Makbuzlar yüklenemedi. Tekrar deneyin.';
	@override String get profileFetchFailed => 'Profil bilgileri alınamadı. Tekrar deneyin.';
	@override String get profileUpdateFailed => 'Profil güncellenemedi. Tekrar deneyin.';
	@override String get languageUpdateFailed => 'Dil tercihi kaydedilemedi. Tekrar deneyin.';
	@override String get passwordChangeFailed => 'Şifre değiştirilemedi. Tekrar deneyin.';
	@override String get accountDeleteFailed => 'Hesap kapatılamadı. Tekrar deneyin.';
	@override String get profilePictureUploadFailed => 'Profil fotoğrafı yüklenemedi. Tekrar deneyin.';
	@override String get profilePictureDeleteFailed => 'Profil fotoğrafı silinemedi. Tekrar deneyin.';
	@override String get notificationCountFetchFailed => 'Bildirim sayısı alınamadı. Tekrar deneyin.';
	@override String get notificationsFetchFailed => 'Bildirimler alınamadı. Tekrar deneyin.';
	@override String get announcementCountFetchFailed => 'Duyuru sayısı alınamadı. Tekrar deneyin.';
	@override String get notificationMarkReadFailed => 'Bildirim okunamadı. Tekrar deneyin.';
	@override String get notificationsMarkAllReadFailed => 'Bildirimler okunamadı. Tekrar deneyin.';
	@override String get announcementSendFailed => 'Duyuru gönderilemedi. Tekrar deneyin.';
	@override String get sitesFetchFailed => 'Siteler yüklenemedi. Tekrar deneyin.';
	@override String get siteDetailFetchFailed => 'Site detayı yüklenemedi. Tekrar deneyin.';
	@override String get siteBuildingsFetchFailed => 'Bloklar yüklenemedi. Tekrar deneyin.';
	@override String get siteCreateFailed => 'Site eklenemedi. Tekrar deneyin.';
	@override String get siteUpdateFailed => 'Site güncellenemedi. Tekrar deneyin.';
	@override String get siteCollectionUpdateFailed => 'Site tahsilat bilgileri güncellenemedi. Tekrar deneyin.';
	@override String get siteDeleteFailed => 'Site silinemedi. Tekrar deneyin.';
	@override String get siteBuildingCreateFailed => 'Blok eklenemedi. Tekrar deneyin.';
	@override String get siteExpensesFetchFailed => 'Site giderleri yüklenemedi. Tekrar deneyin.';
	@override String get siteExpenseSummaryFetchFailed => 'Site gider özeti yüklenemedi. Tekrar deneyin.';
	@override String get siteExpenseCreateFailed => 'Site gideri eklenemedi. Tekrar deneyin.';
	@override String get siteExpenseUpdateFailed => 'Site gideri güncellenemedi. Tekrar deneyin.';
	@override String get siteExpenseDeleteFailed => 'Site gideri silinemedi. Tekrar deneyin.';
	@override String get subscriptionFetchFailed => 'Abonelik bilgisi alınamadı. Tekrar deneyin.';
	@override String get firebasePhoneInvalid => 'Geçerli bir telefon numarası giriniz.';
	@override String get firebasePhoneTooMany => 'Çok fazla deneme yaptınız. Biraz sonra tekrar deneyin.';
	@override String get firebasePhoneTimeout => 'Doğrulama zaman aşımına uğradı. Yeni kod isteyin.';
	@override String get firebasePhoneSessionExpired => 'Doğrulama oturumu sona erdi. Yeni kod isteyin.';
	@override String get firebasePhoneCodeInvalid => 'Kod yanlış. Tekrar deneyin.';
	@override String get firebasePhoneFailed => 'Telefon doğrulaması tamamlanamadı. Tekrar deneyin.';
	@override String get firebasePhoneAppVerify => 'Doğrulama tamamlanamadı. Uygulamayı güncelleyip tekrar deneyin.';
	@override String get firebasePhoneNotEnabled => 'Telefon ile giriş şu an kullanılamıyor.';
	@override String get firebasePhoneCarrierBlocked => 'Bu hatta SMS gönderilemiyor. Başka bir numara deneyin veya sonra tekrar deneyin.';
	@override String get invalidExpenseResponse => 'Gider bilgisi okunamadı. Tekrar deneyin.';
	@override String get invalidSiteExpenseResponse => 'Site gider bilgisi okunamadı. Tekrar deneyin.';
	@override String get unsupportedFileType => 'Bu dosya türü desteklenmiyor.';
	@override String get dekontUploadFailed => 'Dekont yüklenemedi. Tekrar deneyin.';
	@override String get serverResponseUnreadable => 'Bilgiler okunamadı. Tekrar deneyin.';
	@override String get dekontResponseMissing => 'Bilgiler okunamadı. Tekrar deneyin.';
	@override String get dekontResponseParseFailed => 'Bilgiler okunamadı. Tekrar deneyin.';
	@override String get reportFileEmpty => 'Rapor dosyası boş geldi. Tekrar deneyin.';
	@override String get downloadStarted => 'İndirme başlatıldı...';
	@override String get downloadSavedToGallery => 'Görsel başarıyla kaydedildi.';
	@override String get downloadSavedToDownloads => 'Dekont İndirilenler klasörüne başarıyla kaydedildi.';
	@override String get downloadFallbackShare => 'Paylaşım ekranı açıldı.';
	@override String get downloadError => 'Dosya indirilirken bir hata oluştu.';
	@override String get galleryPermissionDenied => 'Galeriye erişim izni reddedildi.';
}

// Path: features.buildings
class _Translations$features$buildings$tr implements Translations$features$buildings$en {
	_Translations$features$buildings$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get managerPanel => 'Yönetici';
	@override String get buildingDetail => 'Bina Detayı';
	@override String get addBuilding => 'Bina Ekle';
	@override String get newBuilding => 'Yeni Bina Ekle';
	@override String get inviteCode => 'Davet Kodu';
	@override String get createInviteCode => 'Davet Kodu Oluştur';
	@override String get cancelCode => 'Kodu İptal Et';
	@override String get apartmentOccupied => 'Daire Dolu';
	@override String get copy => 'Kopyala';
	@override String get copyDone => 'Kopyalandı';
	@override String get share => 'Paylaş';
	@override String get anotherApartment => 'Başka Daire';
	@override String get codeRevoked => 'Kod iptal edildi';
	@override String get occupiedDialog => 'Yeni kod üretirsen eski kullanıcı çıkarılır. Emin misiniz?';
	@override String get revokeDialog => 'Mevcut kod geçersiz hale gelir. Emin misiniz?';
	@override String get produceAnyway => 'Yine de Üret';
	@override String get newCodePrefix => 'Yeni kod üretirsen ';
	@override String get oldUserRemoved => 'eski kullanıcı çıkarılır';
	@override String get currentCodePrefix => 'Mevcut kod ';
	@override String get codeInvalid => 'geçersiz hale gelir';
	@override String get codeReady => 'Davet Kodu Hazır';
	@override String get code => 'KOD';
	@override String get validFor7Days => '7 gün geçerli';
	@override String get expiresAt => 'Son kullanma:';
	@override String get remaining => 'Kalan:';
	@override String get activeCodeNote => 'Bu kod aktifken aynı daireye yeni kod üretilemez. Yeni kod için önce mevcut kodu iptal etmelisin.';
	@override String get backToMainMenu => 'Ana Menüye Dön';
	@override String get tekrarDene => 'Tekrar Dene';
	@override late final _Translations$features$buildings$collection$tr collection = _Translations$features$buildings$collection$tr._(_root);
	@override late final _Translations$features$buildings$list$tr list = _Translations$features$buildings$list$tr._(_root);
	@override late final _Translations$features$buildings$inviteTime$tr inviteTime = _Translations$features$buildings$inviteTime$tr._(_root);
	@override late final _Translations$features$buildings$inviteShare$tr inviteShare = _Translations$features$buildings$inviteShare$tr._(_root);
}

// Path: features.sites
class _Translations$features$sites$tr implements Translations$features$sites$en {
	_Translations$features$sites$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get addSiteTitle => 'Yeni Site Ekle';
	@override String get createSite => 'Site Oluştur';
	@override String get siteName => 'Site adı';
	@override String get siteNameHint => 'Örn: Güneş Sitesi';
	@override String get siteCreated => 'Site başarıyla oluşturuldu';
	@override String get siteCreateFailed => 'Site eklenemedi';
	@override String get mySites => 'Sitelerim';
	@override String get searchSites => 'Site adı veya adres ara';
	@override String get tabSites => 'Siteler';
	@override String get tabBuildings => 'Binalar';
	@override String get siteCount => '{count} site';
	@override String get buildingCount => '{count} bina';
	@override String get emptySites => 'Henüz site eklenmedi';
	@override String get newSite => 'Yeni Site';
	@override String get newBuilding => 'Yeni Bina';
	@override String get siteDetailTitle => 'Site Detayı';
	@override String get addBlock => 'Blok Ekle';
	@override String get addBlockTitle => 'Siteye Blok Ekle';
	@override String get createBlock => 'Blok Oluştur';
	@override String get blockCreated => 'Blok başarıyla eklendi';
	@override String get blockSection => 'Blok bilgileri';
	@override String get blockLabel => 'Blok adı';
	@override String get blockLabelHint => 'Örn: A Blok';
	@override String get blockNameOptional => 'Bina adı (isteğe bağlı)';
	@override String get blockNameHint => 'Boş bırakılırsa blok adı kullanılır';
	@override String get addressExtra => 'Ek adres bilgisi';
	@override String get addressExtraHint => 'Örn: Arka giriş, Kapı no 2';
	@override String get overrideDue => 'Aidatı site varsayılanından farklı ayarla';
	@override String get overrideDueHint => 'Kapalıyken site aidatı geçerli olur';
	@override String get overrideCollection => 'Alıcı bilgilerini site varsayılanından farklı ayarla';
	@override String get overrideCollectionHint => 'Kapalıyken site alıcı bilgileri geçerli olur';
	@override String get blocksTitle => 'Bloklar';
	@override String get noBlocks => 'Henüz blok eklenmedi';
	@override String get blockApartments => '{count} daire';
	@override String get blockCount => 'Blok';
	@override String get apartmentCount => 'Daire';
	@override String get collectedAmount => 'Toplanan';
	@override String get expectedAmount => 'Beklenen';
	@override String get collectionRate => 'Tahsilat';
	@override String get collectedExpected => '{collected} / {expected}';
	@override String get commonExpenses => 'Ortak Giderler';
	@override String get report => 'Rapor';
	@override String get reportSheetTitle => 'Site raporu';
	@override String get monthlyReport => 'Aylık rapor (PDF)';
	@override String get annualReport => 'Yıllık rapor (PDF)';
	@override String get siteExpensesTitle => 'Site Ortak Giderleri';
	@override String get addExpenseTitle => 'Ortak Gider Ekle';
	@override String get editExpenseTitle => 'Gideri Düzenle';
	@override String get addExpense => 'Gider Ekle';
	@override String get expenseCreated => 'Site gideri eklendi';
	@override String get expenseUpdated => 'Site gideri güncellendi';
	@override String get confirmExpenseTitle => 'Onay gerekli';
	@override String get deleteExpenseTitle => 'Gider silinsin mi?';
	@override String get deleteExpenseConfirm => 'Bu site gideri kalıcı olarak silinecek.';
	@override String get deleteExpenseSuccess => 'Site gideri silindi';
	@override String get noExpenses => 'Gider yok';
	@override String get noExpensesHint => 'Bu ay için ortak gider kaydı bulunmuyor.';
	@override String get totalExpenses => 'Toplam: {amount}';
	@override String get perUnitShare => 'Daire payı: {amount}';
}

// Path: features.auth
class _Translations$features$auth$tr implements Translations$features$auth$en {
	_Translations$features$auth$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get register => 'Kaydol';
	@override String get login => 'Giriş Yap';
	@override String get join => 'Katıl';
	@override String get passwordRequired => 'Şifre gerekli';
	@override String get errorOccurred => 'Bir hata oluştu';
	@override String get registrationSuccess => 'Hesabınız başarıyla oluşturuldu.';
	@override String get loginSuccess => 'Hoş geldiniz!';
	@override String get loginSuccessNamed => 'Hoş geldiniz, {name}!';
	@override String get loginSuccessWelcomeBack => 'Tekrar hoş geldiniz!';
	@override String get loginSuccessWelcomeBackNamed => 'Tekrar hoş geldiniz, {name}!';
	@override String get appTitle => 'AidatPanel';
	@override String get appSubtitle => 'Apartman Yönetim Sistemi';
	@override String get splashConnectionError => 'Sunucuya bağlanılamadı';
	@override String get splashConnectionHint => 'İnternet bağlantını kontrol edip tekrar dene.';
	@override String get skipToLogin => 'Giriş ekranına git';
	@override String get phone => 'Telefon';
	@override String get email => 'E-posta';
	@override String get phoneHint => '5XX XXX XX XX';
	@override String get emailHint => 'ornek@email.com';
	@override String get password => 'Şifre';
	@override String get passwordHint => '••••••••';
	@override String get emailLogin => 'E-posta ile Giriş Yap';
	@override String get phoneLogin => 'Telefon ile Giriş Yap';
	@override String get or => 'veya';
	@override String get noAccount => 'Hesabınız yok mu? Kaydolun';
	@override String get joinWithCode => 'Davet kodu ile katılın';
	@override String get signUp => 'Üye ol';
	@override String get signUpTitle => 'Üye Ol';
	@override String get signUpSubtitle => 'Nasıl katılmak istiyorsunuz?';
	@override String get beManager => 'Yönetici ol';
	@override String get beManagerHint => 'Bina oluşturup yönetici hesabı açın';
	@override String get joinWithInvite => 'Davet koduyla katıl';
	@override String get joinWithInviteHint => 'Yöneticinizin verdiği kod ile sakin olun';
	@override String get copyright => '© Vefa Yazılım';
	@override String get createAccount => 'Yeni Hesap Oluştur';
	@override String get name => 'Ad Soyad';
	@override String get nameHint => 'Örn: Ayşe Yılmaz';
	@override String get phoneOptional => 'Telefon (Opsiyonel)';
	@override String get phoneHintOptional => '5XX XXX XXXX';
	@override String get minLength => 'En az 6 karakter';
	@override String get hasLetter => 'En az 1 harf';
	@override String get hasUpperCase => 'En az 1 büyük harf';
	@override String get hasLowerCase => 'En az 1 küçük harf';
	@override String get hasNumber => 'En az 1 rakam';
	@override String get hasSpecialChar => 'Özel karakter (isteğe bağlı)';
	@override String get confirmPassword => 'Şifre Tekrar';
	@override String get passwordsDoNotMatch => 'Şifreler eşleşmiyor';
	@override String get emailAndPasswordRequired => 'E-posta ve şifre boş bırakılamaz';
	@override String get hasAccount => 'Zaten hesabınız var mı? Giriş yapın';
	@override String get joinApartment => 'Apartmana Katıl';
	@override String get inviteCode => 'Davet Kodu';
	@override String get inviteCodeHint => 'AP3-B12-A9F0';
	@override String get invalidInviteCodeFormat => 'Geçersiz davet kodu formatı (Örn: AP3-B12-A9F0)';
	@override String get invalidPhoneFormat => 'Geçerli bir telefon numarası giriniz (5XX XXX XX XX)';
	@override String get inviteCodeAndPasswordRequired => 'Davet kodu, ad ve şifre boş bırakılamaz';
	@override String get invalidPhoneNumber => 'Geçerli bir telefon numarası giriniz';
	@override String get areYouManager => 'Yönetici misiniz? Kaydolun';
	@override late final _Translations$features$auth$onboarding$tr onboarding = _Translations$features$auth$onboarding$tr._(_root);
}

// Path: features.apartments
class _Translations$features$apartments$tr implements Translations$features$apartments$en {
	_Translations$features$apartments$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get residentPanel => 'Sakin';
}

// Path: features.tickets
class _Translations$features$tickets$tr implements Translations$features$tickets$en {
	_Translations$features$tickets$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get myTickets => 'Taleplerim';
	@override String get newTicket => 'Yeni Talep';
	@override String get createTitle => 'Talep Oluştur';
	@override String get reportFaultTitle => 'Yeni Talep';
	@override String get myApplicationsTitle => 'Taleplerim';
	@override String get fieldTitle => 'Konu';
	@override String get fieldTitleHint => 'Kısa bir tanım girin.';
	@override String get fieldDetail => 'Detaylandırın';
	@override String get fieldDetailHint => 'Sorunu kısaca özetleyin.';
	@override String get fieldDescription => 'Açıklama';
	@override String get fieldDescriptionHint => 'Ayrıntılı açıklama yazın…';
	@override String get attachmentHint => 'Fotoğraf, video veya belge ekleyin… PNG, JPG — en fazla 5 MB.';
	@override String get attachmentComingSoon => 'Dosya ekleme yakında aktif olacak.';
	@override String get attachmentPickFailed => 'Görsel seçilemedi. Tekrar deneyin.';
	@override String get fieldCategory => 'Kategori';
	@override String get categoryComplaint => 'Şikayet';
	@override String get categoryRequest => 'Talep';
	@override String get categoryMalfunction => 'Arıza';
	@override String get categoryOther => 'Diğer';
	@override String get submit => 'Gönder';
	@override String get createSuccess => 'Talebiniz alındı';
	@override String get createFailed => 'Talep kaydedilemedi. Tekrar deneyin.';
	@override String get inappropriateContentBlocked => 'Mesajınız uygunsuz ifadeler içeriyor. Lütfen düzenleyip tekrar deneyin.';
	@override String get createServiceUnavailable => 'Talep servisi şu an hazır değil. Lütfen daha sonra tekrar deneyin.';
	@override String get emptyTitle => 'Henüz talep yok';
	@override String get emptySubtitle => 'Talebinizi buradan oluşturabilirsiniz';
	@override String get residentEmptyTitle => 'Henüz bir talebiniz yok';
	@override String get residentEmptySubtitle => 'Yönetime iletmek istediğiniz konuları buradan oluşturabilirsiniz.';
	@override String get managerNoBuildingsTitle => 'Henüz binanız yok';
	@override String get managerNoBuildingsSubtitle => 'Talepleri görmek için önce bir bina ekleyin.';
	@override String get managerSelectBuildingTitle => 'Bina seçin';
	@override String get managerSelectBuildingSubtitle => 'Talepleri görmek için bir bina seçin.';
	@override String get managerNoMatchingTicketsTitle => 'Bu kriterlere uyan talep bulunamadı';
	@override String get managerNoMatchingTicketsSubtitle => 'Filtreleri değiştirmeyi veya başka bir bina seçmeyi deneyin.';
	@override String get titleTooShort => 'Başlık en az 3 karakter olmalı';
	@override String get descriptionTooShort => 'Açıklama en az 10 karakter olmalı';
	@override String get statusOpen => 'Açık';
	@override String get statusInProgress => 'Onaylandı';
	@override String get statusResolved => 'Yapıldı';
	@override String get statusClosed => 'Reddedildi';
	@override String get statusTrackerTitle => 'TALEP DURUMU';
	@override String get statusStepWaiting => 'İnceleme bekleniyor';
	@override String get statusStepInProgress => 'Onaylandı';
	@override String get statusStepResolved => 'Yapıldı';
	@override String get statusStepClosed => 'Reddedildi';
	@override String get statusHeadlineOpen => 'Talebiniz beklemede';
	@override String get statusHeadlineInProgress => 'Talebiniz onaylandı';
	@override String get statusHeadlineResolved => 'Talebiniz yapıldı';
	@override String get statusHeadlineClosed => 'Talebiniz reddedildi';
	@override String get detailTitle => 'Talep Detayı';
	@override String get managerTitle => 'Bina Talepleri';
	@override String get statusLabel => 'Durum';
	@override String get updatesTitle => 'Güncellemeler';
	@override String get changeStatus => 'Durum değiştir';
	@override String get managerNote => 'Yönetici notu';
	@override String get addNote => 'Not ekle';
	@override String get statusUpdated => 'Durum güncellendi';
	@override String get noteAdded => 'Not eklendi';
	@override String get undo => 'Geri Al';
	@override String get actionApprove => 'Onayla';
	@override String get actionReject => 'Reddet';
	@override String get actionMarkDone => 'Yapıldı Olarak İşaretle';
	@override String get loadError => 'Talepler yüklenemedi';
	@override String get noteDisabledClosed => 'Reddedilmiş veya tamamlanmış talebe not eklenemez';
	@override String get statusClosedHint => 'Bu talep reddedildi; durum değiştirilemez.';
	@override String get apartmentRequired => 'Daire bilgisi bulunamadı. Tekrar giriş yapın.';
	@override String get managerUpdateLabel => 'Yönetici güncellemesi';
	@override String get residentUpdateLabel => 'Sizin güncellemeniz';
	@override String get managerUpdateForResident => 'Yönetimden güncelleme';
	@override String get quickReplyTemplatesTitle => 'Hızlı yanıt şablonları';
	@override String get confirmChanges => 'Onayla';
	@override String get residentInfoTitle => 'Sakin bilgileri';
	@override String get defaultResidentName => 'Daire sakini';
	@override String get apartmentNumberTag => 'Daire {number}';
	@override String get apartmentInfoMissing => 'Daire bilgisi yok';
	@override String get managerNoteOptional => 'Yönetici notu (opsiyonel)';
	@override String get templateTeamDispatched => 'Ekip yönlendirildi';
	@override String get templateTeamDispatchedText => 'Talep yerinde incelendi, teknik ekip yönlendirildi.';
	@override String get templateWaitingPart => 'Parça bekleniyor';
	@override String get templateWaitingPartText => 'Gerekli malzemelerin siparişi verildi, parça bekleniyor.';
	@override String get templateAppointmentSet => 'Randevu alındı';
	@override String get templateAppointmentSetText => 'Daire sakini ile görüşüldü, randevu ayarlandı.';
	@override String get templateResolvedCheck => 'Çözüldü / kontrol';
	@override String get templateResolvedCheckText => 'Sorun giderildi, kontrol sağlandı.';
	@override String get reportInappropriate => 'Uygunsuz içerik bildir';
	@override String get reportSuccess => 'Bildiriminiz alındı';
	@override String get reportOwnContentBlocked => 'Kendi içeriğinizi bildiremezsiniz';
	@override String get badgeReported => 'Bildirilen';
	@override String get badgeNeedsReview => 'İncelemesi gereken';
	@override String get moderationFilterAll => 'Tümü';
	@override String get moderationFilterReported => 'Bildirilen';
	@override String get moderationFilterNeedsReview => 'İncelemesi gereken';
	@override String get restrictionSheetTitle => 'Talep gönderimini kısıtla';
	@override String get restrictionSheetSubtitle => 'Sakin yeni talep oluşturamaz; geçmiş talepler görünür kalır.';
	@override String get restrictionSelectTicket => 'Gerekçe için bir talep seçin';
	@override String get restrictionTicketRequired => 'Lütfen gerekçe için bir talep seçin';
	@override String get restrictionNoTickets => 'Bu sakin için seçilebilecek talep bulunamadı.';
	@override String get restrictionNoteLabel => 'Gerekçe (sakine gösterilir)';
	@override String get restrictionNoteHint => 'Gerekçeyi kısaca yazın (en az 3 karakter)';
	@override String get restrictionReasonTooShort => 'Gerekçe en az 3 karakter olmalıdır';
	@override String get restrictionApplyAction => 'Kısıtla';
	@override String get restrictionManageAction => 'Kısıtlama';
	@override String get restrictionLiftAction => 'Kısıtlamayı kaldır';
	@override String get restrictionApplied => 'Talep gönderimi kısıtlandı';
	@override String get restrictionLifted => 'Kısıtlama kaldırıldı';
	@override String get restrictionActiveTitle => 'Aktif kısıt';
	@override String get restrictionQuotedTicket => 'Alıntılanan talep';
	@override String get restrictionManagerNote => 'Yönetici notu';
	@override String get restrictionEndsAt => 'Bitiş: {expiresAt}';
	@override String get restrictionBannerIntro => 'Yeni talep gönderiminiz geçici olarak kısıtlandı.';
	@override String get restrictionBannerBody => 'Yeni talep gönderiminiz geçici olarak kısıtlandı. Gerekçe: {reason}. Bitiş: {expiresAt}.';
	@override String get reportConfirmTitle => 'İçeriği bildir';
	@override String get reportConfirmBody => 'Bu içerik uygunsuz olarak bildirilecek ve incelemeye alınacak. Devam edilsin mi?';
	@override String get reportConfirmAction => 'Bildir';
	@override String get reportLongPressHint => 'Uygunsuz bir mesajı bildirmek için mesaja uzun basın.';
}

// Path: features.dekont
class _Translations$features$dekont$tr implements Translations$features$dekont$en {
	_Translations$features$dekont$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get makePaymentTitle => 'Ödeme Yap';
	@override String get payDebtTitle => 'Borcu Öde';
	@override String get paymentMethodTitle => 'Ödeme Yöntemi';
	@override String get paymentMethodCard => 'Kredi / Banka Kartı';
	@override String get paymentMethodEft => 'Havale / EFT';
	@override String get paymentMethodDekont => 'Dekont Yükle';
	@override String get paymentCardComingSoon => 'Kart ile ödeme yakında eklenecek.';
	@override String get uploadReceiptHint => 'Dekont yükleyin (jpg, png, webp, PDF — en fazla 10 MB).';
	@override String get myDekontsTitle => 'Dekontlarım';
	@override String get managerTitle => 'Dekont İnceleme';
	@override String get reviewAction => 'Dekont İncele';
	@override String get detailTitle => 'Dekont Detayı';
	@override String get paymentInfoTitle => 'Havale bilgileri';
	@override String get collectionNotConfigured => 'Yöneticiniz henüz tahsilat IBAN bilgisini tanımlamadı. Yine de dekont yükleyebilirsiniz.';
	@override String get ibanLabel => 'IBAN';
	@override String get accountTitleLabel => 'Alıcı Adı';
	@override String get referenceLabel => 'Havale açıklaması';
	@override String get copy => 'Kopyala';
	@override String get copied => 'Panoya kopyalandı';
	@override String get selectDue => 'Aidat seçin';
	@override String get selectDueHint => 'Ödeme yaptığınız aidatları seçin (birden fazla seçebilirsiniz)';
	@override String get selectedTotal => 'Seçili toplam: {amount}';
	@override String get recipientSection => 'Alıcı bilgileri';
	@override String get noPendingDues => 'Bekleyen aidat bulunmuyor';
	@override String get uploadSectionTitle => 'Dekont yükle';
	@override String get uploadHint => 'PDF belgesi veya fotoğraf (JPEG, PNG) (Maks. 10 MB)';
	@override String get pickFile => 'Dosya seç';
	@override String get upload => 'Dekontu yükle';
	@override String get uploadSuccess => 'Dekont yüklendi';
	@override String get uploadRecoveredExisting => 'Bu dekont zaten kayıtlı; mevcut kaydınız açıldı.';
	@override String get uploadFailed => 'Dekont yüklenemedi';
	@override String get errorUploadDuplicate => 'Bu dekontu daha önce yüklemişsiniz. Dekontlarım bölümünden kontrol edebilirsiniz.';
	@override String get errorUploadRateLimit => 'Kısa sürede çok fazla dekont yüklediniz. Lütfen bir süre bekleyin.';
	@override String get errorUploadServer => 'Dekont sunucuya kaydedilemedi. Biraz sonra tekrar deneyin.';
	@override String get errorUploadFileRequired => 'Lütfen bir dosya seçin.';
	@override String get errorPaymentInfo => 'Havale bilgileri alınamadı. Tekrar deneyin.';
	@override String get errorListLoad => 'Dekont listesi yüklenemedi. Tekrar deneyin.';
	@override String get errorDetailLoad => 'Dekont detayı yüklenemedi. Tekrar deneyin.';
	@override String get errorFileDownload => 'Dekont dosyası açılamadı. Tekrar deneyin.';
	@override String get errorReviewPaymentDone => 'Bu dekont için ödeme zaten işlenmiş.';
	@override String get errorReviewRejected => 'Reddedilmiş bir dekont tekrar onaylanamaz.';
	@override String get errorReviewNeedDue => 'Onaylamak için bir aidat seçmelisiniz.';
	@override String get errorReviewNeedAmount => 'Dekont tutarı okunamadı. Onaylamak için tutarı giriniz.';
	@override String get reviewAmountLabel => 'Onaylanacak tutar (₺)';
	@override String get reviewAmountRequiredHint => 'Bu dekonttan tutar okunamadı. Kalan borcun tamamını kapatmak istemiyorsanız tutarı elle girin.';
	@override String get reviewApplyAmount => 'Uygulanacak tutar: {amount}';
	@override String get reviewRemainingAmount => 'Onay sonrası kalan: {amount}';
	@override String get errorReviewStatus => 'Bu dekont şu an onaylanamaz veya reddedilemez. Biraz sonra tekrar deneyin.';
	@override String get errorNoFileSelected => 'Lütfen önce bir dekont dosyası seçin.';
	@override String get errorNoDueSelected => 'Lütfen en az bir aidat seçin.';
	@override String get fileTooLarge => 'Dosya en fazla 10 MB olabilir';
	@override String get fileEmpty => 'Seçilen dosya boş';
	@override String get fileNotFound => 'Dosya bulunamadı';
	@override String get invalidExtension => 'Yalnızca PDF, JPEG veya PNG yükleyebilirsiniz';
	@override String get processing => 'Dekont işleniyor…';
	@override String get viewDekonts => 'Dekontlarım';
	@override String get breakdownDetails => 'Detaylar';
	@override String get breakdownBaseDue => 'Aylık aidat';
	@override String get breakdownTotal => 'Toplam';
	@override String get emptyTitle => 'Henüz dekont yok';
	@override String get emptySubtitleResident => 'Henüz bir dekontunuz bulunmuyor. Yeni dekont eklemek için sağ üst köşedeki yükleme butonunu kullanabilirsiniz.';
	@override String get emptySubtitleManager => 'Kullanıcılar tarafından yüklenmiş herhangi bir dekont bulunmamaktadır.';
	@override String get filterAll => 'Tümü';
	@override String get filterPending => 'İncelemede';
	@override String get filterApproved => 'Onaylandı';
	@override String get filterRejected => 'Reddedildi';
	@override late final _Translations$features$dekont$resident$tr resident = _Translations$features$dekont$resident$tr._(_root);
	@override late final _Translations$features$dekont$manager$tr manager = _Translations$features$dekont$manager$tr._(_root);
	@override String get statusReceived => 'Alındı';
	@override String get statusExtracting => 'Okunuyor';
	@override String get statusExtractFailed => 'Okunamadı';
	@override String get statusParsed => 'Okundu';
	@override String get statusParseLowConfidence => 'Düşük güven';
	@override String get statusMatching => 'Eşleştiriliyor';
	@override String get statusMatched => 'Eşleşti';
	@override String get statusMatchAmbiguous => 'Belirsiz eşleşme';
	@override String get statusUnmatched => 'Eşleşmedi';
	@override String get statusPaymentApplied => 'Ödeme uygulandı';
	@override String get statusPaymentPartial => 'Kısmi ödeme';
	@override String get statusRejected => 'Reddedildi';
	@override String get statusRecipientMismatch => 'Alıcı uyuşmuyor';
	@override String get statusNeedsManagerReview => 'Yönetici incelemesi';
	@override String get reupload => 'Yeniden yükle';
	@override String get rejectionReason => 'Red nedeni';
	@override String get parsedAmount => 'Okunan tutar';
	@override String get paymentDetailsSection => 'Ödeme bilgileri';
	@override String get fileSection => 'Dosya';
	@override String get filePreview => 'Dosya önizleme';
	@override String get pdfPreviewHint => 'İki parmakla yakınlaştırıp kaydırabilirsiniz.';
	@override String get pdfPreviewUnavailable => 'PDF bu cihazda açılamadı. Aşağıdaki «Dosyayı paylaş» ile başka bir uygulamada açabilirsiniz.';
	@override String get shareFile => 'Dosyayı paylaş';
	@override String get approve => 'Onayla';
	@override String get reject => 'Reddet';
	@override String get reviewConfirmApproveTitle => 'Dekont onaylansın mı?';
	@override String get reviewConfirmApproveBody => '{amount} ödeme olarak aidata işlenecek. Bu işlem geri alınamaz.';
	@override String get reviewConfirmRejectTitle => 'Dekont reddedilsin mi?';
	@override String get reviewConfirmRejectBody => 'Sakin, dekontunun reddedildiğini görecek. Bu işlem geri alınamaz.';
	@override String get reviewNote => 'Not (opsiyonel)';
	@override String get reviewSuccess => 'İnceleme kaydedildi';
	@override String get reviewFailed => 'İnceleme kaydedilemedi';
	@override String get selectDueForApprove => 'Onay için aidat seçin';
	@override String get uploadedBy => 'Yükleyen';
	@override String get apartment => 'Daire';
	@override String get amount => 'Tutar';
	@override String get loadError => 'Dekontlar yüklenemedi';
	@override String get systemInfoTitle => 'Sistem bilgileri';
	@override String get systemInfoSubtitle => 'Dekontunuzdan okuduğumuz bilgiler aşağıdadır. Ödeme otomatik onaylanmaz; yönetici hesabını kontrol ederek onaylar.';
	@override String get systemReadLabel => 'Dekonttan okunanlar';
	@override String get systemInfoProcessing => 'Dekontunuz işleniyor. Okunan tutar, tarih ve banka bilgileri birkaç dakika içinde burada görünecek.';
	@override String get systemInfoNoData => 'Okunan bilgi';
	@override String get systemInfoNoDataHint => 'Dekonttan henüz tutar veya tarih okunamadı. Yine de yönetici onayına sunulacaktır.';
	@override String get transactionDateLabel => 'İşlem tarihi';
	@override String get bankLabel => 'Banka';
	@override String get receiverIbanLabel => 'Alıcı IBAN';
	@override String get receiverNameLabel => 'Alıcı Adı';
	@override String get referenceNumberLabel => 'Referans no';
	@override String get ibanUnreadableNotice => 'Yüklediğiniz aidat ödeme dekontunda alıcı IBAN bilgisi okunamamıştır. Bu haliyle yönetici onayına sunulacaktır.';
	@override String get ibanMismatchNotice => 'Dekonttaki alıcı IBAN, binanızın tahsilat hesabıyla eşleşmiyor. Yönetici hesabını kontrol ederek karar verecektir.';
	@override String get ibanVerifiedNotice => 'Alıcı IBAN, binanızın tahsilat hesabıyla eşleşiyor. Yine de ödeme yönetici onayı olmadan işlenmez.';
	@override String get residentPendingReviewNotice => 'Dekontunuz yönetici onayına sunuldu. Ödeme otomatik onaylanmaz; yöneticiniz hesabını kontrol ederek onaylayacaktır.';
	@override String get managerApprovalHint => 'Hesabınıza gelen tutarı kontrol ederek onaylayın. Tutar sakinin seçtiği aidatlara en eskiden başlayarak dağıtılır; eksik tutarda kalan borç açık kalır.';
	@override String get residentSelectedDues => 'Sakinin seçtiği aidatlar';
	@override String get residentSelectedDuesHint => 'Sakin dekont yüklerken bu dönemleri işaretledi. Onayda tutar bu aidatlara uygulanır.';
	@override String get managerPaymentSummary => '{resident}, {date} tarihinde {bank} aracılığıyla {amount} aidat gönderdi. Hesabınızı kontrol ederek onaylayınız.';
	@override String get residentWithApartment => '{name} (Daire {apartment})';
	@override String get apartmentOnly => 'Daire {apartment}';
	@override String get residentUnknown => 'Sakin';
	@override String get amountUnknown => 'belirtilen tutarda';
	@override String get receiptPhotoTitle => 'Dekont görüntüsü';
	@override String get receiptPhotoHint => 'Önce yukarıdaki sistem bilgilerini inceleyin. Dekont dosyasını istediğiniz zaman açabilirsiniz.';
	@override String get viewDekont => 'Dekontu görüntüle';
	@override String get bankKuveytTurk => 'Kuveyt Türk';
	@override String get bankZiraat => 'Ziraat Bankası';
	@override String get bankIsbank => 'İş Bankası';
	@override String get bankGaranti => 'Garanti BBVA';
	@override String get bankHalkbank => 'Halkbank';
	@override String get bankVakifbank => 'VakıfBank';
	@override String get bankYapiKredi => 'Yapı Kredi';
	@override String get bankAkbank => 'Akbank';
	@override String get bankQnb => 'QNB Finansbank';
	@override String get bankGeneric => 'Banka (genel)';
	@override String get bankUnknown => 'Banka bilgisi okunamadı';
	@override String get submitReceipt => 'Dekontu Gönder';
	@override String get removeFile => 'Dosyayı kaldır';
}

// Path: features.expenses
class _Translations$features$expenses$tr implements Translations$features$expenses$en {
	_Translations$features$expenses$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Giderler';
	@override String get createTitle => 'Gider Ekle';
	@override String get fieldTitle => 'Başlık';
	@override String get fieldAmount => 'Tutar (₺)';
	@override String get fieldCategory => 'Kategori';
	@override String get fieldNote => 'Not (opsiyonel)';
	@override String get submit => 'Kaydet';
	@override String get required => 'Zorunlu alan';
	@override String get amountInvalid => 'Geçerli tutar girin';
	@override String get amountFromReceiptsHint => 'Tutar makbuz veya dekont dosyasından otomatik okunur.';
	@override String get receiptRequired => 'En az bir makbuz veya dekont (PDF/fotoğraf) ekleyin';
	@override String get amountOcrPending => 'Makbuz/dekont tutarları okunuyor. Birkaç saniye sonra listede görünür.';
	@override String get amountPending => 'Tutar okunuyor…';
	@override String get total => 'Toplam';
	@override String get createSuccess => 'Gider kaydedildi';
	@override String get categoryCleaning => 'Temizlik';
	@override String get categoryElevator => 'Asansör';
	@override String get categoryElectricity => 'Elektrik';
	@override String get categoryWater => 'Su';
	@override String get categoryInsurance => 'Sigorta';
	@override String get categoryRepair => 'Onarım';
	@override String get categoryGarden => 'Bahçe';
	@override String get categoryOther => 'Diğer';
	@override String get fieldDate => 'Gider tarihi';
	@override String get fieldDateHint => 'Makbuz veya fatura üzerindeki tarih';
	@override String get fieldMonth => 'Ay';
	@override String get fieldYear => 'Yıl';
	@override String get editTitle => 'Gideri Düzenle';
	@override String get editAction => 'Düzenle';
	@override String get deleteTitle => 'Gideri sil';
	@override String get deleteAction => 'Sil';
	@override String get deleteConfirm => 'Bu gider kaydını silmek istediğinize emin misiniz?';
	@override String get deleteSuccess => 'Gider silindi';
	@override String get updateSuccess => 'Gider güncellendi';
	@override String get loadError => 'Giderler yüklenemedi';
	@override String get emptyTitle => 'Bu dönemde gider yok';
	@override String get emptySubtitle => 'Sağ üstten yeni gider ekleyebilirsiniz';
	@override String get residentTitle => 'Bina Giderleri';
	@override String get residentEmptySubtitle => 'Yönetici bu dönem için henüz gider eklemedi';
	@override String get quickActionLabel => 'Bina Giderleri';
	@override String get receiptUrlLabel => 'Makbuz bağlantısı (HTTPS)';
	@override String get receiptUrlHint => 'Opsiyonel — internetteki makbuz dosyası adresi';
	@override String get receiptUrlInvalid => 'Adres https:// ile başlamalıdır';
	@override String get receiptTitle => 'Makbuz / dekont';
	@override String get receiptHint => 'Banka dekontu (PDF) veya makbuz fotoğrafı (JPEG, PNG). Tutar otomatik okunur (Maks. 10 MB)';
	@override String get receiptAdd => 'Dosya ekle';
	@override String get receiptChange => 'Dosyayı değiştir';
	@override String get receiptRemove => 'Dosyayı kaldır';
	@override String get receiptPendingBackend => 'Makbuz daha sonra yüklenecek.';
	@override String get receiptUploadFailed => 'Dosya yüklenemedi. Gider kaydı oluşturuldu.';
	@override String get receiptPickFailed => 'Dosya seçilemedi';
	@override String get receiptStoredOnServer => 'Sunucuda kayıtlı dosya';
	@override String get detailTitle => 'Gider Detayı';
	@override String get fieldCreatedAt => 'Eklenme zamanı';
	@override String get viewReceipt => 'Dosyayı gör';
	@override String get receiptMissing => 'Makbuz veya dekont yüklenmemiş';
	@override String get targetMonthLabel => 'Aidata yansıyacağı ay';
	@override String get targetThisMonth => 'Bu ay';
	@override String get targetNextMonth => 'Sonraki ay';
	@override String get targetSpecificMonth => 'Belirli ay';
	@override String get targetPeriodSummary => '{month} {year} aidatına yansır';
	@override String get pastMonthWarning => 'Geçmiş aya gider eklendiğinde aidat tutarları güncellenir.';
	@override String get splitMonthsEnable => 'Birden fazla aya böl';
	@override String get splitMonthsHint => 'Toplam tutar seçilen aylara eşit dağıtılır';
	@override String get splitMonthsCount => 'Ay sayısı';
	@override String get splitMonthsUnit => 'ay';
	@override String get carryForwardDialogTitle => 'Ödenmiş aidatlar';
	@override String get carryForwardAuto => 'Farkı sonraki aya ekle';
	@override String get carryForwardManual => 'Manuel halledeceğim';
	@override String get amountFromReceipt => 'Fişten okunan: {amount}';
}

// Path: features.notifications
class _Translations$features$notifications$tr implements Translations$features$notifications$en {
	_Translations$features$notifications$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get markAllRead => 'Tümünü oku';
	@override String get markAllReadLong => 'Tümünü okundu işaretle';
	@override String get viewRelated => 'İlgili kayda git';
	@override String get unreadBadge => 'Yeni';
	@override String get emptyTitle => 'Bildirim yok';
	@override String get emptySubtitle => 'Yeni bildirimler burada görünecek';
	@override String get emptyUnreadTitle => 'Okunmamış bildirim yok';
	@override String get emptyUnreadSubtitle => 'Tüm bildirimleri okudunuz';
	@override String get loadError => 'Bildirimler yüklenemedi';
	@override String get filterAll => 'Tümü';
	@override String get filterUnread => 'Okunmamış';
	@override String get filterRead => 'Okundu';
	@override String get emptyReadTitle => 'Okunmuş bildirim yok';
	@override String get emptyReadSubtitle => 'Okuduğunuz bildirimler burada listelenir';
	@override String get sectionToday => 'Bugün';
	@override String get sectionYesterday => 'Dün';
	@override String get sectionThisWeek => 'Bu hafta';
	@override String get sectionEarlier => 'Daha eski';
	@override String get timeNow => 'Az önce';
	@override String get timeMinuteShort => 'dk önce';
	@override String get timeHourShort => 'saat önce';
	@override String get detailLoadError => 'Detay yüklenemedi';
	@override String get fieldStatus => 'Durum';
	@override String get fieldCategory => 'Kategori';
	@override String get fieldApartment => 'Daire';
	@override String get fieldAmount => 'Tutar';
	@override String get fieldUploadedBy => 'Yükleyen';
	@override String get fieldDescription => 'Açıklama';
	@override String get fieldManagerNote => 'Yönetici notu';
	@override String get fieldRejectionReason => 'Red nedeni';
	@override String get fieldLatestUpdate => 'Son güncelleme';
	@override String get fieldCreatedAt => 'Oluşturulma';
	@override String get fieldPeriod => 'Dönem';
	@override String get actionViewTicket => 'Talebi Görüntüle';
	@override String get actionViewDekont => 'Dekontu İncele';
	@override String get actionViewDue => 'Aidatı Gör';
	@override String get typeDueReminder => 'Aidat hatırlatma';
	@override String get typeDuePaid => 'Aidat ödendi';
	@override String get typeTicketCreated => 'Yeni talep';
	@override String get typeTicketUpdate => 'Talep güncellendi';
	@override String get typeAnnouncement => 'Duyuru';
	@override String get typeDekontReceived => 'Yeni dekont';
	@override String get typeDekontNeedsReview => 'Dekont inceleme';
	@override String get typeDekontMatched => 'Dekont eşleşti';
	@override String get typeDekontPaymentApplied => 'Dekont onaylandı';
	@override String get typeExpenseAdded => 'Yeni gider';
	@override String get typeSystem => 'Sistem';
	@override String get typeAidatPanelTeam => 'AidatPanel Ekibi';
	@override String get typeOther => 'Bildirim';
	@override late final _Translations$features$notifications$resident$tr resident = _Translations$features$notifications$resident$tr._(_root);
	@override String get allApartmentsTag => 'Tüm daireler';
	@override String get sendTitle => 'Sakinlere Duyuru';
	@override String get fieldTitle => 'Başlık';
	@override String get fieldBody => 'Mesaj';
	@override String get sendButton => 'Gönder';
	@override String get sendSuccess => 'Duyuru gönderildi';
	@override String get sendSuccessAll => 'Duyuru tüm binalara gönderildi';
	@override String get sendPartialFailed => 'Duyuru {ok}/{total} binaya gönderildi';
	@override String get sendFailed => 'Duyuru gönderilemedi';
	@override String get fieldRequired => 'Zorunlu alan';
	@override late final _Translations$features$notifications$permissionPrompt$tr permissionPrompt = _Translations$features$notifications$permissionPrompt$tr._(_root);
	@override String get titleTooLong => 'Başlık en fazla 120 karakter olabilir';
	@override String get bodyTooLong => 'Mesaj en fazla 2000 karakter olabilir';
	@override String get noBuilding => 'Önce bir bina ekleyin';
	@override String get sendAllConfirmTitle => 'Tüm binalara gönder';
	@override String get sendAllConfirmBody => 'Duyuru {count} binanın tüm sakinlerine gönderilecek. Emin misiniz?';
}

// Path: features.profile
class _Translations$features$profile$tr implements Translations$features$profile$en {
	_Translations$features$profile$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Profil Bilgileri';
	@override String get fullName => 'Ad Soyad';
	@override String get email => 'E-posta';
	@override String get phone => 'Telefon';
	@override String get role => 'Rol';
	@override String get languagePref => 'Dil tercihi';
	@override String get notProvided => 'Belirtilmemiş';
	@override String get editHint => 'Profil düzenleme yakında eklenecek.';
	@override String get sectionPersonal => 'Kişisel Bilgiler';
	@override String get sectionAccount => 'Hesap Bilgileri';
	@override String get editPhotoHint => 'Fotoğrafı değiştirmek için dokunun';
	@override String get editTitle => 'Profili Düzenle';
	@override String get phoneOptionalHint => 'Boş bırakılabilir';
	@override String get phoneRequired => 'Telefon numarası gereklidir';
	@override String get phoneOtpTitle => 'Telefon doğrulama';
	@override String get phoneOtpMessage => '{phone} numarasına gönderilen 6 haneli kodu girin.';
	@override String get phoneOtpConfirm => 'Doğrula ve kaydet';
	@override String get phoneOtpSendFailed => 'Doğrulama kodu gönderilemedi. Tekrar deneyin.';
	@override String get profileUpdated => 'Profil bilgileriniz güncellendi.';
	@override String get profileUpdateFailed => 'Profil güncellenemedi. Tekrar deneyin.';
	@override String get profileLoadFailed => 'Profil bilgileri yüklenemedi.';
	@override String get readOnlySection => 'Buradan düzenlenemez';
	@override String get contactRequired => 'En az bir iletişim kanalı (E-posta veya Telefon) kayıtlı olmalıdır.';
	@override String get securityVerificationTitle => 'Güvenlik Doğrulaması';
	@override String get securityVerificationMessage => 'E-posta veya telefon numaranızı değiştirmek için mevcut şifrenizi girmelisiniz.';
	@override String get securityVerificationMessageManager => 'E-posta veya telefon numaranızı değiştirmek için mevcut şifrenizi girmelisiniz.';
	@override String get editSheetHint => 'Yalnızca ad ve telefon güncellenir. Diğer bilgiler yukarıdaki profil ekranında görünür.';
	@override String get photoSaved => 'Profil fotoğrafı bu hesap için kaydedildi.';
	@override String get photoRemoved => 'Profil fotoğrafı kaldırıldı.';
	@override String get removePhoto => 'Profil fotoğrafını kaldır';
	@override String get avatarChooseSource => 'Fotoğraf seç';
	@override String get avatarCamera => 'Kamera';
	@override String get avatarGallery => 'Galeri';
	@override String get avatarSave => 'Kaydet';
	@override String get avatarRemove => 'Fotoğrafı Kaldır';
	@override String get avatarPhotoLoadError => 'Fotoğraf yüklenirken bir hata oluştu.';
	@override String get avatarPhotoProcessError => 'Fotoğraf işlenirken hata oluştu.';
	@override String get avatarCameraError => 'Kamera başlatılamadı.';
	@override String get avatarGalleryError => 'Galeri açılamadı.';
	@override String get avatarDecodeError => 'Görsel çözümlenemedi.';
	@override String get avatarSaveError => 'Fotoğraf kaydedilirken hata oluştu.';
	@override String get avatarUnsupportedFormat => 'Desteklenmeyen dosya türü. Lütfen JPG, PNG veya GIF seçin.';
	@override String get accountCreatedAt => 'Hesap oluşturulma: {date}';
}

// Path: features.subscription
class _Translations$features$subscription$tr implements Translations$features$subscription$en {
	_Translations$features$subscription$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Abonelik';
	@override String get statusActive => 'Aktif';
	@override String get statusExpired => 'Süresi doldu';
	@override String get statusCancelled => 'İptal edildi';
	@override String get statusTrial => 'Deneme';
	@override String get statusUnknown => 'Bilinmiyor';
	@override String get planMonthly => 'Aylık plan';
	@override String get planAnnual => 'Yıllık plan';
	@override String get planUnknown => 'Plan';
	@override String get renewsOn => 'Yenileme: {date}';
	@override String get noSubscription => 'Henüz abonelik kaydı yok.';
	@override String get backendPending => 'Satın alma yakında açılacak.';
	@override String get purchaseComingSoon => 'Satın alma yakında';
	@override String get purchaseMonthly => 'Aylık abone ol';
	@override String get purchaseAnnual => 'Yıllık abone ol';
	@override String get purchaseSuccess => 'Satın alma başarıyla tamamlandı.';
	@override String get purchaseCancelled => 'Satın alma iptal edildi.';
	@override String get purchasesUnavailable => 'Satın alma bu sürümde henüz etkin değil.';
	@override String get loadFailed => 'Abonelik bilgisi alınamadı.';
	@override String get purchaseProductNotFound => 'Abonelik ürünü bulunamadı. Daha sonra tekrar deneyin.';
	@override String get purchaseStoreError => 'Ödeme şu an yapılamıyor. Tekrar deneyin.';
	@override String get purchaseFailed => 'Satın alma tamamlanamadı. Tekrar deneyin.';
	@override String get sectionSelectPlan => 'Plan seç ve satın al';
	@override String get cycleMonthly => 'Her ay yenilenir';
	@override String get cycleAnnual => 'Her yıl yenilenir';
	@override String get featureUnlimitedUnits => 'Sınırsız daire';
	@override String get buildingUsageSummary => 'Yönetilen bina: {used}';
	@override String get buildingUsageWithLimit => 'Yönetilen bina: {used} / {limit}';
	@override String get featureDuesTracking => 'Aidat ve tahsilat tek yerde';
	@override String get featureAdvancedReports => 'Anında PDF rapor';
	@override String get featurePrioritySupport => 'Öncelikli destek hattı';
	@override String get trialActive => 'Deneme süresi aktif';
	@override String get subscriptionActive => 'Abonelik aktif';
	@override String get subscriptionCancelled => 'Abonelik iptal edildi';
	@override String get subscriptionExpired => 'Abonelik süresi doldu';
	@override String get noActiveSubscription => 'Aktif abonelik yok';
	@override String get daysLeft => '{count} gün kaldı';
	@override String get planLabel => 'PLAN';
	@override String get statusLabel => 'DURUM';
	@override String get renewalLabel => 'YENİLEME';
	@override String get planAnnualShort => 'Yıllık';
	@override String get planMonthlyShort => 'Aylık';
	@override String get priceExclVatMonth => 'KDV hariç / ay';
	@override String get priceExclVatYear => 'KDV hariç / yıl';
	@override String get savingBadge => '{amount} tasarruf';
	@override String get bestValueBadge => 'En avantajlı';
	@override String get purchaseMonthlyCta => 'Aylık aboneliği satın al';
	@override String get purchaseAnnualCta => 'Yıllık aboneliği satın al';
	@override String get kdvNote => 'Gösterilen fiyatlara KDV dahil değildir; ödeme sırasında KDV eklenir · İstediğin zaman iptal edebilirsin';
	@override String get guestUser => 'Kullanıcı';
	@override String get priceUnavailable => '—';
	@override String get loadingPlans => 'Planlar yükleniyor…';
	@override String get purchasesDisabledHint => 'Satın alma bu sürümde henüz etkin değil.';
	@override String get plan1To5 => '1-5 Bina Paketi';
	@override String get plan5To20 => '5-20 Bina Paketi';
	@override String get plan20To50 => '20-50 Bina Paketi';
	@override String get plan50Plus => '50+ Bina (Özel)';
	@override String get planBusiness => 'Business';
	@override String get comingSoon => 'Yakında';
	@override String get contactUs => 'İletişime Geçin';
	@override String get contactUsDesc => 'Özel fiyatlandırma için bizimle iletişime geçin.';
	@override String get sectionPlans => 'Paketler';
	@override String get feature1To5 => '1-5 Bina Yönetimi';
	@override String get feature5To20 => '5-20 Bina Yönetimi';
	@override String get feature20To50 => '20-50 Bina Yönetimi';
	@override String get feature50Plus => 'Sınırsız Bina Yönetimi';
	@override String get featureBasicUpTo20 => '20 binaya kadar tam kontrol';
	@override String get featureBusinessUnlimited => 'Sınırsız bina · sınırsız site';
	@override String get featureCustomSupport => 'Özel Müşteri Temsilcisi';
	@override String get buildingUsageUnlimited => 'Yönetilen bina: {used} · ∞';
	@override String get buildingUsageUnlimitedShort => '{used} / ∞';
	@override String get buildingUsageNeedSubscription => 'Yönetilen bina: {used} · Abonelik gerekli';
	@override String get noSubCannotAddBuilding => 'Abonelik olmadan mevcut verilerinizi görebilirsiniz; yeni bina eklemek için Temel veya Business planına abone olun.';
	@override String get upgradeToBusinessHint => 'Temel plan kotanız doldu. Daha fazla bina için Business planına yükseltin.';
	@override String get purchaseBusinessMonthlyCta => 'Business aylık abone ol';
	@override String get purchaseBusinessAnnualCta => 'Business yıllık abone ol';
	@override String get toggleMonthly => 'Aylık';
	@override String get toggleAnnual => 'Yıllık';
	@override String get currentPlanBadge => 'Mevcut Planınız';
	@override String get buildingProgress => 'Bina Kullanımı';
	@override String get planBasic => 'Temel';
	@override String get featureBasicBuildings => '20 binaya kadar';
	@override String get featureBasicReports => 'Temel Raporlar';
	@override String get statusUnlimited => 'Süresiz';
	@override String get compareIntro => 'Temel veya Business — toplam bina sayınıza göre seçin.';
	@override String get planBasicSubtitle => 'Küçük ve orta portföyler için';
	@override String get planBusinessSubtitle => 'Büyüyen portföyler için';
	@override String get featureSitesIncluded => 'Site ve blok yönetimi dahil';
	@override String get featureDekontOcr => 'Dekontu yükle, sistem okusun';
	@override String get featurePdfReports => 'Tek dokunuşla PDF rapor';
	@override String get priceFallbackBasicMonthly => '199,99₺';
	@override String get priceFallbackBasicAnnual => '1.999,99₺';
	@override String get priceFallbackBusinessMonthly => '399,99₺';
	@override String get priceFallbackBusinessAnnual => '3.999,99₺';
	@override String get recommendedBadge => 'Önerilen';
	@override String get ctaCurrentPlan => 'Mevcut planınız';
	@override String get ctaSubscribe => 'Abone ol';
	@override String get ctaUpgrade => 'Business’a yükselt';
	@override String get ctaAlreadyBusiness => 'Zaten Business planındasınız';
	@override String get giftBannerTitle => 'Hediye abonelik aktif';
	@override String get giftBannerBody => '{date} tarihine kadar ücretsiz kullanım. Satın alırsanız hediye süreniz korunur.';
	@override String get sourceGift => 'Hediye';
	@override String get sourceStore => 'Mağaza';
	@override String get validUntilLabel => 'Geçerli';
	@override String get annualSaveHint => 'Yıllık ödemede daha avantajlı';
	@override String get quotaNearHint => 'Bina kotanıza yaklaşıyorsunuz. Business ile sınırsız devam edin.';
}

// Path: features.reports
class _Translations$features$reports$tr implements Translations$features$reports$en {
	_Translations$features$reports$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get menuDownload => 'Rapor indir';
	@override String get sheetTitle => 'PDF rapor';
	@override String get reportTypeLabel => 'Rapor türü';
	@override String get typeMonthly => 'Aylık özet';
	@override String get typeAnnual => 'Yıllık özet';
	@override String get periodHintMonthly => '{month} {year} dönemi için rapor';
	@override String get periodHintAnnual => '{year} yılı için yıllık rapor';
	@override String get fieldMonth => 'Ay';
	@override String get fieldYear => 'Yıl';
	@override String get selectMonthTitle => 'Ay seçin';
	@override String get selectYearTitle => 'Yıl seçin';
	@override String get download => 'Raporu göster';
	@override String get downloading => 'Rapor hazırlanıyor…';
	@override String get previewTitle => 'Rapor önizleme';
	@override String get pdfPreviewHint => 'İki parmakla yakınlaştırıp kaydırabilirsiniz.';
	@override String get pdfPreviewUnavailable => 'PDF bu cihazda açılamadı. Alttaki «Raporu paylaş» ile başka bir uygulamada açabilirsiniz.';
	@override String get shareReport => 'Raporu paylaş';
	@override String get shareFailed => 'Rapor paylaşılamadı. Tekrar deneyin.';
	@override String get failed => 'Rapor oluşturulamadı. Tekrar deneyin.';
}

// Path: features.dashboard
class _Translations$features$dashboard$tr implements Translations$features$dashboard$en {
	_Translations$features$dashboard$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get allBuildings => 'Tüm Binalar';
	@override String get properties => 'Binalar';
	@override String get selectBuilding => 'Bina seç';
	@override String get searchBuildings => 'Bina adı veya adres ara';
	@override String get buildingPickerTapHint => 'Dokunarak bina arayın ve seçin';
	@override String get allBuildingsSummary => '{count} bina';
	@override String get buildingUnitsSummary => '{apartments} daire';
	@override String get collectionRate => 'Tahsilat Oranı';
	@override String get overduePayments => 'Geciken Ödeme';
	@override String get openTicketRequests => 'Açık Talep';
	@override String get monthTotalExpense => 'Bu Ay Toplam Gider';
	@override String get pendingDekonts => 'Bekleyen Dekont';
	@override String get duesCollectionStatus => 'Aidat Tahsilat Durumu';
	@override String get financeTrendTitle => 'Son 6 Ay';
	@override String get incomeExpenseComparison => 'Gelir / Gider Karşılaştırması';
	@override String get last6Months => 'Son 6 Ay';
	@override String get collectedDues => 'Toplanan Aidat';
	@override String get totalExpense => 'Toplam Gider';
	@override String get ticketStatusTitle => 'Talep Durumu';
	@override String get ticketOpen => 'Açık';
	@override String get ticketInProgress => 'Onaylandı';
	@override String get ticketResolved => 'Yapıldı';
	@override String get overdueApartments => 'Ödemesi Geciken Daireler';
	@override String get apartmentCountBadge => '{count} daire';
	@override String get legendPaid => 'Ödendi';
	@override String get legendOverdue => 'Gecikmiş';
	@override String get legendPending => 'Bekliyor';
	@override String get legendUnit => '{count} aidat';
	@override String get remind => 'Hatırlat';
	@override String get remindAll => 'Tümüne Hatırlat';
	@override String get remindSent => 'Hatırlatma gönderildi';
	@override String get remindAllSent => '{count} sakine hatırlatma gönderildi.';
	@override String get remindCooldown => 'Bu aidat için son 24 saat içinde hatırlatma gönderildi.';
	@override String get remindNoRecipient => 'Bu dairede hatırlatma gönderilecek sakin bulunamadı.';
	@override String get apartmentTitle => 'Daire {number}';
	@override String get apartmentShortLabel => 'D{number}';
	@override String get apartmentWithFloor => 'Daire {number} · {floor}. Kat';
	@override String get noOverdueApartments => 'Geciken ödeme bulunmuyor';
	@override String get noChartData => 'Henüz yeterli veri yok';
	@override String get noBuildingsEmptyMessage => 'Henüz site veya binanız yok. Yönetime başlamak için ilkini ekleyin.';
	@override String get noBuildingsEmptyCta => 'Bina Ekle';
	@override String get noBuildingsEmptyCtaSite => 'Site Ekle';
	@override String get noResidentsInviteMessage => 'Bu binadaki dairelere henüz kimse atanmamış. Sakinleri davet ederek yönetime başlayabilirsiniz.';
	@override String get noResidentsInviteCta => 'Yeni Sakin Davet Et';
	@override String get pendingInvitesCount => '{count} bekleyen davet';
	@override String get noBlocksInviteMessage => 'Bu sitede henüz bina yok. İlk bloğu ekleyerek yönetime başlayabilirsiniz.';
	@override String get noBlocksInviteCta => 'Siteye Bina Ekle';
	@override String get seeMoreOverdue => 'Daha fazlası (+{count})';
	@override String get payNow => 'Şimdi Öde';
	@override String get overduePaymentsBadge => '{count} gecikmiş ödeme';
	@override String get residentOverduePaymentsBadge => '{count} aidatınız gecikmiş';
	@override String get featuredDuePeriod => '{month} {year} aidatı';
	@override String get residentFeaturedDuePeriod => '{month} {year} aidatınız';
	@override String get noBuildingTitle => 'Şu an bir binada değilsiniz';
	@override String get noBuildingBody => 'Yöneticinizin davet kodunu veya paylaşım linkini kullanarak yeni binanıza katılabilirsiniz.';
	@override String get joinBuildingCta => 'Binaya Katıl';
	@override String get rejoinSheetTitle => 'Yeni Binaya Katıl';
	@override String get rejoinSheetSubtitle => 'Yöneticinizin verdiği davet kodunu girin';
	@override String get rejoinBuildingLabel => 'Katılacağınız yer';
	@override String get rejoinSuccess => 'Binaya başarıyla katıldınız';
	@override String get rejoinFailed => 'Binaya katılım tamamlanamadı';
	@override String get residentDebtAndPaySubtitle => 'Aidat borcunuzu buradan görüntüleyip ödeyebilirsiniz.';
	@override String get duesStatusAction => 'Aidat Durumu';
	@override String get overdueDuesBadge => '{count} gecikmiş aidat';
	@override String get dataWarningBanner => '{count} bölüm yüklenemedi. Çekerek yeniden dene.';
	@override String get sitesSection => 'Siteler';
	@override String get independentBuildingsSection => 'Bağımsız Binalar';
	@override String get sitePickerSummary => '{name} · {count} bina';
	@override String get siteScopeSummary => '{count} bina';
	@override late final _Translations$features$dashboard$activityHistory$tr activityHistory = _Translations$features$dashboard$activityHistory$tr._(_root);
}

// Path: features.dues
class _Translations$features$dues$tr implements Translations$features$dues$en {
	_Translations$features$dues$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get detailTitle => 'Aidat Detayı';
	@override String get collectPayment => 'Ödeme Al';
	@override String get collectPaymentConfirmTitle => 'Elden ödeme alınsın mı?';
	@override String get collectPaymentConfirmBody => '{apartment} — {period} aidatının kalan {amount} tutarı ödendi olarak işaretlenecek.';
	@override String get reviewDekont => 'Dekont İncele';
	@override String get paymentDetail => 'Ödeme Detayı';
	@override String get amountLabel => 'Tutar';
	@override String get periodLabel => 'Dönem';
	@override late final _Translations$features$dues$resident$tr resident = _Translations$features$dues$resident$tr._(_root);
	@override late final _Translations$features$dues$transactions$tr transactions = _Translations$features$dues$transactions$tr._(_root);
}

// Path: features.faz2
class _Translations$features$faz2$tr implements Translations$features$faz2$en {
	_Translations$features$faz2$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get sectionTitle => 'Faz 2';
	@override String get tickets => 'Talepler';
	@override String get expenses => 'Giderler';
	@override String get announcement => 'Duyuru';
}

// Path: features.welcome
class _Translations$features$welcome$tr implements Translations$features$welcome$en {
	_Translations$features$welcome$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get skip => 'Geç';
	@override String get next => 'İleri';
	@override String get start => 'Başla';
	@override String get skipSemantics => 'Tanıtımı geç';
	@override String get nextSemantics => 'Sonraki sayfa';
	@override String get startSemantics => 'Tanıtımı bitir ve devam et';
	@override String get pageSemantics => 'Tanıtım sayfası {current} / {total}';
	@override String get dotsSemantics => 'Sayfa {current} / {total}';
	@override String get page1Title => 'AidatPanel\'e Hoş Geldiniz';
	@override String get page1Body => 'Apartmanınızı veya sitenizi cebinizden yönetin. Kurulum sadece birkaç dakika sürer.';
	@override String get page2Title => 'Tek Hesap, Sınırsız Kontrol';
	@override String get page2Body => 'Tek bir binayı da yönetseniz, birden fazla bloklu bir siteyi de — hepsi aynı hesaptan, aynı ekrandan.';
	@override String get page3Title => 'Dekont Yükleyin, Gerisini Bırakın';
	@override String get page3Body => 'Sakinleriniz dekontu yükler, sistem tutarı ve tarihi otomatik okur. Siz sadece göz atıp onaylarsınız.';
	@override String get page4Title => 'Herkes Anında Haberdar Olsun';
	@override String get page4Body => 'Ödeme, duyuru ve talep güncellemeleri anlık bildirimle herkese ulaşır, kimse geride kalmaz.';
	@override String get page5Title => 'Şeffaf ve Düzenli';
	@override String get page5Body => 'Giderler kayıt altında, talepler tek ekrandan takip edilir. Herkes nerede olduğunuzu bilir.';
}

// Path: features.featureTour
class _Translations$features$featureTour$tr implements Translations$features$featureTour$en {
	_Translations$features$featureTour$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get next => 'İleri';
	@override String get skip => 'Atla';
	@override String get done => 'Tamam';
	@override String get replayTitle => 'Uygulama rehberi';
	@override String get managerSelectorTitle => 'Bina veya site seçin';
	@override String get managerSelectorBody => 'Yönettiğiniz site veya binayı buradan değiştirirsiniz. Özet ve listeler seçiminize göre güncellenir.';
	@override String get managerSummaryTitle => 'Aidat özeti';
	@override String get managerSummaryBody => 'Toplanan ve bekleyen aidat tutarlarını bu kartta görürsünüz.';
	@override String get managerQuickTitle => 'Hızlı işlemler';
	@override String get managerQuickBody => 'Aidat durumu, talepler, giderler ve duyuru için kısayollar burada.';
	@override String get managerNavTitle => 'Alt menü';
	@override String get managerNavBody => 'Ana sayfa, mülkler, aidatlar ve ayarlar sekmeleri arasında geçiş yapın.';
	@override String get managerNotifTitle => 'Bildirimler';
	@override String get managerNotifBody => 'Ödeme, talep ve duyuru bildirimlerine buradan ulaşırsınız.';
	@override String get residentSummaryTitle => 'Aidat durumunuz';
	@override String get residentSummaryBody => 'Bu ayki borcunuzu ve ödeme durumunu bu kartta görürsünüz.';
	@override String get residentQuickTitle => 'Hızlı işlemler';
	@override String get residentQuickBody => 'Aidatlarınızı ve arıza taleplerinizi buradan hızlıca açabilirsiniz.';
	@override String get residentNavTitle => 'Alt menü';
	@override String get residentNavBody => 'Ana sayfa, aidatlar, talepler ve ayarlar sekmeleri arasında geçiş yapın.';
	@override String get residentNotifTitle => 'Bildirimler';
	@override String get residentNotifBody => 'Yönetimden gelen duyuru ve ödeme bildirimlerini burada görürsünüz.';
}

// Path: features.buildings.collection
class _Translations$features$buildings$collection$tr implements Translations$features$buildings$collection$en {
	_Translations$features$buildings$collection$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get sectionTitle => 'Alıcı bilgileri';
	@override String get sectionHint => 'Sakinlerin havale yapacağı IBAN. Boş bırakılabilir; sonradan da ekleyebilirsiniz.';
	@override String get modeSaved => 'Kayıtlı IBAN';
	@override String get modeNew => 'Yeni IBAN';
	@override String get savedListTitle => 'Daha önce kullandıklarınız';
	@override String get savedListSectionLabel => 'Kayıtlı IBAN\'lar';
	@override String get pickSavedIban => 'Kayıtlı IBAN seçin';
	@override String get changeSavedIban => 'Başka IBAN seçmek için dokunun';
	@override String get searchSavedIban => 'IBAN veya alıcı adı ara';
	@override String get detailAccountHolder => 'Alıcı Adı';
	@override String get detailReference => 'Havale açıklaması';
	@override String get detailReferenceAuto => 'Havale açıklamasına daire numarası otomatik eklenir';
	@override String get detailReferenceDaireOnly => 'Havale açıklaması: Daire numarası';
	@override String get detailReferenceDaireAidat => 'Havale açıklaması: Daire no + aidat';
	@override String get detailReferenceAidat => 'Havale açıklaması: Aidat (daire no otomatik)';
	@override String get detailReferenceHavale => 'Havale açıklaması: Daire numarası ile havale';
	@override String get detailUsedInBuildings => '{count} binada kullanılıyor';
	@override String get detailUsedInSites => '{count} sitede kullanılıyor';
	@override String get detailUsedInBuildingsAndSites => '{buildingCount} bina, {siteCount} sitede kullanılıyor';
	@override String get ibanLabel => 'IBAN';
	@override String get ibanHint => 'TR33 0006 1005 1978 6457 8413 26';
	@override String get ibanInvalid => 'Geçerli bir Türkiye IBAN girin (TR + 24 rakam)';
	@override String get ibanRequiredIfOtherFilled => 'Alıcı veya açıklama girdiniz; geçerli IBAN girin';
	@override String get ibanNameLabel => 'IBAN adı';
	@override String get ibanNameHint => 'Örn: Ziraat hesabım, Kuveyt Türk IBAN\'ım';
	@override String get ibanNameLaterHint => 'IBAN\'ınıza daha sonra Ayarlar > Kayıtlı IBAN\'larım bölümünden isim verebilirsiniz.';
	@override String get accountTitleLabel => 'Alıcı Adı';
	@override String get accountTitleHint => 'Örn: Ahmet Yılmaz veya Site Yönetimi';
	@override String get referenceTemplateLabel => 'Havale açıklaması';
	@override String get referenceTemplateHint => 'Örn: Aidat Ödemesi';
	@override String get referenceTemplateHelper => 'Bu açıklama tüm sakinlerinize aynı şekilde gösterilir';
	@override String get presetsEmpty => 'Henüz kayıtlı tahsilat bilgisi yok';
	@override String get presetsLoadFailed => 'Öneriler yüklenemedi';
	@override String get presetBuildingCount => '{count} bina';
	@override String get menuEdit => 'Tahsilat / IBAN';
	@override String get editSheetTitle => 'Tahsilat bilgileri';
	@override String get saveSuccess => 'Tahsilat bilgileri kaydedildi';
	@override String get savedIbansTitle => 'Kayıtlı IBAN\'larım';
	@override String get savedIbansEmpty => 'Henüz kayıtlı IBAN yok. Bina eklerken tahsilat bilgisi tanımlayabilirsiniz.';
	@override String get savedIbansNoBuildingMatch => 'Bu sete bağlı bina veya site bulunamadı';
	@override String get savedIbansBuildingNames => 'Binalar: {names}';
	@override String get savedIbansSiteNames => 'Siteler: {names}';
	@override String get savedIbansUpdateSuccess => '{count} yer için tahsilat bilgisi güncellendi';
	@override String get savedIbansUpdateHint => 'Güncellenecek yerler: {names}';
	@override String get editSavedIbanTitle => 'IBAN düzenle';
	@override String get savedIbansOrphanHint => 'Henüz bir bina veya siteye atanmamış kayıtlı set. Değişiklik yalnızca bu listede saklanır.';
	@override String get savedIbansAddTitle => 'Yeni IBAN ekle';
	@override String get savedIbansAddHint => 'Bu bilgileri bina eklerken veya tahsilat ayarlarında kullanabilirsiniz.';
	@override String get savedIbansAddSuccess => 'IBAN kaydedildi';
	@override String get savedIbansSelectMode => 'Çoklu seç';
	@override String get savedIbansSelectedLabel => 'seçili';
	@override String get savedIbansDeleteSelected => 'Seçilenleri sil';
	@override String get savedIbansPickFirst => 'Önce silmek istediğiniz IBAN\'ları seçin';
	@override String get savedIbansDeleteTitle => 'IBAN silinsin mi?';
	@override String get savedIbansDeleteMessage => 'Bu kayıtlı IBAN listeden kaldırılacak.';
	@override String get savedIbansDeleteBulkTitle => 'Seçilen IBAN\'lar silinsin mi?';
	@override String get savedIbansDeleteBulkMessage => '{count} kayıtlı IBAN silinecek.';
	@override String get savedIbansDeleteBuildingWarning => '{count} yerin tahsilat bilgisi de temizlenecek.';
	@override String get savedIbansDeleteMultiUsageWarning => 'Bu IBAN şurada kullanılıyor: {names}. Silerseniz bunların tahsilat bilgisi boşalacak. Bu işlem geri alınamaz.';
	@override String get savedIbansDeleteSuccess => 'IBAN silindi';
	@override String get savedIbansDeleteBulkSuccess => '{count} IBAN silindi';
	@override String get ibanNotConfigured => 'Tahsilat IBAN tanımlı değil';
	@override String get ibanAlreadyExists => 'Bu IBAN numarası zaten sistemde kayıtlı. Lütfen farklı bir IBAN kontrol edip tekrar deneyiniz.';
}

// Path: features.buildings.list
class _Translations$features$buildings$list$tr implements Translations$features$buildings$list$en {
	_Translations$features$buildings$list$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get buildingCount => 'Bina';
	@override String get unitCount => 'Daire';
	@override String get overdueShort => 'Geciken';
	@override String get collectionShort => 'Tahsilat';
	@override String get sort => 'Sırala';
	@override String get sortByOverdue => 'Gecikmişe Göre';
	@override String get sortByCollectionRate => 'Tahsilat Oranına Göre';
	@override String get sortByName => 'İsme Göre';
	@override String get paidUnitsProgress => '{paid} / {total} daire ödedi';
	@override String get perUnitDues => '{amount} / daire';
	@override String get unitsOverdue => '{count} daire gecikmiş';
	@override String get unitsWaiting => '{count} daire bekliyor';
	@override String get allPaymentsComplete => 'Tüm ödemeler tamam';
	@override String get monthlyDuesShort => 'Aylık Aidat';
}

// Path: features.buildings.inviteTime
class _Translations$features$buildings$inviteTime$tr implements Translations$features$buildings$inviteTime$en {
	_Translations$features$buildings$inviteTime$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get expired => 'Süresi doldu';
	@override String get daysHours => '{days} gün {hours} saat';
	@override String get days => '{days} gün';
	@override String get hoursMinutes => '{hours} saat {minutes} dk';
	@override String get hours => '{hours} saat';
	@override String get minutes => '{minutes} dk';
}

// Path: features.buildings.inviteShare
class _Translations$features$buildings$inviteShare$tr implements Translations$features$buildings$inviteShare$en {
	_Translations$features$buildings$inviteShare$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get subject => 'AidatPanel Davet Kodu';
	@override String get header => 'AidatPanel davet kodu';
	@override String get site => 'Site: {value}';
	@override String get block => 'Blok: {value}';
	@override String get building => 'Bina: {value}';
	@override String get code => 'Kod: {value}';
	@override String get join => 'Katıl: {url}';
	@override String get expires => 'Son kullanma: {date} (7 gün geçerli)';
	@override String get footer => 'Linke dokunun veya AidatPanel uygulamasını indirip bu kodu kullanın.';
}

// Path: features.auth.onboarding
class _Translations$features$auth$onboarding$tr implements Translations$features$auth$onboarding$en {
	_Translations$features$auth$onboarding$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get stepProgress => 'Adım {current} / {total}';
	@override String get continueButton => 'Devam Et';
	@override String get goToPanel => 'Panele Git';
	@override String get secureNote => 'Bilgileriniz güvenle korunur.';
	@override String get step1Title => 'Uygulamayı kim olarak kullanacaksınız?';
	@override String get step1Subtitle => 'Devam etmek için rolünüzü seçin.';
	@override String get step1ManagerOption => 'Apartman Yöneticisiyim';
	@override String get step1ResidentOption => 'Apartman Sakiniyim';
	@override String get step1ManagerHint => 'Apartman veya site yönetiyorsanız burayı seçin.';
	@override String get step1ResidentHint => 'Apartman sakiniyim, daireme giriş yapacağım.';
	@override String get step1ReturningLogin => 'Daha önce giriş yaptım';
	@override String get step1ReturningLoginManager => 'Yönetici olarak daha önce giriş yaptım';
	@override String get step1ReturningLoginResident => 'Sakin olarak daha önce giriş yaptım';
	@override String get step1ReturningLoginHint => '{name} · {contact}';
	@override String get step1LegacyEmailLogin => 'E-posta ve şifremle girmek istiyorum';
	@override String get backButton => 'Geri';
	@override String get managerExperienceTitle => 'AidatPanel\'e hoş geldiniz';
	@override String get managerExperienceSubtitle => 'Daha önce kayıt oldunuz mu?';
	@override String get managerReturningOption => 'Daha önce kayıt olmuştum';
	@override String get managerFirstTimeOption => 'Uygulamayı ilk defa kullanacağım';
	@override String get managerNameEyebrow => 'Hesabınızı oluşturuyoruz';
	@override String get managerNameTitle => 'Sizi tanıyalım, isminiz nedir?';
	@override String get managerNameSubtitle => 'Size nasıl hitap edelim?';
	@override String get managerIdentifierTitle => 'E-posta veya telefonunuzu girin';
	@override String get managerIdentifierSubtitle => 'Giriş bilgileriniz olarak kullanılacak.';
	@override String get managerIdentifierLabel => 'E-posta veya telefon';
	@override String get managerIdentifierHint => 'ornek@mail.com veya 05321234567';
	@override String get managerIdentifierPhoneNote => 'Telefon numarasını 0 ile başlayarak 11 hane girin.';
	@override String get identifierRequired => 'E-posta veya telefon giriniz';
	@override String get phoneInvalidElevenDigits => 'Telefon numarasını 0 ile başlayarak 11 hane giriniz';
	@override String get managerLoginPasswordTitle => 'Şifrenizi girin';
	@override String get managerLoginWelcomeTitle => 'Tekrar hoş geldiniz!';
	@override String get managerLoginWelcomeNamedTitle => 'Tekrar hoş geldiniz, {name}!';
	@override String get managerLoginWelcomeSubtitle => 'Devam etmek için şifrenizi girin';
	@override String get managerRegisterPasswordTitle => 'Şifrenizi belirleyin';
	@override String get managerRegisterPasswordSubtitle => 'En az 6 karakter; harf ve rakam zorunlu, özel karakter isteğe bağlı.';
	@override String get managerCreateAccountButton => 'Hesabı Oluştur';
	@override String get managerLoginButton => 'Giriş Yap';
	@override String get forgotPasswordLink => 'Şifrenizi mi unuttunuz?';
	@override String get residentExperienceTitle => 'AidatPanel\'e hoş geldiniz';
	@override String get residentExperienceSubtitle => 'Nasıl devam etmek istersiniz?';
	@override String get residentReturningOption => 'Daha önce giriş yapmıştım';
	@override String get residentInviteOption => 'Davet kodum var';
	@override String get residentPhoneTitle => 'Telefon numaranız';
	@override String get residentPhoneSubtitle => 'Size tek kullanımlık giriş şifresi göndereceğiz.';
	@override String get residentPhoneNote => 'Ülke kodu +90 sabittir. Numaranızı (5XX) XXX XX XX şeklinde girin.';
	@override String get residentWelcomeTitle => 'Adınız nedir?';
	@override String get residentWelcomeSubtitle => 'Telefon numaranız doğrulandı. Size nasıl hitap edelim?';
	@override String get residentCompleteJoinButton => 'Panele Git';
	@override String get step2Title => 'İletişim Bilgilerinizi Giriniz';
	@override String get step2Subtitle => 'Devam etmek için telefon numaranızı veya e-posta adresinizi girin.';
	@override String get step2SubtitlePhone => 'Size doğrulama kodu göndereceğiz.';
	@override String get step2SubtitleEmail => 'E-postanıza doğrulama kodu göndereceğiz.';
	@override String get step3OtpTitle => 'Doğrulama Kodu';
	@override String get step3OtpSubtitlePhone => '{phone} numarasına gönderilen 6 haneli kodu giriniz.';
	@override String get step3OtpSubtitleEmail => '{email} adresine gönderilen 6 haneli kodu giriniz.';
	@override String get step3OtpSubtitle => '6 haneli kodu aşağıya girin.';
	@override String get step3OtpSentTo => 'Kod {phone} numarasına gönderildi.';
	@override String get step3ResendOtp => 'Kodu yeniden gönder ({time})';
	@override String get step3ResendOtpReady => 'Kodu yeniden gönder';
	@override String get step3PasswordTitle => 'Şifrenizi yazın';
	@override String get step3RegisterPasswordTitle => 'Şifrenizi belirleyin';
	@override String get step3SecureVerify => 'Güvenli doğrulama ile hesabınızı koruyoruz.';
	@override String get step3DevOtpHint => 'Test numarası kullanıyorsanız Firebase Console\'daki test şifresini girin.';
	@override String get residentOtpTitle => 'Tek kullanımlık şifreniz';
	@override String get residentOtpSubtitlePhone => '{phone} numarasına gönderilen 6 haneli tek kullanımlık şifreyi giriniz.';
	@override String get step4InviteTitle => 'Davet Kodunuzu Giriniz';
	@override String get step4InviteSubtitle => 'Yöneticinizin size verdiği kodu buraya girin.';
	@override String get step4InviteHint => 'Davet kodunuzu yönetimden veya yöneticinizden alabilirsiniz.';
	@override String get step4ManagerInviteTitle => 'Davet Kodunuzu Giriniz';
	@override String get step4ManagerInviteSubtitle => 'Yönetici hesabınızı site veya apartman yönetimine bağlamak için davet kodunuzu giriniz.';
	@override String get step4ManagerInviteInfo => 'Davet kodunuzu yönetimden veya yöneticinizden alabilirsiniz.';
	@override String get step4ManagerPrimaryLink => 'Hayır, ben yöneticiyim';
	@override String get step4ManagerPrimaryHint => 'Apartman veya siteyi siz yönetecekseniz bunu seçin.';
	@override String get step4InviteValidated => 'Davet geçerli: {label}';
	@override String get step5Title => 'Yönetici Olarak Yapabilecekleriniz';
	@override String get step5ManagerSubtitle => 'AidatPanel ile sitenizi kolayca yönetin, sakinlerinize daha iyi hizmet verin.';
	@override String get step5ResidentTitle => 'Sakin Olarak Yapabilecekleriniz';
	@override String get step5ResidentSubtitle => 'Aidat ve ödemelerinizi buradan takip edin.';
	@override String get step5ManagerAnnounceTitle => 'Duyuruları yönetin';
	@override String get step5ManagerAnnounceBody => 'Tüm sakinlere hızlıca duyuru gönderebilirsiniz.';
	@override String get step5ManagerDuesTitle => 'Aidat takibi';
	@override String get step5ManagerDuesBody => 'Tahsilatları takip edin, ödemeleri görüntüleyin.';
	@override String get step5ManagerResidentsTitle => 'Sakin yönetimi';
	@override String get step5ManagerResidentsBody => 'Sakin bilgilerini yönetin, iletişimi kolaylaştırın.';
	@override String get step5ManagerReportsTitle => 'Raporlama';
	@override String get step5ManagerReportsBody => 'Detaylı raporlar ile site finansal durumunu izleyin.';
	@override String get step5ResidentDuesTitle => 'Aidatınızı görün';
	@override String get step5ResidentDuesBody => 'Güncel borcunuzu ve geçmiş ödemelerinizi takip edin.';
	@override String get step5ResidentDekontTitle => 'Dekont yükleyin';
	@override String get step5ResidentDekontBody => 'Ödeme dekontunuzu fotoğraf veya PDF olarak gönderin.';
	@override String get step5ResidentTicketsTitle => 'Talep oluşturun';
	@override String get step5ResidentTicketsBody => 'Yönetime iletmek istediğiniz konuları kolayca bildirin.';
	@override String get step5ResidentNotifyTitle => 'Bildirim alın';
	@override String get step5ResidentNotifyBody => 'Duyuru ve aidat hatırlatmalarından haberdar olun.';
	@override String get step6ManagerTitle => 'Kurulum tamamlandı';
	@override String get step6ManagerSubtitle => 'Yönetici paneline hoş geldiniz! Artık sitenizi yönetmeye başlayabilir, sakinlerinize daha iyi hizmet sunabilirsiniz.';
	@override String get step6ResidentTitle => 'Giriş tamamlandı';
	@override String get step6ResidentSubtitle => 'Aidat ve ödemelerinizi buradan takip edebilirsiniz.';
	@override String get otpInvalid => 'Tek kullanımlık şifre yanlış. Tekrar deneyin.';
	@override String get otpExpired => 'Tek kullanımlık şifrenin süresi doldu. Yeni şifre isteyin.';
	@override String get phoneInvalid => 'Geçerli bir telefon numarası girin (5XX XXX XX XX).';
	@override String get inviteInvalid => 'Davet kodu geçersiz veya süresi dolmuş.';
	@override String get otpSendFailed => 'Tek kullanımlık şifre gönderilemedi. Tekrar deneyin.';
	@override String get phoneOtpDisabledHint => 'Telefon ile giriş yakında. Şimdilik e-posta ile devam edebilirsiniz.';
	@override String get residentLoginTitle => 'Sakin Girişi';
	@override String get residentLoginSubtitle => 'Bilgilerinizi girerek devam edin.';
	@override String get residentLoginWelcomeTitle => 'Tekrar hoş geldiniz!';
	@override String get residentLoginWelcomeNamedTitle => 'Tekrar hoş geldiniz, {name}!';
	@override String get residentLoginWelcomeSubtitle => 'Devam etmek için tek kullanımlık şifrenizi girin';
	@override String get residentSendCodeButton => 'Şifre Gönder';
	@override String get residentPhoneVerifyNote => 'Telefon numaranıza tek kullanımlık şifre gönderilecektir.';
	@override String get residentOtpSubtitle => 'Telefonunuza gelen 6 haneli tek kullanımlık şifreyi girin.';
	@override String get residentResendPrompt => 'Şifre gelmedi mi?';
	@override String get residentResendLink => 'Şifreyi yeniden gönder';
	@override String get residentResendOtp => 'Şifreyi yeniden gönder ({time})';
	@override String get residentInviteSubtitle => 'Yöneticinizden aldığınız davet kodunu girerek devam etmenizi rica ederiz.';
	@override String get residentJoinButton => 'Apartmana Katıl';
	@override String get residentInviteCodeLabel => 'Davet Kodu';
	@override String get residentInviteCodeHint => 'Örn: APB-794-11FF';
	@override String get residentNameRequired => 'Lütfen ad soyadınızı girin.';
}

// Path: features.dekont.resident
class _Translations$features$dekont$resident$tr implements Translations$features$dekont$resident$en {
	_Translations$features$dekont$resident$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get statusProcessing => 'İşleniyor';
	@override String get statusAwaitingApproval => 'Onay bekliyor';
	@override String get statusApproved => 'Onaylandı';
	@override String get statusPartiallyApproved => 'Kısmen onaylandı';
	@override String get statusRejected => 'Reddedildi';
	@override String get statusCouldNotMatch => 'Manuel inceleme gerekiyor';
	@override String get statusDetailProcessing => 'Dekontunuz inceleniyor. Tutar birkaç dakika içinde görünecek.';
	@override String get statusDetailAwaitingApproval => 'Yöneticinin onayı bekleniyor.';
	@override String get statusDetailAwaitingIbanOk => 'Alıcı bilgileri eşleşti. Yöneticinin onayı bekleniyor.';
	@override String get statusDetailAwaitingIbanIssue => 'Alıcı bilgileri net değil. Yöneticinin onayı bekleniyor.';
	@override String get statusDetailApproved => 'Ödemeniz onaylandı.';
	@override String get statusDetailPartiallyApproved => 'Ödemeniz kısmen onaylandı.';
	@override String get statusDetailRejected => 'Dekontunuz reddedildi.';
	@override String get filterAll => 'Tüm dekontlarınız';
	@override String get filterPending => 'Onay bekleyenler';
	@override String get filterApproved => 'Onaylananlar';
	@override String get filterRejected => 'Reddedilenler';
	@override String get dueOverdueHint => 'Bu aidatınız gecikmiş';
}

// Path: features.dekont.manager
class _Translations$features$dekont$manager$tr implements Translations$features$dekont$manager$en {
	_Translations$features$dekont$manager$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get statusProcessing => 'İşleniyor';
	@override String get statusAwaitingApproval => 'Onay bekliyor';
	@override String get statusApproved => 'Onaylandı';
	@override String get statusPartiallyApproved => 'Kısmen onaylandı';
	@override String get statusRejected => 'Reddedildi';
	@override String get statusDetailProcessing => 'Dekont işleniyor. Bilgiler birkaç dakika içinde görünecek.';
	@override String get statusDetailAwaitingApproval => 'Onayınız bekleniyor.';
	@override String get statusDetailAwaitingIbanOk => 'Alıcı bilgileri eşleşti. Onayınız bekleniyor.';
	@override String get statusDetailAwaitingIbanIssue => 'Alıcı bilgileri net değil. Kontrol edip karar verin.';
	@override String get statusDetailApproved => 'Ödeme onaylandı.';
	@override String get statusDetailPartiallyApproved => 'Ödeme kısmen onaylandı.';
	@override String get statusDetailRejected => 'Dekont reddedildi.';
}

// Path: features.notifications.resident
class _Translations$features$notifications$resident$tr implements Translations$features$notifications$resident$en {
	_Translations$features$notifications$resident$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get typeDueReminder => 'Aidat hatırlatmanız var';
	@override String get typeDuePaid => 'Aidatınız ödendi';
	@override String get typeTicketCreated => 'Talebiniz oluşturuldu';
	@override String get typeTicketUpdate => 'Talebiniz güncellendi';
	@override String get typeAnnouncement => 'Size duyuru geldi';
	@override String get typeDekontReceived => 'Dekontunuz alındı';
	@override String get typeDekontNeedsReview => 'Dekontunuz inceleniyor';
	@override String get typeDekontMatched => 'Dekontunuz eşleşti';
	@override String get typeDekontPaymentApplied => 'Dekontunuz onaylandı';
	@override String get typeExpenseAdded => 'Yeni gider eklendi';
	@override String get typeSystem => 'Sistem bildirimi';
	@override String get typeOther => 'Bildiriminiz';
	@override String get allApartmentsTag => 'Size duyuru';
	@override String get announcementFeedLabel => 'Yönetimden duyuru';
	@override String get announcementsEmptyTitle => 'Henüz duyuru yok';
	@override String get announcementsEmptySubtitle => 'Yönetimden gelen duyurular burada listelenir.';
}

// Path: features.notifications.permissionPrompt
class _Translations$features$notifications$permissionPrompt$tr implements Translations$features$notifications$permissionPrompt$en {
	_Translations$features$notifications$permissionPrompt$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get residentTitle => 'Bildirimlere izin verin';
	@override String get residentBody => 'Aidat hatırlatmaları, yönetim duyuruları ve dekont durumları hakkında anında bilgi almak için bildirimlere izin vermenizi öneririz.';
	@override String get managerTitle => 'Bildirimlere izin verin';
	@override String get managerBody => 'Dekont onayları, sakin talepleri ve aidat hareketleri hakkında anında bilgi almak için bildirimlere izin vermenizi öneririz.';
	@override String get allow => 'İzin Ver';
	@override String get notNow => 'Şimdi Değil';
}

// Path: features.dashboard.activityHistory
class _Translations$features$dashboard$activityHistory$tr implements Translations$features$dashboard$activityHistory$en {
	_Translations$features$dashboard$activityHistory$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Son Hareketler';
	@override String get rangeToday => 'Bugün';
	@override String get rangeThisWeek => 'Bu Hafta';
	@override String get rangeThisMonth => 'Bu Ay';
	@override String get rangeThreeMonths => '3 Ay';
	@override String get rangeSixMonths => '6 Ay';
	@override String get emptyTitle => 'Bu dönemde hareketiniz yok';
	@override String get emptySubtitle => 'Seçtiğiniz aralıkta ödeme veya duyuru görünmüyor.';
}

// Path: features.dues.resident
class _Translations$features$dues$resident$tr implements Translations$features$dues$resident$en {
	_Translations$features$dues$resident$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get paidStatus => 'Ödediniz';
	@override String get overdueStatus => 'Aidatınız gecikmiş';
	@override String get pendingStatus => 'Ödemeniz bekliyor';
	@override String get waivedStatus => 'Bu dönem muaftınız';
	@override String get overdueDetail => 'Aidatınız {days} gündür gecikmiş';
	@override String get pendingDetail => 'Son ödeme tarihi {day} {month}';
	@override String get paidLateSummary => '{date} tarihinde ödediniz · {days} gün gecikme';
	@override String get paidOnTimeSummary => '{date} tarihinde ödediniz';
	@override String get duesUpToDate => 'Aidatlarınız güncel';
	@override String get debtBannerOverdue => '{count} aidatınız gecikmiş · {amount}';
	@override String get debtBannerPending => '{count} aidatınız bekliyor · {amount}';
	@override String get paymentRecordsLabel => 'Ödeme kayıtları';
	@override String get ledgerPaidSubtitle => '{date}\'te ödendi';
	@override String get ledgerOverdueSubtitle => '{days} gündür gecikti';
	@override String get ledgerPendingSubtitle => 'Son ödeme: {date}';
	@override String get badgePaid => 'Ödendi';
	@override String get badgePending => 'Bekliyor';
	@override String get badgeOverdue => 'Gecikmiş';
	@override String get badgeWaived => 'Muaf';
}

// Path: features.dues.transactions
class _Translations$features$dues$transactions$tr implements Translations$features$dues$transactions$en {
	_Translations$features$dues$transactions$tr._(this._root);

	final TranslationsTr _root; // ignore: unused_field

	// Translations
	@override String get title => 'Aidat Durum Özeti';
	@override String get residentTitle => 'İşlem Geçmişiniz';
	@override String get emptyTitle => 'Henüz işlem yok';
	@override String get emptySubtitle => 'Dekont onayları ve manuel ödemeler burada listelenir.';
	@override String get residentEmptyTitle => 'Henüz bir işleminiz yok';
	@override String get residentEmptySubtitle => 'Yaptığınız ödemeler ve dekontlarınız burada görünür.';
	@override String get sourceReceipt => 'Dekont';
	@override String get sourceManual => 'Elden';
	@override String get statusApproved => 'Onaylı';
	@override String get statusPending => 'Beklemede';
	@override String get statusRejected => 'Reddedildi';
	@override String get unknownApartment => 'Daire bilgisi yok';
	@override String get residentPaidByManual => 'Aidatı elden ödediniz';
	@override String get residentPaidByReceipt => 'Aidatı dekontla ödediniz';
	@override String get residentDekontPending => 'Dekontunuz onay bekliyor';
	@override String get residentDekontRejected => 'Dekontunuz reddedildi';
}

/// The flat map containing all translations for locale <tr>.
/// Only for edge cases! For simple maps, use the map function of this library.
///
/// The Dart AOT compiler has issues with very large switch statements,
/// so the map is split into smaller functions (512 entries each).
extension on TranslationsTr {
	dynamic _flatMapFunction(String path) {
		return switch (path) {
			'common.logout' => 'Çıkış Yap',
			'common.cancel' => 'İptal',
			'common.confirm' => 'Onayla',
			'common.ok' => 'Tamam',
			'common.save' => 'Kaydet',
			'common.delete' => 'Sil',
			'common.edit' => 'Düzenle',
			'common.close' => 'Kapat',
			'common.showPassword' => 'Şifreyi göster',
			'common.previousMonth' => 'Önceki ay',
			'common.nextMonth' => 'Sonraki ay',
			'common.hidePassword' => 'Şifreyi gizle',
			'common.download' => 'İndir',
			'common.refresh' => 'Yenile',
			'common.yes' => 'Evet',
			'common.no' => 'Hayır',
			'common.register' => 'Kaydol',
			'common.login' => 'Giriş Yap',
			'common.join' => 'Katıl',
			'common.confirmMessage' => 'Emin misiniz?',
			'common.logoutConfirm' => 'Çıkış yapmak istediğinize emin misiniz?',
			'common.logoutSuccess' => 'Başarıyla çıkış yaptınız.',
			'common.logoutAllDevices' => 'Diğer cihazlardan çıkış',
			'common.logoutAllDevicesConfirm' => 'Diğer telefon ve tabletlerdeki oturumlar kapanır. Bu cihazda girişiniz devam eder.',
			'common.logoutAllDevicesSuccess' => 'Diğer cihazlardaki oturumlar başarıyla kapatıldı.',
			'common.logoutAllDevicesFailed' => 'İşlem tamamlanamadı. Tekrar deneyin.',
			'common.thisDevice' => 'Bu cihaz',
			'common.signedInAt' => ({required Object date}) => 'Giriş: ${date}',
			'common.removeSession' => 'Çıkar',
			'common.removeSessionConfirm' => 'Bu cihazdaki oturum kapatılacak. Devam etmek istiyor musunuz?',
			'common.removeAllOtherSessions' => 'Diğer tüm cihazlardan çık',
			'common.removeAllOtherSessionsConfirm' => 'Diğer telefon ve tabletlerdeki oturumlar kapanır. Bu cihazda girişiniz devam eder.',
			'common.sessionRemoved' => 'Oturum kapatıldı.',
			'common.noOtherSessions' => 'Başka aktif cihaz oturumu yok.',
			'common.sessionsScreenHint' => 'Hesabınıza giriş yapmış cihazları buradan görebilir ve istediğinizi kapatabilirsiniz.',
			'common.sessionExpired' => 'Bu cihazdaki oturumunuz başka bir cihazdan sonlandırıldı.',
			'common.account' => 'Hesap',
			'common.editProfile' => 'Profili Düzenle',
			'common.changePassword' => 'Şifre Değiştir',
			'common.language' => 'Dil',
			'common.theme' => 'Tema',
			'common.themeLight' => 'Açık',
			'common.themeDark' => 'Koyu',
			'common.themeSystem' => 'Sistem',
			'common.themeSheetDescription' => 'Uygulamanın görünümünü buradan değiştirebilirsiniz.',
			'common.themeLightSubtitle' => 'Light',
			'common.themeDarkSubtitle' => 'Dark',
			'common.themeSystemSubtitle' => 'System',
			'common.turkish' => 'Türkçe',
			'common.notifications' => 'Bildirimler',
			'common.info' => 'Bilgi',
			'common.privacyPolicy' => 'Gizlilik Politikası',
			'common.kvkk' => 'KVKK',
			'common.helpSupport' => 'Yardım ve Destek',
			'common.about' => 'Hakkında',
			'common.comingSoon' => 'Bu özellik yakında eklenecek',
			'common.multiLanguageComingSoon' => 'Çoklu dil desteği yakında eklenecek',
			'common.copyright' => ' 2026 AidatPanel\nTüm hakları saklıdır.',
			'common.aboutDescription' => 'Türk apartman ve site yöneticileri için aidat yönetim platformu.',
			'common.manager' => 'Yönetici',
			'common.resident' => 'Sakin',
			'common.tokenExpiryTest' => 'Token Süresi Kontrol (Test)',
			'common.tokenExpired' => 'Token süresi DOLMUŞ! Login ekranına atılıyorsunuz.',
			'common.tokenActive' => 'Token aktif! Kalan süre',
			'common.pressBackAgainToExit' => 'Çıkmak için geri tuşuna tekrar basın',
			'common.loading' => 'Yükleniyor…',
			'common.loadingBuildings' => 'Binalar yükleniyor…',
			'common.loadFailed' => 'Yüklenemedi',
			'common.unexpectedError' => 'İşlem tamamlanamadı. Tekrar deneyin.',
			'common.api.networkError' => 'İnternet bağlantınızı kontrol edip tekrar deneyin.',
			'common.api.serverError' => 'Sunucuya ulaşılamadı. Biraz sonra tekrar deneyin.',
			'common.api.validationError' => 'Girdiğiniz bilgileri kontrol edin.',
			'common.api.notFound' => 'İstenen kayıt bulunamadı.',
			'common.api.unauthorized' => 'Oturumunuz sona erdi. Tekrar giriş yapın.',
			'common.api.rateLimit' => 'Çok fazla deneme yaptınız. Lütfen kısa süre bekleyip tekrar deneyin.',
			'common.api.forbidden' => 'Bu işlem için yetkiniz yok.',
			'common.api.genericError' => 'İşlem tamamlanamadı. Tekrar deneyin.',
			'common.api.invalidCredentials' => 'E-posta, telefon veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.',
			'common.api.duplicateEmail' => 'Bu e-posta adresi zaten kayıtlı. Giriş yapmayı deneyin.',
			'common.api.duplicatePhone' => 'Bu telefon numarası zaten kayıtlı.',
			'common.api.accountNotFoundEmail' => 'Bu e-posta adresiyle kayıtlı hesap bulunamadı. Bilgilerinizi kontrol edin veya kayıt olun.',
			'common.api.accountNotFoundPhone' => 'Bu telefon numarasıyla kayıtlı hesap bulunamadı. Bilgilerinizi kontrol edin veya kayıt olun.',
			'common.api.identifierCheckFailed' => 'E-posta veya telefon doğrulanamadı. Tekrar deneyin.',
			'common.api.invalidInviteCode' => 'Davet kodu geçersiz. Kodu kontrol edip tekrar deneyin.',
			'common.api.inviteCodeUsed' => 'Bu davet kodu daha önce kullanılmış.',
			'common.api.inviteCodeExpired' => 'Davet kodunun süresi dolmuş. Yöneticinizden yeni kod isteyin.',
			'common.api.resetTokenInvalid' => 'Kod hatalı veya süresi dolmuş. Yeni kod isteyip tekrar deneyin.',
			'common.api.recordConflict' => 'Bu kayıt zaten mevcut.',
			'common.api.relatedRecordMissing' => 'İşlem için gerekli bağlı kayıt bulunamadı.',
			'common.api.buildingAccessDenied' => 'Bina bulunamadı veya bu binaya erişim yetkiniz yok.',
			'common.api.invalidIban' => 'IBAN geçersiz. TR ile başlayan 26 haneli IBAN girin.',
			'common.api.apartmentNoResident' => 'Bu dairede çıkarılacak sakin yok.',
			'common.api.ticketClosedNote' => 'Kapalı veya sonuçlanmış talebe not eklenemez.',
			'common.api.ticketClosedStatus' => 'Kapatılmış talebin durumu değiştirilemez.',
			'common.api.ticketInvalidStatus' => 'Bu durum geçişi yapılamıyor. Listeyi yenileyip tekrar deneyin.',
			'common.api.serviceUnavailable' => 'İşlem şu an yapılamıyor. Biraz sonra tekrar deneyin.',
			'common.api.fileUploadError' => 'Dosya yüklenemedi. Tekrar deneyin.',
			'common.api.fileContentMismatch' => 'Dosya türü ile içerik uyuşmuyor. Başka bir dosya seçin.',
			'common.api.invalidPdf' => 'PDF dosyası okunamadı veya bozuk. Başka bir dosya deneyin.',
			'common.api.notificationNotFound' => 'Bildirim bulunamadı.',
			'common.api.invalidCursor' => 'Liste yenilenemedi. Sayfayı yenileyip tekrar deneyin.',
			'common.api.expenseNotFound' => 'Gider kaydı bulunamadı.',
			'common.api.dueNotFound' => 'Aidat kaydı bulunamadı.',
			'common.api.dekontNotFound' => 'Dekont bulunamadı.',
			'common.api.noApartmentForPayment' => 'Ödeme bilgisi için önce bir daireye atanmanız gerekir.',
			'common.api.alreadyLinkedToApartment' => 'Zaten bir daireye bağlısınız.',
			'common.api.apartmentAlreadyOccupied' => 'Bu dairede zaten bir sakin kayıtlı.',
			'common.rateLimitHint' => 'Sunucu şu an yoğun görünüyor. Kısa süre sonra yeniden denenecek.',
			'common.tryAgain' => 'Tekrar Dene',
			'common.documentPreview.title' => 'Belge görüntüle',
			'common.documentPreview.share' => 'Paylaş',
			'common.documentPreview.pdfUnavailable' => 'PDF bu cihazda açılamadı. Paylaş ile başka bir uygulamada açabilirsiniz.',
			'common.documentPreview.pinchHint' => 'İki parmakla yakınlaştırıp kaydırın',
			'common.filePick.sourceTitle' => 'Dosya seçin',
			'common.filePick.gallery' => 'Galeriden fotoğraf',
			'common.filePick.camera' => 'Kamera ile çek',
			'common.filePick.pdf' => 'PDF dosyası',
			'common.home' => 'Ana Sayfa',
			'common.buildings' => 'Binalar',
			'common.dues' => 'Aidatlar',
			'common.settings' => 'Ayarlar',
			'common.user' => 'Kullanıcı',
			'common.welcome' => 'Hoş Geldiniz',
			'common.welcomeBack' => 'Tekrar Hoş Geldiniz',
			'common.managedBuildings' => 'Yönetilen Binalar',
			'common.issues' => 'Talepler',
			'common.issuesTab' => 'Talepler Sekmesi',
			'common.apartment' => 'Daire',
			'common.addBuilding' => 'Bina Ekle',
			'common.inviteCode' => 'Davet Kodu',
			'common.myBuildings' => 'Binalarım',
			'common.apartments' => 'Daireler',
			'common.collection' => 'Tahsilat',
			'common.duesTab' => 'Aidatlar Sekmesi',
			'common.totalApartments' => 'Toplam Daire',
			'common.occupiedApartments' => 'Dolu Daire',
			'common.duesCollection' => 'Aidat Tahsilatı',
			'common.totalDues' => 'Toplam Aidat',
			'common.recentTransactions' => 'Son İşlemler',
			'common.recentMovements' => 'Son Hareketler',
			'common.seeAll' => 'Tümünü Gör',
			'common.payDue' => 'Aidat Öde',
			'common.noCurrentDebt' => 'Güncel borcunuz bulunmuyor ✓',
			'common.announcements' => 'Duyurular',
			'common.paid' => 'Ödendi',
			'common.pending' => 'Beklemede',
			'common.overdue' => 'Gecikmiş',
			'common.balance' => 'Bakiye',
			'common.amountDue' => 'Ödenmesi Gereken',
			'common.lastPayment' => 'Son Ödeme',
			'common.makePayment' => 'Ödeme Yap',
			'common.bills' => 'Faturalar',
			'common.support' => 'Destek',
			'common.quickActions' => 'Hızlı İşlemler',
			'common.myApplications' => 'Başvurularım',
			'common.myAnnouncements' => 'Duyurularım',
			'common.debtAndPay' => 'Borç ve Öde',
			'common.duesStatus' => 'Aidat Durumu',
			'common.accountSummary' => 'Hesap Özeti',
			'common.accountSummarySubtitle' => 'Dönem özetini ve detay',
			'common.myReceiptsSubtitle' => 'Ödeme dekontlarınız',
			'common.myPaymentRequestSubtitle' => 'Ödeme talebi oluşturun',
			'common.mySettings' => 'Ayarlarım',
			'common.myReceipts' => 'Dekontlarım',
			'common.myPaymentRequest' => 'Ödeme Talebi',
			'common.duesHistory' => 'Geçmişler',
			'common.addRequest' => 'Talep Oluştur',
			'common.payDebt' => 'Borcu Öde',
			'common.tabAll' => 'Tümü',
			'common.tabFaults' => 'Arızalar',
			'common.tabRequests' => 'Talepler',
			'common.apartmentNo' => 'Daire No',
			'common.fullName' => 'Ad Soyad',
			'common.debtAmount' => 'Borç',
			'common.lastDueDate' => 'Son Ödeme Tarihi',
			'common.residentName' => 'Sakin Adı',
			'common.addBuildingNew' => 'Yeni Bina Ekle',
			'common.basicInfo' => 'Temel Bilgiler',
			'common.buildingName' => 'Bina Adı',
			'common.buildingNameHint' => 'Örn: Güneş Apartmanı',
			'common.location' => 'Konum',
			'common.streetAddress' => 'Sokak / Cadde Adresi',
			'common.streetAddressHint' => 'Örn: Bağdat Cad. No: 123',
			'common.details' => 'Detaylar',
			'common.floorCount' => 'Kat Sayısı',
			'common.floorCountHint' => '1 ile 200 arası',
			'common.apartmentsPerFloor' => 'Kattaki Daire',
			'common.apartmentsPerFloorHint' => '1 ile 50 arası',
			'common.floorRangeError' => 'Kat sayısı 1 ile 200 arasında olmalı',
			'common.apartmentsPerFloorRangeError' => 'Kat başına daire 1 ile 50 arasında olmalı',
			'common.buildingAddFailed' => 'Bina eklenemedi. Tekrar deneyin.',
			'common.monthlyDues' => 'Aylık Aidat',
			'common.monthlyDuesLabel' => 'Aylık Aidat (₺)',
			'common.monthlyDuesHint' => 'Örn: 1000',
			'common.createBuilding' => 'Bina Oluştur',
			'common.cancelBtn' => 'Vazgeç',
			'common.cityRequired' => 'Şehir *',
			'common.selectCity' => 'Şehir seçin',
			'common.districtRequired' => 'İlçe *',
			'common.selectDistrict' => 'İlçe seçin',
			'common.selectCityFirst' => 'Önce şehir seçin',
			'common.selectCityTitle' => 'Şehir Seçin',
			'common.selectDistrictTitle' => 'İlçe Seçin',
			'common.neighborhoodRequired' => 'Mahalle *',
			'common.selectNeighborhood' => 'Mahalle seçin',
			'common.selectNeighborhoodTitle' => 'Mahalle Seçin',
			'common.selectDistrictFirst' => 'Önce ilçe seçin',
			'common.wizardNext' => 'İleri',
			'common.wizardBack' => 'Geri',
			'common.wizardMore' => 'Daha Fazla',
			'common.wizardEnterNumber' => 'Sayı girin',
			'common.wizardBackToGrid' => 'Listeye dön',
			'common.wizardNumberRangeError' => 'Sayı {min} ile {max} arasında olmalı',
			'common.wizardLocationLoadFailed' => 'İl ve ilçe listesi yüklenemedi. Tekrar deneyin.',
			'common.wizardNeighborhoodLoadFailed' => 'Mahalle listesi yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.',
			'common.wizardStepBuildingName' => 'Bina Adı',
			'common.wizardStepSiteName' => 'Site Adı',
			'common.wizardStepBlockInfo' => 'Blok',
			'common.wizardStepLocation' => 'İl / İlçe',
			'common.wizardStepNeighborhoodAddress' => 'Mahalle',
			'common.wizardStepFloors' => 'Kat',
			'common.wizardStepApartments' => 'Daire',
			'common.wizardStepDues' => 'Aidat',
			'common.wizardStepRecipient' => 'Alıcı',
			'common.wizardStepSiteOverrides' => 'Ayarlar',
			'common.wizardPickFloorCount' => 'Kat sayısını seçin',
			'common.wizardPickApartmentCount' => 'Kattaki daire sayısını seçin',
			'common.search' => 'Ara...',
			'common.noResults' => 'Sonuç bulunamadı',
			'common.fieldRequired' => 'boş bırakılamaz',
			'common.fillRequiredFields' => 'Lütfen zorunlu alanları doldurun',
			'common.selectCityAndDistrict' => 'Şehir ve ilçe seçmelisiniz',
			'common.floorApartmentMustBePositive' => 'Kat sayısı ve daire sayısı 0\'dan büyük olmalı',
			'common.buildingAddedSuccess' => 'Bina başarıyla eklendi',
			'common.createInviteCode' => 'Davet Kodu Oluştur',
			'common.whichBuildingForCode' => 'Hangi binadan kod üretilecek?',
			'common.whichSiteForCode' => 'Hangi siteden kod üretilecek?',
			'common.inviteStandaloneBuildings' => 'Tekil binalar',
			'common.whichApartmentForCode' => 'Hangi daire için kod üretilecek?',
			'common.noApartmentsInBuilding' => 'Bu binaya henüz daire eklenmemiş',
			'common.activeCodeBadge' => 'Aktif Kod',
			'common.occupiedBadge' => 'Dolu',
			'common.emptyBadge' => 'Boş',
			'common.activeCodePrefix' => 'Aktif kod',
			'common.residentPrefix' => 'Sakin',
			'common.emptyApartment' => 'Boş daire',
			'common.pendingInviteStatus' => 'Davet bekliyor',
			'common.viewInvite' => 'Daveti Gör',
			'common.codeRevoked' => 'Kod iptal edildi',
			'common.codeCopied' => 'Kod kopyalandı',
			'common.clipboardCopied' => 'Mesaj panoya kopyalandı',
			'common.expiresAtPrefix' => 'Son kullanma',
			'common.remainingPrefix' => 'Kalan',
			'common.buildingDetail' => 'Bina Detayı',
			'common.residents' => 'Sakinler',
			'common.apartmentsBadge' => 'Daire',
			'common.emptyApartmentText' => 'Boş Daire',
			'common.emptyApartmentAwaitingResident' => 'Bu daireye henüz sakin atanmadı',
			'common.inviteResident' => 'Davet Et',
			'common.vacantBadge' => 'Boş',
			'common.phoneNotShared' => 'Telefon paylaşılmadı',
			'common.residentDetailsLink' => 'Detayları Gör',
			'common.duesPaidStatus' => 'Aidat Ödendi',
			'common.duesPendingStatus' => 'Aidat Bekliyor',
			'common.duesOverdueStatus' => 'Aidat Gecikmiş',
			'common.noResidentInApartment' => 'Sakin atanmadı',
			'common.residentDetailsSheetTitle' => 'Sakin bilgileri',
			'common.apartmentDetailsSheetTitle' => 'Daire bilgileri',
			'common.noResidentAssigned' => 'Sakin atanmamış',
			'common.noApartmentsYet' => 'Henüz daire eklenmemiş',
			'common.paidStatus' => 'Ödendi',
			'common.pendingStatus' => 'Bekliyor',
			'common.overdueStatus' => 'Gecikmiş',
			'common.waivedStatus' => 'Muaf',
			'common.all' => 'Tümü',
			'common.status' => 'Durum',
			'common.month' => 'Ay',
			'common.dayLabel' => 'Gün',
			'common.pickDate' => 'Tarih seçin',
			'common.monthJanuary' => 'Ocak',
			'common.monthFebruary' => 'Şubat',
			'common.monthMarch' => 'Mart',
			'common.monthApril' => 'Nisan',
			'common.monthMay' => 'Mayıs',
			'common.monthJune' => 'Haziran',
			'common.monthJuly' => 'Temmuz',
			'common.monthAugust' => 'Ağustos',
			'common.monthSeptember' => 'Eylül',
			'common.monthOctober' => 'Ekim',
			'common.monthNovember' => 'Kasım',
			'common.monthDecember' => 'Aralık',
			'common.allMonths' => 'Tüm aylar',
			'common.year' => 'Yıl',
			'common.allYears' => 'Tüm yıllar',
			'common.note' => 'Not',
			'common.myDuesHistory' => 'Aidat Geçmişim',
			'common.currentPeriodDue' => 'Güncel aidat',
			'common.myPastDues' => 'Geçmiş aidatlarım',
			'common.buildingDues' => 'Bina Aidatları',
			'common.noDuesYet' => 'Henüz aidat kaydı yok',
			'common.residentNoDuesYet' => 'Size atanmış bir aidat kaydı yok',
			'common.duesUpdated' => 'Aidat durumu güncellendi',
			'common.amount' => 'Tutar',
			'common.updateDueAmount' => 'Aidat Tutarını Güncelle',
			'common.dueSettings' => 'Aidat Ayarları',
			'common.dueLatePaymentBadge' => '{days} gün geç',
			'common.viewPaymentHistory' => 'Ödeme Geçmişini Gör',
			'common.paymentHistoryTitle' => 'Ödeme Geçmişi',
			'common.dueAmountUpdated' => 'Aidat tutarı güncellendi',
			'common.dueAmountUpdateFailed' => 'Aidat tutarı güncellenemedi',
			'common.dueDay' => 'Aidat Günü (1-28)',
			'common.selectDueDay' => 'Gün seçin',
			'common.affectCurrentDues' => 'Bekleyen aidatlara da uygula',
			'common.affectCurrentDuesHint' => 'Açık aidatların (bekleyen ve gecikmiş) tutarı ve vade günü yeni değerlere göre güncellenir. Vade henüz gelmemişse gecikmiş durum kalkar.',
			'common.dueUpdateNeedAmountOrDay' => 'Güncellemek için tutar girin veya aidat günü seçin.',
			'common.dueUpdateNeedStoredAmount' => 'Bu bina için kayıtlı tutar yok. Aidat gününü güncellemek için önce tutar yazın.',
			'common.dueAmountInvalidPositive' => 'Geçerli bir tutar yazın.',
			'common.dueDayOutOfRange' => 'Aidat günü 1 ile 28 arasında olmalıdır.',
			'common.update' => 'Güncelle',
			'common.filter' => 'Filtrele',
			'common.apply' => 'Uygula',
			'common.overdueDays' => 'gün gecikmiş',
			'common.dueMetaOverdueDelay' => '{days} gün gecikti',
			'common.dueStatusOverdueWithDays' => '{days} gün gecikti',
			'common.duePaidSummaryLate' => '{date} - {days} gün gecikti',
			'common.dueMetaPendingDueDate' => 'son ödeme {day} {month}',
			'common.payShort' => 'Öde',
			'common.dekontShort' => 'Dekont',
			'common.monthChipLabel' => 'AY',
			'common.yearChipLabel' => 'YIL',
			'common.dueDateLabel' => 'Son ödeme',
			'common.perMonth' => '/ ay',
			'common.floorLabel' => 'KAT',
			'common.apartmentLabel' => 'DAİRE',
			'common.turkishLanguage' => 'Türkçe',
			'common.englishLanguage' => 'English',
			'common.turkishLanguageSubtitle' => 'Turkish',
			'common.englishLanguageSubtitle' => 'İngilizce',
			'common.stepSite' => 'Site',
			'common.stepBuilding' => 'Bina',
			'common.stepApartment' => 'Daire',
			'common.stepCode' => 'Kod',
			'common.editBuilding' => 'Binayı Düzenle',
			'common.deleteBuilding' => 'Binayı Sil',
			'common.buildingUpdated' => 'Bina güncellendi',
			'common.buildingDeleted' => 'Bina silindi',
			'common.buildingUpdateFailed' => 'Bina güncellenemedi',
			'common.buildingDeleteFailed' => 'Bina silinemedi',
			'common.buildingDeleteFailedFK' => 'Bu binayı silemezsiniz: daire, sakin veya aidat kayıtları var.',
			'common.deleteBuildingHeader' => 'Bu işlem geri alınamaz.',
			'common.deleteBuildingTypeHint' => 'Onaylamak için aşağıya bina adını aynen yazın:',
			'common.deleteBuildingTypeFieldLabel' => 'Bina adı',
			'common.buildingNameMismatch' => 'Yazdığınız metin bina adıyla aynı değil.',
			'common.deleteSite' => 'Siteyi Sil',
			'common.siteDeleted' => 'Site silindi',
			'common.siteDeleteFailed' => 'Site silinemedi',
			'common.deleteSiteHeader' => 'Bu işlem geri alınamaz. Site altındaki bloklar da etkilenir.',
			'common.deleteSiteTypeHint' => 'Onaylamak için aşağıya site adını aynen yazın:',
			'common.deleteSiteTypeFieldLabel' => 'Site adı',
			'common.siteNameMismatch' => 'Yazdığınız metin site adıyla aynı değil.',
			'common.editApartment' => 'Daireyi Düzenle',
			'common.deleteApartment' => 'Daireyi Sil',
			'common.addApartment' => 'Daire Ekle',
			'common.apartmentUpdated' => 'Daire güncellendi',
			'common.apartmentCreated' => 'Daire eklendi',
			'common.apartmentDeleted' => 'Daire silindi',
			'common.apartmentUpdateFailed' => 'Daire güncellenemedi',
			'common.apartmentDeleteFailed' => 'Daire silinemedi',
			'common.apartmentDeleteFailedFK' => 'Bu daireyi silemezsiniz: sakin veya aidat kayıtları var.',
			'common.deleteApartmentConfirm' => 'Daireyi silmek istediğinize emin misiniz?',
			'common.apartmentNumberLabel' => 'Daire No (örn. 5)',
			'common.floorLabel2' => 'Kat (opsiyonel)',
			'common.floorOptional' => 'Kat (-5 ile 200 arası)',
			'common.buildingNameField' => 'Bina adı',
			'common.buildingAddressField' => 'Adres',
			'common.buildingCityField' => 'Şehir',
			'common.monthlyDuesPerApartment' => 'Aylık aidat / daire',
			'common.remove' => 'Çıkar',
			'common.removeResident' => 'Sakini Çıkar',
			'common.removeResidentConfirm' => 'Bu sakini daireden çıkarmak istediğinize emin misiniz?',
			'common.removeResidentNote' => 'Sakinin hesabı silinmez, sadece bu daireden bağlantısı kopar. Geçmiş aidat kayıtları korunur. Sakin başka bir daireye davet kodu ile tekrar katılabilir.',
			'common.residentRemoved' => 'Sakin daireden çıkarıldı',
			'common.residentRemoveFailed' => 'Sakin çıkarılamadı',
			'common.residentRemoveForbidden' => 'Bu işlem için yetkiniz yok. Yalnızca binanın yöneticisi sakin çıkarabilir.',
			'common.residentRemoveNotFound' => 'Bu dairede çıkarılacak sakin bulunamadı.',
			'common.multiSelectResidents' => 'Çoklu seç',
			'common.multiSelectTapHint' => 'Seçmek için karta dokunun',
			'common.selectTriggerShort' => 'Seç',
			'common.selectedCountLabel' => 'seçili',
			'common.selectionRemoveHint' => 'Çıkarmak istediğiniz sakinleri seçin',
			'common.selectionDeleteIbanHint' => 'Silmek istediğiniz IBAN\'ları seçin',
			'common.removeSelectedResidents' => 'Seçilenleri çıkar',
			'common.removeSelectedResidentsTitle' => 'Seçilen sakinleri çıkar',
			'common.removeSelectedResidentsMessage' => 'Aşağıda listelenen dairelerde oturan sakinler daireden çıkarılır. Hesapları silinmez; yalnızca bu binadaki bağlantıları kalkar. Geçmiş aidat kayıtları korunur.',
			'common.removeSelectedResidentsAffectedListTitle' => 'Etkilenecek daireler',
			'common.removeSelectedResidentsListUnavailable' => 'Daire listesi şu an gösterilemiyor. Seçilen daire sayısı aşağıda; onaylarsanız işlem yine de uygulanır.',
			'common.pickResidentsFirst' => 'Önce listeden en az bir dolu daire seçin',
			'common.noResidentsToRemoveInBuilding' => 'Bu binada çıkarılacak sakin bulunmuyor.',
			'common.removeSelectedProgress' => 'İşlem yapılıyor…',
			'common.removeSelectedSuccess' => 'Seçilen sakinler dairelerden çıkarıldı',
			'common.removeSelectedFailed' => 'Seçilenleri çıkarma tamamlanamadı',
			'common.currentPassword' => 'Mevcut Şifre',
			'common.newPassword' => 'Yeni Şifre',
			'common.newPasswordConfirm' => 'Yeni Şifre (Tekrar)',
			'common.currentPasswordRequired' => 'Mevcut şifrenizi girin',
			'common.passwordsMustDiffer' => 'Yeni şifre eski şifre ile aynı olamaz',
			'common.changePasswordTitle' => 'Şifre Değiştir',
			'common.changePasswordSubtitle' => 'Güvenliğiniz için şifrenizi düzenli olarak değiştirin.',
			'common.changePasswordSuccess' => 'Şifreniz başarıyla değiştirildi.',
			'common.changePasswordFailed' => 'Şifre değiştirilemedi. Tekrar deneyin.',
			'common.changePasswordWrongCurrent' => 'Mevcut şifre hatalı.',
			'common.languageSheetDescription' => 'Uygulama dilini buradan değiştirebilirsiniz.',
			'common.friendlyError.networkTitle' => 'İnternet bağlantısı yok',
			'common.friendlyError.networkMessage' => 'Telefonunuzun internete bağlı olduğundan emin olup tekrar deneyin.',
			'common.friendlyError.unauthorizedTitle' => 'Oturum sona erdi',
			'common.friendlyError.unauthorizedMessage' => 'Lütfen uygulamayı kapatıp tekrar giriş yapın.',
			'common.friendlyError.serverTitle' => 'Sunucuya ulaşılamıyor',
			'common.friendlyError.serverMessage' => 'Biraz sonra tekrar deneyebilir misiniz?',
			'common.friendlyError.genericTitle' => 'Bu sayfa açılamadı',
			'common.friendlyError.genericMessage' => 'Lütfen uygulamayı kapatıp tekrar açın.',
			'common.friendlyError.debugOnlyLabel' => 'Sadece geliştirici görür (debug):',
			'common.newPasswordHint' => 'En az 6 karakter; harf ve rakam. Özel karakter isteğe bağlı',
			'common.passwordStrengthUnspecified' => 'Belirtilmemiş',
			'common.passwordStrengthWeak' => 'Zayıf',
			'common.passwordStrengthMedium' => 'Orta',
			'common.passwordStrengthStrong' => 'Güçlü',
			'common.passwordStrengthLabel' => 'Yeni şifre güvenlik seviyesi: {level}',
			'common.deleteAccount' => 'Hesabımı Kapat',
			'common.deleteAccountTitle' => 'Hesabınızı kapatmak istiyor musunuz?',
			'common.deleteAccountWarning' => 'Bu işlem geri alınamaz. Kişisel bilgileriniz silinir, ancak yasal nedenlerle bazı kayıtlar (aidat geçmişi gibi) anonim olarak saklanır.',
			'common.deleteAccountTypeHint' => 'Onaylamak için aşağıya "HESABIMI KAPAT" yazın:',
			'common.deleteAccountTypePhrase' => 'HESABIMI KAPAT',
			'common.deleteAccountTypeMismatch' => 'Yazdığınız metin eşleşmiyor.',
			'common.deleteAccountConfirmButton' => 'Hesabımı Kapat',
			'common.deleteAccountSuccess' => 'Hesabınız başarıyla kapatıldı.',
			'common.deleteAccountFailed' => 'Hesap kapatılamadı. Tekrar deneyin.',
			'common.deleteAccountFailedManager' => 'Önce yönettiğiniz binaları silmeniz veya başka bir yöneticiye devretmeniz gerekiyor.',
			'common.dangerZone' => 'Tehlikeli Bölge',
			'common.forgotPassword' => 'Şifremi Unuttum',
			'common.forgotPasswordTitle' => 'Şifremi Unuttum',
			'common.forgotPasswordSubtitle' => 'Kayıtlı e-posta veya telefonunuzu girin; sıfırlama kodunu size gönderelim.',
			'common.forgotPasswordSuccess' => 'Kod başarıyla gönderildi.',
			'common.forgotPasswordSuccessEmail' => 'Kod e-postanıza başarıyla gönderildi.',
			'common.forgotPasswordSuccessSms' => 'Kod SMS ile başarıyla gönderildi.',
			'common.forgotPasswordSmsFallback' => 'Kod gelmedi mi? SMS ile gönder',
			'common.forgotPasswordSmsFallbackSuccess' => 'Kod SMS ile başarıyla gönderildi.',
			'common.sendResetCode' => 'Kodu Gönder',
			'common.iHaveACode' => 'Zaten kodum var',
			'common.resetPasswordTitle' => 'Yeni Şifre Belirle',
			'common.resetPasswordSubtitle' => 'Size gelen 6 karakterlik kodu ve yeni şifrenizi girin.',
			'common.resetPasswordSubtitleEmail' => 'E-postanıza gelen 6 karakterlik kodu ve yeni şifrenizi girin.',
			'common.resetPasswordSubtitleSms' => 'SMS ile gelen 6 karakterlik kodu ve yeni şifrenizi girin.',
			'common.resetCode' => 'Sıfırlama Kodu',
			'common.resetCodeHint' => 'ABC123',
			'common.resetCodeRequired' => 'Sıfırlama kodu gerekli',
			'common.resetCodeInvalid' => 'Kod 6 karakter olmalı',
			'common.resetPasswordSuccess' => 'Şifreniz başarıyla sıfırlandı.',
			'common.resetPasswordFailed' => 'Şifre sıfırlanamadı. Kod hatalı veya süresi dolmuş olabilir.',
			'common.resetPasswordSubmit' => 'Şifreyi Sıfırla',
			'common.backToLogin' => 'Giriş ekranına dön',
			'common.select' => 'Seç',
			'common.kNew' => 'Yeni',
			'common.errorKeys.authLoginFailed' => 'Giriş sırasında bir sorun oluştu. Tekrar deneyin.',
			'common.errorKeys.authRegisterFailed' => 'Kayıt sırasında bir sorun oluştu. Tekrar deneyin.',
			'common.errorKeys.authJoinFailed' => 'Katılım sırasında bir sorun oluştu. Tekrar deneyin.',
			'common.errorKeys.authLogoutAllDevicesFailed' => 'Diğer cihazlardan çıkış yapılamadı. Tekrar deneyin.',
			'common.errorKeys.authForgotPasswordRequestFailed' => 'İstek gönderilemedi. Tekrar deneyin.',
			'common.errorKeys.authResetPasswordFailed' => 'Şifre sıfırlanamadı. Tekrar deneyin.',
			'common.errorKeys.dashboardSummaryFetchFailed' => 'Özet yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.dashboardCollectionFetchFailed' => 'Tahsilat özeti alınamadı. Tekrar deneyin.',
			'common.errorKeys.buildingFetchFailed' => 'Binalar yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.collectionPresetsFetchFailed' => 'Tahsilat önerileri yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.buildingCreateFailed' => 'Bina eklenemedi. Tekrar deneyin.',
			'common.errorKeys.buildingUpdateFailed' => 'Bina güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.buildingCollectionUpdateFailed' => 'Tahsilat bilgileri güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.collectionPresetNotFound' => 'Güncellenecek veya silinecek IBAN kaydı bulunamadı.',
			'common.errorKeys.collectionPresetSaveFailed' => 'IBAN kaydedilemedi. Tekrar deneyin.',
			'common.errorKeys.collectionPresetDeleteFailed' => 'IBAN silinemedi. Tekrar deneyin.',
			'common.errorKeys.buildingDeleteFailed' => 'Bina silinemedi. Tekrar deneyin.',
			'common.errorKeys.inviteCodeCreateFailed' => 'Davet kodu oluşturulamadı. Tekrar deneyin.',
			'common.errorKeys.apartmentsFetchFailed' => 'Daireler yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.apartmentCreateFailed' => 'Daire eklenemedi. Tekrar deneyin.',
			'common.errorKeys.apartmentUpdateFailed' => 'Daire güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.apartmentDeleteFailed' => 'Daire silinemedi. Tekrar deneyin.',
			'common.errorKeys.residentRemoveFailed' => 'Sakin çıkarılamadı. Tekrar deneyin.',
			'common.errorKeys.rejoinFailed' => 'Binaya katılım tamamlanamadı. Tekrar deneyin.',
			'common.errorKeys.buildingDuesFetchFailed' => 'Aidat listesi alınamadı. Tekrar deneyin.',
			'common.errorKeys.dueTransactionsFetchFailed' => 'Aidat işlem geçmişi alınamadı. Tekrar deneyin.',
			'common.errorKeys.myDuesFetchFailed' => 'Aidatlarınız alınamadı. Tekrar deneyin.',
			'common.errorKeys.dueStatusUpdateFailed' => 'Aidat durumu güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.dueAmountUpdateFailed' => 'Aidat tutarı güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.dueReminderFailed' => 'Hatırlatma gönderilemedi. Tekrar deneyin.',
			'common.errorKeys.myTicketsFetchFailed' => 'Talepler alınamadı. Tekrar deneyin.',
			'common.errorKeys.buildingTicketsFetchFailed' => 'Bina talepleri alınamadı. Tekrar deneyin.',
			'common.errorKeys.ticketDetailFetchFailed' => 'Talep detayı alınamadı. Tekrar deneyin.',
			'common.errorKeys.ticketCreateFailed' => 'Talep oluşturulamadı. Tekrar deneyin.',
			'common.errorKeys.ticketNoteAddFailed' => 'Not eklenemedi. Tekrar deneyin.',
			'common.errorKeys.ticketStatusUpdateFailed' => 'Talep durumu güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.expensesFetchFailed' => 'Gider listesi alınamadı. Tekrar deneyin.',
			'common.errorKeys.expenseSummaryFetchFailed' => 'Gider özeti alınamadı. Tekrar deneyin.',
			'common.errorKeys.expenseCreateFailed' => 'Gider kaydedilemedi. Tekrar deneyin.',
			'common.errorKeys.expenseUpdateFailed' => 'Gider güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.expenseDeleteFailed' => 'Gider silinemedi. Tekrar deneyin.',
			'common.errorKeys.expenseReceiptsUploadFailed' => 'Makbuzlar yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.profileFetchFailed' => 'Profil bilgileri alınamadı. Tekrar deneyin.',
			'common.errorKeys.profileUpdateFailed' => 'Profil güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.languageUpdateFailed' => 'Dil tercihi kaydedilemedi. Tekrar deneyin.',
			'common.errorKeys.passwordChangeFailed' => 'Şifre değiştirilemedi. Tekrar deneyin.',
			'common.errorKeys.accountDeleteFailed' => 'Hesap kapatılamadı. Tekrar deneyin.',
			'common.errorKeys.profilePictureUploadFailed' => 'Profil fotoğrafı yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.profilePictureDeleteFailed' => 'Profil fotoğrafı silinemedi. Tekrar deneyin.',
			'common.errorKeys.notificationCountFetchFailed' => 'Bildirim sayısı alınamadı. Tekrar deneyin.',
			_ => null,
		} ?? switch (path) {
			'common.errorKeys.notificationsFetchFailed' => 'Bildirimler alınamadı. Tekrar deneyin.',
			'common.errorKeys.announcementCountFetchFailed' => 'Duyuru sayısı alınamadı. Tekrar deneyin.',
			'common.errorKeys.notificationMarkReadFailed' => 'Bildirim okunamadı. Tekrar deneyin.',
			'common.errorKeys.notificationsMarkAllReadFailed' => 'Bildirimler okunamadı. Tekrar deneyin.',
			'common.errorKeys.announcementSendFailed' => 'Duyuru gönderilemedi. Tekrar deneyin.',
			'common.errorKeys.sitesFetchFailed' => 'Siteler yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteDetailFetchFailed' => 'Site detayı yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteBuildingsFetchFailed' => 'Bloklar yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteCreateFailed' => 'Site eklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteUpdateFailed' => 'Site güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.siteCollectionUpdateFailed' => 'Site tahsilat bilgileri güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.siteDeleteFailed' => 'Site silinemedi. Tekrar deneyin.',
			'common.errorKeys.siteBuildingCreateFailed' => 'Blok eklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteExpensesFetchFailed' => 'Site giderleri yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteExpenseSummaryFetchFailed' => 'Site gider özeti yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteExpenseCreateFailed' => 'Site gideri eklenemedi. Tekrar deneyin.',
			'common.errorKeys.siteExpenseUpdateFailed' => 'Site gideri güncellenemedi. Tekrar deneyin.',
			'common.errorKeys.siteExpenseDeleteFailed' => 'Site gideri silinemedi. Tekrar deneyin.',
			'common.errorKeys.subscriptionFetchFailed' => 'Abonelik bilgisi alınamadı. Tekrar deneyin.',
			'common.errorKeys.firebasePhoneInvalid' => 'Geçerli bir telefon numarası giriniz.',
			'common.errorKeys.firebasePhoneTooMany' => 'Çok fazla deneme yaptınız. Biraz sonra tekrar deneyin.',
			'common.errorKeys.firebasePhoneTimeout' => 'Doğrulama zaman aşımına uğradı. Yeni kod isteyin.',
			'common.errorKeys.firebasePhoneSessionExpired' => 'Doğrulama oturumu sona erdi. Yeni kod isteyin.',
			'common.errorKeys.firebasePhoneCodeInvalid' => 'Kod yanlış. Tekrar deneyin.',
			'common.errorKeys.firebasePhoneFailed' => 'Telefon doğrulaması tamamlanamadı. Tekrar deneyin.',
			'common.errorKeys.firebasePhoneAppVerify' => 'Doğrulama tamamlanamadı. Uygulamayı güncelleyip tekrar deneyin.',
			'common.errorKeys.firebasePhoneNotEnabled' => 'Telefon ile giriş şu an kullanılamıyor.',
			'common.errorKeys.firebasePhoneCarrierBlocked' => 'Bu hatta SMS gönderilemiyor. Başka bir numara deneyin veya sonra tekrar deneyin.',
			'common.errorKeys.invalidExpenseResponse' => 'Gider bilgisi okunamadı. Tekrar deneyin.',
			'common.errorKeys.invalidSiteExpenseResponse' => 'Site gider bilgisi okunamadı. Tekrar deneyin.',
			'common.errorKeys.unsupportedFileType' => 'Bu dosya türü desteklenmiyor.',
			'common.errorKeys.dekontUploadFailed' => 'Dekont yüklenemedi. Tekrar deneyin.',
			'common.errorKeys.serverResponseUnreadable' => 'Bilgiler okunamadı. Tekrar deneyin.',
			'common.errorKeys.dekontResponseMissing' => 'Bilgiler okunamadı. Tekrar deneyin.',
			'common.errorKeys.dekontResponseParseFailed' => 'Bilgiler okunamadı. Tekrar deneyin.',
			'common.errorKeys.reportFileEmpty' => 'Rapor dosyası boş geldi. Tekrar deneyin.',
			'common.errorKeys.downloadStarted' => 'İndirme başlatıldı...',
			'common.errorKeys.downloadSavedToGallery' => 'Görsel başarıyla kaydedildi.',
			'common.errorKeys.downloadSavedToDownloads' => 'Dekont İndirilenler klasörüne başarıyla kaydedildi.',
			'common.errorKeys.downloadFallbackShare' => 'Paylaşım ekranı açıldı.',
			'common.errorKeys.downloadError' => 'Dosya indirilirken bir hata oluştu.',
			'common.errorKeys.galleryPermissionDenied' => 'Galeriye erişim izni reddedildi.',
			'common.clearField' => 'Temizle',
			'validation.emailRequired' => 'E-posta adresi boş bırakılamaz',
			'validation.emailInvalid' => 'Geçerli bir e-posta adresi giriniz',
			'validation.emailTooLong' => 'E-posta adresi çok uzun',
			'validation.phoneRequired' => 'Telefon numarası boş bırakılamaz',
			'validation.phoneInvalid' => 'Telefon numarası 10 haneli olmalıdır',
			'validation.passwordRequired' => 'Şifre boş bırakılamaz',
			'validation.passwordTooShort' => 'Şifre en az 6 karakter olmalıdır',
			'validation.passwordTooLong' => 'Şifre çok uzun',
			'validation.passwordAlphanumericRequired' => 'Şifre en az bir harf ve bir rakam içermelidir',
			'validation.passwordUppercaseRequired' => 'Şifrede en az 1 büyük harf olmalıdır',
			'validation.passwordLowercaseRequired' => 'Şifrede en az 1 küçük harf olmalıdır',
			'validation.passwordLetterRequired' => 'Şifrede en az 1 harf olmalıdır',
			'validation.passwordNumberRequired' => 'Şifrede en az 1 rakam olmalıdır',
			'validation.passwordSpecialCharRequired' => 'Şifrede en az 1 özel karakter olmalıdır',
			'validation.field_required' => 'Bu alan boş bırakılamaz',
			'validation.field_too_short' => 'Girilen değer çok kısa',
			'validation.field_too_long' => 'Girilen değer çok uzun',
			'validation.field_invalid' => 'Geçerli bir değer giriniz',
			'validation.nameRequired' => 'Ad soyad boş bırakılamaz',
			'validation.nameTooShort' => 'Ad soyad en az 2 karakter olmalıdır',
			'validation.nameTooLong' => 'Ad soyad en fazla 50 karakter olabilir',
			'validation.nameInvalid' => 'Ad soyad yalnızca harf ve boşluk içermelidir',
			'features.buildings.managerPanel' => 'Yönetici',
			'features.buildings.buildingDetail' => 'Bina Detayı',
			'features.buildings.addBuilding' => 'Bina Ekle',
			'features.buildings.newBuilding' => 'Yeni Bina Ekle',
			'features.buildings.inviteCode' => 'Davet Kodu',
			'features.buildings.createInviteCode' => 'Davet Kodu Oluştur',
			'features.buildings.cancelCode' => 'Kodu İptal Et',
			'features.buildings.apartmentOccupied' => 'Daire Dolu',
			'features.buildings.copy' => 'Kopyala',
			'features.buildings.copyDone' => 'Kopyalandı',
			'features.buildings.share' => 'Paylaş',
			'features.buildings.anotherApartment' => 'Başka Daire',
			'features.buildings.codeRevoked' => 'Kod iptal edildi',
			'features.buildings.occupiedDialog' => 'Yeni kod üretirsen eski kullanıcı çıkarılır. Emin misiniz?',
			'features.buildings.revokeDialog' => 'Mevcut kod geçersiz hale gelir. Emin misiniz?',
			'features.buildings.produceAnyway' => 'Yine de Üret',
			'features.buildings.newCodePrefix' => 'Yeni kod üretirsen ',
			'features.buildings.oldUserRemoved' => 'eski kullanıcı çıkarılır',
			'features.buildings.currentCodePrefix' => 'Mevcut kod ',
			'features.buildings.codeInvalid' => 'geçersiz hale gelir',
			'features.buildings.codeReady' => 'Davet Kodu Hazır',
			'features.buildings.code' => 'KOD',
			'features.buildings.validFor7Days' => '7 gün geçerli',
			'features.buildings.expiresAt' => 'Son kullanma:',
			'features.buildings.remaining' => 'Kalan:',
			'features.buildings.activeCodeNote' => 'Bu kod aktifken aynı daireye yeni kod üretilemez. Yeni kod için önce mevcut kodu iptal etmelisin.',
			'features.buildings.backToMainMenu' => 'Ana Menüye Dön',
			'features.buildings.tekrarDene' => 'Tekrar Dene',
			'features.buildings.collection.sectionTitle' => 'Alıcı bilgileri',
			'features.buildings.collection.sectionHint' => 'Sakinlerin havale yapacağı IBAN. Boş bırakılabilir; sonradan da ekleyebilirsiniz.',
			'features.buildings.collection.modeSaved' => 'Kayıtlı IBAN',
			'features.buildings.collection.modeNew' => 'Yeni IBAN',
			'features.buildings.collection.savedListTitle' => 'Daha önce kullandıklarınız',
			'features.buildings.collection.savedListSectionLabel' => 'Kayıtlı IBAN\'lar',
			'features.buildings.collection.pickSavedIban' => 'Kayıtlı IBAN seçin',
			'features.buildings.collection.changeSavedIban' => 'Başka IBAN seçmek için dokunun',
			'features.buildings.collection.searchSavedIban' => 'IBAN veya alıcı adı ara',
			'features.buildings.collection.detailAccountHolder' => 'Alıcı Adı',
			'features.buildings.collection.detailReference' => 'Havale açıklaması',
			'features.buildings.collection.detailReferenceAuto' => 'Havale açıklamasına daire numarası otomatik eklenir',
			'features.buildings.collection.detailReferenceDaireOnly' => 'Havale açıklaması: Daire numarası',
			'features.buildings.collection.detailReferenceDaireAidat' => 'Havale açıklaması: Daire no + aidat',
			'features.buildings.collection.detailReferenceAidat' => 'Havale açıklaması: Aidat (daire no otomatik)',
			'features.buildings.collection.detailReferenceHavale' => 'Havale açıklaması: Daire numarası ile havale',
			'features.buildings.collection.detailUsedInBuildings' => '{count} binada kullanılıyor',
			'features.buildings.collection.detailUsedInSites' => '{count} sitede kullanılıyor',
			'features.buildings.collection.detailUsedInBuildingsAndSites' => '{buildingCount} bina, {siteCount} sitede kullanılıyor',
			'features.buildings.collection.ibanLabel' => 'IBAN',
			'features.buildings.collection.ibanHint' => 'TR33 0006 1005 1978 6457 8413 26',
			'features.buildings.collection.ibanInvalid' => 'Geçerli bir Türkiye IBAN girin (TR + 24 rakam)',
			'features.buildings.collection.ibanRequiredIfOtherFilled' => 'Alıcı veya açıklama girdiniz; geçerli IBAN girin',
			'features.buildings.collection.ibanNameLabel' => 'IBAN adı',
			'features.buildings.collection.ibanNameHint' => 'Örn: Ziraat hesabım, Kuveyt Türk IBAN\'ım',
			'features.buildings.collection.ibanNameLaterHint' => 'IBAN\'ınıza daha sonra Ayarlar > Kayıtlı IBAN\'larım bölümünden isim verebilirsiniz.',
			'features.buildings.collection.accountTitleLabel' => 'Alıcı Adı',
			'features.buildings.collection.accountTitleHint' => 'Örn: Ahmet Yılmaz veya Site Yönetimi',
			'features.buildings.collection.referenceTemplateLabel' => 'Havale açıklaması',
			'features.buildings.collection.referenceTemplateHint' => 'Örn: Aidat Ödemesi',
			'features.buildings.collection.referenceTemplateHelper' => 'Bu açıklama tüm sakinlerinize aynı şekilde gösterilir',
			'features.buildings.collection.presetsEmpty' => 'Henüz kayıtlı tahsilat bilgisi yok',
			'features.buildings.collection.presetsLoadFailed' => 'Öneriler yüklenemedi',
			'features.buildings.collection.presetBuildingCount' => '{count} bina',
			'features.buildings.collection.menuEdit' => 'Tahsilat / IBAN',
			'features.buildings.collection.editSheetTitle' => 'Tahsilat bilgileri',
			'features.buildings.collection.saveSuccess' => 'Tahsilat bilgileri kaydedildi',
			'features.buildings.collection.savedIbansTitle' => 'Kayıtlı IBAN\'larım',
			'features.buildings.collection.savedIbansEmpty' => 'Henüz kayıtlı IBAN yok. Bina eklerken tahsilat bilgisi tanımlayabilirsiniz.',
			'features.buildings.collection.savedIbansNoBuildingMatch' => 'Bu sete bağlı bina veya site bulunamadı',
			'features.buildings.collection.savedIbansBuildingNames' => 'Binalar: {names}',
			'features.buildings.collection.savedIbansSiteNames' => 'Siteler: {names}',
			'features.buildings.collection.savedIbansUpdateSuccess' => '{count} yer için tahsilat bilgisi güncellendi',
			'features.buildings.collection.savedIbansUpdateHint' => 'Güncellenecek yerler: {names}',
			'features.buildings.collection.editSavedIbanTitle' => 'IBAN düzenle',
			'features.buildings.collection.savedIbansOrphanHint' => 'Henüz bir bina veya siteye atanmamış kayıtlı set. Değişiklik yalnızca bu listede saklanır.',
			'features.buildings.collection.savedIbansAddTitle' => 'Yeni IBAN ekle',
			'features.buildings.collection.savedIbansAddHint' => 'Bu bilgileri bina eklerken veya tahsilat ayarlarında kullanabilirsiniz.',
			'features.buildings.collection.savedIbansAddSuccess' => 'IBAN kaydedildi',
			'features.buildings.collection.savedIbansSelectMode' => 'Çoklu seç',
			'features.buildings.collection.savedIbansSelectedLabel' => 'seçili',
			'features.buildings.collection.savedIbansDeleteSelected' => 'Seçilenleri sil',
			'features.buildings.collection.savedIbansPickFirst' => 'Önce silmek istediğiniz IBAN\'ları seçin',
			'features.buildings.collection.savedIbansDeleteTitle' => 'IBAN silinsin mi?',
			'features.buildings.collection.savedIbansDeleteMessage' => 'Bu kayıtlı IBAN listeden kaldırılacak.',
			'features.buildings.collection.savedIbansDeleteBulkTitle' => 'Seçilen IBAN\'lar silinsin mi?',
			'features.buildings.collection.savedIbansDeleteBulkMessage' => '{count} kayıtlı IBAN silinecek.',
			'features.buildings.collection.savedIbansDeleteBuildingWarning' => '{count} yerin tahsilat bilgisi de temizlenecek.',
			'features.buildings.collection.savedIbansDeleteMultiUsageWarning' => 'Bu IBAN şurada kullanılıyor: {names}. Silerseniz bunların tahsilat bilgisi boşalacak. Bu işlem geri alınamaz.',
			'features.buildings.collection.savedIbansDeleteSuccess' => 'IBAN silindi',
			'features.buildings.collection.savedIbansDeleteBulkSuccess' => '{count} IBAN silindi',
			'features.buildings.collection.ibanNotConfigured' => 'Tahsilat IBAN tanımlı değil',
			'features.buildings.collection.ibanAlreadyExists' => 'Bu IBAN numarası zaten sistemde kayıtlı. Lütfen farklı bir IBAN kontrol edip tekrar deneyiniz.',
			'features.buildings.list.buildingCount' => 'Bina',
			'features.buildings.list.unitCount' => 'Daire',
			'features.buildings.list.overdueShort' => 'Geciken',
			'features.buildings.list.collectionShort' => 'Tahsilat',
			'features.buildings.list.sort' => 'Sırala',
			'features.buildings.list.sortByOverdue' => 'Gecikmişe Göre',
			'features.buildings.list.sortByCollectionRate' => 'Tahsilat Oranına Göre',
			'features.buildings.list.sortByName' => 'İsme Göre',
			'features.buildings.list.paidUnitsProgress' => '{paid} / {total} daire ödedi',
			'features.buildings.list.perUnitDues' => '{amount} / daire',
			'features.buildings.list.unitsOverdue' => '{count} daire gecikmiş',
			'features.buildings.list.unitsWaiting' => '{count} daire bekliyor',
			'features.buildings.list.allPaymentsComplete' => 'Tüm ödemeler tamam',
			'features.buildings.list.monthlyDuesShort' => 'Aylık Aidat',
			'features.buildings.inviteTime.expired' => 'Süresi doldu',
			'features.buildings.inviteTime.daysHours' => '{days} gün {hours} saat',
			'features.buildings.inviteTime.days' => '{days} gün',
			'features.buildings.inviteTime.hoursMinutes' => '{hours} saat {minutes} dk',
			'features.buildings.inviteTime.hours' => '{hours} saat',
			'features.buildings.inviteTime.minutes' => '{minutes} dk',
			'features.buildings.inviteShare.subject' => 'AidatPanel Davet Kodu',
			'features.buildings.inviteShare.header' => 'AidatPanel davet kodu',
			'features.buildings.inviteShare.site' => 'Site: {value}',
			'features.buildings.inviteShare.block' => 'Blok: {value}',
			'features.buildings.inviteShare.building' => 'Bina: {value}',
			'features.buildings.inviteShare.code' => 'Kod: {value}',
			'features.buildings.inviteShare.join' => 'Katıl: {url}',
			'features.buildings.inviteShare.expires' => 'Son kullanma: {date} (7 gün geçerli)',
			'features.buildings.inviteShare.footer' => 'Linke dokunun veya AidatPanel uygulamasını indirip bu kodu kullanın.',
			'features.sites.addSiteTitle' => 'Yeni Site Ekle',
			'features.sites.createSite' => 'Site Oluştur',
			'features.sites.siteName' => 'Site adı',
			'features.sites.siteNameHint' => 'Örn: Güneş Sitesi',
			'features.sites.siteCreated' => 'Site başarıyla oluşturuldu',
			'features.sites.siteCreateFailed' => 'Site eklenemedi',
			'features.sites.mySites' => 'Sitelerim',
			'features.sites.searchSites' => 'Site adı veya adres ara',
			'features.sites.tabSites' => 'Siteler',
			'features.sites.tabBuildings' => 'Binalar',
			'features.sites.siteCount' => '{count} site',
			'features.sites.buildingCount' => '{count} bina',
			'features.sites.emptySites' => 'Henüz site eklenmedi',
			'features.sites.newSite' => 'Yeni Site',
			'features.sites.newBuilding' => 'Yeni Bina',
			'features.sites.siteDetailTitle' => 'Site Detayı',
			'features.sites.addBlock' => 'Blok Ekle',
			'features.sites.addBlockTitle' => 'Siteye Blok Ekle',
			'features.sites.createBlock' => 'Blok Oluştur',
			'features.sites.blockCreated' => 'Blok başarıyla eklendi',
			'features.sites.blockSection' => 'Blok bilgileri',
			'features.sites.blockLabel' => 'Blok adı',
			'features.sites.blockLabelHint' => 'Örn: A Blok',
			'features.sites.blockNameOptional' => 'Bina adı (isteğe bağlı)',
			'features.sites.blockNameHint' => 'Boş bırakılırsa blok adı kullanılır',
			'features.sites.addressExtra' => 'Ek adres bilgisi',
			'features.sites.addressExtraHint' => 'Örn: Arka giriş, Kapı no 2',
			'features.sites.overrideDue' => 'Aidatı site varsayılanından farklı ayarla',
			'features.sites.overrideDueHint' => 'Kapalıyken site aidatı geçerli olur',
			'features.sites.overrideCollection' => 'Alıcı bilgilerini site varsayılanından farklı ayarla',
			'features.sites.overrideCollectionHint' => 'Kapalıyken site alıcı bilgileri geçerli olur',
			'features.sites.blocksTitle' => 'Bloklar',
			'features.sites.noBlocks' => 'Henüz blok eklenmedi',
			'features.sites.blockApartments' => '{count} daire',
			'features.sites.blockCount' => 'Blok',
			'features.sites.apartmentCount' => 'Daire',
			'features.sites.collectedAmount' => 'Toplanan',
			'features.sites.expectedAmount' => 'Beklenen',
			'features.sites.collectionRate' => 'Tahsilat',
			'features.sites.collectedExpected' => '{collected} / {expected}',
			'features.sites.commonExpenses' => 'Ortak Giderler',
			'features.sites.report' => 'Rapor',
			'features.sites.reportSheetTitle' => 'Site raporu',
			'features.sites.monthlyReport' => 'Aylık rapor (PDF)',
			'features.sites.annualReport' => 'Yıllık rapor (PDF)',
			'features.sites.siteExpensesTitle' => 'Site Ortak Giderleri',
			'features.sites.addExpenseTitle' => 'Ortak Gider Ekle',
			'features.sites.editExpenseTitle' => 'Gideri Düzenle',
			'features.sites.addExpense' => 'Gider Ekle',
			'features.sites.expenseCreated' => 'Site gideri eklendi',
			'features.sites.expenseUpdated' => 'Site gideri güncellendi',
			'features.sites.confirmExpenseTitle' => 'Onay gerekli',
			'features.sites.deleteExpenseTitle' => 'Gider silinsin mi?',
			'features.sites.deleteExpenseConfirm' => 'Bu site gideri kalıcı olarak silinecek.',
			'features.sites.deleteExpenseSuccess' => 'Site gideri silindi',
			'features.sites.noExpenses' => 'Gider yok',
			'features.sites.noExpensesHint' => 'Bu ay için ortak gider kaydı bulunmuyor.',
			'features.sites.totalExpenses' => 'Toplam: {amount}',
			'features.sites.perUnitShare' => 'Daire payı: {amount}',
			'features.auth.register' => 'Kaydol',
			'features.auth.login' => 'Giriş Yap',
			'features.auth.join' => 'Katıl',
			'features.auth.passwordRequired' => 'Şifre gerekli',
			'features.auth.errorOccurred' => 'Bir hata oluştu',
			'features.auth.registrationSuccess' => 'Hesabınız başarıyla oluşturuldu.',
			'features.auth.loginSuccess' => 'Hoş geldiniz!',
			'features.auth.loginSuccessNamed' => 'Hoş geldiniz, {name}!',
			'features.auth.loginSuccessWelcomeBack' => 'Tekrar hoş geldiniz!',
			'features.auth.loginSuccessWelcomeBackNamed' => 'Tekrar hoş geldiniz, {name}!',
			'features.auth.appTitle' => 'AidatPanel',
			'features.auth.appSubtitle' => 'Apartman Yönetim Sistemi',
			'features.auth.splashConnectionError' => 'Sunucuya bağlanılamadı',
			'features.auth.splashConnectionHint' => 'İnternet bağlantını kontrol edip tekrar dene.',
			'features.auth.skipToLogin' => 'Giriş ekranına git',
			'features.auth.phone' => 'Telefon',
			'features.auth.email' => 'E-posta',
			'features.auth.phoneHint' => '5XX XXX XX XX',
			'features.auth.emailHint' => 'ornek@email.com',
			'features.auth.password' => 'Şifre',
			'features.auth.passwordHint' => '••••••••',
			'features.auth.emailLogin' => 'E-posta ile Giriş Yap',
			'features.auth.phoneLogin' => 'Telefon ile Giriş Yap',
			'features.auth.or' => 'veya',
			'features.auth.noAccount' => 'Hesabınız yok mu? Kaydolun',
			'features.auth.joinWithCode' => 'Davet kodu ile katılın',
			'features.auth.signUp' => 'Üye ol',
			'features.auth.signUpTitle' => 'Üye Ol',
			'features.auth.signUpSubtitle' => 'Nasıl katılmak istiyorsunuz?',
			'features.auth.beManager' => 'Yönetici ol',
			'features.auth.beManagerHint' => 'Bina oluşturup yönetici hesabı açın',
			'features.auth.joinWithInvite' => 'Davet koduyla katıl',
			'features.auth.joinWithInviteHint' => 'Yöneticinizin verdiği kod ile sakin olun',
			'features.auth.copyright' => '© Vefa Yazılım',
			'features.auth.createAccount' => 'Yeni Hesap Oluştur',
			'features.auth.name' => 'Ad Soyad',
			'features.auth.nameHint' => 'Örn: Ayşe Yılmaz',
			'features.auth.phoneOptional' => 'Telefon (Opsiyonel)',
			'features.auth.phoneHintOptional' => '5XX XXX XXXX',
			'features.auth.minLength' => 'En az 6 karakter',
			'features.auth.hasLetter' => 'En az 1 harf',
			'features.auth.hasUpperCase' => 'En az 1 büyük harf',
			'features.auth.hasLowerCase' => 'En az 1 küçük harf',
			'features.auth.hasNumber' => 'En az 1 rakam',
			'features.auth.hasSpecialChar' => 'Özel karakter (isteğe bağlı)',
			'features.auth.confirmPassword' => 'Şifre Tekrar',
			'features.auth.passwordsDoNotMatch' => 'Şifreler eşleşmiyor',
			'features.auth.emailAndPasswordRequired' => 'E-posta ve şifre boş bırakılamaz',
			'features.auth.hasAccount' => 'Zaten hesabınız var mı? Giriş yapın',
			'features.auth.joinApartment' => 'Apartmana Katıl',
			'features.auth.inviteCode' => 'Davet Kodu',
			'features.auth.inviteCodeHint' => 'AP3-B12-A9F0',
			'features.auth.invalidInviteCodeFormat' => 'Geçersiz davet kodu formatı (Örn: AP3-B12-A9F0)',
			'features.auth.invalidPhoneFormat' => 'Geçerli bir telefon numarası giriniz (5XX XXX XX XX)',
			'features.auth.inviteCodeAndPasswordRequired' => 'Davet kodu, ad ve şifre boş bırakılamaz',
			'features.auth.invalidPhoneNumber' => 'Geçerli bir telefon numarası giriniz',
			'features.auth.areYouManager' => 'Yönetici misiniz? Kaydolun',
			'features.auth.onboarding.stepProgress' => 'Adım {current} / {total}',
			'features.auth.onboarding.continueButton' => 'Devam Et',
			'features.auth.onboarding.goToPanel' => 'Panele Git',
			'features.auth.onboarding.secureNote' => 'Bilgileriniz güvenle korunur.',
			'features.auth.onboarding.step1Title' => 'Uygulamayı kim olarak kullanacaksınız?',
			'features.auth.onboarding.step1Subtitle' => 'Devam etmek için rolünüzü seçin.',
			'features.auth.onboarding.step1ManagerOption' => 'Apartman Yöneticisiyim',
			'features.auth.onboarding.step1ResidentOption' => 'Apartman Sakiniyim',
			'features.auth.onboarding.step1ManagerHint' => 'Apartman veya site yönetiyorsanız burayı seçin.',
			'features.auth.onboarding.step1ResidentHint' => 'Apartman sakiniyim, daireme giriş yapacağım.',
			'features.auth.onboarding.step1ReturningLogin' => 'Daha önce giriş yaptım',
			'features.auth.onboarding.step1ReturningLoginManager' => 'Yönetici olarak daha önce giriş yaptım',
			'features.auth.onboarding.step1ReturningLoginResident' => 'Sakin olarak daha önce giriş yaptım',
			'features.auth.onboarding.step1ReturningLoginHint' => '{name} · {contact}',
			'features.auth.onboarding.step1LegacyEmailLogin' => 'E-posta ve şifremle girmek istiyorum',
			'features.auth.onboarding.backButton' => 'Geri',
			'features.auth.onboarding.managerExperienceTitle' => 'AidatPanel\'e hoş geldiniz',
			'features.auth.onboarding.managerExperienceSubtitle' => 'Daha önce kayıt oldunuz mu?',
			'features.auth.onboarding.managerReturningOption' => 'Daha önce kayıt olmuştum',
			'features.auth.onboarding.managerFirstTimeOption' => 'Uygulamayı ilk defa kullanacağım',
			'features.auth.onboarding.managerNameEyebrow' => 'Hesabınızı oluşturuyoruz',
			'features.auth.onboarding.managerNameTitle' => 'Sizi tanıyalım, isminiz nedir?',
			'features.auth.onboarding.managerNameSubtitle' => 'Size nasıl hitap edelim?',
			'features.auth.onboarding.managerIdentifierTitle' => 'E-posta veya telefonunuzu girin',
			'features.auth.onboarding.managerIdentifierSubtitle' => 'Giriş bilgileriniz olarak kullanılacak.',
			'features.auth.onboarding.managerIdentifierLabel' => 'E-posta veya telefon',
			'features.auth.onboarding.managerIdentifierHint' => 'ornek@mail.com veya 05321234567',
			'features.auth.onboarding.managerIdentifierPhoneNote' => 'Telefon numarasını 0 ile başlayarak 11 hane girin.',
			'features.auth.onboarding.identifierRequired' => 'E-posta veya telefon giriniz',
			'features.auth.onboarding.phoneInvalidElevenDigits' => 'Telefon numarasını 0 ile başlayarak 11 hane giriniz',
			'features.auth.onboarding.managerLoginPasswordTitle' => 'Şifrenizi girin',
			'features.auth.onboarding.managerLoginWelcomeTitle' => 'Tekrar hoş geldiniz!',
			'features.auth.onboarding.managerLoginWelcomeNamedTitle' => 'Tekrar hoş geldiniz, {name}!',
			'features.auth.onboarding.managerLoginWelcomeSubtitle' => 'Devam etmek için şifrenizi girin',
			'features.auth.onboarding.managerRegisterPasswordTitle' => 'Şifrenizi belirleyin',
			'features.auth.onboarding.managerRegisterPasswordSubtitle' => 'En az 6 karakter; harf ve rakam zorunlu, özel karakter isteğe bağlı.',
			'features.auth.onboarding.managerCreateAccountButton' => 'Hesabı Oluştur',
			'features.auth.onboarding.managerLoginButton' => 'Giriş Yap',
			'features.auth.onboarding.forgotPasswordLink' => 'Şifrenizi mi unuttunuz?',
			'features.auth.onboarding.residentExperienceTitle' => 'AidatPanel\'e hoş geldiniz',
			'features.auth.onboarding.residentExperienceSubtitle' => 'Nasıl devam etmek istersiniz?',
			'features.auth.onboarding.residentReturningOption' => 'Daha önce giriş yapmıştım',
			'features.auth.onboarding.residentInviteOption' => 'Davet kodum var',
			'features.auth.onboarding.residentPhoneTitle' => 'Telefon numaranız',
			'features.auth.onboarding.residentPhoneSubtitle' => 'Size tek kullanımlık giriş şifresi göndereceğiz.',
			'features.auth.onboarding.residentPhoneNote' => 'Ülke kodu +90 sabittir. Numaranızı (5XX) XXX XX XX şeklinde girin.',
			'features.auth.onboarding.residentWelcomeTitle' => 'Adınız nedir?',
			'features.auth.onboarding.residentWelcomeSubtitle' => 'Telefon numaranız doğrulandı. Size nasıl hitap edelim?',
			'features.auth.onboarding.residentCompleteJoinButton' => 'Panele Git',
			'features.auth.onboarding.step2Title' => 'İletişim Bilgilerinizi Giriniz',
			'features.auth.onboarding.step2Subtitle' => 'Devam etmek için telefon numaranızı veya e-posta adresinizi girin.',
			'features.auth.onboarding.step2SubtitlePhone' => 'Size doğrulama kodu göndereceğiz.',
			'features.auth.onboarding.step2SubtitleEmail' => 'E-postanıza doğrulama kodu göndereceğiz.',
			'features.auth.onboarding.step3OtpTitle' => 'Doğrulama Kodu',
			'features.auth.onboarding.step3OtpSubtitlePhone' => '{phone} numarasına gönderilen 6 haneli kodu giriniz.',
			'features.auth.onboarding.step3OtpSubtitleEmail' => '{email} adresine gönderilen 6 haneli kodu giriniz.',
			'features.auth.onboarding.step3OtpSubtitle' => '6 haneli kodu aşağıya girin.',
			'features.auth.onboarding.step3OtpSentTo' => 'Kod {phone} numarasına gönderildi.',
			'features.auth.onboarding.step3ResendOtp' => 'Kodu yeniden gönder ({time})',
			'features.auth.onboarding.step3ResendOtpReady' => 'Kodu yeniden gönder',
			'features.auth.onboarding.step3PasswordTitle' => 'Şifrenizi yazın',
			'features.auth.onboarding.step3RegisterPasswordTitle' => 'Şifrenizi belirleyin',
			'features.auth.onboarding.step3SecureVerify' => 'Güvenli doğrulama ile hesabınızı koruyoruz.',
			'features.auth.onboarding.step3DevOtpHint' => 'Test numarası kullanıyorsanız Firebase Console\'daki test şifresini girin.',
			'features.auth.onboarding.residentOtpTitle' => 'Tek kullanımlık şifreniz',
			'features.auth.onboarding.residentOtpSubtitlePhone' => '{phone} numarasına gönderilen 6 haneli tek kullanımlık şifreyi giriniz.',
			'features.auth.onboarding.step4InviteTitle' => 'Davet Kodunuzu Giriniz',
			'features.auth.onboarding.step4InviteSubtitle' => 'Yöneticinizin size verdiği kodu buraya girin.',
			'features.auth.onboarding.step4InviteHint' => 'Davet kodunuzu yönetimden veya yöneticinizden alabilirsiniz.',
			'features.auth.onboarding.step4ManagerInviteTitle' => 'Davet Kodunuzu Giriniz',
			'features.auth.onboarding.step4ManagerInviteSubtitle' => 'Yönetici hesabınızı site veya apartman yönetimine bağlamak için davet kodunuzu giriniz.',
			'features.auth.onboarding.step4ManagerInviteInfo' => 'Davet kodunuzu yönetimden veya yöneticinizden alabilirsiniz.',
			'features.auth.onboarding.step4ManagerPrimaryLink' => 'Hayır, ben yöneticiyim',
			'features.auth.onboarding.step4ManagerPrimaryHint' => 'Apartman veya siteyi siz yönetecekseniz bunu seçin.',
			'features.auth.onboarding.step4InviteValidated' => 'Davet geçerli: {label}',
			'features.auth.onboarding.step5Title' => 'Yönetici Olarak Yapabilecekleriniz',
			'features.auth.onboarding.step5ManagerSubtitle' => 'AidatPanel ile sitenizi kolayca yönetin, sakinlerinize daha iyi hizmet verin.',
			'features.auth.onboarding.step5ResidentTitle' => 'Sakin Olarak Yapabilecekleriniz',
			'features.auth.onboarding.step5ResidentSubtitle' => 'Aidat ve ödemelerinizi buradan takip edin.',
			'features.auth.onboarding.step5ManagerAnnounceTitle' => 'Duyuruları yönetin',
			'features.auth.onboarding.step5ManagerAnnounceBody' => 'Tüm sakinlere hızlıca duyuru gönderebilirsiniz.',
			'features.auth.onboarding.step5ManagerDuesTitle' => 'Aidat takibi',
			'features.auth.onboarding.step5ManagerDuesBody' => 'Tahsilatları takip edin, ödemeleri görüntüleyin.',
			'features.auth.onboarding.step5ManagerResidentsTitle' => 'Sakin yönetimi',
			'features.auth.onboarding.step5ManagerResidentsBody' => 'Sakin bilgilerini yönetin, iletişimi kolaylaştırın.',
			'features.auth.onboarding.step5ManagerReportsTitle' => 'Raporlama',
			'features.auth.onboarding.step5ManagerReportsBody' => 'Detaylı raporlar ile site finansal durumunu izleyin.',
			'features.auth.onboarding.step5ResidentDuesTitle' => 'Aidatınızı görün',
			'features.auth.onboarding.step5ResidentDuesBody' => 'Güncel borcunuzu ve geçmiş ödemelerinizi takip edin.',
			'features.auth.onboarding.step5ResidentDekontTitle' => 'Dekont yükleyin',
			'features.auth.onboarding.step5ResidentDekontBody' => 'Ödeme dekontunuzu fotoğraf veya PDF olarak gönderin.',
			'features.auth.onboarding.step5ResidentTicketsTitle' => 'Talep oluşturun',
			'features.auth.onboarding.step5ResidentTicketsBody' => 'Yönetime iletmek istediğiniz konuları kolayca bildirin.',
			'features.auth.onboarding.step5ResidentNotifyTitle' => 'Bildirim alın',
			'features.auth.onboarding.step5ResidentNotifyBody' => 'Duyuru ve aidat hatırlatmalarından haberdar olun.',
			'features.auth.onboarding.step6ManagerTitle' => 'Kurulum tamamlandı',
			'features.auth.onboarding.step6ManagerSubtitle' => 'Yönetici paneline hoş geldiniz! Artık sitenizi yönetmeye başlayabilir, sakinlerinize daha iyi hizmet sunabilirsiniz.',
			'features.auth.onboarding.step6ResidentTitle' => 'Giriş tamamlandı',
			'features.auth.onboarding.step6ResidentSubtitle' => 'Aidat ve ödemelerinizi buradan takip edebilirsiniz.',
			'features.auth.onboarding.otpInvalid' => 'Tek kullanımlık şifre yanlış. Tekrar deneyin.',
			'features.auth.onboarding.otpExpired' => 'Tek kullanımlık şifrenin süresi doldu. Yeni şifre isteyin.',
			'features.auth.onboarding.phoneInvalid' => 'Geçerli bir telefon numarası girin (5XX XXX XX XX).',
			'features.auth.onboarding.inviteInvalid' => 'Davet kodu geçersiz veya süresi dolmuş.',
			'features.auth.onboarding.otpSendFailed' => 'Tek kullanımlık şifre gönderilemedi. Tekrar deneyin.',
			'features.auth.onboarding.phoneOtpDisabledHint' => 'Telefon ile giriş yakında. Şimdilik e-posta ile devam edebilirsiniz.',
			'features.auth.onboarding.residentLoginTitle' => 'Sakin Girişi',
			'features.auth.onboarding.residentLoginSubtitle' => 'Bilgilerinizi girerek devam edin.',
			'features.auth.onboarding.residentLoginWelcomeTitle' => 'Tekrar hoş geldiniz!',
			'features.auth.onboarding.residentLoginWelcomeNamedTitle' => 'Tekrar hoş geldiniz, {name}!',
			'features.auth.onboarding.residentLoginWelcomeSubtitle' => 'Devam etmek için tek kullanımlık şifrenizi girin',
			'features.auth.onboarding.residentSendCodeButton' => 'Şifre Gönder',
			'features.auth.onboarding.residentPhoneVerifyNote' => 'Telefon numaranıza tek kullanımlık şifre gönderilecektir.',
			'features.auth.onboarding.residentOtpSubtitle' => 'Telefonunuza gelen 6 haneli tek kullanımlık şifreyi girin.',
			'features.auth.onboarding.residentResendPrompt' => 'Şifre gelmedi mi?',
			'features.auth.onboarding.residentResendLink' => 'Şifreyi yeniden gönder',
			'features.auth.onboarding.residentResendOtp' => 'Şifreyi yeniden gönder ({time})',
			'features.auth.onboarding.residentInviteSubtitle' => 'Yöneticinizden aldığınız davet kodunu girerek devam etmenizi rica ederiz.',
			'features.auth.onboarding.residentJoinButton' => 'Apartmana Katıl',
			'features.auth.onboarding.residentInviteCodeLabel' => 'Davet Kodu',
			'features.auth.onboarding.residentInviteCodeHint' => 'Örn: APB-794-11FF',
			'features.auth.onboarding.residentNameRequired' => 'Lütfen ad soyadınızı girin.',
			'features.apartments.residentPanel' => 'Sakin',
			'features.tickets.myTickets' => 'Taleplerim',
			'features.tickets.newTicket' => 'Yeni Talep',
			'features.tickets.createTitle' => 'Talep Oluştur',
			'features.tickets.reportFaultTitle' => 'Yeni Talep',
			'features.tickets.myApplicationsTitle' => 'Taleplerim',
			'features.tickets.fieldTitle' => 'Konu',
			'features.tickets.fieldTitleHint' => 'Kısa bir tanım girin.',
			'features.tickets.fieldDetail' => 'Detaylandırın',
			'features.tickets.fieldDetailHint' => 'Sorunu kısaca özetleyin.',
			'features.tickets.fieldDescription' => 'Açıklama',
			'features.tickets.fieldDescriptionHint' => 'Ayrıntılı açıklama yazın…',
			'features.tickets.attachmentHint' => 'Fotoğraf, video veya belge ekleyin… PNG, JPG — en fazla 5 MB.',
			'features.tickets.attachmentComingSoon' => 'Dosya ekleme yakında aktif olacak.',
			'features.tickets.attachmentPickFailed' => 'Görsel seçilemedi. Tekrar deneyin.',
			'features.tickets.fieldCategory' => 'Kategori',
			'features.tickets.categoryComplaint' => 'Şikayet',
			'features.tickets.categoryRequest' => 'Talep',
			'features.tickets.categoryMalfunction' => 'Arıza',
			'features.tickets.categoryOther' => 'Diğer',
			'features.tickets.submit' => 'Gönder',
			'features.tickets.createSuccess' => 'Talebiniz alındı',
			'features.tickets.createFailed' => 'Talep kaydedilemedi. Tekrar deneyin.',
			'features.tickets.inappropriateContentBlocked' => 'Mesajınız uygunsuz ifadeler içeriyor. Lütfen düzenleyip tekrar deneyin.',
			'features.tickets.createServiceUnavailable' => 'Talep servisi şu an hazır değil. Lütfen daha sonra tekrar deneyin.',
			'features.tickets.emptyTitle' => 'Henüz talep yok',
			'features.tickets.emptySubtitle' => 'Talebinizi buradan oluşturabilirsiniz',
			'features.tickets.residentEmptyTitle' => 'Henüz bir talebiniz yok',
			'features.tickets.residentEmptySubtitle' => 'Yönetime iletmek istediğiniz konuları buradan oluşturabilirsiniz.',
			'features.tickets.managerNoBuildingsTitle' => 'Henüz binanız yok',
			'features.tickets.managerNoBuildingsSubtitle' => 'Talepleri görmek için önce bir bina ekleyin.',
			'features.tickets.managerSelectBuildingTitle' => 'Bina seçin',
			'features.tickets.managerSelectBuildingSubtitle' => 'Talepleri görmek için bir bina seçin.',
			'features.tickets.managerNoMatchingTicketsTitle' => 'Bu kriterlere uyan talep bulunamadı',
			'features.tickets.managerNoMatchingTicketsSubtitle' => 'Filtreleri değiştirmeyi veya başka bir bina seçmeyi deneyin.',
			'features.tickets.titleTooShort' => 'Başlık en az 3 karakter olmalı',
			'features.tickets.descriptionTooShort' => 'Açıklama en az 10 karakter olmalı',
			'features.tickets.statusOpen' => 'Açık',
			'features.tickets.statusInProgress' => 'Onaylandı',
			'features.tickets.statusResolved' => 'Yapıldı',
			'features.tickets.statusClosed' => 'Reddedildi',
			'features.tickets.statusTrackerTitle' => 'TALEP DURUMU',
			'features.tickets.statusStepWaiting' => 'İnceleme bekleniyor',
			'features.tickets.statusStepInProgress' => 'Onaylandı',
			'features.tickets.statusStepResolved' => 'Yapıldı',
			'features.tickets.statusStepClosed' => 'Reddedildi',
			'features.tickets.statusHeadlineOpen' => 'Talebiniz beklemede',
			'features.tickets.statusHeadlineInProgress' => 'Talebiniz onaylandı',
			'features.tickets.statusHeadlineResolved' => 'Talebiniz yapıldı',
			'features.tickets.statusHeadlineClosed' => 'Talebiniz reddedildi',
			'features.tickets.detailTitle' => 'Talep Detayı',
			'features.tickets.managerTitle' => 'Bina Talepleri',
			'features.tickets.statusLabel' => 'Durum',
			'features.tickets.updatesTitle' => 'Güncellemeler',
			'features.tickets.changeStatus' => 'Durum değiştir',
			'features.tickets.managerNote' => 'Yönetici notu',
			'features.tickets.addNote' => 'Not ekle',
			'features.tickets.statusUpdated' => 'Durum güncellendi',
			'features.tickets.noteAdded' => 'Not eklendi',
			'features.tickets.undo' => 'Geri Al',
			'features.tickets.actionApprove' => 'Onayla',
			'features.tickets.actionReject' => 'Reddet',
			'features.tickets.actionMarkDone' => 'Yapıldı Olarak İşaretle',
			'features.tickets.loadError' => 'Talepler yüklenemedi',
			'features.tickets.noteDisabledClosed' => 'Reddedilmiş veya tamamlanmış talebe not eklenemez',
			'features.tickets.statusClosedHint' => 'Bu talep reddedildi; durum değiştirilemez.',
			'features.tickets.apartmentRequired' => 'Daire bilgisi bulunamadı. Tekrar giriş yapın.',
			'features.tickets.managerUpdateLabel' => 'Yönetici güncellemesi',
			'features.tickets.residentUpdateLabel' => 'Sizin güncellemeniz',
			'features.tickets.managerUpdateForResident' => 'Yönetimden güncelleme',
			'features.tickets.quickReplyTemplatesTitle' => 'Hızlı yanıt şablonları',
			'features.tickets.confirmChanges' => 'Onayla',
			'features.tickets.residentInfoTitle' => 'Sakin bilgileri',
			'features.tickets.defaultResidentName' => 'Daire sakini',
			'features.tickets.apartmentNumberTag' => 'Daire {number}',
			'features.tickets.apartmentInfoMissing' => 'Daire bilgisi yok',
			'features.tickets.managerNoteOptional' => 'Yönetici notu (opsiyonel)',
			'features.tickets.templateTeamDispatched' => 'Ekip yönlendirildi',
			'features.tickets.templateTeamDispatchedText' => 'Talep yerinde incelendi, teknik ekip yönlendirildi.',
			'features.tickets.templateWaitingPart' => 'Parça bekleniyor',
			'features.tickets.templateWaitingPartText' => 'Gerekli malzemelerin siparişi verildi, parça bekleniyor.',
			'features.tickets.templateAppointmentSet' => 'Randevu alındı',
			'features.tickets.templateAppointmentSetText' => 'Daire sakini ile görüşüldü, randevu ayarlandı.',
			'features.tickets.templateResolvedCheck' => 'Çözüldü / kontrol',
			'features.tickets.templateResolvedCheckText' => 'Sorun giderildi, kontrol sağlandı.',
			'features.tickets.reportInappropriate' => 'Uygunsuz içerik bildir',
			'features.tickets.reportSuccess' => 'Bildiriminiz alındı',
			'features.tickets.reportOwnContentBlocked' => 'Kendi içeriğinizi bildiremezsiniz',
			'features.tickets.badgeReported' => 'Bildirilen',
			'features.tickets.badgeNeedsReview' => 'İncelemesi gereken',
			_ => null,
		} ?? switch (path) {
			'features.tickets.moderationFilterAll' => 'Tümü',
			'features.tickets.moderationFilterReported' => 'Bildirilen',
			'features.tickets.moderationFilterNeedsReview' => 'İncelemesi gereken',
			'features.tickets.restrictionSheetTitle' => 'Talep gönderimini kısıtla',
			'features.tickets.restrictionSheetSubtitle' => 'Sakin yeni talep oluşturamaz; geçmiş talepler görünür kalır.',
			'features.tickets.restrictionSelectTicket' => 'Gerekçe için bir talep seçin',
			'features.tickets.restrictionTicketRequired' => 'Lütfen gerekçe için bir talep seçin',
			'features.tickets.restrictionNoTickets' => 'Bu sakin için seçilebilecek talep bulunamadı.',
			'features.tickets.restrictionNoteLabel' => 'Gerekçe (sakine gösterilir)',
			'features.tickets.restrictionNoteHint' => 'Gerekçeyi kısaca yazın (en az 3 karakter)',
			'features.tickets.restrictionReasonTooShort' => 'Gerekçe en az 3 karakter olmalıdır',
			'features.tickets.restrictionApplyAction' => 'Kısıtla',
			'features.tickets.restrictionManageAction' => 'Kısıtlama',
			'features.tickets.restrictionLiftAction' => 'Kısıtlamayı kaldır',
			'features.tickets.restrictionApplied' => 'Talep gönderimi kısıtlandı',
			'features.tickets.restrictionLifted' => 'Kısıtlama kaldırıldı',
			'features.tickets.restrictionActiveTitle' => 'Aktif kısıt',
			'features.tickets.restrictionQuotedTicket' => 'Alıntılanan talep',
			'features.tickets.restrictionManagerNote' => 'Yönetici notu',
			'features.tickets.restrictionEndsAt' => 'Bitiş: {expiresAt}',
			'features.tickets.restrictionBannerIntro' => 'Yeni talep gönderiminiz geçici olarak kısıtlandı.',
			'features.tickets.restrictionBannerBody' => 'Yeni talep gönderiminiz geçici olarak kısıtlandı. Gerekçe: {reason}. Bitiş: {expiresAt}.',
			'features.tickets.reportConfirmTitle' => 'İçeriği bildir',
			'features.tickets.reportConfirmBody' => 'Bu içerik uygunsuz olarak bildirilecek ve incelemeye alınacak. Devam edilsin mi?',
			'features.tickets.reportConfirmAction' => 'Bildir',
			'features.tickets.reportLongPressHint' => 'Uygunsuz bir mesajı bildirmek için mesaja uzun basın.',
			'features.dekont.makePaymentTitle' => 'Ödeme Yap',
			'features.dekont.payDebtTitle' => 'Borcu Öde',
			'features.dekont.paymentMethodTitle' => 'Ödeme Yöntemi',
			'features.dekont.paymentMethodCard' => 'Kredi / Banka Kartı',
			'features.dekont.paymentMethodEft' => 'Havale / EFT',
			'features.dekont.paymentMethodDekont' => 'Dekont Yükle',
			'features.dekont.paymentCardComingSoon' => 'Kart ile ödeme yakında eklenecek.',
			'features.dekont.uploadReceiptHint' => 'Dekont yükleyin (jpg, png, webp, PDF — en fazla 10 MB).',
			'features.dekont.myDekontsTitle' => 'Dekontlarım',
			'features.dekont.managerTitle' => 'Dekont İnceleme',
			'features.dekont.reviewAction' => 'Dekont İncele',
			'features.dekont.detailTitle' => 'Dekont Detayı',
			'features.dekont.paymentInfoTitle' => 'Havale bilgileri',
			'features.dekont.collectionNotConfigured' => 'Yöneticiniz henüz tahsilat IBAN bilgisini tanımlamadı. Yine de dekont yükleyebilirsiniz.',
			'features.dekont.ibanLabel' => 'IBAN',
			'features.dekont.accountTitleLabel' => 'Alıcı Adı',
			'features.dekont.referenceLabel' => 'Havale açıklaması',
			'features.dekont.copy' => 'Kopyala',
			'features.dekont.copied' => 'Panoya kopyalandı',
			'features.dekont.selectDue' => 'Aidat seçin',
			'features.dekont.selectDueHint' => 'Ödeme yaptığınız aidatları seçin (birden fazla seçebilirsiniz)',
			'features.dekont.selectedTotal' => 'Seçili toplam: {amount}',
			'features.dekont.recipientSection' => 'Alıcı bilgileri',
			'features.dekont.noPendingDues' => 'Bekleyen aidat bulunmuyor',
			'features.dekont.uploadSectionTitle' => 'Dekont yükle',
			'features.dekont.uploadHint' => 'PDF belgesi veya fotoğraf (JPEG, PNG) (Maks. 10 MB)',
			'features.dekont.pickFile' => 'Dosya seç',
			'features.dekont.upload' => 'Dekontu yükle',
			'features.dekont.uploadSuccess' => 'Dekont yüklendi',
			'features.dekont.uploadRecoveredExisting' => 'Bu dekont zaten kayıtlı; mevcut kaydınız açıldı.',
			'features.dekont.uploadFailed' => 'Dekont yüklenemedi',
			'features.dekont.errorUploadDuplicate' => 'Bu dekontu daha önce yüklemişsiniz. Dekontlarım bölümünden kontrol edebilirsiniz.',
			'features.dekont.errorUploadRateLimit' => 'Kısa sürede çok fazla dekont yüklediniz. Lütfen bir süre bekleyin.',
			'features.dekont.errorUploadServer' => 'Dekont sunucuya kaydedilemedi. Biraz sonra tekrar deneyin.',
			'features.dekont.errorUploadFileRequired' => 'Lütfen bir dosya seçin.',
			'features.dekont.errorPaymentInfo' => 'Havale bilgileri alınamadı. Tekrar deneyin.',
			'features.dekont.errorListLoad' => 'Dekont listesi yüklenemedi. Tekrar deneyin.',
			'features.dekont.errorDetailLoad' => 'Dekont detayı yüklenemedi. Tekrar deneyin.',
			'features.dekont.errorFileDownload' => 'Dekont dosyası açılamadı. Tekrar deneyin.',
			'features.dekont.errorReviewPaymentDone' => 'Bu dekont için ödeme zaten işlenmiş.',
			'features.dekont.errorReviewRejected' => 'Reddedilmiş bir dekont tekrar onaylanamaz.',
			'features.dekont.errorReviewNeedDue' => 'Onaylamak için bir aidat seçmelisiniz.',
			'features.dekont.errorReviewNeedAmount' => 'Dekont tutarı okunamadı. Onaylamak için tutarı giriniz.',
			'features.dekont.reviewAmountLabel' => 'Onaylanacak tutar (₺)',
			'features.dekont.reviewAmountRequiredHint' => 'Bu dekonttan tutar okunamadı. Kalan borcun tamamını kapatmak istemiyorsanız tutarı elle girin.',
			'features.dekont.reviewApplyAmount' => 'Uygulanacak tutar: {amount}',
			'features.dekont.reviewRemainingAmount' => 'Onay sonrası kalan: {amount}',
			'features.dekont.errorReviewStatus' => 'Bu dekont şu an onaylanamaz veya reddedilemez. Biraz sonra tekrar deneyin.',
			'features.dekont.errorNoFileSelected' => 'Lütfen önce bir dekont dosyası seçin.',
			'features.dekont.errorNoDueSelected' => 'Lütfen en az bir aidat seçin.',
			'features.dekont.fileTooLarge' => 'Dosya en fazla 10 MB olabilir',
			'features.dekont.fileEmpty' => 'Seçilen dosya boş',
			'features.dekont.fileNotFound' => 'Dosya bulunamadı',
			'features.dekont.invalidExtension' => 'Yalnızca PDF, JPEG veya PNG yükleyebilirsiniz',
			'features.dekont.processing' => 'Dekont işleniyor…',
			'features.dekont.viewDekonts' => 'Dekontlarım',
			'features.dekont.breakdownDetails' => 'Detaylar',
			'features.dekont.breakdownBaseDue' => 'Aylık aidat',
			'features.dekont.breakdownTotal' => 'Toplam',
			'features.dekont.emptyTitle' => 'Henüz dekont yok',
			'features.dekont.emptySubtitleResident' => 'Henüz bir dekontunuz bulunmuyor. Yeni dekont eklemek için sağ üst köşedeki yükleme butonunu kullanabilirsiniz.',
			'features.dekont.emptySubtitleManager' => 'Kullanıcılar tarafından yüklenmiş herhangi bir dekont bulunmamaktadır.',
			'features.dekont.filterAll' => 'Tümü',
			'features.dekont.filterPending' => 'İncelemede',
			'features.dekont.filterApproved' => 'Onaylandı',
			'features.dekont.filterRejected' => 'Reddedildi',
			'features.dekont.resident.statusProcessing' => 'İşleniyor',
			'features.dekont.resident.statusAwaitingApproval' => 'Onay bekliyor',
			'features.dekont.resident.statusApproved' => 'Onaylandı',
			'features.dekont.resident.statusPartiallyApproved' => 'Kısmen onaylandı',
			'features.dekont.resident.statusRejected' => 'Reddedildi',
			'features.dekont.resident.statusCouldNotMatch' => 'Manuel inceleme gerekiyor',
			'features.dekont.resident.statusDetailProcessing' => 'Dekontunuz inceleniyor. Tutar birkaç dakika içinde görünecek.',
			'features.dekont.resident.statusDetailAwaitingApproval' => 'Yöneticinin onayı bekleniyor.',
			'features.dekont.resident.statusDetailAwaitingIbanOk' => 'Alıcı bilgileri eşleşti. Yöneticinin onayı bekleniyor.',
			'features.dekont.resident.statusDetailAwaitingIbanIssue' => 'Alıcı bilgileri net değil. Yöneticinin onayı bekleniyor.',
			'features.dekont.resident.statusDetailApproved' => 'Ödemeniz onaylandı.',
			'features.dekont.resident.statusDetailPartiallyApproved' => 'Ödemeniz kısmen onaylandı.',
			'features.dekont.resident.statusDetailRejected' => 'Dekontunuz reddedildi.',
			'features.dekont.resident.filterAll' => 'Tüm dekontlarınız',
			'features.dekont.resident.filterPending' => 'Onay bekleyenler',
			'features.dekont.resident.filterApproved' => 'Onaylananlar',
			'features.dekont.resident.filterRejected' => 'Reddedilenler',
			'features.dekont.resident.dueOverdueHint' => 'Bu aidatınız gecikmiş',
			'features.dekont.manager.statusProcessing' => 'İşleniyor',
			'features.dekont.manager.statusAwaitingApproval' => 'Onay bekliyor',
			'features.dekont.manager.statusApproved' => 'Onaylandı',
			'features.dekont.manager.statusPartiallyApproved' => 'Kısmen onaylandı',
			'features.dekont.manager.statusRejected' => 'Reddedildi',
			'features.dekont.manager.statusDetailProcessing' => 'Dekont işleniyor. Bilgiler birkaç dakika içinde görünecek.',
			'features.dekont.manager.statusDetailAwaitingApproval' => 'Onayınız bekleniyor.',
			'features.dekont.manager.statusDetailAwaitingIbanOk' => 'Alıcı bilgileri eşleşti. Onayınız bekleniyor.',
			'features.dekont.manager.statusDetailAwaitingIbanIssue' => 'Alıcı bilgileri net değil. Kontrol edip karar verin.',
			'features.dekont.manager.statusDetailApproved' => 'Ödeme onaylandı.',
			'features.dekont.manager.statusDetailPartiallyApproved' => 'Ödeme kısmen onaylandı.',
			'features.dekont.manager.statusDetailRejected' => 'Dekont reddedildi.',
			'features.dekont.statusReceived' => 'Alındı',
			'features.dekont.statusExtracting' => 'Okunuyor',
			'features.dekont.statusExtractFailed' => 'Okunamadı',
			'features.dekont.statusParsed' => 'Okundu',
			'features.dekont.statusParseLowConfidence' => 'Düşük güven',
			'features.dekont.statusMatching' => 'Eşleştiriliyor',
			'features.dekont.statusMatched' => 'Eşleşti',
			'features.dekont.statusMatchAmbiguous' => 'Belirsiz eşleşme',
			'features.dekont.statusUnmatched' => 'Eşleşmedi',
			'features.dekont.statusPaymentApplied' => 'Ödeme uygulandı',
			'features.dekont.statusPaymentPartial' => 'Kısmi ödeme',
			'features.dekont.statusRejected' => 'Reddedildi',
			'features.dekont.statusRecipientMismatch' => 'Alıcı uyuşmuyor',
			'features.dekont.statusNeedsManagerReview' => 'Yönetici incelemesi',
			'features.dekont.reupload' => 'Yeniden yükle',
			'features.dekont.rejectionReason' => 'Red nedeni',
			'features.dekont.parsedAmount' => 'Okunan tutar',
			'features.dekont.paymentDetailsSection' => 'Ödeme bilgileri',
			'features.dekont.fileSection' => 'Dosya',
			'features.dekont.filePreview' => 'Dosya önizleme',
			'features.dekont.pdfPreviewHint' => 'İki parmakla yakınlaştırıp kaydırabilirsiniz.',
			'features.dekont.pdfPreviewUnavailable' => 'PDF bu cihazda açılamadı. Aşağıdaki «Dosyayı paylaş» ile başka bir uygulamada açabilirsiniz.',
			'features.dekont.shareFile' => 'Dosyayı paylaş',
			'features.dekont.approve' => 'Onayla',
			'features.dekont.reject' => 'Reddet',
			'features.dekont.reviewConfirmApproveTitle' => 'Dekont onaylansın mı?',
			'features.dekont.reviewConfirmApproveBody' => '{amount} ödeme olarak aidata işlenecek. Bu işlem geri alınamaz.',
			'features.dekont.reviewConfirmRejectTitle' => 'Dekont reddedilsin mi?',
			'features.dekont.reviewConfirmRejectBody' => 'Sakin, dekontunun reddedildiğini görecek. Bu işlem geri alınamaz.',
			'features.dekont.reviewNote' => 'Not (opsiyonel)',
			'features.dekont.reviewSuccess' => 'İnceleme kaydedildi',
			'features.dekont.reviewFailed' => 'İnceleme kaydedilemedi',
			'features.dekont.selectDueForApprove' => 'Onay için aidat seçin',
			'features.dekont.uploadedBy' => 'Yükleyen',
			'features.dekont.apartment' => 'Daire',
			'features.dekont.amount' => 'Tutar',
			'features.dekont.loadError' => 'Dekontlar yüklenemedi',
			'features.dekont.systemInfoTitle' => 'Sistem bilgileri',
			'features.dekont.systemInfoSubtitle' => 'Dekontunuzdan okuduğumuz bilgiler aşağıdadır. Ödeme otomatik onaylanmaz; yönetici hesabını kontrol ederek onaylar.',
			'features.dekont.systemReadLabel' => 'Dekonttan okunanlar',
			'features.dekont.systemInfoProcessing' => 'Dekontunuz işleniyor. Okunan tutar, tarih ve banka bilgileri birkaç dakika içinde burada görünecek.',
			'features.dekont.systemInfoNoData' => 'Okunan bilgi',
			'features.dekont.systemInfoNoDataHint' => 'Dekonttan henüz tutar veya tarih okunamadı. Yine de yönetici onayına sunulacaktır.',
			'features.dekont.transactionDateLabel' => 'İşlem tarihi',
			'features.dekont.bankLabel' => 'Banka',
			'features.dekont.receiverIbanLabel' => 'Alıcı IBAN',
			'features.dekont.receiverNameLabel' => 'Alıcı Adı',
			'features.dekont.referenceNumberLabel' => 'Referans no',
			'features.dekont.ibanUnreadableNotice' => 'Yüklediğiniz aidat ödeme dekontunda alıcı IBAN bilgisi okunamamıştır. Bu haliyle yönetici onayına sunulacaktır.',
			'features.dekont.ibanMismatchNotice' => 'Dekonttaki alıcı IBAN, binanızın tahsilat hesabıyla eşleşmiyor. Yönetici hesabını kontrol ederek karar verecektir.',
			'features.dekont.ibanVerifiedNotice' => 'Alıcı IBAN, binanızın tahsilat hesabıyla eşleşiyor. Yine de ödeme yönetici onayı olmadan işlenmez.',
			'features.dekont.residentPendingReviewNotice' => 'Dekontunuz yönetici onayına sunuldu. Ödeme otomatik onaylanmaz; yöneticiniz hesabını kontrol ederek onaylayacaktır.',
			'features.dekont.managerApprovalHint' => 'Hesabınıza gelen tutarı kontrol ederek onaylayın. Tutar sakinin seçtiği aidatlara en eskiden başlayarak dağıtılır; eksik tutarda kalan borç açık kalır.',
			'features.dekont.residentSelectedDues' => 'Sakinin seçtiği aidatlar',
			'features.dekont.residentSelectedDuesHint' => 'Sakin dekont yüklerken bu dönemleri işaretledi. Onayda tutar bu aidatlara uygulanır.',
			'features.dekont.managerPaymentSummary' => '{resident}, {date} tarihinde {bank} aracılığıyla {amount} aidat gönderdi. Hesabınızı kontrol ederek onaylayınız.',
			'features.dekont.residentWithApartment' => '{name} (Daire {apartment})',
			'features.dekont.apartmentOnly' => 'Daire {apartment}',
			'features.dekont.residentUnknown' => 'Sakin',
			'features.dekont.amountUnknown' => 'belirtilen tutarda',
			'features.dekont.receiptPhotoTitle' => 'Dekont görüntüsü',
			'features.dekont.receiptPhotoHint' => 'Önce yukarıdaki sistem bilgilerini inceleyin. Dekont dosyasını istediğiniz zaman açabilirsiniz.',
			'features.dekont.viewDekont' => 'Dekontu görüntüle',
			'features.dekont.bankKuveytTurk' => 'Kuveyt Türk',
			'features.dekont.bankZiraat' => 'Ziraat Bankası',
			'features.dekont.bankIsbank' => 'İş Bankası',
			'features.dekont.bankGaranti' => 'Garanti BBVA',
			'features.dekont.bankHalkbank' => 'Halkbank',
			'features.dekont.bankVakifbank' => 'VakıfBank',
			'features.dekont.bankYapiKredi' => 'Yapı Kredi',
			'features.dekont.bankAkbank' => 'Akbank',
			'features.dekont.bankQnb' => 'QNB Finansbank',
			'features.dekont.bankGeneric' => 'Banka (genel)',
			'features.dekont.bankUnknown' => 'Banka bilgisi okunamadı',
			'features.dekont.submitReceipt' => 'Dekontu Gönder',
			'features.dekont.removeFile' => 'Dosyayı kaldır',
			'features.expenses.title' => 'Giderler',
			'features.expenses.createTitle' => 'Gider Ekle',
			'features.expenses.fieldTitle' => 'Başlık',
			'features.expenses.fieldAmount' => 'Tutar (₺)',
			'features.expenses.fieldCategory' => 'Kategori',
			'features.expenses.fieldNote' => 'Not (opsiyonel)',
			'features.expenses.submit' => 'Kaydet',
			'features.expenses.required' => 'Zorunlu alan',
			'features.expenses.amountInvalid' => 'Geçerli tutar girin',
			'features.expenses.amountFromReceiptsHint' => 'Tutar makbuz veya dekont dosyasından otomatik okunur.',
			'features.expenses.receiptRequired' => 'En az bir makbuz veya dekont (PDF/fotoğraf) ekleyin',
			'features.expenses.amountOcrPending' => 'Makbuz/dekont tutarları okunuyor. Birkaç saniye sonra listede görünür.',
			'features.expenses.amountPending' => 'Tutar okunuyor…',
			'features.expenses.total' => 'Toplam',
			'features.expenses.createSuccess' => 'Gider kaydedildi',
			'features.expenses.categoryCleaning' => 'Temizlik',
			'features.expenses.categoryElevator' => 'Asansör',
			'features.expenses.categoryElectricity' => 'Elektrik',
			'features.expenses.categoryWater' => 'Su',
			'features.expenses.categoryInsurance' => 'Sigorta',
			'features.expenses.categoryRepair' => 'Onarım',
			'features.expenses.categoryGarden' => 'Bahçe',
			'features.expenses.categoryOther' => 'Diğer',
			'features.expenses.fieldDate' => 'Gider tarihi',
			'features.expenses.fieldDateHint' => 'Makbuz veya fatura üzerindeki tarih',
			'features.expenses.fieldMonth' => 'Ay',
			'features.expenses.fieldYear' => 'Yıl',
			'features.expenses.editTitle' => 'Gideri Düzenle',
			'features.expenses.editAction' => 'Düzenle',
			'features.expenses.deleteTitle' => 'Gideri sil',
			'features.expenses.deleteAction' => 'Sil',
			'features.expenses.deleteConfirm' => 'Bu gider kaydını silmek istediğinize emin misiniz?',
			'features.expenses.deleteSuccess' => 'Gider silindi',
			'features.expenses.updateSuccess' => 'Gider güncellendi',
			'features.expenses.loadError' => 'Giderler yüklenemedi',
			'features.expenses.emptyTitle' => 'Bu dönemde gider yok',
			'features.expenses.emptySubtitle' => 'Sağ üstten yeni gider ekleyebilirsiniz',
			'features.expenses.residentTitle' => 'Bina Giderleri',
			'features.expenses.residentEmptySubtitle' => 'Yönetici bu dönem için henüz gider eklemedi',
			'features.expenses.quickActionLabel' => 'Bina Giderleri',
			'features.expenses.receiptUrlLabel' => 'Makbuz bağlantısı (HTTPS)',
			'features.expenses.receiptUrlHint' => 'Opsiyonel — internetteki makbuz dosyası adresi',
			'features.expenses.receiptUrlInvalid' => 'Adres https:// ile başlamalıdır',
			'features.expenses.receiptTitle' => 'Makbuz / dekont',
			'features.expenses.receiptHint' => 'Banka dekontu (PDF) veya makbuz fotoğrafı (JPEG, PNG). Tutar otomatik okunur (Maks. 10 MB)',
			'features.expenses.receiptAdd' => 'Dosya ekle',
			'features.expenses.receiptChange' => 'Dosyayı değiştir',
			'features.expenses.receiptRemove' => 'Dosyayı kaldır',
			'features.expenses.receiptPendingBackend' => 'Makbuz daha sonra yüklenecek.',
			'features.expenses.receiptUploadFailed' => 'Dosya yüklenemedi. Gider kaydı oluşturuldu.',
			'features.expenses.receiptPickFailed' => 'Dosya seçilemedi',
			'features.expenses.receiptStoredOnServer' => 'Sunucuda kayıtlı dosya',
			'features.expenses.detailTitle' => 'Gider Detayı',
			'features.expenses.fieldCreatedAt' => 'Eklenme zamanı',
			'features.expenses.viewReceipt' => 'Dosyayı gör',
			'features.expenses.receiptMissing' => 'Makbuz veya dekont yüklenmemiş',
			'features.expenses.targetMonthLabel' => 'Aidata yansıyacağı ay',
			'features.expenses.targetThisMonth' => 'Bu ay',
			'features.expenses.targetNextMonth' => 'Sonraki ay',
			'features.expenses.targetSpecificMonth' => 'Belirli ay',
			'features.expenses.targetPeriodSummary' => '{month} {year} aidatına yansır',
			'features.expenses.pastMonthWarning' => 'Geçmiş aya gider eklendiğinde aidat tutarları güncellenir.',
			'features.expenses.splitMonthsEnable' => 'Birden fazla aya böl',
			'features.expenses.splitMonthsHint' => 'Toplam tutar seçilen aylara eşit dağıtılır',
			'features.expenses.splitMonthsCount' => 'Ay sayısı',
			'features.expenses.splitMonthsUnit' => 'ay',
			'features.expenses.carryForwardDialogTitle' => 'Ödenmiş aidatlar',
			'features.expenses.carryForwardAuto' => 'Farkı sonraki aya ekle',
			'features.expenses.carryForwardManual' => 'Manuel halledeceğim',
			'features.expenses.amountFromReceipt' => 'Fişten okunan: {amount}',
			'features.notifications.markAllRead' => 'Tümünü oku',
			'features.notifications.markAllReadLong' => 'Tümünü okundu işaretle',
			'features.notifications.viewRelated' => 'İlgili kayda git',
			'features.notifications.unreadBadge' => 'Yeni',
			'features.notifications.emptyTitle' => 'Bildirim yok',
			'features.notifications.emptySubtitle' => 'Yeni bildirimler burada görünecek',
			'features.notifications.emptyUnreadTitle' => 'Okunmamış bildirim yok',
			'features.notifications.emptyUnreadSubtitle' => 'Tüm bildirimleri okudunuz',
			'features.notifications.loadError' => 'Bildirimler yüklenemedi',
			'features.notifications.filterAll' => 'Tümü',
			'features.notifications.filterUnread' => 'Okunmamış',
			'features.notifications.filterRead' => 'Okundu',
			'features.notifications.emptyReadTitle' => 'Okunmuş bildirim yok',
			'features.notifications.emptyReadSubtitle' => 'Okuduğunuz bildirimler burada listelenir',
			'features.notifications.sectionToday' => 'Bugün',
			'features.notifications.sectionYesterday' => 'Dün',
			'features.notifications.sectionThisWeek' => 'Bu hafta',
			'features.notifications.sectionEarlier' => 'Daha eski',
			'features.notifications.timeNow' => 'Az önce',
			'features.notifications.timeMinuteShort' => 'dk önce',
			'features.notifications.timeHourShort' => 'saat önce',
			'features.notifications.detailLoadError' => 'Detay yüklenemedi',
			'features.notifications.fieldStatus' => 'Durum',
			'features.notifications.fieldCategory' => 'Kategori',
			'features.notifications.fieldApartment' => 'Daire',
			'features.notifications.fieldAmount' => 'Tutar',
			'features.notifications.fieldUploadedBy' => 'Yükleyen',
			'features.notifications.fieldDescription' => 'Açıklama',
			'features.notifications.fieldManagerNote' => 'Yönetici notu',
			'features.notifications.fieldRejectionReason' => 'Red nedeni',
			'features.notifications.fieldLatestUpdate' => 'Son güncelleme',
			'features.notifications.fieldCreatedAt' => 'Oluşturulma',
			'features.notifications.fieldPeriod' => 'Dönem',
			'features.notifications.actionViewTicket' => 'Talebi Görüntüle',
			'features.notifications.actionViewDekont' => 'Dekontu İncele',
			'features.notifications.actionViewDue' => 'Aidatı Gör',
			'features.notifications.typeDueReminder' => 'Aidat hatırlatma',
			'features.notifications.typeDuePaid' => 'Aidat ödendi',
			'features.notifications.typeTicketCreated' => 'Yeni talep',
			'features.notifications.typeTicketUpdate' => 'Talep güncellendi',
			'features.notifications.typeAnnouncement' => 'Duyuru',
			'features.notifications.typeDekontReceived' => 'Yeni dekont',
			'features.notifications.typeDekontNeedsReview' => 'Dekont inceleme',
			'features.notifications.typeDekontMatched' => 'Dekont eşleşti',
			'features.notifications.typeDekontPaymentApplied' => 'Dekont onaylandı',
			'features.notifications.typeExpenseAdded' => 'Yeni gider',
			'features.notifications.typeSystem' => 'Sistem',
			'features.notifications.typeAidatPanelTeam' => 'AidatPanel Ekibi',
			'features.notifications.typeOther' => 'Bildirim',
			'features.notifications.resident.typeDueReminder' => 'Aidat hatırlatmanız var',
			'features.notifications.resident.typeDuePaid' => 'Aidatınız ödendi',
			'features.notifications.resident.typeTicketCreated' => 'Talebiniz oluşturuldu',
			'features.notifications.resident.typeTicketUpdate' => 'Talebiniz güncellendi',
			'features.notifications.resident.typeAnnouncement' => 'Size duyuru geldi',
			'features.notifications.resident.typeDekontReceived' => 'Dekontunuz alındı',
			'features.notifications.resident.typeDekontNeedsReview' => 'Dekontunuz inceleniyor',
			'features.notifications.resident.typeDekontMatched' => 'Dekontunuz eşleşti',
			'features.notifications.resident.typeDekontPaymentApplied' => 'Dekontunuz onaylandı',
			'features.notifications.resident.typeExpenseAdded' => 'Yeni gider eklendi',
			'features.notifications.resident.typeSystem' => 'Sistem bildirimi',
			'features.notifications.resident.typeOther' => 'Bildiriminiz',
			'features.notifications.resident.allApartmentsTag' => 'Size duyuru',
			'features.notifications.resident.announcementFeedLabel' => 'Yönetimden duyuru',
			'features.notifications.resident.announcementsEmptyTitle' => 'Henüz duyuru yok',
			'features.notifications.resident.announcementsEmptySubtitle' => 'Yönetimden gelen duyurular burada listelenir.',
			'features.notifications.allApartmentsTag' => 'Tüm daireler',
			'features.notifications.sendTitle' => 'Sakinlere Duyuru',
			'features.notifications.fieldTitle' => 'Başlık',
			'features.notifications.fieldBody' => 'Mesaj',
			'features.notifications.sendButton' => 'Gönder',
			'features.notifications.sendSuccess' => 'Duyuru gönderildi',
			'features.notifications.sendSuccessAll' => 'Duyuru tüm binalara gönderildi',
			'features.notifications.sendPartialFailed' => 'Duyuru {ok}/{total} binaya gönderildi',
			'features.notifications.sendFailed' => 'Duyuru gönderilemedi',
			'features.notifications.fieldRequired' => 'Zorunlu alan',
			'features.notifications.permissionPrompt.residentTitle' => 'Bildirimlere izin verin',
			'features.notifications.permissionPrompt.residentBody' => 'Aidat hatırlatmaları, yönetim duyuruları ve dekont durumları hakkında anında bilgi almak için bildirimlere izin vermenizi öneririz.',
			'features.notifications.permissionPrompt.managerTitle' => 'Bildirimlere izin verin',
			'features.notifications.permissionPrompt.managerBody' => 'Dekont onayları, sakin talepleri ve aidat hareketleri hakkında anında bilgi almak için bildirimlere izin vermenizi öneririz.',
			'features.notifications.permissionPrompt.allow' => 'İzin Ver',
			'features.notifications.permissionPrompt.notNow' => 'Şimdi Değil',
			'features.notifications.titleTooLong' => 'Başlık en fazla 120 karakter olabilir',
			'features.notifications.bodyTooLong' => 'Mesaj en fazla 2000 karakter olabilir',
			'features.notifications.noBuilding' => 'Önce bir bina ekleyin',
			'features.notifications.sendAllConfirmTitle' => 'Tüm binalara gönder',
			'features.notifications.sendAllConfirmBody' => 'Duyuru {count} binanın tüm sakinlerine gönderilecek. Emin misiniz?',
			'features.profile.title' => 'Profil Bilgileri',
			'features.profile.fullName' => 'Ad Soyad',
			'features.profile.email' => 'E-posta',
			'features.profile.phone' => 'Telefon',
			'features.profile.role' => 'Rol',
			'features.profile.languagePref' => 'Dil tercihi',
			'features.profile.notProvided' => 'Belirtilmemiş',
			'features.profile.editHint' => 'Profil düzenleme yakında eklenecek.',
			'features.profile.sectionPersonal' => 'Kişisel Bilgiler',
			'features.profile.sectionAccount' => 'Hesap Bilgileri',
			'features.profile.editPhotoHint' => 'Fotoğrafı değiştirmek için dokunun',
			'features.profile.editTitle' => 'Profili Düzenle',
			'features.profile.phoneOptionalHint' => 'Boş bırakılabilir',
			'features.profile.phoneRequired' => 'Telefon numarası gereklidir',
			'features.profile.phoneOtpTitle' => 'Telefon doğrulama',
			'features.profile.phoneOtpMessage' => '{phone} numarasına gönderilen 6 haneli kodu girin.',
			'features.profile.phoneOtpConfirm' => 'Doğrula ve kaydet',
			'features.profile.phoneOtpSendFailed' => 'Doğrulama kodu gönderilemedi. Tekrar deneyin.',
			'features.profile.profileUpdated' => 'Profil bilgileriniz güncellendi.',
			'features.profile.profileUpdateFailed' => 'Profil güncellenemedi. Tekrar deneyin.',
			'features.profile.profileLoadFailed' => 'Profil bilgileri yüklenemedi.',
			'features.profile.readOnlySection' => 'Buradan düzenlenemez',
			'features.profile.contactRequired' => 'En az bir iletişim kanalı (E-posta veya Telefon) kayıtlı olmalıdır.',
			'features.profile.securityVerificationTitle' => 'Güvenlik Doğrulaması',
			'features.profile.securityVerificationMessage' => 'E-posta veya telefon numaranızı değiştirmek için mevcut şifrenizi girmelisiniz.',
			'features.profile.securityVerificationMessageManager' => 'E-posta veya telefon numaranızı değiştirmek için mevcut şifrenizi girmelisiniz.',
			'features.profile.editSheetHint' => 'Yalnızca ad ve telefon güncellenir. Diğer bilgiler yukarıdaki profil ekranında görünür.',
			'features.profile.photoSaved' => 'Profil fotoğrafı bu hesap için kaydedildi.',
			'features.profile.photoRemoved' => 'Profil fotoğrafı kaldırıldı.',
			'features.profile.removePhoto' => 'Profil fotoğrafını kaldır',
			'features.profile.avatarChooseSource' => 'Fotoğraf seç',
			'features.profile.avatarCamera' => 'Kamera',
			'features.profile.avatarGallery' => 'Galeri',
			'features.profile.avatarSave' => 'Kaydet',
			'features.profile.avatarRemove' => 'Fotoğrafı Kaldır',
			'features.profile.avatarPhotoLoadError' => 'Fotoğraf yüklenirken bir hata oluştu.',
			'features.profile.avatarPhotoProcessError' => 'Fotoğraf işlenirken hata oluştu.',
			'features.profile.avatarCameraError' => 'Kamera başlatılamadı.',
			'features.profile.avatarGalleryError' => 'Galeri açılamadı.',
			'features.profile.avatarDecodeError' => 'Görsel çözümlenemedi.',
			'features.profile.avatarSaveError' => 'Fotoğraf kaydedilirken hata oluştu.',
			'features.profile.avatarUnsupportedFormat' => 'Desteklenmeyen dosya türü. Lütfen JPG, PNG veya GIF seçin.',
			'features.profile.accountCreatedAt' => 'Hesap oluşturulma: {date}',
			'features.subscription.title' => 'Abonelik',
			'features.subscription.statusActive' => 'Aktif',
			'features.subscription.statusExpired' => 'Süresi doldu',
			'features.subscription.statusCancelled' => 'İptal edildi',
			'features.subscription.statusTrial' => 'Deneme',
			'features.subscription.statusUnknown' => 'Bilinmiyor',
			'features.subscription.planMonthly' => 'Aylık plan',
			'features.subscription.planAnnual' => 'Yıllık plan',
			'features.subscription.planUnknown' => 'Plan',
			'features.subscription.renewsOn' => 'Yenileme: {date}',
			'features.subscription.noSubscription' => 'Henüz abonelik kaydı yok.',
			'features.subscription.backendPending' => 'Satın alma yakında açılacak.',
			'features.subscription.purchaseComingSoon' => 'Satın alma yakında',
			'features.subscription.purchaseMonthly' => 'Aylık abone ol',
			'features.subscription.purchaseAnnual' => 'Yıllık abone ol',
			'features.subscription.purchaseSuccess' => 'Satın alma başarıyla tamamlandı.',
			'features.subscription.purchaseCancelled' => 'Satın alma iptal edildi.',
			'features.subscription.purchasesUnavailable' => 'Satın alma bu sürümde henüz etkin değil.',
			'features.subscription.loadFailed' => 'Abonelik bilgisi alınamadı.',
			'features.subscription.purchaseProductNotFound' => 'Abonelik ürünü bulunamadı. Daha sonra tekrar deneyin.',
			'features.subscription.purchaseStoreError' => 'Ödeme şu an yapılamıyor. Tekrar deneyin.',
			'features.subscription.purchaseFailed' => 'Satın alma tamamlanamadı. Tekrar deneyin.',
			'features.subscription.sectionSelectPlan' => 'Plan seç ve satın al',
			'features.subscription.cycleMonthly' => 'Her ay yenilenir',
			'features.subscription.cycleAnnual' => 'Her yıl yenilenir',
			'features.subscription.featureUnlimitedUnits' => 'Sınırsız daire',
			'features.subscription.buildingUsageSummary' => 'Yönetilen bina: {used}',
			'features.subscription.buildingUsageWithLimit' => 'Yönetilen bina: {used} / {limit}',
			'features.subscription.featureDuesTracking' => 'Aidat ve tahsilat tek yerde',
			'features.subscription.featureAdvancedReports' => 'Anında PDF rapor',
			'features.subscription.featurePrioritySupport' => 'Öncelikli destek hattı',
			'features.subscription.trialActive' => 'Deneme süresi aktif',
			'features.subscription.subscriptionActive' => 'Abonelik aktif',
			'features.subscription.subscriptionCancelled' => 'Abonelik iptal edildi',
			'features.subscription.subscriptionExpired' => 'Abonelik süresi doldu',
			'features.subscription.noActiveSubscription' => 'Aktif abonelik yok',
			'features.subscription.daysLeft' => '{count} gün kaldı',
			'features.subscription.planLabel' => 'PLAN',
			'features.subscription.statusLabel' => 'DURUM',
			'features.subscription.renewalLabel' => 'YENİLEME',
			'features.subscription.planAnnualShort' => 'Yıllık',
			'features.subscription.planMonthlyShort' => 'Aylık',
			'features.subscription.priceExclVatMonth' => 'KDV hariç / ay',
			'features.subscription.priceExclVatYear' => 'KDV hariç / yıl',
			'features.subscription.savingBadge' => '{amount} tasarruf',
			'features.subscription.bestValueBadge' => 'En avantajlı',
			'features.subscription.purchaseMonthlyCta' => 'Aylık aboneliği satın al',
			'features.subscription.purchaseAnnualCta' => 'Yıllık aboneliği satın al',
			'features.subscription.kdvNote' => 'Gösterilen fiyatlara KDV dahil değildir; ödeme sırasında KDV eklenir · İstediğin zaman iptal edebilirsin',
			'features.subscription.guestUser' => 'Kullanıcı',
			'features.subscription.priceUnavailable' => '—',
			'features.subscription.loadingPlans' => 'Planlar yükleniyor…',
			'features.subscription.purchasesDisabledHint' => 'Satın alma bu sürümde henüz etkin değil.',
			'features.subscription.plan1To5' => '1-5 Bina Paketi',
			'features.subscription.plan5To20' => '5-20 Bina Paketi',
			'features.subscription.plan20To50' => '20-50 Bina Paketi',
			'features.subscription.plan50Plus' => '50+ Bina (Özel)',
			'features.subscription.planBusiness' => 'Business',
			'features.subscription.comingSoon' => 'Yakında',
			'features.subscription.contactUs' => 'İletişime Geçin',
			'features.subscription.contactUsDesc' => 'Özel fiyatlandırma için bizimle iletişime geçin.',
			'features.subscription.sectionPlans' => 'Paketler',
			'features.subscription.feature1To5' => '1-5 Bina Yönetimi',
			'features.subscription.feature5To20' => '5-20 Bina Yönetimi',
			'features.subscription.feature20To50' => '20-50 Bina Yönetimi',
			'features.subscription.feature50Plus' => 'Sınırsız Bina Yönetimi',
			'features.subscription.featureBasicUpTo20' => '20 binaya kadar tam kontrol',
			'features.subscription.featureBusinessUnlimited' => 'Sınırsız bina · sınırsız site',
			'features.subscription.featureCustomSupport' => 'Özel Müşteri Temsilcisi',
			'features.subscription.buildingUsageUnlimited' => 'Yönetilen bina: {used} · ∞',
			'features.subscription.buildingUsageUnlimitedShort' => '{used} / ∞',
			'features.subscription.buildingUsageNeedSubscription' => 'Yönetilen bina: {used} · Abonelik gerekli',
			'features.subscription.noSubCannotAddBuilding' => 'Abonelik olmadan mevcut verilerinizi görebilirsiniz; yeni bina eklemek için Temel veya Business planına abone olun.',
			'features.subscription.upgradeToBusinessHint' => 'Temel plan kotanız doldu. Daha fazla bina için Business planına yükseltin.',
			'features.subscription.purchaseBusinessMonthlyCta' => 'Business aylık abone ol',
			'features.subscription.purchaseBusinessAnnualCta' => 'Business yıllık abone ol',
			'features.subscription.toggleMonthly' => 'Aylık',
			'features.subscription.toggleAnnual' => 'Yıllık',
			'features.subscription.currentPlanBadge' => 'Mevcut Planınız',
			'features.subscription.buildingProgress' => 'Bina Kullanımı',
			'features.subscription.planBasic' => 'Temel',
			'features.subscription.featureBasicBuildings' => '20 binaya kadar',
			'features.subscription.featureBasicReports' => 'Temel Raporlar',
			'features.subscription.statusUnlimited' => 'Süresiz',
			'features.subscription.compareIntro' => 'Temel veya Business — toplam bina sayınıza göre seçin.',
			'features.subscription.planBasicSubtitle' => 'Küçük ve orta portföyler için',
			'features.subscription.planBusinessSubtitle' => 'Büyüyen portföyler için',
			'features.subscription.featureSitesIncluded' => 'Site ve blok yönetimi dahil',
			'features.subscription.featureDekontOcr' => 'Dekontu yükle, sistem okusun',
			'features.subscription.featurePdfReports' => 'Tek dokunuşla PDF rapor',
			'features.subscription.priceFallbackBasicMonthly' => '199,99₺',
			'features.subscription.priceFallbackBasicAnnual' => '1.999,99₺',
			'features.subscription.priceFallbackBusinessMonthly' => '399,99₺',
			'features.subscription.priceFallbackBusinessAnnual' => '3.999,99₺',
			'features.subscription.recommendedBadge' => 'Önerilen',
			'features.subscription.ctaCurrentPlan' => 'Mevcut planınız',
			'features.subscription.ctaSubscribe' => 'Abone ol',
			'features.subscription.ctaUpgrade' => 'Business’a yükselt',
			'features.subscription.ctaAlreadyBusiness' => 'Zaten Business planındasınız',
			'features.subscription.giftBannerTitle' => 'Hediye abonelik aktif',
			'features.subscription.giftBannerBody' => '{date} tarihine kadar ücretsiz kullanım. Satın alırsanız hediye süreniz korunur.',
			'features.subscription.sourceGift' => 'Hediye',
			'features.subscription.sourceStore' => 'Mağaza',
			'features.subscription.validUntilLabel' => 'Geçerli',
			'features.subscription.annualSaveHint' => 'Yıllık ödemede daha avantajlı',
			'features.subscription.quotaNearHint' => 'Bina kotanıza yaklaşıyorsunuz. Business ile sınırsız devam edin.',
			'features.reports.menuDownload' => 'Rapor indir',
			'features.reports.sheetTitle' => 'PDF rapor',
			'features.reports.reportTypeLabel' => 'Rapor türü',
			'features.reports.typeMonthly' => 'Aylık özet',
			'features.reports.typeAnnual' => 'Yıllık özet',
			'features.reports.periodHintMonthly' => '{month} {year} dönemi için rapor',
			'features.reports.periodHintAnnual' => '{year} yılı için yıllık rapor',
			'features.reports.fieldMonth' => 'Ay',
			'features.reports.fieldYear' => 'Yıl',
			_ => null,
		} ?? switch (path) {
			'features.reports.selectMonthTitle' => 'Ay seçin',
			'features.reports.selectYearTitle' => 'Yıl seçin',
			'features.reports.download' => 'Raporu göster',
			'features.reports.downloading' => 'Rapor hazırlanıyor…',
			'features.reports.previewTitle' => 'Rapor önizleme',
			'features.reports.pdfPreviewHint' => 'İki parmakla yakınlaştırıp kaydırabilirsiniz.',
			'features.reports.pdfPreviewUnavailable' => 'PDF bu cihazda açılamadı. Alttaki «Raporu paylaş» ile başka bir uygulamada açabilirsiniz.',
			'features.reports.shareReport' => 'Raporu paylaş',
			'features.reports.shareFailed' => 'Rapor paylaşılamadı. Tekrar deneyin.',
			'features.reports.failed' => 'Rapor oluşturulamadı. Tekrar deneyin.',
			'features.dashboard.allBuildings' => 'Tüm Binalar',
			'features.dashboard.properties' => 'Binalar',
			'features.dashboard.selectBuilding' => 'Bina seç',
			'features.dashboard.searchBuildings' => 'Bina adı veya adres ara',
			'features.dashboard.buildingPickerTapHint' => 'Dokunarak bina arayın ve seçin',
			'features.dashboard.allBuildingsSummary' => '{count} bina',
			'features.dashboard.buildingUnitsSummary' => '{apartments} daire',
			'features.dashboard.collectionRate' => 'Tahsilat Oranı',
			'features.dashboard.overduePayments' => 'Geciken Ödeme',
			'features.dashboard.openTicketRequests' => 'Açık Talep',
			'features.dashboard.monthTotalExpense' => 'Bu Ay Toplam Gider',
			'features.dashboard.pendingDekonts' => 'Bekleyen Dekont',
			'features.dashboard.duesCollectionStatus' => 'Aidat Tahsilat Durumu',
			'features.dashboard.financeTrendTitle' => 'Son 6 Ay',
			'features.dashboard.incomeExpenseComparison' => 'Gelir / Gider Karşılaştırması',
			'features.dashboard.last6Months' => 'Son 6 Ay',
			'features.dashboard.collectedDues' => 'Toplanan Aidat',
			'features.dashboard.totalExpense' => 'Toplam Gider',
			'features.dashboard.ticketStatusTitle' => 'Talep Durumu',
			'features.dashboard.ticketOpen' => 'Açık',
			'features.dashboard.ticketInProgress' => 'Onaylandı',
			'features.dashboard.ticketResolved' => 'Yapıldı',
			'features.dashboard.overdueApartments' => 'Ödemesi Geciken Daireler',
			'features.dashboard.apartmentCountBadge' => '{count} daire',
			'features.dashboard.legendPaid' => 'Ödendi',
			'features.dashboard.legendOverdue' => 'Gecikmiş',
			'features.dashboard.legendPending' => 'Bekliyor',
			'features.dashboard.legendUnit' => '{count} aidat',
			'features.dashboard.remind' => 'Hatırlat',
			'features.dashboard.remindAll' => 'Tümüne Hatırlat',
			'features.dashboard.remindSent' => 'Hatırlatma gönderildi',
			'features.dashboard.remindAllSent' => '{count} sakine hatırlatma gönderildi.',
			'features.dashboard.remindCooldown' => 'Bu aidat için son 24 saat içinde hatırlatma gönderildi.',
			'features.dashboard.remindNoRecipient' => 'Bu dairede hatırlatma gönderilecek sakin bulunamadı.',
			'features.dashboard.apartmentTitle' => 'Daire {number}',
			'features.dashboard.apartmentShortLabel' => 'D{number}',
			'features.dashboard.apartmentWithFloor' => 'Daire {number} · {floor}. Kat',
			'features.dashboard.noOverdueApartments' => 'Geciken ödeme bulunmuyor',
			'features.dashboard.noChartData' => 'Henüz yeterli veri yok',
			'features.dashboard.noBuildingsEmptyMessage' => 'Henüz site veya binanız yok. Yönetime başlamak için ilkini ekleyin.',
			'features.dashboard.noBuildingsEmptyCta' => 'Bina Ekle',
			'features.dashboard.noBuildingsEmptyCtaSite' => 'Site Ekle',
			'features.dashboard.noResidentsInviteMessage' => 'Bu binadaki dairelere henüz kimse atanmamış. Sakinleri davet ederek yönetime başlayabilirsiniz.',
			'features.dashboard.noResidentsInviteCta' => 'Yeni Sakin Davet Et',
			'features.dashboard.pendingInvitesCount' => '{count} bekleyen davet',
			'features.dashboard.noBlocksInviteMessage' => 'Bu sitede henüz bina yok. İlk bloğu ekleyerek yönetime başlayabilirsiniz.',
			'features.dashboard.noBlocksInviteCta' => 'Siteye Bina Ekle',
			'features.dashboard.seeMoreOverdue' => 'Daha fazlası (+{count})',
			'features.dashboard.payNow' => 'Şimdi Öde',
			'features.dashboard.overduePaymentsBadge' => '{count} gecikmiş ödeme',
			'features.dashboard.residentOverduePaymentsBadge' => '{count} aidatınız gecikmiş',
			'features.dashboard.featuredDuePeriod' => '{month} {year} aidatı',
			'features.dashboard.residentFeaturedDuePeriod' => '{month} {year} aidatınız',
			'features.dashboard.noBuildingTitle' => 'Şu an bir binada değilsiniz',
			'features.dashboard.noBuildingBody' => 'Yöneticinizin davet kodunu veya paylaşım linkini kullanarak yeni binanıza katılabilirsiniz.',
			'features.dashboard.joinBuildingCta' => 'Binaya Katıl',
			'features.dashboard.rejoinSheetTitle' => 'Yeni Binaya Katıl',
			'features.dashboard.rejoinSheetSubtitle' => 'Yöneticinizin verdiği davet kodunu girin',
			'features.dashboard.rejoinBuildingLabel' => 'Katılacağınız yer',
			'features.dashboard.rejoinSuccess' => 'Binaya başarıyla katıldınız',
			'features.dashboard.rejoinFailed' => 'Binaya katılım tamamlanamadı',
			'features.dashboard.residentDebtAndPaySubtitle' => 'Aidat borcunuzu buradan görüntüleyip ödeyebilirsiniz.',
			'features.dashboard.duesStatusAction' => 'Aidat Durumu',
			'features.dashboard.overdueDuesBadge' => '{count} gecikmiş aidat',
			'features.dashboard.dataWarningBanner' => '{count} bölüm yüklenemedi. Çekerek yeniden dene.',
			'features.dashboard.sitesSection' => 'Siteler',
			'features.dashboard.independentBuildingsSection' => 'Bağımsız Binalar',
			'features.dashboard.sitePickerSummary' => '{name} · {count} bina',
			'features.dashboard.siteScopeSummary' => '{count} bina',
			'features.dashboard.activityHistory.title' => 'Son Hareketler',
			'features.dashboard.activityHistory.rangeToday' => 'Bugün',
			'features.dashboard.activityHistory.rangeThisWeek' => 'Bu Hafta',
			'features.dashboard.activityHistory.rangeThisMonth' => 'Bu Ay',
			'features.dashboard.activityHistory.rangeThreeMonths' => '3 Ay',
			'features.dashboard.activityHistory.rangeSixMonths' => '6 Ay',
			'features.dashboard.activityHistory.emptyTitle' => 'Bu dönemde hareketiniz yok',
			'features.dashboard.activityHistory.emptySubtitle' => 'Seçtiğiniz aralıkta ödeme veya duyuru görünmüyor.',
			'features.dues.detailTitle' => 'Aidat Detayı',
			'features.dues.collectPayment' => 'Ödeme Al',
			'features.dues.collectPaymentConfirmTitle' => 'Elden ödeme alınsın mı?',
			'features.dues.collectPaymentConfirmBody' => '{apartment} — {period} aidatının kalan {amount} tutarı ödendi olarak işaretlenecek.',
			'features.dues.reviewDekont' => 'Dekont İncele',
			'features.dues.paymentDetail' => 'Ödeme Detayı',
			'features.dues.amountLabel' => 'Tutar',
			'features.dues.periodLabel' => 'Dönem',
			'features.dues.resident.paidStatus' => 'Ödediniz',
			'features.dues.resident.overdueStatus' => 'Aidatınız gecikmiş',
			'features.dues.resident.pendingStatus' => 'Ödemeniz bekliyor',
			'features.dues.resident.waivedStatus' => 'Bu dönem muaftınız',
			'features.dues.resident.overdueDetail' => 'Aidatınız {days} gündür gecikmiş',
			'features.dues.resident.pendingDetail' => 'Son ödeme tarihi {day} {month}',
			'features.dues.resident.paidLateSummary' => '{date} tarihinde ödediniz · {days} gün gecikme',
			'features.dues.resident.paidOnTimeSummary' => '{date} tarihinde ödediniz',
			'features.dues.resident.duesUpToDate' => 'Aidatlarınız güncel',
			'features.dues.resident.debtBannerOverdue' => '{count} aidatınız gecikmiş · {amount}',
			'features.dues.resident.debtBannerPending' => '{count} aidatınız bekliyor · {amount}',
			'features.dues.resident.paymentRecordsLabel' => 'Ödeme kayıtları',
			'features.dues.resident.ledgerPaidSubtitle' => '{date}\'te ödendi',
			'features.dues.resident.ledgerOverdueSubtitle' => '{days} gündür gecikti',
			'features.dues.resident.ledgerPendingSubtitle' => 'Son ödeme: {date}',
			'features.dues.resident.badgePaid' => 'Ödendi',
			'features.dues.resident.badgePending' => 'Bekliyor',
			'features.dues.resident.badgeOverdue' => 'Gecikmiş',
			'features.dues.resident.badgeWaived' => 'Muaf',
			'features.dues.transactions.title' => 'Aidat Durum Özeti',
			'features.dues.transactions.residentTitle' => 'İşlem Geçmişiniz',
			'features.dues.transactions.emptyTitle' => 'Henüz işlem yok',
			'features.dues.transactions.emptySubtitle' => 'Dekont onayları ve manuel ödemeler burada listelenir.',
			'features.dues.transactions.residentEmptyTitle' => 'Henüz bir işleminiz yok',
			'features.dues.transactions.residentEmptySubtitle' => 'Yaptığınız ödemeler ve dekontlarınız burada görünür.',
			'features.dues.transactions.sourceReceipt' => 'Dekont',
			'features.dues.transactions.sourceManual' => 'Elden',
			'features.dues.transactions.statusApproved' => 'Onaylı',
			'features.dues.transactions.statusPending' => 'Beklemede',
			'features.dues.transactions.statusRejected' => 'Reddedildi',
			'features.dues.transactions.unknownApartment' => 'Daire bilgisi yok',
			'features.dues.transactions.residentPaidByManual' => 'Aidatı elden ödediniz',
			'features.dues.transactions.residentPaidByReceipt' => 'Aidatı dekontla ödediniz',
			'features.dues.transactions.residentDekontPending' => 'Dekontunuz onay bekliyor',
			'features.dues.transactions.residentDekontRejected' => 'Dekontunuz reddedildi',
			'features.faz2.sectionTitle' => 'Faz 2',
			'features.faz2.tickets' => 'Talepler',
			'features.faz2.expenses' => 'Giderler',
			'features.faz2.announcement' => 'Duyuru',
			'features.welcome.skip' => 'Geç',
			'features.welcome.next' => 'İleri',
			'features.welcome.start' => 'Başla',
			'features.welcome.skipSemantics' => 'Tanıtımı geç',
			'features.welcome.nextSemantics' => 'Sonraki sayfa',
			'features.welcome.startSemantics' => 'Tanıtımı bitir ve devam et',
			'features.welcome.pageSemantics' => 'Tanıtım sayfası {current} / {total}',
			'features.welcome.dotsSemantics' => 'Sayfa {current} / {total}',
			'features.welcome.page1Title' => 'AidatPanel\'e Hoş Geldiniz',
			'features.welcome.page1Body' => 'Apartmanınızı veya sitenizi cebinizden yönetin. Kurulum sadece birkaç dakika sürer.',
			'features.welcome.page2Title' => 'Tek Hesap, Sınırsız Kontrol',
			'features.welcome.page2Body' => 'Tek bir binayı da yönetseniz, birden fazla bloklu bir siteyi de — hepsi aynı hesaptan, aynı ekrandan.',
			'features.welcome.page3Title' => 'Dekont Yükleyin, Gerisini Bırakın',
			'features.welcome.page3Body' => 'Sakinleriniz dekontu yükler, sistem tutarı ve tarihi otomatik okur. Siz sadece göz atıp onaylarsınız.',
			'features.welcome.page4Title' => 'Herkes Anında Haberdar Olsun',
			'features.welcome.page4Body' => 'Ödeme, duyuru ve talep güncellemeleri anlık bildirimle herkese ulaşır, kimse geride kalmaz.',
			'features.welcome.page5Title' => 'Şeffaf ve Düzenli',
			'features.welcome.page5Body' => 'Giderler kayıt altında, talepler tek ekrandan takip edilir. Herkes nerede olduğunuzu bilir.',
			'features.featureTour.next' => 'İleri',
			'features.featureTour.skip' => 'Atla',
			'features.featureTour.done' => 'Tamam',
			'features.featureTour.replayTitle' => 'Uygulama rehberi',
			'features.featureTour.managerSelectorTitle' => 'Bina veya site seçin',
			'features.featureTour.managerSelectorBody' => 'Yönettiğiniz site veya binayı buradan değiştirirsiniz. Özet ve listeler seçiminize göre güncellenir.',
			'features.featureTour.managerSummaryTitle' => 'Aidat özeti',
			'features.featureTour.managerSummaryBody' => 'Toplanan ve bekleyen aidat tutarlarını bu kartta görürsünüz.',
			'features.featureTour.managerQuickTitle' => 'Hızlı işlemler',
			'features.featureTour.managerQuickBody' => 'Aidat durumu, talepler, giderler ve duyuru için kısayollar burada.',
			'features.featureTour.managerNavTitle' => 'Alt menü',
			'features.featureTour.managerNavBody' => 'Ana sayfa, mülkler, aidatlar ve ayarlar sekmeleri arasında geçiş yapın.',
			'features.featureTour.managerNotifTitle' => 'Bildirimler',
			'features.featureTour.managerNotifBody' => 'Ödeme, talep ve duyuru bildirimlerine buradan ulaşırsınız.',
			'features.featureTour.residentSummaryTitle' => 'Aidat durumunuz',
			'features.featureTour.residentSummaryBody' => 'Bu ayki borcunuzu ve ödeme durumunu bu kartta görürsünüz.',
			'features.featureTour.residentQuickTitle' => 'Hızlı işlemler',
			'features.featureTour.residentQuickBody' => 'Aidatlarınızı ve arıza taleplerinizi buradan hızlıca açabilirsiniz.',
			'features.featureTour.residentNavTitle' => 'Alt menü',
			'features.featureTour.residentNavBody' => 'Ana sayfa, aidatlar, talepler ve ayarlar sekmeleri arasında geçiş yapın.',
			'features.featureTour.residentNotifTitle' => 'Bildirimler',
			'features.featureTour.residentNotifBody' => 'Yönetimden gelen duyuru ve ödeme bildirimlerini burada görürsünüz.',
			'legal.companyName' => 'Vefa Yazılım',
			'legal.contactEmail' => 'store@vefayazilim.com',
			'legal.contactBlock' => 'Veri sorumlusu: Vefa Yazılım\nE-posta: store@vefayazilim.com',
			'legal.updatedLabel' => 'Son güncelleme',
			'legal.updatedDate' => 'Haziran 2026',
			'legal.privacyIntro' => 'Bu metin, Vefa Yazılım tarafından sunulan AidatPanel mobil uygulamasını kullanırken kişisel verilerinizin nasıl işlendiğini açıklar. Uygulamayı kullanmaya devam ederek bu politikayı okuduğunuzu kabul etmiş sayılırsınız.',
			'legal.privacyS1Title' => '1. Veri sorumlusu',
			'legal.privacyS1Body' => 'AidatPanel hizmeti kapsamında kişisel verileriniz, veri sorumlusu Vefa Yazılım tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuata uygun olarak işlenir. KVKK ve gizlilik talepleriniz için: store@vefayazilim.com',
			'legal.privacyS2Title' => '2. Toplanan veriler',
			'legal.privacyS2Body' => 'Hesap bilgileri (ad, e-posta, telefon, dil tercihi), apartman ve daire ilişkisi, aidat ve ödeme kayıtları, destek talepleri, duyuru ve bildirim tercihleri, dekont ve makbuz görselleri (yüklediğinizde), cihaz bildirim anahtarı (FCM) ve güvenli oturum bilgileri (şifrelenmiş token) işlenebilir.',
			'legal.privacyS3Title' => '3. İşleme amaçları',
			'legal.privacyS3Body' => 'Verileriniz; aidat ve gider yönetimi, tahsilat ve dekont süreçleri, apartman içi iletişim ve duyurular, kimlik doğrulama, hizmet güvenliği, yasal yükümlülükler ve size bildirim göndermek amacıyla işlenir.',
			'legal.privacyS4Title' => '4. Saklama ve güvenlik',
			'legal.privacyS4Body' => 'Veriler güvenli sunucularda saklanır; iletişim HTTPS ile şifrelenir. Oturum bilgileri cihazınızda güvenli depolamada tutulur. Yasal zorunluluklar dışında veriler, hizmet ilişkisi süresince ve mevzuattaki süreler boyunca muhafaza edilir.',
			'legal.privacyS5Title' => '5. Paylaşım',
			'legal.privacyS5Body' => 'Kişisel verileriniz üçüncü taraflara satılmaz. Yalnızca hizmetin sunulması için gerekli altyapı sağlayıcıları (barındırma, bildirim servisi vb.) ve kanunen yetkili kurumlarla, mevzuata uygun şekilde paylaşılabilir.',
			'legal.privacyS6Title' => '6. Haklarınız',
			'legal.privacyS6Body' => 'KVKK kapsamında verilerinize erişme, düzeltme, silme, işlemeyi kısıtlama ve itiraz etme haklarına sahipsiniz. Hesap kapatma (soft delete) Ayarlar üzerinden yapılabilir; yasal saklama gerektiren kayıtlar anonimleştirilerek tutulabilir. Başvurularınızı store@vefayazilim.com adresine iletebilirsiniz.',
			'legal.kvkkIntro' => '6698 sayılı Kanun uyarınca Vefa Yazılım tarafından işlenen kişisel verilerinize ilişkin aydınlatma metnidir.',
			'legal.kvkkS1Title' => 'Veri sorumlusu ve iletişim',
			'legal.kvkkS1Body' => 'AidatPanel kapsamındaki kişisel veri işleme faaliyetleri için veri sorumlusu Vefa Yazılım’dır. KVKK taleplerinizi store@vefayazilim.com adresine veya uygulamada kayıtlı e-posta adresinizle iletebilirsiniz.',
			'legal.kvkkS2Title' => 'İşlenen veri kategorileri',
			'legal.kvkkS2Body' => 'Kimlik ve iletişim, müşteri işlem (aidat, ödeme, gider), görsel kayıt (dekont), işlem güvenliği (log, token) ve pazarlama/iletişim (bildirim izni) kategorilerinde veri işlenebilir.',
			'legal.kvkkS3Title' => 'İşleme amaçları ve hukuki sebepler',
			'legal.kvkkS3Body' => 'Verileriniz; sözleşmenin kurulması ve ifası, hukuki yükümlülük, meşru menfaat ve açık rızanız (bildirimler gibi) kapsamında işlenir.',
			'legal.kvkkS4Title' => 'Aktarım',
			'legal.kvkkS4Body' => 'Veriler, yurt içinde barındırma ve teknik hizmet sağlayıcılarına, hizmetin gerektirdiği ölçüde aktarılabilir. Aktarım yapılan taraflarla gerekli güvenlik önlemleri alınır.',
			'legal.kvkkS5Title' => 'Toplama yöntemi',
			'legal.kvkkS5Body' => 'Veriler; uygulama formları, otomatik kayıtlar, yüklediğiniz belgeler ve bildirim altyapısı aracılığıyla elektronik ortamda toplanır.',
			'legal.kvkkS6Title' => 'İlgili kişi hakları',
			'legal.kvkkS6Body' => 'Kanunun 11. maddesi kapsamındaki haklarınızı kullanmak için talebinizi Vefa Yazılım’a (store@vefayazilim.com) iletebilirsiniz; başvurularınız mevzuattaki sürelerde yanıtlanır.',
			'legal.helpIntro' => 'Yardım merkezi hazırlanıyor',
			'legal.helpBody' => 'Sık sorulan sorular, adım adım rehberler ve destek kanalları yakında bu bölümde yer alacak. Uygulama desteği için: store@vefayazilim.com (Vefa Yazılım). Acil apartman işleri için yöneticiniz veya site yönetiminizle iletişime geçebilirsiniz.',
			'db_context.user_entry' => 'Kayıt: {value}',
			'db_context.building_name' => 'Bina: {value}',
			'db_context.apartment_label' => 'Daire: {value}',
			'db_context.code_value' => 'Kod: {value}',
			'db_context.expiry_date' => 'Son kullanma: {value}',
			_ => null,
		};
	}
}
