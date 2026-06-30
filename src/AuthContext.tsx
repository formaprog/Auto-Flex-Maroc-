import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';

interface AgencyProfile {
  name: string;
  email: string;
  whatsapp?: string;
  city?: string;
  address?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  agencyProfile: AgencyProfile | null;
  loading: boolean;
  signIn: (e: string, p: string) => Promise<void>;
  signUp: (e: string, p: string, n: string) => Promise<void>;
  signInWithGoogle: (isSignUp?: boolean, n?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [agencyProfile, setAgencyProfile] = useState<AgencyProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeProfile: (() => void) | undefined;
    
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        const docRef = doc(db, 'agencies', u.uid);
        unsubscribeProfile = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            setAgencyProfile(docSnap.data() as AgencyProfile);
          } else {
            setAgencyProfile(null);
          }
        });
      } else {
        if (unsubscribeProfile) {
          unsubscribeProfile();
        }
        setAgencyProfile(null);
      }
      setLoading(false);
    });
    
    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const signIn = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const signUp = async (email: string, pass: string, name: string) => {
    const res = await createUserWithEmailAndPassword(auth, email, pass);
    await setDoc(doc(db, 'agencies', res.user.uid), {
      name,
      email,
      createdAt: new Date().toISOString()
    });
    setAgencyProfile({ name, email });
  };

  const signInWithGoogle = async (isSignUp = false, name = '') => {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    
    // Check if profile exists
    const docRef = doc(db, 'agencies', res.user.uid);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      const agencyName = isSignUp && name ? name : (res.user.displayName || 'Mon Agence');
      await setDoc(docRef, {
        name: agencyName,
        email: res.user.email,
        createdAt: new Date().toISOString()
      });
      setAgencyProfile({ name: agencyName, email: res.user.email || '' });
    } else {
      setAgencyProfile(docSnap.data() as AgencyProfile);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, agencyProfile, loading, signIn, signUp, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
