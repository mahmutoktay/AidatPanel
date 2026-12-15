import 'package:flutter/material.dart';

import '../../../../shared/widgets/property_list_card.dart';
import '../../domain/entities/site_entity.dart';

/// Site kartı — minimal: ikon, ad, adres ve gecikmiş daire rozeti.
class SiteListCard extends StatelessWidget {
  final SiteEntity site;
  final VoidCallback? onTap;

  const SiteListCard({
    super.key,
    required this.site,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return PropertyListCard(
      icon: Icons.location_city_rounded,
      title: site.name,
      subtitle: site.displayAddress,
      overdueCount: site.overdueCount,
      onTap: onTap,
    );
  }
}
