/// Parses money amounts typed by users (Turkish format first).
///
/// Use this for every user-entered amount instead of `double.tryParse`.
/// `double.tryParse('1.250')` returns 1.25, but a Turkish user typing
/// "1.250" means one thousand two hundred fifty. [ARC-02]
///
/// Accepted:
/// - `1250`, `1250,5`, `1250,50` (comma = decimal separator)
/// - `1.250`, `1.250.000`, `1.250,50` (dot = thousands separator)
/// - `12.5`, `1250.50` (single dot followed by 1–2 digits = decimal point)
/// - `1,250.50` (English grouping when both separators appear)
/// - `₺`, `TL` and spaces are ignored
///
/// Returns `null` for empty, negative, malformed or ambiguous input
/// (e.g. `12,345`, `1.2345`). The result is rounded to 2 decimals.
class AppMoneyParser {
  AppMoneyParser._();

  // First group has no leading zero: "0.250" is not two hundred fifty.
  static final RegExp _thousandsDots = RegExp(r'^[1-9]\d{0,2}(\.\d{3})+$');
  static final RegExp _thousandsCommas = RegExp(r'^[1-9]\d{0,2}(,\d{3})+$');
  static final RegExp _digits = RegExp(r'^\d+$');
  static final RegExp _decimal = RegExp(r'^\d+(\.\d{1,2})?$');

  static double? tryParse(String? input) {
    if (input == null) return null;
    var s = input
        .replaceAll('₺', '')
        .replaceAll(RegExp(r'TL', caseSensitive: false), '')
        .replaceAll(RegExp(r'\s'), '');
    if (s.isEmpty) return null;

    final lastDot = s.lastIndexOf('.');
    final lastComma = s.lastIndexOf(',');
    String normalized;

    if (lastDot >= 0 && lastComma >= 0) {
      // Both present: the one that comes last is the decimal separator.
      final decimalSep = lastComma > lastDot ? ',' : '.';
      final groupSep = decimalSep == ',' ? '.' : ',';
      final sepIndex = decimalSep == ',' ? lastComma : lastDot;
      final intPart = s.substring(0, sepIndex);
      final fracPart = s.substring(sepIndex + 1);
      final groupPattern = groupSep == '.' ? _thousandsDots : _thousandsCommas;
      if (!groupPattern.hasMatch(intPart) && !_digits.hasMatch(intPart)) {
        return null;
      }
      normalized = '${intPart.replaceAll(groupSep, '')}.$fracPart';
    } else if (lastComma >= 0) {
      // Comma only: Turkish decimal comma, at most 2 decimals.
      if (','.allMatches(s).length > 1) return null;
      normalized = s.replaceAll(',', '.');
    } else if (lastDot >= 0) {
      if (_thousandsDots.hasMatch(s)) {
        normalized = s.replaceAll('.', '');
      } else {
        normalized = s;
      }
    } else {
      normalized = s;
    }

    if (!_decimal.hasMatch(normalized)) return null;
    final value = double.tryParse(normalized);
    if (value == null || value.isNaN || value.isInfinite) return null;
    return (value * 100).roundToDouble() / 100;
  }
}
