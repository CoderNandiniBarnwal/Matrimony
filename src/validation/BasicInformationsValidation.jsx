import * as yup from "yup";

const convertHeight = (height) => {
  const [feet, inches] = height.split(".");
  return Number(feet) * 12 + Number(inches);
};

const BasicInformationsValidation = yup.object({


  state: yup.string().required("State is required"),
  city: yup.string().required("City is required"),
  maritalStatus: yup.string().required("Marital Status is required"),
  totalChildren: yup.string().required("Total Children is required"),

  statusOfChildren: yup.string().when("totalChildren", {
    is: (value) => value && value !== "0",
    then: (schema) => schema.required("Status of Children is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  motherTongue: yup.string().required("Mother Tongue is required"),

  lookingFor: yup.string().required("Looking For is required"),

  partnerFromAge: yup.number().required("Partner From Age is required"),

  partnerToAge: yup.number()
    .required("Partner To Age is required")
    .moreThan(
      yup.ref("partnerFromAge"),
      "To Age must be greater than From Age",
    ),

  partnerFromHeight: yup.string().required("Partner From Height is required"),

  partnerToHeight: yup.string().required("Partner To Height is required").test(
    "height-range",
    "To Height must be greater than From Height",
    function (value) {
      if (!value || !this.parent.partnerFromHeight) return true;

      return (
        convertHeight(value) >
        convertHeight(this.parent.partnerFromHeight)
      );},),
});

export default BasicInformationsValidation;
