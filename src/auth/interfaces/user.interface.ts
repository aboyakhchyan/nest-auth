export interface IUser {
  id: number;
  name?: string;
  email: string;
  password?: string;
  age: number;
  picture?: string;
  country: string;
  region: string;
  city: string;
  postalCode?: number;
  isPrivate?: boolean;
  roles: IRole[];
}

export interface IRole {
  id: number
  type: UserRole
}

export enum UserRole {
  SUPERADMIN = 'super_admin',
  ADMIN = 'admin',
  MODERADTOR = 'moderator',
  USER = 'user',
}
