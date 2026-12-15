import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_sizes.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/utils/iban_utils.dart';
import '../../../../l10n/strings.g.dart';
import '../../../../shared/theme/dashboard_screen_style.dart';
import '../../../../shared/widgets/toast_overlay.dart';

class CopyPaymentField extends ConsumerStatefulWidget {
  final String label;
  final String? value;
  final bool monospace;

  const CopyPaymentField({
    super.key,
    required this.label,
    required this.value,
    this.monospace = false,
  });

  @override
  ConsumerState<CopyPaymentField> createState() => _CopyPaymentFieldState();
}

class _CopyPaymentFieldState extends ConsumerState<CopyPaymentField> {
  bool _copied = false;
  Timer? _resetTimer;

  @override
  void dispose() {
    _resetTimer?.cancel();
    super.dispose();
  }

  void _copy(String copyValue, String message) {
    Clipboard.setData(ClipboardData(text: copyValue));
    ref.read(toastProvider.notifier).show(message, type: ToastType.success);
    // Düğmenin kendisinde de geri bildirim (onay ikonu). [UX-28]
    setState(() => _copied = true);
    _resetTimer?.cancel();
    _resetTimer = Timer(const Duration(seconds: 2), () {
      if (mounted) setState(() => _copied = false);
    });
  }

  @override
  Widget build(BuildContext context) {
    final t = context.t.features.dekont;
    final label = widget.label;
    final value = widget.value;
    final monospace = widget.monospace;
    final display = value?.trim().isNotEmpty == true ? value!.trim() : '—';
    final copyValue = value?.trim().isNotEmpty == true
        ? (monospace ? IbanUtils.normalize(value!) : value!.trim())
        : null;

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(AppSizes.spacingM),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppSizes.cardRadius),
        boxShadow: DashboardScreenStyle.cardShadow,
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: AppTypography.caption.copyWith(
                    color: AppColors.textSecondary,
                  ),
                ),
                const SizedBox(height: AppSizes.spacingXS),
                Text(
                  monospace && copyValue != null
                      ? IbanUtils.formatDisplay(copyValue)
                      : display,
                  style: AppTypography.body2.copyWith(
                    color: AppColors.textPrimary,
                    fontFeatures: monospace
                        ? const [FontFeature.tabularFigures()]
                        : null,
                  ),
                ),
              ],
            ),
          ),
          if (copyValue != null) ...[
            const SizedBox(width: AppSizes.spacingS),
            IconButton(
              tooltip: '${t.copy}: $label',
              onPressed: () => _copy(copyValue, t.copied),
              constraints: const BoxConstraints(
                minWidth: AppSizes.minTouchTarget,
                minHeight: AppSizes.minTouchTarget,
              ),
              style: IconButton.styleFrom(
                backgroundColor: AppColors.fill,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(
                    DashboardScreenStyle.iconBoxRadius,
                  ),
                ),
              ),
              icon: Icon(
                _copied ? Icons.check_rounded : Icons.copy_outlined,
                color: _copied ? AppColors.success : AppColors.textPrimary,
                size: 22,
              ),
            ),
          ],
        ],
      ),
    );
  }
}
