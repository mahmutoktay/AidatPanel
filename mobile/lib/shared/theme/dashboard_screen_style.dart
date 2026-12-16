import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_sizes.dart';

/// Yönetici / sakin dashboard ortak görsel sabitleri.
abstract final class DashboardScreenStyle {
  static const double cardRadius = 18;
  static const double chipRadius = 22;
  static const double pillRadius = 14;
  static const double iconBoxSize = 32;
  static const double iconBoxRadius = 8;
  static const double quickActionRowHeight = 112;

  /// Büyük yazı ölçeğinde iki satırlık etiket sığsın diye satır yüksekliği büyür
  /// (1.3× ölçekte "Aidat Durumu" kutusu taşıyordu). [UX-41]
  static double quickActionRowHeightFor(BuildContext context) {
    const labelSize = 14.0;
    final scaled = MediaQuery.textScalerOf(context).scale(labelSize);
    final extra = (scaled - labelSize).clamp(0.0, 40.0) * 1.15 * 2;
    return quickActionRowHeight + extra + 4;
  }
  static const double quickActionIconSize = 44;
  static const double statTilePadding = 10;
  static const double navActivePillRadius = 20;

  static List<BoxShadow> get cardShadow => [];

  static List<BoxShadow> get subtleShadow => [];

  /// Kart yüzeyi — `AppColors.surface` (açıkta beyaz, koyuda lacivert-siyah).
  static BoxDecoration whiteCard({Color? color}) => BoxDecoration(
        color: color ?? AppColors.surface,
        borderRadius: BorderRadius.circular(cardRadius),
        boxShadow: cardShadow,
      );

  /// [whiteCard] ile aynı — semantik alias.
  static BoxDecoration surfaceCard({Color? color}) => whiteCard(color: color);

  static BoxDecoration statCard({Color? color}) => BoxDecoration(
        color: color ?? AppColors.background,
        borderRadius: BorderRadius.circular(AppSizes.cardRadius),
        boxShadow: subtleShadow,
      );

  static BoxDecoration sectionCard({Color? color}) => whiteCard(color: color);

  static EdgeInsets get listItemPadding =>
      const EdgeInsets.only(bottom: AppSizes.spacingM);
}
