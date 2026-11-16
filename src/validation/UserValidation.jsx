import * as yup from "yup";

const UserValidation = yup.object({
  userName: yup.string().trim().required("Name is required"),

  gender: yup.string().required("Gender is required"),
  dateOfBirth: yup.string().required("DOB is required"),

  email: yup
    .string()
    .trim()
    .email("Invalid email format")
    .required("Email is required"),

  mobile: yup
    .string()
    .trim()
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit mobile number")
    .required("Mobile number is required"),

  password: yup
    .string()
    .trim()
    .min(3, "Password must be at least 3 characters")
    .max(18, "Password must be within 18 characters")
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .trim()
    .oneOf([yup.ref("password")], "Password does not match")
    .required("Confirm password is required"),

  religion: yup.string().required("Religion is required"),

  caste: yup.string().required("Caste is required"),
  
  terms: yup
    .boolean()
    .oneOf([true], "Please accept Terms & Conditions")
    .required("Please accept Terms & Conditions"),
});

export default UserValidation;
