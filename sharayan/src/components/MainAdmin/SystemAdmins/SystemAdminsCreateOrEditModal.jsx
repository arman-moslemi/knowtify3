import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import InputWithIcon from "../../../components/General/InputWithIcon"; // adjust path

const SystemAdminsCreateOrEditModal = ({ initialValues, setInitialValues, create, onSubmit }) => {

  const validationSchema = Yup.object({
    fullName: Yup.string().required("نام و نام خانوادگی الزامی است"),
    userName: Yup.string().required("نام کاربری الزامی است"),
    phoneNumber: Yup.string().required("شماره تماس الزامی است"),
    email: Yup.string().email("ایمیل معتبر نیست").required("آدرس ایمیل الزامی است"),
    password: create
      ? Yup.string().required("رمز عبور الزامی است")
      : Yup.string(), // optional on edit
    passwordAgain: create
      ? Yup.string()
          .oneOf([Yup.ref("password"), null], "رمز عبور مطابقت ندارد")
          .required("تکرار رمز عبور الزامی است")
      : Yup.string().oneOf([Yup.ref("password"), null], "رمز عبور مطابقت ندارد"),
  });

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      setInitialValues(values);
      if (onSubmit) onSubmit(values);
    },
  });

  // Optionally expose formik.submitForm to parent if needed (like submitRef in your example)

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="pt-[24px] pb-[30px] flex flex-wrap"
      noValidate
    >
      {[
        { label: "نام و نام خانوادگی", name: "fullName", placeholder: "نام و نام خانوادگی" },
        { label: "نام کاربری", name: "userName", placeholder: "نام کاربری" },
        { label: "شماره تماس", name: "phoneNumber", placeholder: "شماره تماس" },
        { label: "آدرس ایمیل", name: "email", placeholder: "آدرس ایمیل" },
      ].map(({ label, name, placeholder }) => (
        <div
          key={name}
          className={`w-[49%] ${name === "fullName" || name === "phoneNumber" ? "ml-[2%]" : ""} mb-4`}
        >
          <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">{label}</p>
          <InputWithIcon
            name={name}
            value={formik.values[name]}
            onChange={(e) => {
              formik.handleChange(e);
              setInitialValues({ ...formik.values, [name]: e.target.value });
            }}
            onBlur={formik.handleBlur}
            placeholder={placeholder}
            error={formik.touched[name] && formik.errors[name] ? formik.errors[name] : ""}
          />
          
        </div>
      ))}

      {/* Password field */}
      <div className="w-[49%] ml-[2%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">رمز عبور</p>
        <InputWithIcon
          name="password"
          type="password"
          value={formik.values.password}
          onChange={(e) => {
            formik.handleChange(e);
            setInitialValues({ ...formik.values, password: e.target.value });
          }}
          onBlur={formik.handleBlur}
          placeholder="رمز عبور"
          error={formik.touched.password && formik.errors.password ? formik.errors.password : ""}
        />
        
      </div>

      {/* Password Again field */}
      <div className="w-[49%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">تکرار رمز عبور</p>
        <InputWithIcon
          name="passwordAgain"
          type="password"
          value={formik.values.passwordAgain}
          onChange={(e) => {
            formik.handleChange(e);
            setInitialValues({ ...formik.values, passwordAgain: e.target.value });
          }}
          onBlur={formik.handleBlur}
          placeholder="تکرار رمز عبور"
          error={formik.touched.passwordAgain && formik.errors.passwordAgain ? formik.errors.passwordAgain : ""}
        />
        
      </div>
    </form>
  );
};

export default SystemAdminsCreateOrEditModal;