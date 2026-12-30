import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { apiCall } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(user, extra = {}) {
    if (!user) { setProfile(null); return null; }
    const token = await user.getIdToken();
    const p = await apiCall('getProfile', extra, token);
    setProfile(p);
    return p;
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      try {
        if (user) await loadProfile(user);
        else setProfile(null);
      } catch (e) {
        console.error('Profile load error', e);
      } finally {
        setLoading(false);
      }
    });
    return unsub;
  }, []);

  async function signUp(email, password, fullName, whatsapp) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: fullName });
    await cred.user.getIdToken(true);
    try { await sendEmailVerification(cred.user); } catch (e) {}
    const p = await loadProfile(cred.user, { full_name: fullName, whatsapp });
    return p;
  }

  async function signIn(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function logout() {
    return signOut(auth);
  }

  async function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  async function resendVerification() {
    if (!firebaseUser) throw new Error('Not signed in');
    if (firebaseUser.emailVerified) return { alreadyVerified: true };
    await sendEmailVerification(firebaseUser);
    return { sent: true };
  }

  async function getToken() {
    if (!firebaseUser) throw new Error('Not signed in');
    return firebaseUser.getIdToken();
  }

  async function refreshProfile() {
    return loadProfile(firebaseUser);
  }

  const value = {
    firebaseUser,
    profile,
    loading,
    isAdmin: profile?.role === 'admin',
    signUp,
    signIn,
    logout,
    resetPassword,
    resendVerification,
    getToken,
    refreshProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
