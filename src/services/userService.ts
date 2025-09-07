import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { UserProfile, UserRole } from '../types/user';

export const createUserProfile = async (uid: string, email: string, role: UserRole): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  const userProfile: UserProfile = {
    email,
    role,
    createdAt: new Date()
  };
  
  await setDoc(userRef, userProfile);
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const data = userSnap.data();
    return {
      ...data,
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt
    } as UserProfile;
  }
  
  return null;
};