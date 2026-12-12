// Application endpoints from docs/openapi.yaml.
import { request } from '../../../shared/api/client';
import { mockRequest } from './mockServer';

// The backend is not ready, so the mock is the default. Set VITE_USE_MOCK=false to call the real API.
const send = import.meta.env.VITE_USE_MOCK === 'false' ? request : mockRequest;

const PAGE_SIZE = 50; // the most the API allows

// Every application, newest first. The API is paged, but the screens have no pagination yet.
export async function listApplications() {
  const all = [];
  for (let page = 1; ; page += 1) {
    const { items, total } = await send('GET', `/applications?page=${page}&pageSize=${PAGE_SIZE}`);
    all.push(...items);
    if (items.length === 0 || all.length >= total) return all;
  }
}

export const getApplication = (id) => send('GET', `/applications/${id}`);

export const createApplication = (payload) => send('POST', '/applications', payload);

// Only the fields in `changes` are updated.
export const updateApplication = (id, changes) => send('PATCH', `/applications/${id}`, changes);

export const deleteApplication = (id) => send('DELETE', `/applications/${id}`);
