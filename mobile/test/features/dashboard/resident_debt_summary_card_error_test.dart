import 'package:aidatpanel/features/dashboard/presentation/widgets/resident_home/resident_debt_summary_card.dart';
import 'package:aidatpanel/l10n/strings.g.dart';
import 'package:aidatpanel/shared/widgets/async_error_widget.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('dues load error is not shown as "no current debt" [UX-22]',
      (tester) async {
    LocaleSettings.setLocale(AppLocale.tr);
    var retried = false;

    await tester.pumpWidget(
      TranslationProvider(
        child: MaterialApp(
          home: Scaffold(
            body: SingleChildScrollView(
              child: ResidentDebtSummaryCard(
                dues: const [],
                isLoading: false,
                error: 'Bağlantı kurulamadı.',
                onRetry: () => retried = true,
              ),
            ),
          ),
        ),
      ),
    );

    expect(find.byType(AsyncErrorWidget), findsOneWidget);
    expect(find.text(t.common.noCurrentDebt), findsNothing);

    await tester.tap(find.text(t.common.tryAgain));
    expect(retried, isTrue);

    // Drain the locale-loading timer started by setLocale.
    await tester.pump(const Duration(milliseconds: 1));
  });
}
