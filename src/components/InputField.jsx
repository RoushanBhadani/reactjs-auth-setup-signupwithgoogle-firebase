import { InputText } from "primereact/inputtext";

const InputField = ({ name, type, formik, className, ...props }) => {
  return (
    <InputText
      name={name}
      type={type}
      value={formik.values[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      className={`${className}`}
      invalid={formik.touched[name] && !!formik.errors[name]}
      {...props}
    />
  );
};

export default InputField;
