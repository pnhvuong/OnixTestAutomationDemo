export const ACCESS_ACTION_PRIVILEGES = {
  ONIX_WORK: 'Onix Work',
  ONIX_WORKER: 'Onix Worker',
  ONIX_INSPECT: 'Onix Inspect',
  ONIX_PICK_AND_PACK: 'Onix Pick and Pack',
  ONIX_MAKER: 'Onix Maker',
} as const;

export type AccessActionPrivilegeName =
  (typeof ACCESS_ACTION_PRIVILEGES)[keyof typeof ACCESS_ACTION_PRIVILEGES];
