import { describe, expect, it } from "vitest";
import {
  normalizeAuthUser,
  normalizeLoginUser,
} from '@/features/auth/normalize';

describe("login response normalization", () => {
  it("preserves platform membership returned beside the nested user", () => {
    const user = normalizeLoginUser({
      user: {
        id: "user-1",
        email: "superadmin@example.com",
        firstName: "Super",
        lastName: "Admin",
      },
      memberships: [],
      platformMembership: { role: "SUPER_ADMIN" },
      csrfToken: "csrf",
    });

    expect(user).toMatchObject({
      email: "superadmin@example.com",
      memberships: [],
      platformMembership: { role: "SUPER_ADMIN" },
    });
  });

  it("uses root-level memberships when supplied, including empty arrays", () => {
    const user = normalizeLoginUser({
      user: {
        email: "member@example.com",
        firstName: "Member",
        lastName: "User",
        memberships: [{ role: "EDITOR" }],
      },
      memberships: [],
    });

    expect(user?.memberships).toEqual([]);
  });
});

describe('session response normalization', () => {
  it('preserves company memberships beside the user and accepts a null platform membership', () => {
    const user = normalizeAuthUser<
      { id: string; email: string; firstName: string; lastName: string },
      { companyId: string; role: string },
      { role: string }
    >({
      user: {
        id: 'user-1',
        email: 'admin@example.com',
        firstName: 'Sample',
        lastName: 'Admin',
      },
      memberships: [{ companyId: 'company-1', role: 'ADMIN' }],
      platformMembership: null,
    });

    expect(user).toMatchObject({
      id: 'user-1',
      email: 'admin@example.com',
      memberships: [{ companyId: 'company-1', role: 'ADMIN' }],
      platformMembership: null,
    });
  });

  it('preserves platform membership returned beside the user', () => {
    const user = normalizeAuthUser<
      { id: string; email: string; firstName: string; lastName: string },
      { companyId: string; role: string },
      { role: string }
    >({
      user: {
        id: 'user-2',
        email: 'platform@example.com',
        firstName: 'Platform',
        lastName: 'Admin',
      },
      memberships: [],
      platformMembership: { role: 'SUPER_ADMIN' },
    });

    expect(user).toMatchObject({
      id: 'user-2',
      memberships: [],
      platformMembership: { role: 'SUPER_ADMIN' },
    });
  });

  it('normalizes a flat session response without dropping membership fields', () => {
    const user = normalizeAuthUser<
      { id: string; email: string; firstName: string; lastName: string },
      { companyId: string; role: string },
      { role: string }
    >({
      id: 'user-3',
      email: 'flat@example.com',
      firstName: 'Flat',
      lastName: 'User',
      memberships: [{ companyId: 'company-3', role: 'EDITOR' }],
      platformMembership: null,
    });

    expect(user).toMatchObject({
      id: 'user-3',
      memberships: [{ companyId: 'company-3', role: 'EDITOR' }],
      platformMembership: null,
    });
  });
});
