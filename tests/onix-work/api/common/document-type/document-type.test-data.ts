export interface DocumentTypeLanguageTestCase {
  languageCode: number;
  languageName: string;
  expectedDescriptions: Record<number, string>;
}

export const DEFAULT_LANGUAGE_CODE = 1;
export const UNSUPPORTED_LANGUAGE_CODE = 2;

export const DOCUMENT_TYPE_LANGUAGE_CASES: DocumentTypeLanguageTestCase[] = [
  {
    languageCode: 1,
    languageName: 'English',
    expectedDescriptions: {
      1: 'Certificate',
      2: 'Checklist',
      3: 'Instructions',
      9: 'Declaration of conformity',
      5: 'Others',
      6: 'Control documentation',
      10: 'Service documentation',
      11: 'Original certificate',
      13: 'Original instructions',
      14: 'Original declaration of conformity',
      7: 'Photo',
      4: 'Checklist only deviation',
      15: 'Service report',
      16: 'Job report',
      17: 'Drawing',
    },
  },

  {
    languageCode: 0,
    languageName: 'Norwegian',
    expectedDescriptions: {
      1: 'Sertifikat',
      2: 'Sjekkliste',
      3: 'Bruksanvisning',
      9: 'Samsvarserklæring',
      5: 'Annet',
      6: 'Kontrolldokumentasjon',
      10: 'Servicedokumentasjon',
      11: 'Orginalt sertifikat',
      13: 'Original bruksanvisning',
      14: 'Original samsvarserklæring',
      7: 'Bilde',
      4: 'Sjekkliste kun avvik',
      15: 'Service rapport',
      16: 'Jobbrapport',
      17: 'Tegning',
    },
  },

  {
    languageCode: 3,
    languageName: 'Swedish',
    expectedDescriptions: {
      1: 'Certifikat',
      2: 'Checklista',
      3: 'Instruktion',
      9: 'Försäkran om överensstämmelse',
      5: 'Övrigt',
      6: 'Kontrolldokumentation',
      10: 'Servicedokumentation',
      11: 'Original certifikat',
      13: 'Original instruktion',
      14: 'Original försäkran om överensstämmelse',
      7: 'Bild',
      4: 'Checklista enbart avvikelser',
      15: 'Service rapport',
      16: 'Jobbrapport',
      17: 'Ritning',
    },
  },
];
