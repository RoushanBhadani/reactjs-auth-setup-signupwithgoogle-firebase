import { Button } from "primereact/button";

const CustomButton = ({label, type, className, ...props}) => {
  return (
    <Button
      label={label}
      type={type}
      className={`${className}`}
      {...props}
    />
  );
};

export default CustomButton;
