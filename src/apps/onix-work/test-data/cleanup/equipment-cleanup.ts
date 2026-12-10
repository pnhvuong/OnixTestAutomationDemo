import type { EquipmentInternalApiService } from '@onix-work/api/internal/services/equipment-internal-api.service';
import type { EquipmentPublicApiClient } from '@onix-work/api/public/clients/equipment/equipment-public-api.client';

type EquipmentCleanupDependencies = {
  publicClient: EquipmentPublicApiClient;
  internalService: EquipmentInternalApiService;
};

export async function cleanupEquipmentIfExists(
  equipmentId: number,
  { publicClient, internalService }: EquipmentCleanupDependencies,
): Promise<void> {
  const response = await publicClient.getEquipmentResponse(equipmentId);

  if (response.status === 204) {
    return;
  }

  if (response.status !== 200) {
    throw new Error(
      `Cannot determine equipment ${equipmentId} state. ` + `GET returned HTTP ${response.status}.`,
    );
  }

  await internalService.deleteEquipment(equipmentId);

  const verification = await publicClient.getEquipmentResponse(equipmentId);

  if (verification.status !== 204) {
    throw new Error(
      `Equipment ${equipmentId} still exists after cleanup. ` +
        `GET returned HTTP ${verification.status}.`,
    );
  }
}
