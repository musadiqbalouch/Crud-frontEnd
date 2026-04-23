import React, { useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import * as Yup from "yup";
import Modal from "./Modal";
import UserAddAlert from "./UserAddAlert";

const AddUser = () => {
  const [alertAdded, setAlertAdded] = useState(false);
  const [modal, setModal] = useState(false);

  const Api = "http://localhost:5000/api/users";
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      number: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().min(2, "Too Short!").required("Required"),
      lastName: Yup.string().min(2, "Too Short!").required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      number: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      const user = {
        firstname: values.firstName,
        lastname: values.lastName,
        email: values.email,
        number: values.number,
      };
      await axios.post(Api, user);
      setModal(true);
      setAlertAdded(true);
      // alert("user added succesfully");
      formik.resetForm();
    },
  });
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100  flex items-center justify-center p-3">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
      >
        {/* Top Accent Bar */}
        <div className="h-2 bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500" />

        <div className="p-8 space-y-5">
          <h2 className="text-2xl font-semibold text-center text-gray-800">
            Simple Form
          </h2>

          {/* First Name */}
          <div>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.lastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Number */}
          <div>
            <input
              type="text"
              name="number"
              placeholder="Phone Number"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.number}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.number && formik.errors.number && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.number}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-medium py-3.5 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
          >
            Submit
          </button>
        </div>
      </form>
      {modal && setAlertAdded && (
        <Modal>
          <UserAddAlert setModal={setModal} setModal={setModal} />
        </Modal>
      )}
    </div>
  );
};

export default AddUser;
