import { useFormik } from "formik";
import { initialValues, validationSchema } from "./formConfig";
import { useLoginMutation } from "../../@redux/services/apiSlice";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../@redux/authSlice";
import { Link } from "react-router-dom";
import LoginForm from "./LoginForm/LoginForm";
import SigninWithGoogle from "../../components/SignUpWithGoogle";

const Login = () => {
  const dispatch = useDispatch();
  const [login, { isLoading, isError }] = useLoginMutation();

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await login(values);
        dispatch(loginSuccess(res?.data));
      } catch (error) {
        console.log(error.message);
      }
      resetForm();
    },
  });

  return (
    <div className="flex justify-content-center align-items-center h-screen w-full">
      <div className="w-11 md:w-5">
        <h1 className="text-center">Login</h1>
        <LoginForm formik={formik} isLoading={isLoading} isError={isError} />
        <div className="mt-3 flex justify-content-between">
          <p className="m-0">New User?</p>
          <Link to="/signup" className="text-primary font-bold no-underline">
            Sign up
          </Link>
        </div>
        <SigninWithGoogle/>
      </div>
    </div>
  );
};

export default Login;
