import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    GoogleAuthProvider,
    updateProfile,
} from "firebase/auth";
import { auth } from "../../services/firebase";

/* =========================
   Register User
   =========================
   - Creates account
   - Updates display name
   - Immediately logs user out
   - User must login manually
*/
export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async ({ name, email, password }, thunkAPI) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            // Update display name
            await updateProfile(userCredential.user, {
                displayName: name,
            });

            // Sign out after registration
            await signOut(auth);

            return {
                success: true,
                message: "Account created successfully. Please login.",
            };
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);


export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async ({ email, password }, thunkAPI) => {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            const user = userCredential.user;

            // Serializable user object
            return {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
            };
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const googleLogin = createAsyncThunk(
    "auth/googleLogin",
    async (_, thunkAPI) => {
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);

            const user = result.user;

            return {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
            };
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_, thunkAPI) => {
        try {
            await signOut(auth);
            return null;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);
