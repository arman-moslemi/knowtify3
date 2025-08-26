import { InputWithIcon } from "../../../components";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";

const SystemUsersEditModal = ({ initialValues, setInitialValues, onSubmit, submitRef }) => {
  const validationSchema = Yup.object({
    fullName: Yup.string()
      .required("نام و نام خانوادگی الزامی است")
      .min(3, "حداقل ۳ کاراکتر"),
    company: Yup.string().required("نام شرکت الزامی است"),
    phoneNumber: Yup.string()
      .required("شماره تماس الزامی است")
      .matches(/^09\d{9}$/, "شماره تماس معتبر نیست"),
    email: Yup.string()
      .required("ایمیل الزامی است")
      .email("ایمیل معتبر نیست"),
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

  // Expose Formik's submit function to parent
  useEffect(() => {
    if (submitRef) {
      submitRef.current = formik.handleSubmit;
    }
  }, [submitRef, formik.handleSubmit]);

  return (
    <div className="pt-[24px] pb-[30px] flex flex-wrap">
      <div className="w-[49%] c550:w-[100%] c550:ml-0 ml-[2%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">
          نام و نام خانوادگی
        </p>
        <InputWithIcon
          name="fullName"
          value={formik.values.fullName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.fullName ? formik.errors.fullName : ""}
        />
      </div>

      <div className="w-[49%] c550:w-[100%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">
          نام شرکت
        </p>
        <InputWithIcon
          name="company"
          value={formik.values.company}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.company ? formik.errors.company : ""}
        />
      </div>

      <div className="w-[49%] c550:w-[100%] c550:ml-0 ml-[2%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">
          شماره تماس
        </p>
        <InputWithIcon
          name="phoneNumber"
          value={formik.values.phoneNumber}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.phoneNumber ? formik.errors.phoneNumber : ""}
        />
      </div>

      <div className="w-[49%] c550:w-[100%] mb-4">
        <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">
          آدرس ایمیل
        </p>
        <InputWithIcon
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : ""}
        />
      </div>
    </div>
  );
};

export default SystemUsersEditModal;