import '../../../../core/network/api_exception.dart';
import '../../../../core/utils/iban_utils.dart';
import '../../../sites/data/datasources/site_remote_datasource.dart';
import '../../domain/entities/building_entity.dart';
import '../../domain/entities/collection_preset_entity.dart';
import '../../domain/entities/saved_iban_delete_result.dart';
import '../datasources/building_remote_datasource.dart';
import '../datasources/local_collection_presets_store.dart';
import 'building_repository.dart';

class BuildingRepositoryImpl implements BuildingRepository {
  BuildingRepositoryImpl({
    required BuildingRemoteDataSource remoteDataSource,
    required LocalCollectionPresetsStore localPresetsStore,
    required SiteRemoteDataSource siteRemoteDataSource,
  }) : _remoteDataSource = remoteDataSource,
       _localPresetsStore = localPresetsStore,
       _siteRemoteDataSource = siteRemoteDataSource;

  final BuildingRemoteDataSource _remoteDataSource;
  final LocalCollectionPresetsStore _localPresetsStore;
  final SiteRemoteDataSource _siteRemoteDataSource;

  Future<List<CollectionPresetEntity>> _mergedPresets() async {
    final server = await _remoteDataSource.fetchCollectionPresets();
    final serverEntities = server.map((m) => m.toEntity()).toList();
    final serverKeys = serverEntities
        .map((p) => IbanUtils.normalize(p.collectionIban))
        .toSet();
    final local = await _localPresetsStore.load();
    final merged = [...serverEntities];
    for (final preset in local) {
      if (!serverKeys.contains(IbanUtils.normalize(preset.collectionIban))) {
        merged.add(preset);
      }
    }
    return merged;
  }

  Future<void> _dropLocalPresetIfOnServer(String? iban) async {
    if (iban == null || iban.isEmpty) return;
    await _localPresetsStore.remove(IbanUtils.normalize(iban));
  }

  @override
  Future<List<BuildingEntity>> fetchBuildings({bool standalone = false}) async {
    try {
      final models = await _remoteDataSource.fetchBuildings(
        standalone: standalone,
      );
      return models.map((m) => m.toEntity()).toList();
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_fetch_failed');
    }
  }

