import { Outlet } from "react-router-dom";
import PpStepper from "../partnerPrefrences/PpStepper";

function PartnerPreference() {
  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <div className="w-[95%] sm:w-[90%] max-w-[1200px] mx-auto mt-6 mb-4 md:mt-10 md:mb-6 border border-gray-200 shadow-lg rounded-xl pt-8 pb-8 px-5 sm:px-8 md:px-10 lg:px-12">
        <PpStepper />
        <div className="mt-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default PartnerPreference;
