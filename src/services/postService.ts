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

export interface Post {
  id: string;
  title: string;
  location: string;
  image: string;
  description: string;
  category: string;
  likes: number;
  comments: number;
  author: string;
  authorId: string;
  timeAgo: string;
  createdAt: Date;
  isUserPost?: boolean;
  isLiked?: boolean;
  isSaved?: boolean;
  isEnhanced?: boolean;
  enhancementType?: string;
}

export interface NewPost {
  title: string;
  location: string;
  description: string;
  category: string;
  image: string;
  isEnhanced?: boolean;
  enhancementType?: string;
}

// Create a new post
export const createPost = async (
  postData: NewPost, 
  userId: string, 
  authorName: string
): Promise<string> => {
  try {
    const post = {
      ...postData,
      authorId: userId,
      author: authorName,
      likes: 0,
      comments: 0,
      createdAt: Timestamp.now(),
      image: postData.image || 'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'
    };

    const docRef = await addDoc(collection(db, 'posts'), post);
    return docRef.id;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
};

// Get all posts
export const getAllPosts = async (): Promise<Post[]> => {
  try {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt),
        timeAgo: getTimeAgo(data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt))
      } as Post;
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
};

// Get posts by user
export const getUserPosts = async (userId: string): Promise<Post[]> => {
  try {
    const q = query(
      collection(db, 'posts'), 
      where('authorId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt),
        timeAgo: getTimeAgo(data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt)),
        isUserPost: true
      } as Post;
    });
  } catch (error) {
    console.error('Error fetching user posts:', error);
    return [];
  }
};

// Update post likes
export const updatePostLikes = async (postId: string, newLikeCount: number): Promise<void> => {
  try {
    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      likes: newLikeCount
    });
  } catch (error) {
    console.error('Error updating post likes:', error);
    throw error;
  }
};

// Delete a post
export const deletePost = async (postId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'posts', postId));
  } catch (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
};

// Helper function to calculate time ago
const getTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else {
    const weeks = Math.floor(diffInSeconds / 604800);
    return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
  }
};