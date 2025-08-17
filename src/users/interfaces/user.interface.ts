import { Timestamp } from 'firebase-admin/firestore';

export interface User {
  uid: string;
  email: string;

  // Perfil público (requerido)
  firstName: string;
  lastName: string; //(opcional)
  displayName: string; // nombre visible públicamente, asignar por defecto si no se proporciona
  bio: string;         // breve descripción del usuario (opcional)

  photoURL: string; // Obligatorio, asignar por defecto si no se proporciona

  // Origen del login (opcional)
  provider: 'password' | 'google' | 'facebook'; // Obligatorio, restringido a estas opciones

  // Metadatos
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;

  // Roles del usuario
  roles: ('user_rol' | 'edit_rol' | 'admin_rol')[]; // Lista de roles asignados al usuario
}
