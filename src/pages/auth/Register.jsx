import { User, Mail, Phone, Lock } from "lucide-react";
import login from "../../assets/login.png";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";

export default function Register() {
  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    phone: Yup.string()
      .min(10, "Phone number must be at least 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const initialValues = {
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = async (values, resetForm) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        {
          username: values.username,
          email: values.email,
          phone: values.phone,
          password: values.password,
        }
      );

      alert(response.data);

      resetForm();

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data || "Something went wrong during registration!");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* LEFT SIDE IMAGE */}
        <div className="relative w-full h-full">
          <img
            src={login}
            alt="Login Illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="p-10 flex flex-col justify-center">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}

            // ✅ Pass resetForm correctly
            onSubmit={(values, { resetForm }) =>
              handleSubmit(values, resetForm)
            }
          >
            <Form className="space-y-4">

              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Create Account
              </h2>

              {/* USERNAME */}
              <div className="flex flex-col">
                <div className="relative">
                  <User className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="text"
                    name="username"
                    placeholder="Username"
                    className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="h-4 mt-1">
                  <ErrorMessage
                    name="username"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex flex-col">
                <div className="relative">
                  <Mail className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="h-4 mt-1">
                  <ErrorMessage
                    name="email"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div className="flex flex-col">
                <div className="relative">
                  <Phone className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="h-4 mt-1">
                  <ErrorMessage
                    name="phone"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="flex flex-col">
                <div className="relative">
                  <Lock className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="h-4 mt-1">
                  <ErrorMessage
                    name="password"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="flex flex-col">
                <div className="relative">
                  <Lock className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="h-4 mt-1">
                  <ErrorMessage
                    name="confirmPassword"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Register
              </button>

              {/* LOGIN LINK */}
              <p className="text-center text-gray-600 mt-4">
                Already have an account?{" "}
                <a
                  href="/auth/login"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Login here
                </a>
              </p>

            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}
