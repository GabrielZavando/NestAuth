/**
 * DTO para crear/guardar un usuario en Firestore después de la autenticación
 * Contiene los campos básicos que guardaremos desde el servidor.
 */
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  /** UID del usuario en Firebase Auth (usado como id de documento) */
  @IsString()
  @IsNotEmpty()
  uid: string;

  /** Correo electrónico del usuario */
  @IsEmail()
  email: string;

  /** Nombre para mostrar */
  @IsOptional()
  @IsString()
  displayName?: string | null;

  /** URL de la foto de perfil (opcional) */
  @IsOptional()
  @IsString()
  photoURL?: string | null;

  /** Proveedor de autenticación (password, google, facebook, etc.) */
  @IsOptional()
  @IsString()
  provider?: string | null;

  /** Roles del usuario */
  @IsOptional()
  @IsEnum(['user_rol', 'edit_rol', 'admin_rol'], { each: true })
  roles?: ('user_rol' | 'edit_rol' | 'admin_rol')[]; // Lista de roles asignados al usuario
}
