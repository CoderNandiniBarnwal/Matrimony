import React from "react";
import { useNavigate } from "react-router-dom";

function PpBasicInformation() {
  const navigate = useNavigate();

  const inputClass =
    "w-full border-2 border-gray-300 bg-transparent p-2 outline-none focus:border-[#a87955]";

  return (
    <div className="bg-[#fffaf5]">
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto my-6 md:my-10 border border-gray-200 shadow-lg rounded-xl overflow-hidden py-8 px-5 sm:px-8 md:px-10 lg:px-12">
        <h1 className="text-xl sm:text-2xl font-serif text-center text-[#8b0038] mb-8">
          Update Partner Preference Information
        </h1>

        {/* Looking For */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-6">
          <div className="mb-5 w-full md:w-[60%]">
            <label className="block text-gray-700 mb-1">
              Looking For <span className="text-red-500">*</span>
            </label>

            <select required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Partner
              </option>
              <option value="bride">Bride</option>
              <option value="groom">Groom</option>
            </select>
          </div>
        </div>

        {/* Partner Age & Height */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-6">
          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Age <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center gap-2">
              <select required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  From
                </option>
                {Array.from({ length: 48 }, (_, i) => i + 18).map((age) => (
                  <option key={age} value={age}>
                    {age} years
                  </option>
                ))}
              </select>

              <span className="text-gray-600">to</span>

              <select required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  To
                </option>
                {Array.from({ length: 48 }, (_, i) => i + 18).map((age) => (
                  <option key={age} value={age}>
                    {age} years
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Height <span className="text-red-500">*</span>
            </label>

            <div className="flex items-center gap-2">
              <select required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  From
                </option>
                {Array.from({ length: 61 }, (_, i) => 120 + i * 2).map((cm) => (
                  <option key={cm} value={cm}>
                    {Math.floor(cm / 30.48)} ft {Math.round((cm / 2.54) % 12)}{" "}
                    in
                  </option>
                ))}
              </select>

              <span className="text-gray-600">to</span>

              <select required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  To
                </option>
                {Array.from({ length: 61 }, (_, i) => 120 + i * 2).map((cm) => (
                  <option key={cm} value={cm}>
                    {Math.floor(cm / 30.48)} ft {Math.round((cm / 2.54) % 12)}{" "}
                    in
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Partner Body Type & Eating Habit */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-6">
          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Body Type
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Body Type
              </option>
              <option value="slim">Slim</option>
              <option value="average">Average</option>
              <option value="athletic">Athletic</option>
              <option value="heavy">Heavy</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>

          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Eating Habit
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Eating Habit
              </option>
              <option value="vegetarian">Vegetarian</option>
              <option value="non_vegetarian">Non-Vegetarian</option>
              <option value="eggetarian">Eggetarian</option>
              <option value="vegan">Vegan</option>
              <option value="jain">Jain</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>
        </div>

        {/* Partner Smoking & Drinking Habit */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-6">
          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Smoking Habit
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Smoking Habit
              </option>
              <option value="never">Never Smokes</option>
              <option value="occasionally">Occasionally</option>
              <option value="regularly">Regularly</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>

          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Drinking Habit
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Drinking Habit
              </option>
              <option value="never">Never Drinks</option>
              <option value="occasionally">Occasionally</option>
              <option value="regularly">Regularly</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>
        </div>

        {/* Partner Mother Tongue & Complexion */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-6">
          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Mother Tongue
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Mother Tongue
              </option>
              <option value="bengali">Bengali</option>
              <option value="hindi">Hindi</option>
              <option value="english">English</option>
              <option value="marathi">Marathi</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
              <option value="gujarati">Gujarati</option>
              <option value="punjabi">Punjabi</option>
              <option value="odia">Odia</option>
              <option value="urdu">Urdu</option>
              <option value="other">Other</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>

          <div className="mb-5 w-full md:w-1/2">
            <label className="block text-gray-700 mb-1">
              Partner Complexion
            </label>

            <select defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select Complexion
              </option>
              <option value="very_fair">Very Fair</option>
              <option value="fair">Fair</option>
              <option value="wheatish">Wheatish</option>
              <option value="wheatish_brown">Wheatish Brown</option>
              <option value="brown">Brown</option>
              <option value="dark">Dark</option>
              <option value="no_preference">No Preference</option>
            </select>
          </div>
        </div>

        {/* Expectations */}
        <div className="mb-5 w-full">
          <label className="block text-gray-700 mb-1">Expectations</label>

          <textarea
            rows="4"
            maxLength={1000}
            placeholder="Describe your expectations from your life partner..."
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Save & Continue */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
          <button
            type="button"
            onClick={() => navigate("/Successful")}
            className="w-full sm:w-auto border-2 border-[#8b0038] text-[#8b0038] px-8 py-3 rounded-md hover:bg-[#8b0038] hover:text-white transition"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={() => navigate("/pphoroscope")}
            className="w-full sm:w-auto bg-[#8b0038] text-white px-8 py-3 rounded-md hover:bg-[#70002d] transition"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default PpBasicInformation;
