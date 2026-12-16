import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_sizes.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../l10n/strings.g.dart';
import '../../../../shared/widgets/app_confirm_actions.dart';

/// Bina/site eklerken abonelik yok veya bina hakkı dolu (403) uyarısı.
/// "Aboneliğe git" abonelik ekranını açar.
Future<void> showSubscriptionLimitDialog(
  BuildContext context, {
  required String message,
}) async {
  final goToSubscription = await showDialog<bool>(
    context: context,
    builder: (dialogContext) {
      final t = dialogContext.t.common;
      return AlertDialog(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppSizes.cardRadius),
        ),
        title: Text(
          t.subscriptionLimitTitle,
          style: AppTypography.h3.copyWith(color: AppColors.textPrimary),
        ),
        content: Text(
          message,
          style: AppTypography.body1.copyWith(color: AppColors.textSecondary),
        ),
        actions: [
          AppConfirmActions(
            cancelLabel: t.cancel,
            confirmLabel: t.goToSubscription,
            onCancel: () => Navigator.of(dialogContext).pop(false),
            onConfirm: () => Navigator.of(dialogContext).pop(true),
          ),
        ],
      );
    },
  );
  if (goToSubscription == true && context.mounted) {
    await context.push('/manager-dashboard/subscription');
  }
}
