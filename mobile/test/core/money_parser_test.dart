import 'package:aidatpanel/core/utils/money_parser.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('AppMoneyParser.tryParse', () {
    test('plain integers and Turkish decimal comma', () {
      expect(AppMoneyParser.tryParse('1250'), 1250);
      expect(AppMoneyParser.tryParse('1250,5'), 1250.5);
      expect(AppMoneyParser.tryParse('1250,50'), 1250.5);
      expect(AppMoneyParser.tryParse('0,99'), 0.99);
    });

    test(
      'Turkish thousands separator is not read as a decimal point [ARC-02]',
      () {
        expect(AppMoneyParser.tryParse('1.250'), 1250);
        expect(AppMoneyParser.tryParse('12.500'), 12500);
        expect(AppMoneyParser.tryParse('1.250.000'), 1250000);
        expect(AppMoneyParser.tryParse('1.250,50'), 1250.5);
        expect(AppMoneyParser.tryParse('1.250.000,75'), 1250000.75);
      },
    );

    test('dot with one or two decimals is a decimal point', () {
      expect(AppMoneyParser.tryParse('12.5'), 12.5);
      expect(AppMoneyParser.tryParse('1250.50'), 1250.5);
    });

    test('English grouping with decimal point', () {
      expect(AppMoneyParser.tryParse('1,250.50'), 1250.5);
    });

    test('currency symbols, TL suffix and spaces are ignored', () {
      expect(AppMoneyParser.tryParse('₺ 1 250,00'), 1250);
      expect(AppMoneyParser.tryParse('1.250,00 TL'), 1250);
      expect(AppMoneyParser.tryParse('  750  '), 750);
      expect(AppMoneyParser.tryParse('1250TL'), 1250);
    });

    test('invalid input returns null', () {
      expect(AppMoneyParser.tryParse(null), isNull);
      expect(AppMoneyParser.tryParse(''), isNull);
      expect(AppMoneyParser.tryParse('abc'), isNull);
      expect(AppMoneyParser.tryParse('-5'), isNull);
      expect(AppMoneyParser.tryParse('1,2,3'), isNull);
      expect(AppMoneyParser.tryParse('12,345'), isNull);
      expect(AppMoneyParser.tryParse('1.2345'), isNull);
      expect(AppMoneyParser.tryParse('1..2'), isNull);
      expect(AppMoneyParser.tryParse('0.250'), isNull);
    });
  });
}
