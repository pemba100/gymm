// import { Mail, Lock, ArrowLeft } from "lucide-react";
// import login from "../../assets/login.png";
// import { Link, useNavigate } from "react-router-dom"; 
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";

// export default function ClinicLogin() {
//   const navigate = useNavigate(); 

//   const validationSchema = Yup.object({
//     email: Yup.string()
//       .email("Invalid email format")
//       .required("Email is required"),
//     password: Yup.string().required("Password is required"),
//   });

//   const initialValues = {
//     email: "",
//     password: "",
//   };

//   const handleSubmit = async (values) => {
//   try {
//     const response = await axios.post(
//       "http://localhost:8080/api/auth/login",
//       values
//     );


//     const token = response.data.token;
//     if (!token) {
//       alert("Invalid credentials");
//       return;
//     }

//     const payload = JSON.parse(atob(token.split(".")[1]));

//     const user = {
//       email: payload.sub,
//       role: payload.role,
//         username: response.data.username, 
//     };

//     localStorage.setItem("token", token);
//     localStorage.setItem("user", JSON.stringify(user));

//     alert("Login successful!");
// // debugger user credition
//     if (user.role === "USER") navigate("/member/dashboard");
//     else if (user.role === "TRAINER") navigate("/trainer/dashboard");
//     else if (user.role === "ADMIN") navigate("/admin/dashboard");
//     else navigate("/");

//   } catch (err) {
//     console.error(err);
//     alert("Something went wrong!");
//   }
// };


//   return (
//     <div className="min-h-screen bg-linear-to-br from-blue-50 to-white flex items-center justify-center p-4">
//       <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-2xl overflow-hidden">

//         {/* LEFT SIDE IMAGE */}
//         <div className="relative w-full h-full">
//           <img
//             src={login}
//             alt="Login Illustration"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* RIGHT SIDE CONTENT */}
//         <div className="p-10 flex flex-col justify-center">
//           <Formik
//             initialValues={initialValues}
//             validationSchema={validationSchema}
//             onSubmit={handleSubmit}
//           >
//             <Form className="space-y-4">

//               <h2 className="text-3xl font-bold text-gray-800 mb-6">Login</h2>

//               {/* EMAIL */}
//               <div className="flex flex-col">
//                 <div className="relative">
//                   <Mail className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
//                   <Field
//                     type="email"
//                     name="email"
//                     placeholder="Enter email"
//                     className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//                   />
//                 </div>
//                 <div className="h-4 mt-1">
//                   <ErrorMessage
//                     name="email"
//                     component="p"
//                     className="text-red-500 text-sm"
//                   />
//                 </div>
//               </div>

//               {/* PASSWORD */}
//               <div className="flex flex-col">
//                 <div className="relative">
//                   <Lock className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
//                   <Field
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     className="w-full pl-12 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//                   />
//                 </div>
//                 <div className="h-4 mt-1">
//                   <ErrorMessage
//                     name="password"
//                     component="p"
//                     className="text-red-500 text-sm"
//                   />
//                 </div>
//               </div>

//               {/* SUBMIT */}
//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 Login
//               </button>

//               {/* REGISTER LINK */}
//               <p className="text-center text-gray-600 mt-4">
//                 Don’t have an account?{" "}
//                 <Link
//                   to="/auth/register"
//                   className="text-blue-600 font-semibold hover:underline"
//                 >
//                   Register here
//                 </Link>
//               </p>

//               {/* BACK LINK */}
//               <p className="flex items-center mt-2">
//                 <Link
//                   to="/"
//                   className="flex items-center gap-2 text-blue-600 font-semibold hover:underline"
//                 >
//                   <ArrowLeft className="h-8 w-8" />
//                 </Link>
//               </p>

//             </Form>
//           </Formik>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Mail, Lock, ArrowLeft } from "lucide-react";
import login from "../../assets/login.png";
import { Link, useNavigate } from "react-router-dom"; 
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";

export default function ClinicLogin() {
  const navigate = useNavigate(); 

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const initialValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (values) => {
  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      values
    );

    const token = response.data.token;
    if (!token) {
      alert("Invalid credentials");
      return;
    }

    const payload = JSON.parse(atob(token.split(".")[1]));


    const user = {
      id: response.data.id,         
      email: payload.sub,
      role: payload.role,
      username: response.data.username, 
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    alert("Login successful!");

    if (user.role === "USER") navigate("/member/dashboard");
    else if (user.role === "TRAINER") navigate("/trainer/dashboard");
    else if (user.role === "ADMIN") navigate("/admin/dashboard");
    else navigate("/");

  } catch (err) {
    console.error(err);
    alert("Something went wrong!");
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
            onSubmit={handleSubmit}
          >
            <Form className="space-y-4">

              <h2 className="text-3xl font-bold text-gray-800 mb-6">Login</h2>

              {/* EMAIL */}
              <div className="flex flex-col">
                <div className="relative">
                  <Mail className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter email"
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

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Login
              </button>

              {/* REGISTER LINK */}
              <p className="text-center text-gray-600 mt-4">
                Don’t have an account?{" "}
                <Link
                  to="/auth/register"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Register here
                </Link>
              </p>

              {/* BACK LINK */}
              <p className="flex items-center mt-2">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-blue-600 font-semibold hover:underline"
                >
                  <ArrowLeft className="h-8 w-8" />
                </Link>
              </p>

            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}