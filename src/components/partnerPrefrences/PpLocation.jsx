import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PpLocation() {
  const navigate = useNavigate();

  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [residenceStatus, setResidenceStatus] = useState("");

  const inputClass =
    "w-full border-2 border-gray-300 bg-transparent p-2 outline-none focus:border-[#a87955] rounded-md disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed";

  const labelClass = "block mb-2 text-gray-700 font-medium";

  // Country-wise states
  const stateOptions = {
    India: [
      "West Bengal",
      "Bihar",
      "Jharkhand",
      "Uttar Pradesh",
      "Delhi",
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Telangana",
      "Rajasthan",
      "Gujarat",
      "Punjab",
      "Haryana",
      "Assam",
      "Odisha",
      "Madhya Pradesh",
      "Kerala",
      "Andhra Pradesh",
      "Chhattisgarh",
      "Uttarakhand",
      "Himachal Pradesh",
      "Goa",
      "Tripura",
      "Meghalaya",
      "Manipur",
      "Mizoram",
      "Nagaland",
      "Arunachal Pradesh",
      "Sikkim",
      "Jammu and Kashmir",
      "Ladakh",
    ],
    USA: [
      "California",
      "Texas",
      "Florida",
      "New York",
      "New Jersey",
      "Illinois",
      "Washington",
      "Other",
    ],
    Canada: [
      "Ontario",
      "Quebec",
      "British Columbia",
      "Alberta",
      "Manitoba",
      "Other",
    ],
    UK: [
      "England",
      "Scotland",
      "Wales",
      "Northern Ireland",
    ],
    Australia: [
      "New South Wales",
      "Victoria",
      "Queensland",
      "Western Australia",
      "South Australia",
      "Other",
    ],
    Other: ["Other"],
  };

  // State-wise cities
  const cityOptions = {
    "West Bengal": [
      "Kolkata",
      "Howrah",
      "Durgapur",
      "Asansol",
      "Siliguri",
      "Raniganj",
      "New Town",
      "Other",
    ],
    Bihar: [
      "Patna",
      "Gaya",
      "Muzaffarpur",
      "Bhagalpur",
      "Other",
    ],
    Jharkhand: [
      "Ranchi",
      "Jamshedpur",
      "Dhanbad",
      "Bokaro",
      "Other",
    ],
    "Uttar Pradesh": [
      "Lucknow",
      "Noida",
      "Ghaziabad",
      "Kanpur",
      "Varanasi",
      "Agra",
      "Other",
    ],
    Delhi: ["New Delhi", "Other"],
    Maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Nashik",
      "Other",
    ],
    Karnataka: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
      "Other",
    ],
    "Tamil Nadu": [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Other",
    ],
    Telangana: ["Hyderabad", "Warangal", "Other"],
    Rajasthan: [
      "Jaipur",
      "Jodhpur",
      "Udaipur",
      "Other",
    ],
    Gujarat: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Other",
    ],
    Punjab: [
      "Ludhiana",
      "Amritsar",
      "Jalandhar",
      "Other",
    ],
    Haryana: [
      "Gurugram",
      "Faridabad",
      "Panipat",
      "Other",
    ],
    Assam: ["Guwahati", "Dibrugarh", "Other"],
    Odisha: ["Bhubaneswar", "Cuttack", "Other"],
    "Madhya Pradesh": [
      "Bhopal",
      "Indore",
      "Gwalior",
      "Other",
    ],
    Kerala: ["Kochi", "Thiruvananthapuram", "Other"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Other"],
    Chhattisgarh: ["Raipur", "Bhilai", "Other"],
    Uttarakhand: ["Dehradun", "Haridwar", "Other"],
    "Himachal Pradesh": ["Shimla", "Dharamshala", "Other"],
    Goa: ["Panaji", "Margao", "Other"],
    Tripura: ["Agartala", "Other"],
    Meghalaya: ["Shillong", "Other"],
    Manipur: ["Imphal", "Other"],
    Mizoram: ["Aizawl", "Other"],
    Nagaland: ["Kohima", "Dimapur", "Other"],
    "Arunachal Pradesh": ["Itanagar", "Other"],
    Sikkim: ["Gangtok", "Other"],
    "Jammu and Kashmir": ["Srinagar", "Jammu", "Other"],
    Ladakh: ["Leh", "Other"],

    California: ["Los Angeles", "San Francisco", "San Diego", "Other"],
    Texas: ["Houston", "Dallas", "Austin", "Other"],
    Florida: ["Miami", "Orlando", "Tampa", "Other"],
    "New York": ["New York City", "Buffalo", "Other"],
    "New Jersey": ["Newark", "Jersey City", "Other"],
    Illinois: ["Chicago", "Other"],
    Washington: ["Seattle", "Other"],

    Ontario: ["Toronto", "Ottawa", "Other"],
    Quebec: ["Montreal", "Quebec City", "Other"],
    "British Columbia": ["Vancouver", "Victoria", "Other"],
    Alberta: ["Calgary", "Edmonton", "Other"],
    Manitoba: ["Winnipeg", "Other"],

    England: ["London", "Manchester", "Birmingham", "Other"],
    Scotland: ["Edinburgh", "Glasgow", "Other"],
    Wales: ["Cardiff", "Other"],
    "Northern Ireland": ["Belfast", "Other"],

    "New South Wales": ["Sydney", "Newcastle", "Other"],
    Victoria: ["Melbourne", "Other"],
    Queensland: ["Brisbane", "Gold Coast", "Other"],
    "Western Australia": ["Perth", "Other"],
    "South Australia": ["Adelaide", "Other"],

    Other: ["Other"],
  };

  const handleCountryChange = (e) => {
    setCountry(e.target.value);
    setState("");
    setCity("");
    setResidenceStatus("");
  };

  const handleStateChange = (e) => {
    setState(e.target.value);
    setCity("");
    setResidenceStatus("");
  };

  const handleCityChange = (e) => {
    setCity(e.target.value);
    setResidenceStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/ppbasicinformation");
  };

  return (
    <div className="bg-[#fffaf5] py-6 md:py-10">
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto border border-gray-200 shadow-lg rounded-xl py-8 px-5 sm:px-8 md:px-10 lg:px-12">
        <h1 className="text-xl sm:text-2xl font-serif text-center text-[#8b0038] mb-3">
          Add Location Preferences Information To Make Stronger Your Profile
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-4 mt-8">
            {/* Partner Country */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Country
              </label>

              <select
                className={inputClass}
                value={country}
                onChange={handleCountryChange}
                required
              >
                <option value="" disabled>
                  Select Country
                </option>
                <option value="India">India</option>
                <option value="USA">United States</option>
                <option value="Canada">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="Australia">Australia</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Partner State */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner State
              </label>

              <select
                className={inputClass}
                value={state}
                onChange={handleStateChange}
                disabled={!country}
                required
              >
                <option value="" disabled>
                  {country ? "Select State" : "Select country first"}
                </option>

                {country &&
                  stateOptions[country]?.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
            </div>

            {/* Partner City */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner City
              </label>

              <select
                className={inputClass}
                value={city}
                onChange={handleCityChange}
                disabled={!state}
                required
              >
                <option value="" disabled>
                  {state ? "Select City" : "Select state first"}
                </option>

                {state &&
                  (cityOptions[state] || ["Other"]).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
            </div>

            {/* Partner Residence Status */}
            <div className="w-full md:w-[calc(50%-8px)]">
              <label className={labelClass}>
                Partner Residence Status
              </label>

              <select
                className={inputClass}
                value={residenceStatus}
                onChange={(e) => setResidenceStatus(e.target.value)}
                disabled={!city}
                required
              >
                <option value="" disabled>
                  {city
                    ? "Select Residence Status"
                    : "Select city first"}
                </option>
                <option value="Citizen">Citizen</option>
                <option value="Permanent Resident">
                  Permanent Resident
                </option>
                <option value="Work Permit">Work Permit</option>
                <option value="Student Visa">Student Visa</option>
                <option value="Temporary Resident">
                  Temporary Resident
                </option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Previous and Save & Continue Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => navigate("/pphoroscope")}
              className="w-full sm:w-auto border-2 border-[#8b0038] text-[#8b0038] px-8 py-3 rounded-md hover:bg-[#8b0038] hover:text-white transition"
            >
              Previous
            </button>

            <button
              type="submit"
              onClick={()=>navigate("/ppeducation")}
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

export default PpLocation;
