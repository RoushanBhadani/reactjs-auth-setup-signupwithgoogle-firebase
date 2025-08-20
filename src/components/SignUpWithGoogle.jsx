import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../@hooks/firebase";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../@redux/authSlice";
import CustomButton from "./CustomButton";

const SigninWithGoogle = () => {
  const dispatch = useDispatch();
  const googleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).then(async (result) => {
      console.log(result);
      if (result.user) {
        await setDoc(doc(db, "AuthUser", result.user.uid), {
          email: result.user.email,
          username: result.user.displayName,
        });

        const userData = {
          user: {
            email: result.user.email,
            username: result.user.displayName,
            uid: result.user.uid,
          },
          token: result.user.accessToken,
        };

        dispatch(loginSuccess({ data: userData }));
      }
    });
  };
  return (
    <div>
      <p className="text-center text-lg text-gray-100">or continue with</p>
      <div className="flex align-items-center justify-content-center">
        <CustomButton icon="pi pi-google" onClick={googleLogin} className="border-circle"/>
      </div>
    </div>
  );
};

export default SigninWithGoogle;
