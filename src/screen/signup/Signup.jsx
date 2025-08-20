import { useFormik } from "formik";
import { initialValues, validationSchema } from "./formConfig";
import { useSignupMutation } from "../../@redux/services/apiSlice";
import { Link, useNavigate } from "react-router-dom";
import LoginForm from "./SignupForm/SignupForm";
import SigninWithGoogle from "../../components/SignUpWithGoogle";

const Signup = () => {
  const navigate = useNavigate()
  const [signup, { isLoading, isError }] = useSignupMutation();

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await signup(values);
        if(res){
          navigate("/login")
        }
      } catch (error) {
        console.log(error.message);
      }
      resetForm();
    },
  });

  return (
    <div className="flex justify-content-center align-items-center h-screen w-full">
      <div className="w-11 md:w-5">
        <h1 className="text-center">Sign Up</h1>
        <LoginForm formik={formik} isLoading={isLoading} isError={isError} />
        <div className="mt-3 flex justify-content-between">
          <p className="m-0">Have Account?</p>
          <Link to="/login" className="text-primary font-bold no-underline">
            Login
          </Link>
        </div>
        <SigninWithGoogle/>
      </div>
    </div>
  );
};

export default Signup;
