import 'package:aidatpanel/features/dues/domain/entities/due_entity.dart';
import 'package:aidatpanel/features/dues/presentation/providers/dues_provider.dart';
import 'package:aidatpanel/features/dues/presentation/screens/resident_dues_tab.dart';
import 'package:aidatpanel/l10n/strings.g.dart';
import 'package:aidatpanel/shared/widgets/async_error_widget.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

class _FailingDues extends DuesNotifier {
  @override
  DuesState build() => const DuesState(error: 'Bağlantı kurulamadı.');

  @override
  Future<void> loadMyDues({
    bool refresh = true,
    int? month,
    int? year,
    DueStatus? status,
  }) async {}
}

void main() {
  testWidgets('API error shows retry, not "no dues yet" [UX-01]', (tester) async {
    LocaleSettings.setLocale(AppLocale.tr);
    final notifier = _FailingDues();

    await tester.pumpWidget(
      ProviderScope(
        overrides: [duesNotifierProvider.overrideWith(() => notifier)],
        child: TranslationProvider(
          child: const MaterialApp(home: Scaffold(body: ResidentDuesTab())),
        ),
      ),
    );
    await tester.pump();

    expect(find.byType(AsyncErrorWidget), findsOneWidget);
    expect(find.text('Bağlantı kurulamadı.'), findsOneWidget);
    expect(find.text(t.common.residentNoDuesYet), findsNothing);

    // Drain timers the tab schedules on init.
    await tester.pump(const Duration(seconds: 5));
  });
}
