import * as Yup from "yup";

export const schemaRHFUser = Yup.object({
  firstName: Yup.string().required("Firstname is required"),
  email: Yup.string().email("Value must be an email").required("Email is required"),
  position: Yup.string().required("Position is required"),
}).required();

export const schemaCreateCompany = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string().required("Name is required"),
  activity: Yup.string().required("Activity is required"),
  owner: Yup.string().required("Owner name is required"),
}).required();

export const schemaCreateAddress = Yup.object({
  street: Yup.string().required("Street is required"),
  postcode: Yup.string().required("Postcode is required"),
  city: Yup.string().required("City is required"),
}).required();

export const schemaUserCreate = Yup.object({
  password: Yup.string().required("Password is required"),
  email: Yup.string().email("Value must be an email").required("Email is required"),
}).required();

export const formikUser = Yup.object({
  firstName: Yup.string().required("Firstname is required"),
  lastName: Yup.string().required("Last name is required"),
  address: Yup.string().required("Addresse is required"),
  postCode: Yup.number().max(5).required("Postcode is required"),
  city: Yup.string().required("City is required"),
  phone: Yup.number().required("Phone is required"),
}).required();
