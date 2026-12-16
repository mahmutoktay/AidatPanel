import 'package:flutter/material.dart';

import '../../../../shared/widgets/property_list_card.dart';
import '../models/building_list_item_model.dart';

/// Tek bina kartı — minimal: ikon, ad, adres ve gecikmiş daire rozeti.
class BuildingListCard extends StatelessWidget {
  final BuildingListItemModel item;
  final VoidCallback onTap;

  const BuildingListCard({
    super.key,
    required this.item,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return PropertyListCard(
      icon: Icons.apartment_rounded,
      title: item.name,
      subtitle: item.address,
      overdueCount: item.overdueCount,
      onTap: onTap,
    );
  }
}
