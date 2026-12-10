/*
| Case | Supplier     | Owner        | Equipment | Product                       | Main/Sub     | Properties | Job intervals | Competency requirement links | Layout mode |
| ---- | ------------ | ------------ | --------- | ----------------------------- |--------------|------------|---------------|------------------------------| ------------|
| 1    | Logon        | Express      | Part      | Part product with Properties  | no main/sub  | HAS        | NO            | No product | Has CC          | TABLE       |
| 2    | Logon        | Other member | Unique    | No product                    |
| 3    | Logon        | Logon        | Unique    | Unique product                |
| 4    | Express      | Logon        | Unique    | Unique product                |
| 5    | Other member | Logon        | Part      | Part product                  |
| 6    | Other member | Other member | Unique    | No product                    |
*/

import { TestEvidence } from '@framework/reporting/test-evidence';
import { CreatedRole } from '@onix-work/api/internal/models/user-role/created-role.model';
import { RolePrivilegeConfigBuilder } from '@onix-work/builders/settings/users-and-roles/role-privilege-config.builder';
import { PRIVILEGE_GROUPS } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import { UserLicenseType } from '@onix-work/constants/settings/users-and-roles/user-license-type';
import { UserRolePrivilegeConfigFactory } from '@onix-work/factories/settings/users-and-roles/user-role-privilege-config.factory';
import { expect, test } from '@onix-work/fixtures/onix-work-test.fixture';
import { EquipmentDeletionValidator } from '@onix-work/flows/equipment/delete/equipment-deletion-validator';
import { EquipmentDeletionFlow } from '@onix-work/flows/equipment/delete/equipment-deletion.flow';
import { EquipmentAccessFlow } from '@onix-work/flows/equipment/equipment-access.flow';
import { EquipmentDetailsFlow } from '@onix-work/flows/equipment/equipment-details.flow';
import { EquipmentLayoutFlow } from '@onix-work/flows/equipment/equipment-layout.flow';
import { EquipmentListFlow } from '@onix-work/flows/equipment/equipment-list.flow';
import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { CreateUniqueEquipmentData } from '@onix-work/models/equipment/creation/create-unique-equipment-data';
import { EquipmentDeletionConditions } from '@onix-work/models/equipment/deletion/equipment-deletion-conditions';
import { EquipmentDeletionEligibilityResolver } from '@onix-work/models/equipment/deletion/equipment-deletion-eligibility-resolver';
import { LAYOUT_MODES } from '@onix-work/models/layout/layout-mode';
import { COMPETENCY_REQUIREMENTS } from '@onix-work/reference-data/competency-requirement.data';
import { CONTROL_CATEGORIES } from '@onix-work/reference-data/control-categories';
import { LOCATIONS } from '@onix-work/reference-data/locations';
import { PRODUCTS } from '@onix-work/reference-data/products';
import { cleanupEquipmentIfExists } from '@onix-work/test-data/cleanup/equipment-cleanup';
import { EquipmentTestDataGenerator } from '@onix-work/test-data/generator/equipment-test-data.generator';
import { COMPANIES } from '@shared/reference-data/companies';

