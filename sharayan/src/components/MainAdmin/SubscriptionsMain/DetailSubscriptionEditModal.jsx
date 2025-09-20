import { InputWithIcon } from "../../../components"
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'
import { Formik, Form, Field } from "formik"
import { useEffect, useRef } from "react";

const subscriptionType = [
  { id: 1, name: 'برنزی', value: 'bronze' },
  { id: 2, name: 'نقره ای', value: 'silver' },
  { id: 3, name: 'طلایی', value: 'golden' },
  { id: 4, name: 'ویژه', value: 'special' },
]

const DetailSubscriptionEditModal = ({ initialValues, onSubmit, submitRef }) => {
  const formikRef = useRef();

  // ✅ Hook is at top-level now
  useEffect(() => {
    if (submitRef) {
      submitRef.current = () => formikRef.current.handleSubmit();
    }
  }, [submitRef]);

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      innerRef={formikRef}
      validate={(values) => {
        const errors = {};
        if (!values.leftDays) {
          errors.leftDays = "روز باقی مانده الزامی است";
        }
        return errors;
      }}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue, errors, touched }) => (
        <Form className="pt-[24px] pb-[30px] flex flex-wrap">
          {/* Subscription Type */}
          <div className="w-[49%] ml-[2%] mb-4">
            <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نوع اشتراک</p>
            <Listbox
              value={subscriptionType.find(s => s.value === values.accountType) || ""}
              onChange={(val) => setFieldValue("accountType", val.value)}
            >
              <div className="relative">
                <ListboxButton className="relative w-[100%] h-[40px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right ring-[1px] ring-inset ring-inputBorder sm:text-sm/6">
                  <span className="flex items-center">
                    {values.accountType ? (
                      <span className="ml-3 block truncate font-IRANYekanMedium text-[15px]">
                        {subscriptionType.find(s => s.value === values.accountType)?.name}
                      </span>
                    ) : (
                      <span className="ml-3 block truncate font-IRANYekanMedium text-[15px] text-navbarGray">
                        انتخاب کنید
                      </span>
                    )}
                  </span>
                  <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                    <SelectBoxIcon aria-hidden="true" />
                  </span>
                </ListboxButton>
                <ListboxOptions className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
                  {subscriptionType.map((item) => (
                    <ListboxOption
                      key={item.id}
                      value={item}
                      className="group relative cursor-default select-none py-[10px] px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
                    >
                      <div className="flex items-center">
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[15px] text-darkGray group-data-[selected]:font-IRANYekanBold">
                          {item.name}
                        </span>
                      </div>
                    </ListboxOption>
                  ))}
                </ListboxOptions>
              </div>
            </Listbox>
          </div>

          {/* Remaining Time */}
          <div className="w-[49%] mb-4">
            <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">روز باقی مانده</p>
            <Field name="leftDays" as={InputWithIcon} placeholder="12" />
            {errors.leftDays && touched.leftDays && (
              <div className="text-mainRed font-IRANYekanMedium text-sm mt-1">{errors.leftDays}</div>
            )}
          </div>
        </Form>
      )}
    </Formik>
  )
}

export default DetailSubscriptionEditModal;
