import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_sizes.dart';
import '../../core/theme/app_typography.dart';
import '../../l10n/strings.g.dart';
import '../theme/dashboard_screen_style.dart';

/// Bina ve site listelerinin ortak kartı: ikon, ad, adres, gecikme rozeti.
/// (BuildingListCard ve SiteListCard birebir kopyaydı.) [UX-30]
class PropertyListCard extends StatelessWidget {
  const PropertyListCard({
    super.key,
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.overdueCount,
    this.onTap,
  });

  final IconData icon;
  final String title;
  final String subtitle;
  final int overdueCount;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: DashboardScreenStyle.listItemPadding,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(DashboardScreenStyle.cardRadius),
          child: Ink(
            decoration: DashboardScreenStyle.whiteCard(),
            padding: const EdgeInsets.symmetric(
              horizontal: AppSizes.spacingM,
              vertical: 12,
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: AppColors.lineLight,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  alignment: Alignment.center,
                  child: Icon(
                    icon,
                    color: AppColors.inkDark,
                    size: 24,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        style: AppTypography.body1.copyWith(
                          color: AppColors.inkDark,
                          fontWeight: FontWeight.w800,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                      if (subtitle.isNotEmpty) ...[
                        const SizedBox(height: 4),
                        Text(
                          subtitle,
                          style: AppTypography.body2.copyWith(
                            color: AppColors.mutedText,
                            fontWeight: FontWeight.w500,
                          ),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ],
                    ],
                  ),
                ),
                if (overdueCount > 0) ...[
                  const SizedBox(width: 8),
                  OverdueCountBadge(count: overdueCount),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Gecikmiş daire sayısı rozeti; yalnız sayı görünür, ekran okuyucu ve
/// uzun basma "3 daire gecikmiş" der. [UX-30]
class OverdueCountBadge extends StatelessWidget {
  const OverdueCountBadge({super.key, required this.count});

  final int count;

  @override
  Widget build(BuildContext context) {
    final label = context.t.features.buildings.list.unitsOverdue
        .replaceAll('{count}', '$count');
    return Tooltip(
      message: label,
      child: Semantics(
        label: label,
        excludeSemantics: true,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          decoration: BoxDecoration(
            color: AppColors.errorBg,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(
                Icons.warning_amber_rounded,
                size: 16,
                color: AppColors.error,
              ),
              const SizedBox(width: 4),
              Text(
                '$count',
                style: AppTypography.label.copyWith(
                  color: AppColors.error,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
