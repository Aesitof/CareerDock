// Keep these lists in sync with docs/openapi.yaml and backend/db/schema.sql
export const STATUSES = [
  { value: 'APPLIED', label: 'Applied' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'INTERVIEW', label: 'Interview' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'OFFER', label: 'Offer' },
];

export const PLATFORMS = [
  { value: 'LINKEDIN', label: 'LinkedIn' },
  { value: 'TOPCV', label: 'TopCV' },
  { value: 'ITVIEC', label: 'ITviec' },
  { value: 'OTHER', label: 'Other' },
];
