import 'package:aidatpanel/core/utils/tr_text_case.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('toUpperCaseTr uses dotted capital I', () {
    expect('fatura tarihi'.toUpperCaseTr(), 'FATURA TARİHİ');
    expect('ılık'.toUpperCaseTr(), 'ILIK');
    expect('şüphe çiğ öğün'.toUpperCaseTr(), 'ŞÜPHE ÇİĞ ÖĞÜN');
  });

  test('toUpperCaseUi follows language code', () {
    expect('sakin bilgisi'.toUpperCaseUi('tr'), 'SAKİN BİLGİSİ');
    expect('invoice'.toUpperCaseUi('en'), 'INVOICE');
  });
}
