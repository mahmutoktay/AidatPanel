import 'package:flutter/material.dart';

import '../../../../l10n/strings.g.dart';
import '../../domain/entities/expense_entity.dart';

extension ExpenseCategoryLabels on ExpenseCategory {
  String label(BuildContext context) {
    final t = context.t.features.expenses;
    switch (this) {
      case ExpenseCategory.cleaning:
        return t.categoryCleaning;
      case ExpenseCategory.elevator:
        return t.categoryElevator;
      case ExpenseCategory.electricity:
        return t.categoryElectricity;
      case ExpenseCategory.water:
        return t.categoryWater;
      case ExpenseCategory.insurance:
        return t.categoryInsurance;
      case ExpenseCategory.repair:
        return t.categoryRepair;
      case ExpenseCategory.garden:
        return t.categoryGarden;
      case ExpenseCategory.other:
        return t.categoryOther;
    }
  }

  /// Kategori ikonu — gider ve site gideri kartlarında ortak. [UX-33]
  IconData get icon {
    switch (this) {
      case ExpenseCategory.cleaning:
        return Icons.cleaning_services_outlined;
      case ExpenseCategory.elevator:
        return Icons.elevator_outlined;
      case ExpenseCategory.electricity:
        return Icons.bolt_outlined;
      case ExpenseCategory.water:
        return Icons.water_drop_outlined;
      case ExpenseCategory.insurance:
        return Icons.shield_outlined;
      case ExpenseCategory.repair:
        return Icons.build_outlined;
      case ExpenseCategory.garden:
        return Icons.yard_outlined;
      case ExpenseCategory.other:
        return Icons.receipt_long_outlined;
    }
  }
}
