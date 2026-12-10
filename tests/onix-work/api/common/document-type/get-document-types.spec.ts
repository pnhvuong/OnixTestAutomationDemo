import { DocumentTypeResponse } from '@onix-work/api/public/models/common/document-type.response';
import { ApiValidationErrorResponse } from '@onix-work/api/public/models/errors/api-validation-error.response';
import { expect, test } from '@onix-work/fixtures/onix-work-api.fixture';
import { COMPANIES } from '@shared/reference-data/companies';
import {
  DEFAULT_LANGUAGE_CODE,
  DOCUMENT_TYPE_LANGUAGE_CASES,
  UNSUPPORTED_LANGUAGE_CODE,
} from './document-type.test-data';

test.describe(
  'GET /v1/company/document-types',
  {
    tag: ['@p1', '@ow', '@regression'],
  },
  () => {
    test(
      'should return valid document types with unique IDs',
      { tag: ['@smoke'] },
      async ({ api }) => {
        const documentTypeClient = api.withApiKey(COMPANIES.SUPPLIER).clients.documentType;

        const response =
          await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>();

        expect(response.status).toBe(200);
        expect(response.headers['content-type']).toContain('application/json');

        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);

        for (const documentType of response.body) {
          expect(documentType).toEqual({
            documentTypeId: expect.any(Number),
            description: expect.any(String),
          });

          expect(Number.isInteger(documentType.documentTypeId)).toBe(true);
          expect(documentType.description.trim().length).toBeGreaterThan(0);
        }

        const documentTypeIds = response.body.map((documentType) => documentType.documentTypeId);

        expect(new Set(documentTypeIds).size).toBe(documentTypeIds.length);
      },
    );

    test('should return English document types when languageCode is omitted', async ({ api }) => {
      const documentTypeClient = api.withApiKey(COMPANIES.SUPPLIER).clients.documentType;

      const defaultResponse =
        await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>();

      const englishResponse =
        await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>(
          DEFAULT_LANGUAGE_CODE,
        );

      expect(defaultResponse.status).toBe(200);
      expect(englishResponse.status).toBe(200);

      expect(defaultResponse.body).toEqual(englishResponse.body);
    });

    for (const language of DOCUMENT_TYPE_LANGUAGE_CASES) {
      test(`should return expected descriptions in ${language.languageName} (languageCode=${language.languageCode})`, async ({
        api,
      }) => {
        const documentTypeClient = api.withApiKey(COMPANIES.SUPPLIER).clients.documentType;

        const response = await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>(
          language.languageCode,
        );

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

        const actualDescriptions = new Map(
          response.body.map((documentType) => [
            documentType.documentTypeId,
            documentType.description,
          ]),
        );

        const expectedDescriptions = Object.entries(language.expectedDescriptions);

        expect(
          actualDescriptions.size,
          `Unexpected number of document types for ${language.languageName}`,
        ).toBe(expectedDescriptions.length);

        for (const [documentTypeId, expectedDescription] of expectedDescriptions) {
          expect(
            actualDescriptions.get(Number(documentTypeId)),
            `Incorrect description for documentTypeId=${documentTypeId}, language=${language.languageName}`,
          ).toBe(expectedDescription);
        }
      });
    }

    test('should reject unsupported languageCode', async ({ api }) => {
      const documentTypeClient = api.withApiKey(COMPANIES.SUPPLIER).clients.documentType;

      const response =
        await documentTypeClient.getDocumentTypesResponse<ApiValidationErrorResponse>(
          UNSUPPORTED_LANGUAGE_CODE,
        );

      expect(response.status).toBe(400);
      expect(response.headers['content-type']).toContain('application/json');

      expect(response.body).toEqual({
        memberNames: ['languageCode'],
        errorMessage: `${UNSUPPORTED_LANGUAGE_CODE} invalid language`,
      });
    });

    test('should return consistent document type IDs across supported languages', async ({
      api,
    }) => {
      const documentTypeClient = api.withApiKey(COMPANIES.SUPPLIER).clients.documentType;

      const englishResponse =
        await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>(
          DEFAULT_LANGUAGE_CODE,
        );

      expect(englishResponse.status).toBe(200);
      expect(Array.isArray(englishResponse.body)).toBe(true);

      const expectedIds = englishResponse.body
        .map((documentType) => documentType.documentTypeId)
        .sort((a, b) => a - b);

      for (const language of DOCUMENT_TYPE_LANGUAGE_CASES) {
        if (language.languageCode === DEFAULT_LANGUAGE_CODE) {
          continue;
        }

        const response = await documentTypeClient.getDocumentTypesResponse<DocumentTypeResponse[]>(
          language.languageCode,
        );

        expect(response.status, `Unexpected HTTP status for ${language.languageName}`).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

        const actualIds = response.body
          .map((documentType) => documentType.documentTypeId)
          .sort((a, b) => a - b);

        expect(
          actualIds,
          `Document type IDs should match English for ${language.languageName}`,
        ).toEqual(expectedIds);
      }
    });
  },
);
