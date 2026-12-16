import 'package:aidatpanel/core/utils/app_currency_format.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('AppCurrencyFormat [UX-05, ARC-21]', () {
    test('formatAuto: tam tutar kuruşsuz, binlik ayraçlı', () {
      expect(AppCurrencyFormat.formatAuto(1250, languageCode: 'tr'), '₺1.250');
      expect(AppCurrencyFormat.formatAuto(0, languageCode: 'tr'), '₺0');
    });

    test('formatAuto: kuruş atılmaz', () {
      expect(AppCurrencyFormat.formatAuto(1250.5, languageCode: 'tr'),
          '₺1.250,50');
      expect(AppCurrencyFormat.formatAuto(99.99, languageCode: 'tr'), '₺99,99');
    });

    test('formatAuto: verilen sembol kullanılır', () {
      expect(
        AppCurrencyFormat.formatAuto(1250, languageCode: 'tr', symbol: '\$'),
        '\$1.250',
      );
    });

    test('formatWithCode: binlik ayraç, ₺ başta, diğer kodlar sonda', () {
      expect(AppCurrencyFormat.formatWithCode(1250.5, 'TRY', languageCode: 'tr'),
          '₺1.250,50');
      expect(
          AppCurrencyFormat.formatWithCode(1250, null,
              languageCode: 'tr', decimalDigits: 0),
          '₺1.250');
      expect(AppCurrencyFormat.formatWithCode(1250.5, 'USD', languageCode: 'tr'),
          '1.250,50 USD');
    });

    test('format/formatWithCode: varsayılan tek kural (tam → kuruşsuz) [UX-23]',
        () {
      expect(AppCurrencyFormat.format(1250, languageCode: 'tr'), '₺1.250');
      expect(AppCurrencyFormat.format(1250.5, languageCode: 'tr'), '₺1.250,50');
      expect(AppCurrencyFormat.formatWithCode(1250, 'TRY', languageCode: 'tr'),
          '₺1.250');
    });

    test('formatWithCode: İngilizce locale', () {
      expect(AppCurrencyFormat.formatWithCode(1250.5, 'TRY', languageCode: 'en'),
          '₺1,250.50');
    });
  });
}
