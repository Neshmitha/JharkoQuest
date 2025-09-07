import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';

export interface BusinessProfile {
  id: string;
  businessName: string;
  ownerName: string;
  category: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  openingHours: string;
  services: string[];
  images: string[];
  rating: number;
  totalReviews: number;
  established: string;
  license: string;
  featured: boolean;
  verified: boolean;
  priceRange: string;
  specialties: string[];
  authorId: string;
  createdAt: Date;
}

export interface MarketingPost {
  id: string;
  title: string;
  description: string;
  images: string[];
  category: 'shop' | 'service' | 'product' | 'offer';
  price?: string;
  location: string;
  contact: string;
  createdAt: Date;
  views: number;
  likes: number;
  isActive: boolean;
  authorId: string;
  businessName: string;
}

export interface TouristUpdate {
  id: string;
  title: string;
  content: string;
  type: 'festival' | 'event' | 'weather' | 'transport' | 'safety';
  location: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  image?: string;
  createdAt: Date;
  views: number;
  likes: number;
  provider: string;
  providerType: string;
  authorId: string;
}

export interface Booking {
  id: string;
  businessId: string;
  businessName: string;
  userId: string;
  userName: string;
  userEmail: string;
  serviceType: string;
  bookingDate: Date;
  numberOfPeople: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  specialRequests?: string;
  createdAt: Date;
}

// Business Profile Functions
export const createBusinessProfile = async (
  profileData: Omit<BusinessProfile, 'id' | 'createdAt'>, 
  userId: string
): Promise<string> => {
  try {
    const profile = {
      ...profileData,
      authorId: userId,
      createdAt: Timestamp.now(),
      rating: 4.5,
      totalReviews: 0,
      featured: false,
      verified: true
    };

    const docRef = await addDoc(collection(db, 'businessProfiles'), profile);
    return docRef.id;
  } catch (error) {
    console.error('Error creating business profile:', error);
    throw error;
  }
};

export const getAllBusinessProfiles = async (): Promise<BusinessProfile[]> => {
  try {
    const q = query(collection(db, 'businessProfiles'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)
      } as BusinessProfile;
    });
  } catch (error) {
    console.error('Error fetching business profiles:', error);
    return [];
  }
};

export const getProviderBusinessProfile = async (userId: string): Promise<BusinessProfile | null> => {
  try {
    const q = query(
      collection(db, 'businessProfiles'), 
      where('authorId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)
      } as BusinessProfile;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching provider business profile:', error);
    return null;
  }
};

// Marketing Post Functions
export const createMarketingPost = async (
  postData: Omit<MarketingPost, 'id' | 'createdAt' | 'views' | 'likes'>, 
  userId: string
): Promise<string> => {
  try {
    const post = {
      ...postData,
      authorId: userId,
      createdAt: Timestamp.now(),
      views: 0,
      likes: 0,
      isActive: true
    };

    const docRef = await addDoc(collection(db, 'marketingPosts'), post);
    return docRef.id;
  } catch (error) {
    console.error('Error creating marketing post:', error);
    throw error;
  }
};

export const getAllMarketingPosts = async (): Promise<MarketingPost[]> => {
  try {
    const q = query(collection(db, 'marketingPosts'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)
      } as MarketingPost;
    });
  } catch (error) {
    console.error('Error fetching marketing posts:', error);
    return [];
  }
};

// Tourist Update Functions
export const createTouristUpdate = async (
  updateData: Omit<TouristUpdate, 'id' | 'createdAt' | 'views' | 'likes'>, 
  userId: string
): Promise<string> => {
  try {
    const update = {
      ...updateData,
      authorId: userId,
      createdAt: Timestamp.now(),
      views: 0,
      likes: 0
    };

    const docRef = await addDoc(collection(db, 'touristUpdates'), update);
    return docRef.id;
  } catch (error) {
    console.error('Error creating tourist update:', error);
    throw error;
  }
};

export const getAllTouristUpdates = async (): Promise<TouristUpdate[]> => {
  try {
    const q = query(collection(db, 'touristUpdates'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)
      } as TouristUpdate;
    });
  } catch (error) {
    console.error('Error fetching tourist updates:', error);
    return [];
  }
};

export const getProviderTouristUpdates = async (userId: string): Promise<TouristUpdate[]> => {
  try {
    const q = query(
      collection(db, 'touristUpdates'), 
      where('authorId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)
      } as TouristUpdate;
    });
  } catch (error) {
    console.error('Error fetching provider tourist updates:', error);
    return [];
  }
};
// Booking Functions
export const createBooking = async (
  bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>, 
  userId: string
): Promise<string> => {
  try {
    const booking = {
      ...bookingData,
      userId,
      createdAt: Timestamp.now(),
      status: 'pending' as const
    };

    const docRef = await addDoc(collection(db, 'bookings'), booking);
    return docRef.id;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

export const getUserBookings = async (userId: string): Promise<Booking[]> => {
  try {
    const q = query(
      collection(db, 'bookings'), 
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt),
        bookingDate: data.bookingDate?.toDate ? data.bookingDate.toDate() : new Date(data.bookingDate)
      } as Booking;
    });
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    return [];
  }
};

export const getProviderBookings = async (businessId: string): Promise<Booking[]> => {
  try {
    const q = query(
      collection(db, 'bookings'), 
      where('businessId', '==', businessId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt),
        bookingDate: data.bookingDate?.toDate ? data.bookingDate.toDate() : new Date(data.bookingDate)
      } as Booking;
    });
  } catch (error) {
    console.error('Error fetching provider bookings:', error);
    return [];
  }
};

export const updateBookingStatus = async (
  bookingId: string, 
  status: Booking['status']
): Promise<void> => {
  try {
    const bookingRef = doc(db, 'bookings', bookingId);
    await updateDoc(bookingRef, { status });
  } catch (error) {
    console.error('Error updating booking status:', error);
    throw error;
  }
};