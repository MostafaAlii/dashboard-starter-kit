export const AUTH_GUARDS = {
  admin: {
    label: "Admin",
    endpoint: "admin",
  },
  employee: {
    label: "Employee",
    endpoint: "employee",
  },
  client: {
    label: "Client",
    endpoint: "client",
  },
  company: {
    label: "Company",
    endpoint: "company",
  },
} as const;

export type AuthGuard = keyof typeof AUTH_GUARDS;

export const AUTH_GUARD_LIST = Object.keys(AUTH_GUARDS) as AuthGuard[];

export function isAuthGuard(value: string): value is AuthGuard {
  return Object.prototype.hasOwnProperty.call(AUTH_GUARDS, value);
}
