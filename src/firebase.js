import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAc42jyTxNAqq8uGc4rmeVGju1zLSh7OD4",
  authDomain: "netflix-clone-3faa8.firebaseapp.com",
  projectId: "netflix-clone-3faa8",
  storageBucket: "netflix-clone-3faa8.firebasestorage.app",
  messagingSenderId: "879760893828",
  appId: "1:879760893828:web:34a3c24416e5698e29dfd1"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) =>{
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid : user.uid,
            name,
            authProvider: "local", 
            email,
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split("/")[1].split('-').join(" "));
    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split("/")[1].split('-').join(" "));
    }
}

const logout = () => {
    signOut(auth);
}

export {auth, db, login, signup, logout};
