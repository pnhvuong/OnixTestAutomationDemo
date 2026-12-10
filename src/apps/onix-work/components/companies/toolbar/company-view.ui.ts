import { CompanyView } from '@onix-work/constants/company/company-view.enum';

const COMPANY_VIEW_LABELS: Readonly<Record<CompanyView, string>> = {
  [CompanyView.ALL_ACTIVE_NON_MEMBER_AND_CONNECTED_MEMBER]:
    'All active non-member and connected member companies',
};

export function getCompanyViewLabel(view: CompanyView): string {
  return COMPANY_VIEW_LABELS[view];
}

export const COMPANY_PICK_VIEW_LABEL = 'Pick a view...';
