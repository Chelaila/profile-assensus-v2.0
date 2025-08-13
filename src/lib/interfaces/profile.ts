import { User } from "./user";
import { Appointment } from "./appointment";

export interface Profile {
  id: number;
  userId: string;
  dentalinkId?: string;
  rut: string;
  firstName: string;
  secondName?: string;
  firstLastName: string;
  secondLastName?: string;
  birthDate?: string;
  phone?: string;
  cellphone?: string;
  dentalinkData?: any;
  lastSyncAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  appointments: Appointment[];
}