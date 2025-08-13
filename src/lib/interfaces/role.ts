import { User } from "./user";

export interface Role {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    users: User[];
}