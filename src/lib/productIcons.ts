// Shared between the CMS (select options) and the frontend (line illustrations).
export const productIconOptions = [
  { label: 'Racking / Pallet rack', value: 'racking' },
  { label: 'Shelving', value: 'shelving' },
  { label: 'Locker (6 doors, 2×3)', value: 'locker' },
  { label: 'Locker (12 doors, 3×4)', value: 'locker12' },
  { label: 'Cashier / Checkout counter', value: 'cashier' },
  { label: 'Workbench / Table', value: 'workbench' },
  { label: 'Cabinet (doors)', value: 'cabinet' },
  { label: 'Drawer cabinet (sliding drawers)', value: 'drawers' },
  { label: 'Filing cabinet (4 drawers)', value: 'filing' },
  { label: 'Trolley / Cart', value: 'trolley' },
  { label: 'Custom fabrication', value: 'custom' },
] as const

export type ProductIcon = (typeof productIconOptions)[number]['value']
