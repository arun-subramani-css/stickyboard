import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { debounce } from '../utils/helpers';

// Debounced save function
const debouncedSave = debounce(async (userId, data) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    await setDoc(userDocRef, {
      ...data,
      lastSyncedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.error('Error saving to Firestore:', error);
  }
}, 1000);

export const loadUserData = async (userId) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    
    if (userDoc.exists()) {
      const data = userDoc.data();
      return {
        projects: data.projects || [],
        subscriptionTier: data.subscriptionTier || 'free',
        settings: data.settings || {
          darkMode: false,
          autoSave: true,
          noteSize: 'medium',
          boardBackground: 'pattern',
        },
      };
    }
    return {
      projects: [],
      subscriptionTier: 'free',
      settings: {
        darkMode: false,
        autoSave: true,
        noteSize: 'medium',
        boardBackground: 'pattern',
      },
    };
  } catch (error) {
    console.error('Error loading user data:', error);
    return {
      projects: [],
      subscriptionTier: 'free',
      settings: {
        darkMode: false,
        autoSave: true,
        noteSize: 'medium',
        boardBackground: 'pattern',
      },
    };
  }
};

export const saveUserData = (userId, data) => {
  debouncedSave(userId, data);
};

export const saveUserDataImmediate = async (userId, data) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    await setDoc(userDocRef, {
      ...data,
      lastSyncedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.error('Error saving to Firestore:', error);
  }
};

