import { createContext, useContext, useEffect, useState } from 'react';

// Context instance (exported so useAuth hook can access it)
export const AuthContext = createContext(null);

// Hook — must be imported from this file everywhere
export function useAuth() {
  return useContext(AuthContext);
}

// Demo user object for offline/demo mode
const DEMO_USER = {
  uid: 'demo-user-001',
  email: 'demo@carbontrack.ai',
  displayName: 'Demo User',
  photoURL: null,
  credits: 150,
  level: 1,
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Restore session from localStorage
    try {
      const saved = localStorage.getItem('ct_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  // Try to use Firebase, fall back to demo mode if misconfigured
  const tryFirebase = async () => {
    try {
      const { auth, googleProvider, db } = await import('../services/firebase');
      const { onAuthStateChanged } = await import('firebase/auth');
      const { doc, getDoc } = await import('firebase/firestore');

      return new Promise((resolve) => {
        const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
          if (firebaseUser) {
            try {
              const ref = doc(db, 'users', firebaseUser.uid);
              const snap = await getDoc(ref);
              const merged = { ...firebaseUser, ...(snap.exists() ? snap.data() : {}) };
              setUser(merged);
              localStorage.setItem('ct_user', JSON.stringify({ uid: merged.uid, email: merged.email, displayName: merged.displayName, photoURL: merged.photoURL || null }));
            } catch {
              setUser(firebaseUser);
            }
          } else {
            setUser(null);
            localStorage.removeItem('ct_user');
          }
          setLoading(false);
          resolve(unsub);
        });
      });
    } catch (err) {
      console.warn('Firebase unavailable, running in demo mode:', err.message);
      setLoading(false);
      return null;
    }
  };

  useEffect(() => {
    // Try firebase; if env keys are placeholder, stay in demo mode
    const hasRealConfig = import.meta.env.VITE_FIREBASE_API_KEY && !import.meta.env.VITE_FIREBASE_API_KEY.includes('your_api_key');
    if (hasRealConfig) {
      setLoading(true);
      tryFirebase();
    } else {
      setLoading(false);
    }
  }, []);

  // ── Auth methods ─────────────────────────────────────────────────────────
  const signup = async (email, password, name) => {
    const hasRealConfig = import.meta.env.VITE_FIREBASE_API_KEY && !import.meta.env.VITE_FIREBASE_API_KEY.includes('your_api_key');
    if (!hasRealConfig) {
      // Demo mode signup
      const demoUser = { ...DEMO_USER, email, displayName: name };
      setUser(demoUser);
      localStorage.setItem('ct_user', JSON.stringify(demoUser));
      return;
    }
    const { auth, db } = await import('../services/firebase');
    const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
    const { doc, setDoc, serverTimestamp } = await import('firebase/firestore');
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid, email, displayName: name, photoURL: null,
      credits: 150, level: 1, badges: [], totalEmissions: 0, createdAt: serverTimestamp(),
    });
    return cred;
  };

  const login = async (email, password) => {
    const hasRealConfig = import.meta.env.VITE_FIREBASE_API_KEY && !import.meta.env.VITE_FIREBASE_API_KEY.includes('your_api_key');
    if (!hasRealConfig) {
      const demoUser = { ...DEMO_USER, email };
      setUser(demoUser);
      localStorage.setItem('ct_user', JSON.stringify(demoUser));
      return;
    }
    const { auth } = await import('../services/firebase');
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    return signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = async () => {
    const hasRealConfig = import.meta.env.VITE_FIREBASE_API_KEY && !import.meta.env.VITE_FIREBASE_API_KEY.includes('your_api_key');
    if (!hasRealConfig) {
      setUser({ ...DEMO_USER, displayName: 'Google User', email: 'google@carbontrack.ai' });
      localStorage.setItem('ct_user', JSON.stringify(DEMO_USER));
      return;
    }
    const { auth, googleProvider, db } = await import('../services/firebase');
    const { signInWithPopup } = await import('firebase/auth');
    const { doc, setDoc, getDoc, serverTimestamp } = await import('firebase/firestore');
    const cred = await signInWithPopup(auth, googleProvider);
    const ref = doc(db, 'users', cred.user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, { uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName,
        photoURL: cred.user.photoURL, credits: 150, level: 1, badges: [], totalEmissions: 0, createdAt: serverTimestamp() });
    }
    return cred;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ct_user');
    // Also sign out from Firebase if available
    import('../services/firebase').then(({ auth }) => {
      import('firebase/auth').then(({ signOut }) => signOut(auth)).catch(() => {});
    }).catch(() => {});
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, loginWithGoogle, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
