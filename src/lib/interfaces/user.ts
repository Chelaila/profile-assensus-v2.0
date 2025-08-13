// Interfaces relacionadas con usuarios y perfiles

import { Role } from "./role";
import { Profile } from "./profile";

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password?: string | null; // select: false, puede venir null
    phone?: string | null;
    dateOfBirth?: Date | null;
    status: 'active' | 'inactive' | 'suspended';
    provider?: string | null;      // 'google', 'facebook', 'local', etc.
    providerId?: string | null;
    refreshToken?: string | null;
    role?: Role;
    roleId: string;
    avatar?: string | null;
    emailVerified: boolean;
    lastLoginAt?: Date | null;
    createdAt: Date;
    updatedAt: Date;
    profiles?: Profile[];
}

export interface GoogleAuthRequest {
  googleId: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
} 