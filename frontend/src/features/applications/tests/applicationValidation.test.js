import { todayISO } from '../../../shared/utils/dateHelpers'
import { toApplicationPayload, validateApplication } from '../utils/applicationValidation'

const valid = {
  companyName: 'Acme',
  jobTitle: 'BA',
  platform: 'TOPCV',
  platformOtherName: '',
  jobUrl: '',
  appliedDate: '2026-12-01',
  status: 'APPLIED',
  location: '',
  salary: '',
  salaryCurrency: '',
  notes: '',
}
const check = (changes) => Object.keys(validateApplication({ ...valid, ...changes }))

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 11, 6, 0))
})
afterEach(() => vi.useRealTimers())

test('today is the local calendar date', () => {
  expect(todayISO()).toBe('2026-12-11')
})

test.each([
  ['all required fields', {}],
  ['150-character name', { companyName: 'x'.repeat(150) }],
  ['today', { appliedDate: '2026-12-11' }],
  ['https URL', { jobUrl: 'https://example.com/jobs/1' }],
  ['2-decimal salary', { salary: '1000.50', salaryCurrency: 'USD' }],
  ['zero salary', { salary: '0', salaryCurrency: 'VND' }],
  ['2000-character notes', { notes: 'x'.repeat(2000) }],
])('accepts %s', (_, changes) => expect(check(changes)).toEqual([]))

test.each([
  ['companyName', { companyName: '   ' }],
  ['companyName', { companyName: 'x'.repeat(151) }],
  ['jobTitle', { jobTitle: '' }],
  ['platform', { platform: 'WAITING' }],
  ['platformOtherName', { platform: 'OTHER', platformOtherName: ' ' }],
  ['platformOtherName', { platform: 'OTHER', platformOtherName: 'x'.repeat(81) }],
  ['jobUrl', { jobUrl: 'htp:/bad-url' }],
  ['jobUrl', { jobUrl: 'javascript:alert(1)' }],
  ['jobUrl', { jobUrl: `https://a.co/${'x'.repeat(2048)}` }],
  ['appliedDate', { appliedDate: '' }],
  ['appliedDate', { appliedDate: '2026-12-12' }],
  ['status', { status: 'WAITING' }],
  ['location', { location: 'x'.repeat(121) }],
  ['salary', { salary: '-5', salaryCurrency: 'VND' }],
  ['salary', { salary: 'abc', salaryCurrency: 'VND' }],
  ['salary', { salary: '1.234', salaryCurrency: 'VND' }],
  ['salaryCurrency', { salary: '100' }],
  ['notes', { notes: 'x'.repeat(2001) }],
])('rejects invalid %s (%j)', (field, changes) => expect(check(changes)).toEqual([field]))

test('payload is trimmed and drops values of hidden fields', () => {
  expect(
    toApplicationPayload({
      ...valid,
      companyName: '  Acme ',
      platformOtherName: 'left over',
      salaryCurrency: 'VND',
    }),
  ).toMatchObject({
    companyName: 'Acme',
    platformOtherName: null,
    jobUrl: null,
    location: null,
    salary: null,
    salaryCurrency: null,
    notes: null,
  })
})

test('a common platform is sent as OTHER with its name', () => {
  const payload = toApplicationPayload({ ...valid, platform: 'VIETNAMWORKS' })
  expect(payload).toMatchObject({ platform: 'OTHER', platformOtherName: 'VietnamWorks' })
})
