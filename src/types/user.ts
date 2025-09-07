export type UserRole = 'tourist' | 'provider' | 'official';

export interface UserProfile {
  email: string;
  role: UserRole;
  createdAt: Date;
}