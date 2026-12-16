import 'package:flutter/material.dart';

import 'app_color_palette.dart';
import 'app_sizes.dart';

/// Marka: logo lacivert + turuncu; nötrler aktif paletten.
/// Tema değişiminde [applyPalette] çağrılır.
///
/// Token kuralları:
/// - [ink] / [textPrimary] — gövde metni (dolgu değil)
/// - [brand] / [primary] — ikon, link, outline
/// - [action] / [actionButton] — CTA / FAB dolgusu
/// - [onAction] / [actionButtonForeground] — CTA üstü
/// - [accent] — logo turuncu vurgu
class AppColors {
  static AppColorPalette _palette = AppColorPalette.light;

  static void applyPalette(AppColorPalette palette) {
    _palette = palette;
  }

  static bool get isDark => identical(_palette, AppColorPalette.dark);

  // Sabit logo kaynakları
  static const Color brandNavy = AppColorPalette.brandNavy;
  static const Color brandOrange = AppColorPalette.brandOrange;

  /// Beyaz metin taşıyan turuncu dolgu (accent CTA). [UX-36]
  static const Color accentFill = AppColorPalette.brandOrangeFill;

  // Semantik marka
  static Color get brand => _palette.brand;
  static Color get brandSoft => _palette.brandSoft;
  static Color get ink => _palette.ink;
  static Color get inkMuted => _palette.textSecondary;
  static Color get action => _palette.action;
  static Color get onAction => _palette.onAction;

  /// Geriye dönük: marka rengi (dolgu için [action] tercih edin).
  static Color get primary => _palette.brand;
  static Color get primaryLight => _palette.brandSoft;
  static Color get accent => _palette.accent;

  /// Koyu kart / yükseltilmiş yüzey (onboarding, abonelik vurgusu).
  static Color get darkCard =>
      isDark ? _palette.fill : AppColorPalette.brandNavyLift;

  static Color get paymentCta => _palette.paymentCta;
  static Color get paymentCtaForeground => _palette.paymentCtaForeground;

  // Durum renkleri — metin / rozet vurgusu (tema bağımsız semantik)
  static const Color success = Color(0xFF16A34A);
  static const Color successLight = Color(0xFF10B981);
  static const Color error = Color(0xFFDC2626);
  static const Color warning = Color(0xFFF59E0B);
  static const Color info = Color(0xFF2563EB);

  // Nötr renkler — palet tabanlı
  static Color get background => _palette.background;
  static Color get surface => _palette.surface;
  static Color get fill => _palette.fill;
  static Color get dashboardBackground => _palette.dashboardBackground;
  static Color get sheetBackground => _palette.sheetBackground;

  // Grafik vurgu renkleri (fl_chart)
  static const Color chartGreen = Color(0xFF4CAF50);
  static const Color chartRed = Color(0xFFF44336);
  static const Color chartBlue = Color(0xFF2196F3);
  static const Color chartYellow = Color(0xFFFFC107);
  static const Color chartOrange = Color(0xFFFF9800);

  static const double borderOpacity = 0.6;

  static Color get border => _palette.border;
  static Color get borderColor => border;

  static Color get textPrimary => _palette.textPrimary;
  static Color get textSecondary => _palette.textSecondary;
  static Color get textDisabled => _palette.textDisabled;

  // Durum badge arka planları — palet tabanlı
  static Color get successBg => _palette.successBg;
  static Color get errorBg => _palette.errorBg;
  static Color get warningBg => _palette.warningBg;

  /// Uyarı metni (koyu amber açıkta, açık amber koyuda). Metinde [warning] değil bunu kullanın.
  static Color get warningText => _palette.warningText;
  static Color get infoBg => _palette.infoBg;

  static const Color expenseAccent = Color(0xFF9333EA);
  static Color get expenseAccentBg => _palette.expenseAccentBg;

  static Color get systemMuted => _palette.systemMuted;

  // Profil/ayarlar alias
  static Color get muted => textSecondary;
  static Color get line => border;

  static Color get inkDark => _palette.inkDark;

  static Color get actionButton => _palette.action;
  static Color get actionButtonForeground => _palette.onAction;
  static Color get mutedText => _palette.mutedText;

  static const Color statusGreen = Color(0xFF2FB872);
  static Color get statusGreenBg => _palette.statusGreenBg;
  static const Color statusRed = Color(0xFFF0463C);
  static Color get statusRedBg => _palette.statusRedBg;
  static const Color statusAmber = Color(0xFFF2A93D);
  static Color get statusAmberBg => _palette.statusAmberBg;
  static const Color statusBlue = Color(0xFF3D7CF2);
  static Color get statusBlueBg => _palette.statusBlueBg;
  static Color get lineLight => _palette.lineLight;

  static Color get datePickerHeaderForeground =>
      _palette.datePickerHeaderForeground;
  static Color get datePickerSelectedDayForeground =>
      _palette.datePickerSelectedDayForeground;

  static BorderSide get cardBorderSide =>
      BorderSide(color: border, width: AppSizes.cardBorderWidth);

  static Border get cardBorder => Border.fromBorderSide(cardBorderSide);
}
