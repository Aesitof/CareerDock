import { createRequire } from 'module';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

const require = createRequire(import.meta.url);
const app = require('../../app');
const prisma = require('../../shared/config/prisma');
const authValidation = require('./auth.validation');
const authService = require('./auth.service');

describe('auth.validation', () => {
  it('normalizes username and fullName for valid register input', () => {
    const result = authValidation.validateRegisterBody({
      fullName: '  Nguyen Minh Anh  ',
      username: '  Thao_Nguyen ',
      password: 'CareerDock#26',
    });

    expect(result).toEqual({
      fullName: 'Nguyen Minh Anh',
      username: 'thao_nguyen',
      password: 'CareerDock#26',
    });
  });

  it('throws 400 VALIDATION_ERROR when register fields are invalid', () => {
    expect(() =>
      authValidation.validateRegisterBody({
        fullName: 'A',
        username: 'bad name!',
        password: '123',
      })
    ).toThrowError('Some fields are invalid');
  });
});

describe('auth routes & service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('POST /api/auth/register returns 400 with field errors for invalid body', async () => {
    const res = await request(app).post('/api/auth/register').send({
      fullName: 'A',
      username: '!!',
      password: 'short',
    });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_ERROR');
    expect(res.body.errors).toHaveLength(3);
  });

  it('GET /api/auth/me returns 401 without Authorization header', async () => {
    const res = await request(app).get('/api/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.code).toBe('AUTHENTICATION_REQUIRED');
  });

  it('getCurrentUser queries prisma.user.findUnique without passwordHash', async () => {
    const mockUser = {
      id: 1,
      fullName: 'Nguyen Minh Anh',
      username: 'thao_nguyen',
      createdAt: new Date('2026-12-12T00:00:00Z'),
    };
    const findUniqueSpy = vi
      .spyOn(prisma.user, 'findUnique')
      .mockResolvedValueOnce(mockUser);

    const user = await authService.getCurrentUser(1);

    expect(findUniqueSpy).toHaveBeenCalledWith({
      where: { id: 1 },
      select: {
        id: true,
        fullName: true,
        username: true,
        createdAt: true,
      },
    });
    expect(user).toEqual(mockUser);
  });
});
