import '../../l10n/strings.g.dart';

/// Türkçe büyük harf dönüşümü: Dart `toUpperCase()` `i`'yi `I` yapar,
/// Türkçede `İ` olmalı ("Fatura tarihi" → "FATURA TARİHİ").
extension TrTextCase on String {
  /// Her zaman Türkçe kurallarla büyütür (kişi adı baş harfleri vb.).
  String toUpperCaseTr() => replaceAll('i', 'İ').toUpperCase();

  /// Uygulama dili Türkçeyse Türkçe kurallarla, değilse standart büyütür.
  /// Arayüz etiketleri için bunu kullanın.
  String toUpperCaseUi([String? languageCode]) {
    final code = languageCode ?? LocaleSettings.currentLocale.languageCode;
    return code == 'tr' ? toUpperCaseTr() : toUpperCase();
  }
}
