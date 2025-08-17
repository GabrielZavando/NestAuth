import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { User } from './interfaces/user.interface';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly firebase: FirebaseService) {}

  async create(uid: string, data: CreateUserDto) {
    const db = this.firebase.getFirestore();
  await db.collection('users').doc(uid).set(data);
  return { ...(data as any), uid } as User;
  }

  async findOne(uid: string): Promise<User | null> {
    const db = this.firebase.getFirestore();
    const doc = await db.collection('users').doc(uid).get();
  return doc.exists ? ({ uid: doc.id, ...(doc.data() as any) } as User) : null;
  }

  async update(uid: string, data: Partial<CreateUserDto>) {
    const db = this.firebase.getFirestore();
  await db.collection('users').doc(uid).update(data);
  const doc = await db.collection('users').doc(uid).get();
  return ({ uid: doc.id, ...(doc.data() as any) } as User);
  }

  async remove(uid: string) {
    const db = this.firebase.getFirestore();
    await db.collection('users').doc(uid).delete();
    return { uid };
  }

  async findByEmail(email: string) {
    const db = this.firebase.getFirestore();
    const q = await db.collection('users').where('email', '==', email).limit(1).get();
    if (q.empty) return null;
    const d = q.docs[0];
    return { uid: d.id, ...d.data() };
  }
}
