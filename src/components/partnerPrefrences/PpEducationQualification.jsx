import React from "react";
import { useNavigate } from "react-router-dom";

function PpEducationQualification() {
  const navigate = useNavigate();

  const inputClass =
    "w-full border-2 border-gray-300 bg-transparent p-2 outline-none focus:border-[#a87955] rounded-md";

  const labelClass = "block mb-2 text-gray-700 font-medium";

  return (
    <div className="bg-[#fffaf5] py-6 md:py-10">
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto border border-gray-200 shadow-lg rounded-xl py-8 px-5 sm:px-8 md:px-10 lg:px-12">
        <h1 className="text-xl sm:text-2xl font-serif text-center text-[#8b0038] mb-3">
          Add Education Preferences Information To Make Stronger Your Profile
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/pphoroscope");
          }}
        >
          <div className="flex flex-wrap gap-4 mt-8">
            {/* Partner Education */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Education
              </label>

              <select className={inputClass} defaultValue="" required>
                <option value="" disabled>
                  Select Education
                </option>
                <option value="High School">High School</option>
                <option value="Higher Secondary">Higher Secondary</option>
                <option value="Diploma">Diploma</option>
                <option value="Graduate">Graduate</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="Doctorate">Doctorate</option>
                <option value="Professional Degree">Professional Degree</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Partner Employed In */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Employed In
              </label>

              <select className={inputClass} defaultValue="" required>
                <option value="" disabled>
                  Select Employment Type
                </option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Business">Business</option>
                <option value="Self Employed">Self Employed</option>
                <option value="Defence">Defence</option>
                <option value="Civil Services">Civil Services</option>
                <option value="Not Working">Not Working</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Partner Occupation */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Occupation
              </label>

              <select className={inputClass} defaultValue="" required>
                <option value="" disabled>
                  Select Occupation
                </option>
                <option value="Software Engineer">Software Engineer</option>
                <option value="Doctor">Doctor</option>
                <option value="Engineer">Engineer</option>
                <option value="Teacher">Teacher</option>
                <option value="Professor">Professor</option>
                <option value="Lawyer">Lawyer</option>
                <option value="Accountant">Accountant</option>
                <option value="Government Employee">Government Employee</option>
                <option value="Business Owner">Business Owner</option>
                <option value="Banker">Banker</option>
                <option value="Consultant">Consultant</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Partner Designation */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Designation
              </label>

              <select className={inputClass} defaultValue="" required>
                <option value="" disabled>
                  Select Designation
                </option>
                <option value="Fresher">Fresher</option>
                <option value="Trainee">Trainee</option>
                <option value="Junior Level">Junior Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Team Leader">Team Leader</option>
                <option value="Manager">Manager</option>
                <option value="Director">Director</option>
                <option value="Business Owner">Business Owner</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Partner Annual Income */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Annual Income
              </label>

              <select className={inputClass} defaultValue="" required>
                <option value="" disabled>
                  Select Annual Income
                </option>
                <option value="No Income">No Income</option>
                <option value="Below 2 Lakhs">Below ₹2 Lakhs</option>
                <option value="2-5 Lakhs">₹2–5 Lakhs</option>
                <option value="5-10 Lakhs">₹5–10 Lakhs</option>
                <option value="10-15 Lakhs">₹10–15 Lakhs</option>
                <option value="15-25 Lakhs">₹15–25 Lakhs</option>
                <option value="25-50 Lakhs">₹25–50 Lakhs</option>
                <option value="50 Lakhs-1 Crore">₹50 Lakhs–1 Crore</option>
                <option value="Above 1 Crore">Above ₹1 Crore</option>
                <option value="Doesn't Matter">Doesn't Matter</option>
              </select>
            </div>
          </div>

          {/* Previous and Continue Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => navigate("/pplocation")}
              className="w-full sm:w-auto border-2 border-[#8b0038] text-[#8b0038] px-8 py-3 rounded-md hover:bg-[#8b0038] hover:text-white transition"
            >
              Previous
            </button>

            <button
              type="submit"
                            onClick={() => navigate("/payment")}

              className="w-full sm:w-auto bg-[#8b0038] text-white px-6 py-3 rounded-md hover:bg-[#6f002d] transition"
            >
              Save & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PpEducationQualification;
