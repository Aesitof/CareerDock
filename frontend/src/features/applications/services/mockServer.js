// Temporary in-browser backend that answers like docs/openapi.yaml.
// Data is kept in localStorage so it survives a reload. Sample data: docs/mock-data.json.
import { PLATFORMS, STATUSES } from '../constants';
import { ApiError } from '../../../shared/api/client';

const KEY = 'careerdock.mock.applications';

const seed = [
  {
    id: 1,
    companyName: 'Acme Vietnam',
    jobTitle: 'Junior Business Analyst',
    platform: 'TOPCV',
    platformOtherName: null,
    jobUrl: 'https://example.com/jobs/123',
    appliedDate: '2026-12-09',
    status: 'APPLIED',
    location: 'Ho Chi Minh City',
    salary: 25000000,
    salaryCurrency: 'VND',
    notes: 'Recruiter contacted me through the careers page.',
    createdAt: '2026-12-09T09:00:00+07:00',
    updatedAt: '2026-12-09T09:00:00+07:00',
  },
  {
    id: 2,
    companyName: 'Nova Tech',
    jobTitle: 'Backend Intern',
    platform: 'LINKEDIN',
    platformOtherName: null,
    jobUrl: null,
    appliedDate: '2026-12-05',
    status: 'INTERVIEW',
    location: 'Ha Noi',
    salary: null,
    salaryCurrency: null,
    notes: 'Technical interview next week.',
    createdAt: '2026-12-05T09:00:00+07:00',
    updatedAt: '2026-12-05T09:00:00+07:00',
  },
  {
    id: 3,
    companyName: 'Acme Labs',
    jobTitle: 'Data Analyst',
    platform: 'OTHER',
    platformOtherName: 'Company site',
    jobUrl: null,
    appliedDate: '2026-11-28',
    status: 'REJECTED',
    location: 'Ho Chi Minh City',
    salary: null,
    salaryCurrency: null,
    notes: null,
    createdAt: '2026-11-28T09:00:00+07:00',
    updatedAt: '2026-11-28T09:00:00+07:00',
  },
  {
    id: 4,
    companyName: 'Orion Software',
    jobTitle: 'Junior Developer',
    platform: 'ITVIEC',
    platformOtherName: null,
    jobUrl: 'https://example.com/jobs/456',
    appliedDate: '2026-12-01',
    status: 'IN_PROGRESS',
    location: 'Da Nang',
    salary: 800,
    salaryCurrency: 'USD',
    notes: 'Waiting for the second round.',
    createdAt: '2026-12-01T09:00:00+07:00',
    updatedAt: '2026-12-01T09:00:00+07:00',
  },
  {
    id: 5,
    companyName: 'Bluewave',
    jobTitle: 'QA Intern',
    platform: 'LINKEDIN',
    platformOtherName: null,
    jobUrl: null,
    appliedDate: '2026-11-20',
    status: 'OFFER',
    location: 'Ho Chi Minh City',
    salary: 12000000,
    salaryCurrency: 'VND',
    notes: 'Offer received, reply by 15 Dec.',
    createdAt: '2026-11-20T09:00:00+07:00',
    updatedAt: '2026-11-20T09:00:00+07:00',
  },
];

const read = () => JSON.parse(localStorage.getItem(KEY)) ?? structuredClone(seed);
const write = (records) => localStorage.setItem(KEY, JSON.stringify(records));

function findIndex(records, id) {
  const index = records.findIndex((record) => record.id === Number(id));
  if (index === -1) throw new ApiError(404, 'NOT_FOUND', { message: 'Application not found' });
  return index;
}

function checkOption(body, field, options) {
  if (!(field in body) || options.some(({ value }) => value === body[field])) return;
  throw new ApiError(400, 'VALIDATION_ERROR', {
    errors: [{ field, message: `Select a valid ${field}.` }],
  });
}

function list(query) {
  const page = Number(query.get('page') ?? 1);
  const pageSize = Number(query.get('pageSize') ?? 10);
  const records = read().sort(
    (a, b) =>
      b.appliedDate.localeCompare(a.appliedDate) ||
      new Date(b.createdAt) - new Date(a.createdAt),
  );
  const start = (page - 1) * pageSize;
  return { items: records.slice(start, start + pageSize), page, pageSize, total: records.length };
}

// Same arguments and result as `request` in client.js.
export async function mockRequest(method, path, body = {}) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const { pathname, searchParams } = new URL(path, 'http://mock');
  const id = pathname.split('/')[2];
  checkOption(body, 'platform', PLATFORMS);
  checkOption(body, 'status', STATUSES);

  if (method === 'GET' && !id) return list(searchParams);

  const records = read();
  const now = new Date().toISOString();
  if (method === 'POST') {
    const record = { ...body, id: Date.now(), createdAt: now, updatedAt: now };
    write([...records, record]);
    return record;
  }

  const index = findIndex(records, id);
  if (method === 'PATCH') {
    records[index] = { ...records[index], ...body, updatedAt: now };
    write(records);
  }
  if (method === 'DELETE') {
    records.splice(index, 1);
    write(records);
    return null;
  }
  return records[index];
}
