import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PpHoroscope() {
  const navigate = useNavigate();

  const [religion, setReligion] = useState("");
  const [caste, setCaste] = useState("");

  const inputClass =
    "w-full border-2 border-gray-300 bg-transparent p-2 outline-none focus:border-[#a87955] rounded-md disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed";

  const labelClass = "block mb-2 text-gray-700 font-medium";

  const casteOptions = {
    Hindu: [
      "Brahmin",
      "Rajput",
      "Kayastha",
      "Vaishya",
      "Kshatriya",
      "Yadav",
      "Agarwal",
      "Bania",
      "Jat",
      "Kurmi",
      "Other",
    ],
    Muslim: [
      "Sunni",
      "Shia",
      "Syed",
      "Sheikh",
      "Pathan",
      "Ansari",
      "Other",
    ],
    Christian: [
      "Roman Catholic",
      "Protestant",
      "Orthodox",
      "Other",
    ],
    Sikh: [
      "Jat Sikh",
      "Khatri",
      "Arora",
      "Ramgarhia",
      "Other",
    ],
    Jain: [
      "Digambar",
      "Shwetambar",
      "Agarwal Jain",
      "Other",
    ],
    Buddhist: [
      "Mahayana",
      "Theravada",
      "Vajrayana",
      "Other",
    ],
    Other: ["Other"],
  };

  const handleReligionChange = (e) => {
    setReligion(e.target.value);
    setCaste("");
  };

  return (
    <div className="bg-[#fffaf5] py-6 md:py-10">
      {/* Form content */}
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto border border-gray-200 shadow-lg rounded-xl py-8 px-5 sm:px-8 md:px-10 lg:px-12">
        <h1 className="text-xl sm:text-2xl font-serif text-center text-[#8b0038] mb-3">
          Add Religious Preferences Information To Make Stronger Your Profile
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/pplocation");
          }}
        >
          <div className="flex flex-wrap gap-4 mt-8">
            {/* Partner Religion */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Religion
              </label>

              <select
                className={inputClass}
                value={religion}
                onChange={handleReligionChange}
                required
              >
                <option value="" disabled>
                  Select Religion
                </option>

                {Object.keys(casteOptions).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Partner Caste */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Caste
              </label>

              <select
                className={inputClass}
                value={caste}
                onChange={(e) => setCaste(e.target.value)}
                disabled={!religion}
                required
              >
                <option value="" disabled>
                  {religion
                    ? "Select Caste"
                    : "Select religion first"}
                </option>

                {religion &&
                  casteOptions[religion].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
            </div>

            {/* Partner Mangalik */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Mangalik
              </label>

              <select className={inputClass} defaultValue="">
                <option value="" disabled>
                  Select Mangalik Status
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Doesn't Matter">
                  Doesn't Matter
                </option>
              </select>
            </div>

            {/* Partner Star */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Star
              </label>

              <select className={inputClass} defaultValue="">
                <option value="" disabled>
                  Select Star
                </option>
                <option value="Ashwini">Ashwini</option>
                <option value="Bharani">Bharani</option>
                <option value="Krittika">Krittika</option>
                <option value="Rohini">Rohini</option>
                <option value="Mrigashira">Mrigashira</option>
                <option value="Ardra">Ardra</option>
                <option value="Punarvasu">Punarvasu</option>
                <option value="Pushya">Pushya</option>
                <option value="Ashlesha">Ashlesha</option>
                <option value="Magha">Magha</option>
                <option value="Purva Phalguni">Purva Phalguni</option>
                <option value="Uttara Phalguni">Uttara Phalguni</option>
                <option value="Hasta">Hasta</option>
                <option value="Chitra">Chitra</option>
                <option value="Swati">Swati</option>
                <option value="Vishakha">Vishakha</option>
                <option value="Anuradha">Anuradha</option>
                <option value="Jyeshtha">Jyeshtha</option>
                <option value="Mula">Mula</option>
                <option value="Purva Ashadha">Purva Ashadha</option>
                <option value="Uttara Ashadha">Uttara Ashadha</option>
                <option value="Shravana">Shravana</option>
                <option value="Dhanishta">Dhanishta</option>
                <option value="Shatabhisha">Shatabhisha</option>
                <option value="Purva Bhadrapada">Purva Bhadrapada</option>
                <option value="Uttara Bhadrapada">Uttara Bhadrapada</option>
                <option value="Revati">Revati</option>
              </select>
            </div>
          </div>

          {/* Previous and Next Buttons */}
          <div className="flex justify-between items-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => navigate("/ppbasicinformation")}
              className="w-full sm:w-auto border-2 border-[#8b0038] text-[#8b0038] px-8 py-3 rounded-md hover:bg-[#8b0038] hover:text-white transition"
            >
              Previous
            </button>

            <button
              type="submit"
                            onClick={() => navigate("/pplocation")}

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

export default PpHoroscope;
