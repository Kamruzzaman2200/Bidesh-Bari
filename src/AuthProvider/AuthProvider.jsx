import { useEffect, useState } from "react";
import { app } from "../firebase-config/firebase";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { AuthContext } from "./AuthContext";

const auth = getAuth(app);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const googleProvider = new GoogleAuthProvider();

  const CreateUser = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  const Login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const ResetPassword = (email) =>
    sendPasswordResetEmail(auth, email);

  const logOut = () => signOut(auth);

  const GoogleLogin = () => signInWithPopup(auth, googleProvider);

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unSubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    CreateUser,
    Login,
    ResetPassword,
    logOut,
    GoogleLogin,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
