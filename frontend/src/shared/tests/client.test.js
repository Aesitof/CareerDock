import { request } from '../api/client'

const respond = (status, body) =>
  vi.stubGlobal('fetch', vi.fn(async () => new Response(body && JSON.stringify(body), { status })))

test('sends JSON to /api and returns the parsed body', async () => {
  respond(200, { id: 1 })
  expect(await request('PATCH', '/applications/1', { status: 'OFFER' })).toEqual({ id: 1 })
  expect(fetch).toHaveBeenCalledWith('/api/applications/1', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: '{"status":"OFFER"}',
  })
})

test('204 has no body', async () => {
  respond(204)
  expect(await request('DELETE', '/applications/1')).toBeNull()
})

test('turns the API error list into form field messages', async () => {
  respond(400, {
    code: 'VALIDATION_ERROR',
    message: 'Some fields are invalid',
    errors: [{ field: 'companyName', message: 'Company name is required' }],
  })
  await expect(request('POST', '/applications', {})).rejects.toMatchObject({
    status: 400,
    code: 'VALIDATION_ERROR',
    fields: { companyName: 'Company name is required' },
  })
})
