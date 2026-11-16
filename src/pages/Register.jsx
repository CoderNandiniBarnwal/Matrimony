import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { yupResolver } from "@hookform/resolvers/yup";
import UserValidation from "../validation/UserValidation";
import { useForm, Controller } from "react-hook-form";
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";

function Register() {
  const [religion, setReligion] = useState("");
  const [caste, setCaste] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    watch,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({ resolver: yupResolver(UserValidation) });

  const password = watch("password");

  useEffect(() => {
    if (getValues("confirmPassword")) {
      trigger("confirmPassword");
    }
  }, [password, getValues, trigger]);

  const onSubmit = (data) => {
    console.log(data);
    navigate("/basicinformation");
  };

  const inputClass =
    "w-full min-w-0 border-2 border-gray-300 bg-transparent p-2 rounded-sm outline-none focus:border-[#a87955]";

  return (
    <div className="min-h-screen bg-[#fffaf5] px-3 py-6 sm:px-5 md:py-10">
      <div className="flex flex-col md:flex-row w-full max-w-[1200px] min-h-[500px] mx-auto border border-gray-200 shadow-lg rounded-xl overflow-hidden">
        {/* Left Image */}
        <div className="w-full md:w-[40%] p-4 sm:p-6 flex items-center justify-center">
          <div className="w-full h-[220px] sm:h-[300px] md:h-full min-h-[300px] overflow-hidden rounded-lg">
            <img
              src="couple.png"
              alt="Wedding couple"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Register Form */}
        <div className="w-full md:w-[60%] flex items-center justify-center p-4 sm:p-6 lg:p-10">
          <div className="w-full max-w-[650px]">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-center text-[#8b0038] mb-2">
                Create Your Account
              </h1>

              <p className="text-center text-gray-500 mb-6">
                Find your perfect life partner
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 items-start">
                {/* Full Name */}
                <div className="sm:col-span-2 flex flex-col">
                  <label className="text-gray-700 mb-1">Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className={inputClass}
                    {...register("userName")}
                  />

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.userName?.message || ""}
                  </p>
                </div>

                {/* Gender */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Gender</label>

                  <select
                    className={inputClass}
                    {...register("gender")}
                    defaultValue=""
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.gender?.message || ""}
                  </p>
                </div>

                {/* DOB */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Date Of Birth</label>

                  <Controller
                    name="dateOfBirth"
                    control={control}
                    defaultValue={null}
                    render={({ field }) => (
                      <DatePicker
                        selected={field.value}
                        onChange={field.onChange}
                        placeholderText="Select your DOB"
                        dateFormat="dd/MM/yyyy"
                        showYearDropdown
                        scrollableYearDropdown
                        maxDate={new Date()}
                        className={inputClass}
                        wrapperClassName="w-full"
                      />
                    )}
                  />

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.dateOfBirth?.message || ""}
                  </p>
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Email</label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className={inputClass}
                    {...register("email")}
                  />

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.email?.message || ""}
                  </p>
                </div>

                {/* Mobile */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Mobile</label>

                  <input
                    type="tel"
                    maxLength="10"
                    placeholder="Enter your mobile number"
                    className={inputClass}
                    {...register("mobile")}
                  />

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.mobile?.message || ""}
                  </p>
                </div>

                {/* Password */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Password</label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      className={`${inputClass} pr-10`}
                      {...register("password")}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.password?.message || ""}
                  </p>
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Confirm Password</label>

                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className={`${inputClass} pr-10`}
                      {...register("confirmPassword")}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.confirmPassword?.message || ""}
                  </p>
                </div>

                {/* Religion */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Religion</label>

                  <select
                    className={inputClass}
                    {...register("religion", {
                      onChange: (e) => {
                        setReligion(e.target.value);
                        setCaste("");
                      },
                    })}
                  >
                    <option value="">Select Religion</option>
                    <option value="hindu">Hindu</option>
                    <option value="muslim">Muslim</option>
                    <option value="christian">Christian</option>
                    <option value="sikh">Sikh</option>
                  </select>

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.religion?.message || ""}
                  </p>
                </div>

                {/* Caste */}
                <div className="flex flex-col">
                  <label className="text-gray-700 mb-1">Caste</label>

                  <select
                    className={inputClass}
                    {...register("caste", {
                      onChange: (e) => setCaste(e.target.value),
                    })}
                    disabled={!religion}
                  >
                    <option value="">
                      {religion ? "Select Caste" : "Select religion first"}
                    </option>

                    {religion === "hindu" && (
                      <>
                        <option value="brahmin">Brahmin</option>
                        <option value="rajput">Rajput</option>
                        <option value="kayastha">Kayastha</option>
                        <option value="yadav">Yadav</option>
                        <option value="jat">Jat</option>
                      </>
                    )}

                    {religion === "muslim" && (
                      <>
                        <option value="sheikh">Sheikh</option>
                        <option value="sayyid">Sayyid</option>
                        <option value="pathan">Pathan</option>
                        <option value="ansari">Ansari</option>
                        <option value="qureshi">Qureshi</option>
                      </>
                    )}

                    {religion === "christian" && (
                      <>
                        <option value="catholic">Catholic</option>
                        <option value="protestant">Protestant</option>
                        <option value="orthodox">Orthodox</option>
                        <option value="anglican">Anglican</option>
                        <option value="baptist">Baptist</option>
                      </>
                    )}

                    {religion === "sikh" && (
                      <>
                        <option value="jat_sikh">Jat Sikh</option>
                        <option value="khatri">Khatri</option>
                        <option value="arora">Arora</option>
                        <option value="ramgarhia">Ramgarhia</option>
                        <option value="mazhabi_sikh">Mazhabi Sikh</option>
                      </>
                    )}
                  </select>

                  <p className="text-red-500 text-sm min-h-[20px]">
                    {errors.caste?.message || ""}
                  </p>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex flex-wrap items-start gap-1 mt-3 text-sm sm:text-base">
                <input
                  type="checkbox"
                  className="mt-1 mr-1"
                  {...register("terms", {
                    required: "Please accept terms & conditions",
                  })}
                />
                <span>I agree to the</span>

                <span className="text-[#8b0038] cursor-pointer">
                  Terms & Conditions
                </span>

                <span>and</span>

                <span className="text-[#8b0038] cursor-pointer">
                  Privacy Policy
                </span>

              </div>
                <p className="text-red-500 text-sm min-h-[20px]">
                  {errors.terms?.message || ""}
                </p>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-[#8b0038] text-white py-3 mt-5 rounded-md text-lg transition hover:bg-[#6f002d]"
              >
                Register
              </button>

              {/* Login */}
              <p className="text-center text-gray-500 mt-5 text-sm sm:text-base">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-[#8b0038] cursor-pointer font-medium"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
