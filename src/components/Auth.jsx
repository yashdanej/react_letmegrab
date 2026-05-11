import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { login, register } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { validationLogin, validationRegister } from "../Utils";
import { setPage } from "../redux/slices/navSlice";
import { toast } from "react-toastify";

const Auth = () => {
  const [type, setType] = useState("login");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setPage("auth"));
  }, []);
  console.log("type", type);
  
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema:
      type === "register" ? validationRegister : validationLogin,
    onSubmit: (values) => {
      console.log("values", values);
      const users = JSON.parse(localStorage.getItem("allusers")) || [];
      console.log("users", users);
      if (type === "register") {
        const alreadyExists = users.find((u) => u.email === values.email);
        console.log("alreadyExists", alreadyExists);
        if (alreadyExists) {
          return toast.error("Email already exists");
        }
        const userData = {
          id: Date.now(),
          name: values.name,
          email: values.email,
          password: values.password,
        };
        dispatch(register(userData));
        toast.success("Registration successful");
        navigate("/user");
      } else {
        if(users.length < 1){
          return toast.error("Invalid credentials");
        }
        const existingUser = users.find(
          (u) => u.email === values.email && u.password === values.password,
        );
        console.log("existingUser", existingUser);
        
        if (!existingUser) {
          return toast.error("Invalid credentials");
        }
        dispatch(login(existingUser));
        toast.success("Login successful");
        navigate("/user");
      }
    },
  });
  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md bg-white rounded-[30px] border border-black/5 shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => setType("login")}
              className={`flex-1 py-3 rounded-2xl font-bold transition-all duration-300
              ${type === "login" ? "bg-amber-500 text-white" : "bg-[#f6f6f6]"}
            `}
            >
              Login
            </button>
            <button
              onClick={() => setType("register")}
              className={`cursor-pointer flex-1 py-3 rounded-2xl font-bold transition-all duration-300
              ${
                type === "register" ? "bg-amber-500 text-white" : "bg-[#f6f6f6]"
              }
            `}
            >
              Register
            </button>
          </div>
          <div className="mb-8">
            <p className="text-amber-500 uppercase tracking-[4px] text-sm font-bold">
              Welcome to Quizzard
            </p>
            <h1 className="text-4xl font-black mt-2">
              {type === "login" ? "Login Account" : "Create Account"}
            </h1>
          </div>
          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {type === "register" && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />
                {formik.touched.name && formik.errors.name && (
                  <p className="text-red-500 text-sm mt-2">
                    {formik.errors.name}
                  </p>
                )}
              </div>
            )}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
              />

              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm mt-2">
                  {formik.errors.email}
                </p>
              )}
            </div>
            <div>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
              />

              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm mt-2">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {type === "register" && (
              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />

                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-2">
                      {formik.errors.confirmPassword}
                    </p>
                  )}
              </div>
            )}
            <button
              type="submit"
              className="cursor-pointer w-full bg-amber-500 hover:bg-amber-600 transition-all duration-300 text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
            >
              {type === "login" ? "Login" : "Register"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Auth;
