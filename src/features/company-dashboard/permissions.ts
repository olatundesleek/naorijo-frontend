export type CompanyRole = 'ADMIN' | 'PRODUCT_MANAGER' | 'EDITOR';

const companyAccess: Record<CompanyRole, string[]> = {
  ADMIN: [
    'overview',
    'members',
    'invitations',
    'products',
    'batches',
    'items',
    'exports',
    'company-policy',
    'product-policy',
    'billing',
  ],
  PRODUCT_MANAGER: ['overview', 'products', 'batches', 'items'],
  EDITOR: ['overview', 'products', 'batches', 'items'],
};

export function canAccessCompanySection(
  role: string | undefined,
  section: string,
) {
  return Boolean(role && companyAccess[role as CompanyRole]?.includes(section));
}

export function companyActions(role: string | undefined) {
  return {
    manageMembers: role === 'ADMIN',
    manageBilling: role === 'ADMIN',
    manageExports: role === 'ADMIN',
    generateItems: role === 'ADMIN' || role === 'PRODUCT_MANAGER',
    revokeItems: role === 'ADMIN',
    editProducts:
      role === 'ADMIN' || role === 'PRODUCT_MANAGER' || role === 'EDITOR',
    managePolicies: role === 'ADMIN',
  };
}
