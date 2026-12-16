import 'package:intl/intl.dart';

import 'app_intl_locale.dart';

/// Para formatı — şimdilik her zaman ₺; ileride locale-aware genişletilebilir.
abstract final class AppCurrencyFormat {
  /// Gelecekte: (symbol, isoCode) döndürülebilir.
  static const String symbol = '₺';
  static const String isoCode = 'TRY';

  /// API/DB ISO kodunu UI sembolüne çevirir (`TRY` → `₺`).
  static String displaySymbol(String? code) {
    if (code == null || code.trim().isEmpty) return symbol;
    final normalized = code.trim().toUpperCase();
    if (normalized == 'TRY' || normalized == 'TL') return symbol;
    return code.trim();
  }

  static NumberFormat standard({
    String? languageCode,
    int decimalDigits = 2,
  }) =>
      NumberFormat.currency(
        locale: AppIntlLocale.resolve(languageCode),
        symbol: symbol,
        decimalDigits: decimalDigits,
      );

  /// Ekranda tutar gösterimi için tek kural: [decimalDigits] verilmezse
  /// tam tutar kuruşsuz (`₺1.250`), kuruşlu tutar iki ondalıklı (`₺1.250,50`).
  /// Aynı tutar bir ekranda `₺1.250`, diğerinde `₺1.250,00` görünmesin. [UX-23]
  static String format(
    num value, {
    String? languageCode,
    int? decimalDigits,
  }) =>
      standard(
        languageCode: languageCode,
        decimalDigits: decimalDigits ?? autoDecimalDigits(value),
      ).format(value);

  /// Tam tutarsa 0, kuruşu varsa 2.
  static int autoDecimalDigits(num value) =>
      (value * 100).round() % 100 == 0 ? 0 : 2;

  /// Tam tutarsa kuruşsuz (`₺1.250`), kuruşu varsa iki ondalıkla (`₺1.250,50`).
  /// Liste satırı ve rozetlerde `toStringAsFixed(0)` kuruşu sessizce atıyordu. [ARC-21]
  static String formatAuto(
    num value, {
    String? languageCode,
    String? symbol,
  }) {
    return NumberFormat.currency(
      locale: AppIntlLocale.resolve(languageCode),
      symbol: symbol ?? AppCurrencyFormat.symbol,
      decimalDigits: autoDecimalDigits(value),
    ).format(value);
  }

  /// Binlik ayraçlı tutar. ₺ uygulamanın her yerinde olduğu gibi başta (`₺1.250,50`);
  /// başka para birimlerinde kod sonda kalır (`1.250,50 USD`). [UX-05][UX-40]
  static String formatWithCode(
    num value,
    String? currencyCode, {
    String? languageCode,
    int? decimalDigits,
  }) {
    final formatted = NumberFormat.decimalPatternDigits(
      locale: AppIntlLocale.resolve(languageCode),
      decimalDigits: decimalDigits ?? autoDecimalDigits(value),
    ).format(value);
    final sym = displaySymbol(currencyCode);
    return sym == symbol ? '$sym$formatted' : '$formatted $sym';
  }
}
