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

  static String format(
    num value, {
    String? languageCode,
    int decimalDigits = 2,
  }) =>
      standard(
        languageCode: languageCode,
        decimalDigits: decimalDigits,
      ).format(value);

  /// Tam tutarsa kuruşsuz (`₺1.250`), kuruşu varsa iki ondalıkla (`₺1.250,50`).
  /// Liste satırı ve rozetlerde `toStringAsFixed(0)` kuruşu sessizce atıyordu. [ARC-21]
  static String formatAuto(
    num value, {
    String? languageCode,
    String? symbol,
  }) {
    final isWhole = (value * 100).round() % 100 == 0;
    return NumberFormat.currency(
      locale: AppIntlLocale.resolve(languageCode),
      symbol: symbol ?? AppCurrencyFormat.symbol,
      decimalDigits: isWhole ? 0 : 2,
    ).format(value);
  }

  /// `1.250,50 ₺` — para birimi kodu sonda, binlik ayraçlı. [UX-05]
  static String formatWithCode(
    num value,
    String? currencyCode, {
    String? languageCode,
    int decimalDigits = 2,
  }) {
    final formatted = NumberFormat.decimalPatternDigits(
      locale: AppIntlLocale.resolve(languageCode),
      decimalDigits: decimalDigits,
    ).format(value);
    return '$formatted ${displaySymbol(currencyCode)}';
  }
}
