export type UserRole = 'ADMIN' | 'REVIEWER' | 'VIEWER';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  active: boolean;
}
