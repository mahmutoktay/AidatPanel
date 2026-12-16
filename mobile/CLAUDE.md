# mobile/ — AidatPanel Flutter app

Flutter (Dart ^3.11.5), Riverpod 3 (`Notifier`/`NotifierProvider`, no codegen), go_router, dio, flutter_secure_storage,
slang i18n (TR/EN), Firebase (Phone Auth, FCM, Analytics, Crashlytics), RevenueCat (`purchases_flutter`).

## Commands (run in mobile/)

| Purpose | Command |
|---|---|
| Install | `flutter pub get` (revert unrelated `pubspec.lock` / generated registrant churn before committing) |
| Analyze | `flutter analyze --no-fatal-infos` |
| Tests | `flutter test` |
| i18n codegen (after editing `lib/l10n/strings_*.i18n.json`) | `dart run slang` |
| Freezed / JSON codegen | `dart run build_runner build --delete-conflicting-outputs` |
| Run against prod API | `flutter run --flavor prod -t lib/main.dart` |
| Run with mocks | `flutter run --flavor dev -t lib/main_dev.dart` |
| Run against local API (Android emulator) | `flutter run --flavor dev -t lib/main_local.dart` |

Flutter SDK is pinned to **3.47.9** (`mobile/.fvmrc`, `.github/workflows/mobile-ci.yml`): its Android toolchain gate accepts the project's
Gradle 8.14 / AGP 8.13.2 / Kotlin 2.2.20, while Flutter 3.50+ requires Gradle ≥ 9.3.1 / AGP ≥ 9.1.1 / Kotlin ≥ 2.4.10 (OPS-01).
Use `fvm use` (or a 3.47.9 checkout) for release builds; keep `.fvmrc` and the CI `flutter-version` in sync.

Release builds (`flutter build appbundle` / `ipa`) need signing secrets and store keys: ask the user, do not run them unprompted.
AAB: `flutter build appbundle --release --flavor prod -t lib/main.dart --dart-define=REVENUECAT_ANDROID_KEY=goog_...`;
bump only the `+build` number in `pubspec.yaml`. Mapping file: `build/app/outputs/mapping/prodRelease/mapping.txt`.

## Structure

`lib/core/` (constants, network, router, storage, theme, utils, notifications), `lib/features/<name>/{data,domain,presentation}`,
`lib/shared/widgets/`, `lib/l10n/`. Features: auth, dashboard, sites, buildings, apartments, dues, expenses, tickets,
notifications, profile, reports, dekont, subscription, feature_tour. Reference implementation: `features/auth/`;
Notifier example: `features/dues/presentation/providers/dues_provider.dart`.

## Rules

- Layers: `domain/entities` are pure Dart (Equatable, no JSON); `data/models` are DTOs with `.toEntity()`;
  `data/datasources` call Dio and read `response.data['data']`; presentation never touches a datasource directly.
- State: `Notifier`/`NotifierProvider` only. No `StateNotifier`, no Riverpod codegen.
- Endpoints go in `lib/core/constants/api_constants.dart`; never inline URL strings in datasources.
- Images behind auth (avatars, ticket attachments) are shown with `AuthNetworkImage` (`shared/widgets/`, Authorization header + in-memory LRU), never `Image.network`/`CachedNetworkImage` on a public URL (SEC-06).
- Tokens only in `flutter_secure_storage` (`core/storage/secure_storage.dart`); never SharedPreferences, never logged.
- 401 handling belongs to the Dio interceptor (`core/network/`); do not catch 401 in features. Uploads use the separate `_uploadDio` (3 min timeout).
- Every user-visible string (toasts and errors included) comes from slang: add the key to BOTH `strings_tr.i18n.json` and `strings_en.i18n.json`, then `dart run slang`.
  Datasources and repositories return error keys (e.g. `site_load_error`); translate them in presentation.
- Money input/display: one shared parser/formatter (`core/utils/`). `AppCurrencyFormat.format` shows whole amounts without kuruş (`₺1.250`)
  and otherwise two decimals (`₺1.250,50`); the admin panel follows the same rule. Never `double.tryParse` on raw user text.
- Shared UI pieces, reuse before writing a new one: `PropertyListCard` (`shared/widgets/`, building/site rows), `DueStatusBadge`
  (`features/dues/presentation/widgets/`), `AsyncErrorWidget` (load errors with retry, never an empty state), `showPremiumConfirmSheet`
  (confirmation for destructive or broadcast actions), `toUpperCaseTr()`/`toUpperCaseUi()` (`core/utils/tr_text_case.dart`, Turkish dotted i).
  Colours: `AppColors.warningText` for warning text on light surfaces, `AppColors.accentFill` for filled action buttons in dark theme.
- UI rules: `.claude/rules/mobile-ui.md` and `docs/TASARIM_KURALLARI.md`.
- Android release: R8 minify + resource shrink are on for `prodRelease`; when adding a plugin that uses reflection, add a narrow keep rule to
  `android/app/proguard-rules.pro` (never a blanket `-keep class ** { *; }`). App Links: `https://aidatpanel.com/join*` must match
  `web/.well-known/assetlinks.json` (Play app-signing SHA-256).
- iOS: bundle `com.aidatpanel.mobile`, no flavors; human checklist in `docs/yol-haritasi/APPSTORE_CIKIS.md`.
