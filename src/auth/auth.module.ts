import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { FirebaseModule } from '../firebase/firebase.module';
import { FirebaseAuthGuard } from './guards/firebase-auth.guard';
import { AuthGuard } from './guards/auth.guard';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [FirebaseModule],
  providers: [AuthService, FirebaseAuthGuard, AuthGuard, Reflector],
  controllers: [AuthController],
  exports: [AuthService, FirebaseAuthGuard, AuthGuard],
})
export class AuthModule {}
