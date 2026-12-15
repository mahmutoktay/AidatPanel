import 'package:flutter/material.dart';

import '../../../../core/theme/app_typography.dart';
import '../utils/dues_ui_helpers.dart';

/// Aidat durum rozeti — tek görünüm. Liste, detay, geçmiş, sakin defteri ve
/// sakin kartı beş farklı stil kullanıyordu. [UX-31]
class DueStatusBadge extends StatelessWidget {
  const DueStatusBadge({
    super.key,
    required this.label,
    required this.foreground,
    required this.background,
    this.maxWidth,
  });

  DueStatusBadge.fromVisual(DuesStatusVisual visual, {Key? key, double? maxWidth})
      : this(
          key: key,
          label: visual.label,
          foreground: visual.fg,
          background: visual.bg,
          maxWidth: maxWidth,
        );

  final String label;
  final Color foreground;
  final Color background;
  final double? maxWidth;

  @override
  Widget build(BuildContext context) {
    return Container(
      constraints: maxWidth == null
          ? null
          : BoxConstraints(maxWidth: maxWidth!),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        label,
        style: AppTypography.label.copyWith(
          color: foreground,
          height: 1.2,
        ),
        maxLines: 2,
        overflow: TextOverflow.ellipsis,
        textAlign: TextAlign.center,
      ),
    );
  }
}