  @override
  Future<List<CollectionPresetEntity>> fetchCollectionPresets() async {
    try {
      return await _mergedPresets();
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'collection_presets_fetch_failed');
    }
  }

  @override
  Future<BuildingEntity> createBuilding({
    required String name,
    required String address,
    required String city,
    int? totalFloors,
    int? apartmentsPerFloor,
    double? dueAmount,
    int? dueDay,
    String? currency,
    String? collectionIban,
    String? collectionAccountTitle,
    String? collectionIbanLabel,
    String? paymentReferenceTemplate,
  }) async {
    try {
      final model = await _remoteDataSource.createBuilding(
        name: name,
        address: address,
        city: city,
        totalFloors: totalFloors,
        apartmentsPerFloor: apartmentsPerFloor,
        dueAmount: dueAmount,
        dueDay: dueDay,
        currency: currency,
        collectionIban: collectionIban,
        collectionAccountTitle: collectionAccountTitle,
        collectionIbanLabel: collectionIbanLabel,
        paymentReferenceTemplate: paymentReferenceTemplate,
      );
      await _dropLocalPresetIfOnServer(collectionIban);
      return model.toEntity();
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_create_failed');
    }
  }

  @override
  Future<BuildingEntity> updateBuilding({
    required String id,
    String? name,
    String? address,
    String? city,
  }) async {
    try {
      final model = await _remoteDataSource.updateBuilding(
        id: id,
        name: name,
        address: address,
        city: city,
      );
      return model.toEntity();
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_update_failed');
    }
  }

  @override
  Future<BuildingEntity> patchBuildingCollection({
    required String id,
    required String? collectionIban,
    required String? collectionAccountTitle,
    String? collectionIbanLabel,
    bool updateIbanLabel = false,
    required String? paymentReferenceTemplate,
  }) async {
    try {
      final model = await _remoteDataSource.patchBuildingCollection(
        id: id,
        collectionIban: collectionIban,
        collectionAccountTitle: collectionAccountTitle,
        collectionIbanLabel: collectionIbanLabel,
        updateIbanLabel: updateIbanLabel,
        paymentReferenceTemplate: paymentReferenceTemplate,
      );
      await _dropLocalPresetIfOnServer(collectionIban);
      return model.toEntity();
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_collection_update_failed');
    }
  }

  @override
  Future<int> patchBuildingsMatchingCollection({
    required String matchIban,
    required String? collectionIban,
    required String? collectionAccountTitle,
    String? collectionIbanLabel,
    bool updateIbanLabel = false,
    required String? paymentReferenceTemplate,
  }) async {
    try {
      final key = IbanUtils.normalize(matchIban);
      final buildings = await fetchBuildings();
      final matchedBuildings = buildings
          .where((b) => IbanUtils.normalize(b.collectionIban ?? '') == key)
          .toList();

      final sites = await _siteRemoteDataSource.fetchSites();
      final matchedSites = sites
          .where((s) => IbanUtils.normalize(s.collectionIban ?? '') == key)
          .toList();

      if (matchedBuildings.isEmpty && matchedSites.isEmpty) {
        return await _updateLocalOrphanPreset(
          matchIban: key,
          collectionIban: collectionIban,
          collectionAccountTitle: collectionAccountTitle,
          collectionIbanLabel: collectionIbanLabel,
          updateIbanLabel: updateIbanLabel,
          paymentReferenceTemplate: paymentReferenceTemplate,
        );
      }

      for (final b in matchedBuildings) {
        await patchBuildingCollection(
          id: b.id,
          collectionIban: collectionIban,
          collectionAccountTitle: collectionAccountTitle,
          collectionIbanLabel: collectionIbanLabel,
          updateIbanLabel: updateIbanLabel,
          paymentReferenceTemplate: paymentReferenceTemplate,
        );
      }
      for (final s in matchedSites) {
        await _siteRemoteDataSource.patchSiteCollection(
          id: s.id,
          collectionIban: collectionIban,
          collectionAccountTitle: collectionAccountTitle,
          collectionIbanLabel: collectionIbanLabel,
          updateIbanLabel: updateIbanLabel,
          paymentReferenceTemplate: paymentReferenceTemplate,
        );
      }
      return matchedBuildings.length + matchedSites.length;
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_collection_update_failed');
    }
  }

  Future<int> _updateLocalOrphanPreset({
    required String matchIban,
    required String? collectionIban,
    required String? collectionAccountTitle,
    String? collectionIbanLabel,
    bool updateIbanLabel = false,
    required String? paymentReferenceTemplate,
  }) async {
    final local = await _localPresetsStore.load();
    final existing = local
        .where((p) => IbanUtils.normalize(p.collectionIban) == matchIban)
        .toList();
    if (existing.isEmpty) {
      throw ApiException(
        message: 'collection_preset_not_found',
        statusCode: 404,
      );
    }

    final previous = existing.first;
    final iban = (collectionIban == null || collectionIban.isEmpty)
        ? ''
        : IbanUtils.normalize(collectionIban);
    if (iban.isNotEmpty && !IbanUtils.isValidTrIban(iban)) {
      throw ApiException(message: 'invalid_iban');
    }

    await _localPresetsStore.remove(matchIban);
    if (iban.isNotEmpty) {
      final label = updateIbanLabel
          ? ((collectionIbanLabel?.trim().isEmpty ?? true)
              ? null
              : collectionIbanLabel!.trim())
          : previous.collectionIbanLabel;
      await _localPresetsStore.upsert(
        CollectionPresetEntity(
          collectionIban: iban,
          collectionAccountTitle:
              (collectionAccountTitle?.trim().isEmpty ?? true)
              ? null
              : collectionAccountTitle!.trim(),
          collectionIbanLabel: label,
          paymentReferenceTemplate:
              (paymentReferenceTemplate?.trim().isEmpty ?? true)
              ? null
              : paymentReferenceTemplate!.trim(),
          lastUsedAt: DateTime.now(),
          buildingCount: 0,
        ),
      );
    }
    return 0;
  }

  @override
  Future<CollectionPresetEntity> addCollectionPreset({
    required String collectionIban,
    String? collectionAccountTitle,
    String? collectionIbanLabel,
    String? paymentReferenceTemplate,
  }) async {
    try {
      final key = IbanUtils.normalize(collectionIban);
      if (!IbanUtils.isValidTrIban(key)) {
        throw ApiException(message: 'invalid_iban');
      }
      final presets = await _mergedPresets();
      if (presets.any((p) => IbanUtils.normalize(p.collectionIban) == key)) {
        throw ApiException(message: 'collection_iban_duplicate');
      }

      final entity = CollectionPresetEntity(
        collectionIban: key,
        collectionAccountTitle: (collectionAccountTitle?.trim().isEmpty ?? true)
            ? null
            : collectionAccountTitle!.trim(),
        collectionIbanLabel: (collectionIbanLabel?.trim().isEmpty ?? true)
            ? null
            : collectionIbanLabel!.trim(),
        paymentReferenceTemplate:
            (paymentReferenceTemplate?.trim().isEmpty ?? true)
            ? null
            : paymentReferenceTemplate!.trim(),
        lastUsedAt: DateTime.now(),
        buildingCount: 0,
      );
      await _localPresetsStore.upsert(entity);
      return entity;
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'collection_preset_save_failed');
    }
  }

  @override
  Future<SavedIbanDeleteResult> deleteCollectionPreset({
    required String matchIban,
  }) async {
    try {
      final key = IbanUtils.normalize(matchIban);
      final buildings = await fetchBuildings();
      var buildingsCleared = 0;
      for (final b in buildings) {
        if (IbanUtils.normalize(b.collectionIban ?? '') != key) continue;
        await patchBuildingCollection(
          id: b.id,
          collectionIban: '',
          collectionAccountTitle: '',
          collectionIbanLabel: '',
          updateIbanLabel: true,
          paymentReferenceTemplate: '',
        );
        buildingsCleared++;
      }

      final sites = await _siteRemoteDataSource.fetchSites();
      for (final s in sites) {
        if (IbanUtils.normalize(s.collectionIban ?? '') != key) continue;
        await _siteRemoteDataSource.patchSiteCollection(
          id: s.id,
          collectionIban: '',
          collectionAccountTitle: '',
          collectionIbanLabel: '',
          updateIbanLabel: true,
          paymentReferenceTemplate: '',
        );
        buildingsCleared++;
      }

      final orphanPresetRemoved = await _localPresetsStore.remove(key);

      if (buildingsCleared == 0 && !orphanPresetRemoved) {
        throw ApiException(
          message: 'collection_preset_not_found',
          statusCode: 404,
        );
      }

      return SavedIbanDeleteResult(
        buildingsCleared: buildingsCleared,
        orphanPresetRemoved: orphanPresetRemoved,
      );
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'collection_preset_delete_failed');
    }
  }

  @override
  Future<SavedIbanBulkDeleteResult> deleteCollectionPresets({
    required List<String> matchIbans,
  }) async {
    var presetsRemoved = 0;
    var buildingsCleared = 0;
    ApiException? lastError;
    for (final raw in matchIbans.toSet()) {
      try {
        final result = await deleteCollectionPreset(matchIban: raw);
        if (result.hadEffect) presetsRemoved++;
        buildingsCleared += result.buildingsCleared;
      } on ApiException catch (e) {
        lastError = e;
      }
    }
    if (presetsRemoved == 0) {
      throw lastError ??
          ApiException(message: 'collection_preset_not_found', statusCode: 404);
    }
    return SavedIbanBulkDeleteResult(
      presetsRemoved: presetsRemoved,
      buildingsCleared: buildingsCleared,
    );
  }

  @override
  Future<void> deleteBuilding(String id) async {
    try {
      await _remoteDataSource.deleteBuilding(id);
    } on ApiException {
      rethrow;
    } catch (e) {
      throw ApiException(message: 'building_delete_failed');
    }
  }
}