test.describe(
  'Delete unique equipment',
  {
    tag: ['@38130', '@p2', '@ow', '@smoke', '@equipment', '@delete'],
  },
  () => {
    test.describe.configure({ mode: 'default' });

    const LOGGED_IN_COMPANY = COMPANIES.SUPPLIER;
    const REQUIREMENT_NAME = COMPETENCY_REQUIREMENTS.SUPPLIER.CC_ONLY;

    let createdRole: CreatedRole | undefined;
    let createdEquipment: CreatedEquipment | undefined;

    test.beforeAll(
      'Configure equipment deletion privileges',
      async ({ sharedUserRoleConfigurationFlow, userAccount }) => {
        const rolePrivileges = RolePrivilegeConfigBuilder.create()
          .withOnixWorkAccess()
          .withFullAccess(PRIVILEGE_GROUPS.EQUIPMENT)
          .withAllActionPrivilegesEnabled(PRIVILEGE_GROUPS.EQUIPMENT)
          .withReadOnly(PRIVILEGE_GROUPS.COMPANIES)
          .withReadOnly(PRIVILEGE_GROUPS.JOB)
          .withReadOnly(PRIVILEGE_GROUPS.ISSUE)
          .withReadOnly(PRIVILEGE_GROUPS.DOCUMENT)
          .withReadOnly(PRIVILEGE_GROUPS.MAP_AND_POSITION)
          .build();

        const config = UserRolePrivilegeConfigFactory.create({
          email: userAccount.email,
          license: UserLicenseType.SUPPLIER,
          rolePrivileges,
        });

        createdRole = await sharedUserRoleConfigurationFlow.createTestRole(LOGGED_IN_COMPANY);

        await sharedUserRoleConfigurationFlow.configureExistingRolePrivilege(
          LOGGED_IN_COMPANY,
          createdRole,
          config,
        );
      },
    );

    test.afterAll(
      'Restore user and delete temporary role',
      async ({ sharedUserRoleConfigurationFlow, userAccount }) => {
        if (!createdRole) return;

        await sharedUserRoleConfigurationFlow.deleteTestRole(
          LOGGED_IN_COMPANY,
          createdRole,
          userAccount.email,
        );
      },
    );

    test.beforeEach(() => {
      createdEquipment = undefined;
    });

    test.afterEach(async ({ api, internalApi, sharedAdminPage }) => {
      if (!createdEquipment) {
        return;
      }

      const equipmentId = createdEquipment.apiId;

      await test.step(`Clean up test equipment ${equipmentId}`, async () => {
        await cleanupEquipmentIfExists(equipmentId, {
          publicClient: api.withApiKey(LOGGED_IN_COMPANY).clients.equipment,
          internalService: internalApi(sharedAdminPage).equipmentService,
        });
      });
    });

    test('should delete Part equipment when supplier is the logon company and owner is an express company', async ({
      api,
      internalApi,
      sharedAdminPage,
      userPage,
      userOrganizationFlow,
    }, testInfo) => {
      const equipmentData: CreateUniqueEquipmentData = {
        product: PRODUCTS.AUTO_Supplier_Product_Part_WithProperties,
        serialNumber: EquipmentTestDataGenerator.generateSerialNumber(),
        owner: COMPANIES.SUPPLIER_EXPRESS_1,
        supplier: LOGGED_IN_COMPANY,
        location: LOCATIONS.SUPPLIER_EXPRESS_1_LOCATION_01,
        controlCategory: CONTROL_CATEGORIES.R2,
      };

      const equipmentAccessFlow = new EquipmentAccessFlow(sharedAdminPage);

      const equipmentListFlow = new EquipmentListFlow(userPage);
      const equipmentLayoutFlow = new EquipmentLayoutFlow(userPage);
      const equipmentDeletionFlow = new EquipmentDeletionFlow(userPage);
      const equipmentDetailsFlow = new EquipmentDetailsFlow(userPage);
      const equipmentDeletionValidator = new EquipmentDeletionValidator(userPage);

      const equipmentApi = api.withApiKey(COMPANIES.SUPPLIER).services.equipment;

      const competencyRequirementService =
        internalApi(sharedAdminPage).competencyRequirementService;

      const equipment = await equipmentApi.createUniqueEquipment(equipmentData);
      createdEquipment = equipment;

      const requirementId = await test.step('Prepare competency requirement links', async () => {
        const id = await competencyRequirementService.ensureCompetencyRequirementExists({
          description: REQUIREMENT_NAME,
        });

        await competencyRequirementService.configureLinks(equipment, id, {
          shouldLinkControlCategory: true,
          shouldLinkProduct: false,
        });
        return id;
      });

      const hasDirectEquipmentLink =
        await test.step('Verify equipment has no direct competency requirement links', async () => {
          const hasDirectLink = await competencyRequirementService.hasDirectEquipmentLink(
            requirementId,
            equipment.apiId,
          );

          expect(hasDirectLink).toBe(false);

          return hasDirectLink;
        });

      const canManage = await equipmentAccessFlow.canManageEquipment({
        equipment,
        loggedInCompany: LOGGED_IN_COMPANY,
      });

      await userOrganizationFlow.refreshCurrentOrganization(LOGGED_IN_COMPANY);

      await equipmentListFlow.openEquipmentList();

      await equipmentLayoutFlow.ensureLayoutMode(LAYOUT_MODES.TABLE);

      await equipmentListFlow.findAndOpenEquipment(createdEquipment);

      const detailsSnapshot = await equipmentDeletionFlow.captureDetailsSnapshot();

      const deletionConditions: EquipmentDeletionConditions = {
        equipment: createdEquipment,
        details: detailsSnapshot,
        canManage,
        hasDirectEquipmentLink,
      };

      const eligibility = EquipmentDeletionEligibilityResolver.resolve(deletionConditions);

      expect(
        eligibility.canDelete,
        `Equipment '${createdEquipment.equipmentIdentifier}' is not eligible for deletion. ` +
          `Blocking reasons: ${eligibility.blockingReasons.join(', ')}`,
      ).toBe(true);

      await equipmentDetailsFlow.closeDetailsPanelIfNeeded();

      const totalItemCountBefore = await equipmentListFlow.getTotalItemCount();

      await equipmentDeletionFlow.openConfirmationFromToolbar(equipment);

      await test.step('Verify delete confirmation before cancellation', async () => {
        await equipmentDeletionValidator.verifyConfirmationDisplayed();

        await TestEvidence.capturePage(userPage, testInfo, 'delete-confirmation-before-cancel');
      });

      await equipmentDeletionFlow.cancelDeletion();

      await test.step('Verify equipment remains after cancellation', async () => {
        await equipmentDeletionValidator.verifyEquipmentExists(equipment);

        await equipmentDeletionValidator.verifyEquipmentCount(totalItemCountBefore);

        await TestEvidence.capturePage(
          userPage,
          testInfo,
          'equipment-still-available-after-cancel',
        );
      });

      await equipmentDeletionFlow.openConfirmationFromToolbar(equipment);
      await equipmentDeletionFlow.confirmDeletion();

      await test.step('Verify equipment is deleted', async () => {
        await equipmentDeletionValidator.verifyEquipmentDeleted(equipment);

        await equipmentDeletionValidator.verifyEquipmentCount(totalItemCountBefore - 1);

        await TestEvidence.capturePage(userPage, testInfo, 'equipment-is-deleted-after-confirm');
      });
    });
  },
);
