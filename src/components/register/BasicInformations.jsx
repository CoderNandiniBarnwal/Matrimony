
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BasicInformations() {
  const navigate = useNavigate();

  const country = "India";

  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [totalChildren, setTotalChildren] = useState("");

  const [statusOfChildren, setStatusOfChildren] = useState("");

  const states = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

  // Sample cities for each state and union territory.
  const stateCities = {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
    "Arunachal Pradesh": ["Itanagar", "Tawang", "Pasighat", "Ziro"],
    Assam: ["Guwahati", "Dibrugarh", "Silchar", "Jorhat"],
    Bihar: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"],
    Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur", "Korba"],
    Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala"],
    "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Solan"],
    Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
    Manipur: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
    Meghalaya: ["Shillong", "Tura", "Jowai", "Nongpoh"],
    Mizoram: ["Aizawl", "Lunglei", "Champhai", "Kolasib"],
    Nagaland: ["Kohima", "Dimapur", "Mokokchung", "Wokha"],
    Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
    Punjab: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala"],
    Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    Sikkim: ["Gangtok", "Namchi", "Gyalshing", "Mangan"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
    Telangana: ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad"],
    Tripura: ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra"],
    Uttarakhand: ["Dehradun", "Haridwar", "Rishikesh", "Nainital"],
    "West Bengal": ["Kolkata", "Asansol", "Durgapur", "Siliguri", "Howrah"],
    "Andaman and Nicobar Islands": ["Port Blair", "Diglipur", "Rangat"],
    Chandigarh: ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": [
      "Daman",
      "Diu",
      "Silvassa",
    ],
    Delhi: ["New Delhi", "Dwarka", "Rohini", "Saket"],
    "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
    Ladakh: ["Leh", "Kargil"],
    Lakshadweep: ["Kavaratti", "Agatti", "Andrott", "Minicoy"],
    Puducherry: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
  };

  const handleSave = () => {
    const basicInformation = {
      country,
      state,
      city,
      totalChildren,
      statusOfChildren,
    };

    console.log("Basic Information:", basicInformation);

    navigate("/education");
  };

  const inputClass =
    "w-full border-2 border-gray-300 bg-transparent p-2 outline-none focus:border-[#a87955] rounded-sm";

  const disabledClass =
    "disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed";

  const ageOptions = Array.from({ length: 53 }, (_, i) => i + 18);

  const heightOptions = [
    ["4.5", "4'5'"],
    ["4.6", "4'6'"],
    ["4.7", "4'7'"],
    ["4.8", "4'8'"],
    ["4.9", "4'9'"],
    ["4.10", "4'10'"],
    ["4.11", "4'11'"],
    ["5.0", "5'0'"],
    ["5.1", "5'1'"],
    ["5.2", "5'2'"],
    ["5.3", "5'3'"],
    ["5.4", "5'4'"],
    ["5.5", "5'5'"],
    ["5.6", "5'6'"],
    ["5.7", "5'7'"],
    ["5.8", "5'8'"],
    ["5.9", "5'9'"],
    ["5.10", "5'10'"],
    ["5.11", "5'11'"],
    ["6.0", "6'0'"],
    ["6.1", "6'1'"],
    ["6.2", "6'2'"],
    ["6.3", "6'3'"],
    ["6.4", "6'4'"],
  ];

  return (
    <div className="bg-[#fffaf5]">
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto my-6 md:my-10 border border-gray-200 shadow-lg rounded-xl overflow-hidden py-8 px-5 sm:px-8 md:px-10 lg:px-12">

        {/* BASIC INFORMATION */}

        <h1 className="text-3xl sm:text-4xl font-serif text-center text-[#8b0038] mb-8">
          Some Basic Information
        </h1>

        {/* State & City */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              State
            </label>

            <select
              className={inputClass}
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setCity("");
              }}
            >
              <option value="">Select State</option>

              {states.map((stateName) => (
                <option key={stateName} value={stateName}>
                  {stateName}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              City
            </label>

            <select
              className={`${inputClass} ${disabledClass}`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={!state}
            >
              <option value="">
                {state ? "Select City" : "Please choose state first"}
              </option>

              {stateCities[state]?.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Marital Status & Total Children */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Marital Status
            </label>

            <select className={inputClass}>
              <option value="">Select Marital Status</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="divorced">Divorced</option>
              <option value="widow">Widow</option>
            </select>
          </div>

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Total Children
            </label>

            <select
              className={inputClass}
              value={totalChildren}
              onChange={(e) => {
                setTotalChildren(e.target.value);

                if (e.target.value === "0" || e.target.value === "") {
                  setStatusOfChildren("");
                }
              }}
            >
              <option value="">Select</option>
              <option value="0">No Children</option>
              <option value="1">1 Child</option>
              <option value="2">2 Children</option>
              <option value="3">3 Children</option>
              <option value="4+">4+ Children</option>
            </select>
          </div>

        </div>

        {/* Status of Children & Mother Tongue - SAME ROW */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Status of Children */}

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Status of Children
            </label>

            <select
              className={`${inputClass} ${disabledClass}`}
              value={statusOfChildren}
              onChange={(e) => setStatusOfChildren(e.target.value)}
              disabled={!totalChildren || totalChildren === "0"}
            >
              <option value="">Select Status</option>
              <option value="living_with_me">Living with me</option>
              <option value="non_living_with_me">
                Not living with me
              </option>
            </select>
          </div>

          {/* Mother Tongue */}

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Mother Tongue
            </label>

            <select className={inputClass}>
              <option value="">Select Mother Tongue</option>
              <option value="hindi">Hindi</option>
              <option value="bengali">Bengali</option>
              <option value="english">English</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
              <option value="marathi">Marathi</option>
              <option value="gujarati">Gujarati</option>
              <option value="punjabi">Punjabi</option>
              <option value="urdu">Urdu</option>
              <option value="odia">Odia</option>
            </select>
          </div>

        </div>

        {/* PARTNER PREFERENCES */}

        <h1 className="text-3xl sm:text-4xl font-serif text-center text-[#8b0038] mt-10 mb-8">
          Some Basic Partner Preferences
        </h1>

        {/* Looking For */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Looking For
            </label>

            <select className={inputClass}>
              <option value="">Select</option>
              <option value="bride">Bride</option>
              <option value="groom">Groom</option>
            </select>
          </div>

        </div>

        {/* Partner Age */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Partner From Age
            </label>

            <select className={inputClass}>
              <option value="">Select Age</option>

              {ageOptions.map((age) => (
                <option key={age} value={age}>
                  {age} Years
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Partner To Age
            </label>

            <select className={inputClass}>
              <option value="">Select Age</option>

              {ageOptions.map((age) => (
                <option key={age} value={age}>
                  {age} Years
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Partner Height */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Partner From Height
            </label>

            <select className={inputClass}>
              <option value="">Select Height</option>

              {heightOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label className="block text-gray-700 mb-1">
              Partner To Height
            </label>

            <select className={inputClass}>
              <option value="">Select Height</option>

              {heightOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* SAVE & CONTINUE */}

        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={handleSave}
            className="bg-[#8b0038] text-white px-8 py-3 rounded-md hover:bg-[#70002d] transition"
          >
            Save & Continue
          </button>
        </div>

      </div>
    </div>
  );
}

export default BasicInformations;
