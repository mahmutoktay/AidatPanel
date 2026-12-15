import '../domain/entities/building_entity.dart';
import '../../../core/utils/app_date_format.dart';
import '../../../l10n/strings.g.dart';

/// Davet kodu özelliği için yardımcı saf fonksiyonlar.
class InviteCodeHelpers {
  InviteCodeHelpers._();

  /// DateTime → "06.05.2026"
  static String formatDate(DateTime date) {
    return AppDateFormat.dateNumeric(date);
  }

  /// Liste kartları: üst satır kod, alt satır kalan süre.
  static ({String primary, String remaining}) activeCodeListSubtitle({
    required String activeCodeLabel,
    required String code,
    required Duration remaining,
  }) {
    return (
      primary: '$activeCodeLabel: $code •',
      remaining: remainingText(remaining),
    );
  }

  /// Süre: "5 gün 3 saat", "12 saat 30 dk", "45 dk", "Süresi doldu" (slang). [UX-32]
  static String remainingText(Duration d) {
    final t = LocaleSettings.instance.currentTranslations
        .features.buildings.inviteTime;
    if (d.isNegative) return t.expired;
    if (d.inDays > 0) {
      final hours = d.inHours - d.inDays * 24;
      return hours > 0
          ? t.daysHours
              .replaceAll('{days}', '${d.inDays}')
              .replaceAll('{hours}', '$hours')
          : t.days.replaceAll('{days}', '${d.inDays}');
    }
    if (d.inHours > 0) {
      final mins = d.inMinutes - d.inHours * 60;
      return mins > 0
          ? t.hoursMinutes
              .replaceAll('{hours}', '${d.inHours}')
              .replaceAll('{minutes}', '$mins')
          : t.hours.replaceAll('{hours}', '${d.inHours}');
    }
    return t.minutes.replaceAll('{minutes}', '${d.inMinutes}');
  }

  /// Paylaşılacak mesajı oluşturur (uygulama dilinde). [apartmentLabel]
  /// ekranda gösterilen etikettir ("Daire 12"); "Daire: Daire 12" tekrarı yok.
  static String buildShareMessage({
    required String code,
    required BuildingEntity building,
    required String apartmentLabel,
    required DateTime expiresAt,
  }) {
    final t = LocaleSettings.instance.currentTranslations
        .features.buildings.inviteShare;
    String line(String template, String value) =>
        template.replaceAll('{value}', value);
    final buffer = StringBuffer('${t.header}\n\n');
    final siteName = building.siteName?.trim();
    if (siteName != null && siteName.isNotEmpty) {
      buffer.writeln(line(t.site, siteName));
    }
    final blockLabel = building.blockLabel?.trim();
    if (blockLabel != null && blockLabel.isNotEmpty) {
      buffer.writeln(line(t.block, blockLabel));
    }
    buffer
      ..writeln(line(t.building, building.displayName))
      ..writeln(apartmentLabel)
      ..writeln('${line(t.code, code)}\n')
      ..writeln(
        '${t.join.replaceAll('{url}', 'https://aidatpanel.com/join?code=$code')}\n',
      )
      ..writeln('${t.expires.replaceAll('{date}', formatDate(expiresAt))}\n')
      ..write(t.footer);
    return buffer.toString();
  }

  /// Sonuç ekranı alt başlığı: site + blok + daire.
  static String resultSubtitle({
    required BuildingEntity building,
    required String apartmentLabel,
  }) {
    final siteName = building.siteName?.trim();
    if (siteName != null && siteName.isNotEmpty) {
      final block = building.blockLabel?.trim();
      if (block != null && block.isNotEmpty) {
        return '$siteName • $block • $apartmentLabel';
      }
      return '$siteName • ${building.displayName} • $apartmentLabel';
    }
    return '${building.displayName} • $apartmentLabel';
  }
}
