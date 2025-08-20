import CustomButton from "../../../components/CustomButton";
import InputField from "../../../components/InputField";

const LoginForm = ({ formik, isLoading }) => {
  return (
    <form onSubmit={formik.handleSubmit} className="p-fluid">
      <div className="field mb-3">
        <label htmlFor="email" className="block font-medium">Email</label>
        <InputField
          id="email"
          name="email"
          type="email"
          formik={formik}
        />
      </div>

      <div className="field mb-3">
        <label htmlFor="password" className="block font-medium">Password</label>
        <InputField
          id="password"
          name="password"
          type="password"
          formik={formik}
        />
      </div>

      <div className="mt-3">
        <CustomButton label="Login" type="submit" className="w-full" disabled={isLoading}/>
      </div>
    </form>
  );
};

export default LoginForm;
