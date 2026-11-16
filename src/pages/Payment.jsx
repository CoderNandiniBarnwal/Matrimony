import React, { useState } from "react";

function Payment() {
  const [selectedPlan, setSelectedPlan] = useState("Gold");

  const plans = [
    {
      name: "Gold",
      price: 499,
      duration: "90 Days",
      description: "For your matrimonial journey",
      features: [
        "Browse Profiles",
        "Send Interests",
        "Limited Contact Details",
        "Basic Search Filters",
      ],
    },
    {
      name: "Test",
      price: 99,
      duration: "30 Days",
      description: "Try membership features",
      features: [
        "Limited Profile Browsing",
        "Demo Membership Access",
        "Restricted Contact Details",
        "Basic Profile Search",
      ],
    },
    {
      name: "Elite",
      price: 1499,
      duration: "180 Days",
      description: "For a better matchmaking experience",
      features: [
        "Extended Profile Browsing",
        "More Interest Requests",
        "More Contact Access",
        "Advanced Search Filters",
      ],
    },
  ];

  const activePlan = plans.find(
    (plan) => plan.name === selectedPlan
  );

  return (
    <div className="min-h-screen bg-[#fffaf5] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1200px]">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-bold text-[#8b0038] sm:text-3xl">
            Choose Your Membership Plan
          </h1>

          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            Choose the right plan to find your perfect life partner.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border bg-white p-6 shadow-md transition ${
                selectedPlan === plan.name
                  ? "border-2 border-[#8b0038]"
                  : "border-gray-200 hover:border-[#c99b9b]"
              }`}
            >
              {plan.name === "Elite" && (
                <span className="absolute -top-3 right-4 rounded-full bg-[#8b0038] px-4 py-1 text-xs font-semibold text-white">
                  PREMIUM
                </span>
              )}

              <h2 className="text-xl font-bold text-[#8b0038]">
                {plan.name}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {plan.description}
              </p>

              <div className="mt-5">
                <span className="text-3xl font-bold text-gray-800">
                  ₹{plan.price}
                </span>

                <span className="ml-2 text-sm text-gray-500">
                  / {plan.duration}
                </span>
              </div>

              <div className="my-5 border-t border-gray-200" />

              <ul className="flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="font-bold text-[#8b0038]">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan.name)}
                className={`mt-6 w-full rounded-lg px-4 py-3 font-semibold transition ${
                  selectedPlan === plan.name
                    ? "bg-[#8b0038] text-white"
                    : "border border-[#8b0038] text-[#8b0038] hover:bg-[#8b0038] hover:text-white"
                }`}
              >
                {selectedPlan === plan.name
                  ? "Selected Plan"
                  : `Choose ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        {/* Feature Comparison */}
        <div className="mt-12 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
          <div className="bg-[#8b0038] px-5 py-4">
            <h2 className="text-lg font-semibold text-white sm:text-xl">
              Compare Membership Features
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#f8eee9] text-[#8b0038]">
                <tr>
                  <th className="px-5 py-4">Features</th>
                  <th className="px-5 py-4">Gold</th>
                  <th className="px-5 py-4">Test</th>
                  <th className="px-5 py-4">Elite</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="px-5 py-4">Profile Browsing</td>
                  <td className="px-5 py-4">Included</td>
                  <td className="px-5 py-4">Limited</td>
                  <td className="px-5 py-4">Extended</td>
                </tr>

                <tr>
                  <td className="px-5 py-4">Send Interests</td>
                  <td className="px-5 py-4">Included</td>
                  <td className="px-5 py-4">Limited</td>
                  <td className="px-5 py-4">Extended</td>
                </tr>

                <tr>
                  <td className="px-5 py-4">Contact Details</td>
                  <td className="px-5 py-4">Limited</td>
                  <td className="px-5 py-4">Restricted</td>
                  <td className="px-5 py-4">Extended</td>
                </tr>

                <tr>
                  <td className="px-5 py-4">Search Filters</td>
                  <td className="px-5 py-4">Basic</td>
                  <td className="px-5 py-4">Basic</td>
                  <td className="px-5 py-4">Advanced</td>
                </tr>

                <tr>
                  <td className="px-5 py-4">Membership Validity</td>
                  <td className="px-5 py-4">90 Days</td>
                  <td className="px-5 py-4">30 Days</td>
                  <td className="px-5 py-4">180 Days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* How Payment Works + QR Code */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-xl border border-gray-200 bg-white p-5 shadow-md sm:p-8 md:grid-cols-2">

          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-bold text-[#8b0038] sm:text-2xl">
              How Payment Works
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Follow these simple steps to complete your membership.
            </p>

            <div className="mt-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8e8ee] text-[#8b0038]">
                  <span className="text-xl">✓</span>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    1. Select a Membership Plan
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Choose Gold, Test or Elite according to your needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8e8ee] text-[#8b0038]">
                  <span className="text-xl">₹</span>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    2. Scan QR & Pay
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Scan the QR code using your UPI payment application.
                  </p>
                  <p className="mt-2 font-semibold text-[#8b0038]">
                    Selected Plan: {activePlan.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    Amount: ₹{activePlan.price}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8e8ee] text-[#8b0038]">
                  <span className="text-xl">✓</span>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    3. Activate Your Membership
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Your membership benefits can be activated after
                    successful payment verification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Dummy QR */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#e8d7d7] bg-[#fffaf5] p-5 sm:p-8">
            <h2 className="text-xl font-bold text-[#8b0038]">
              Scan to Pay
            </h2>

            <p className="mt-2 text-center text-sm text-gray-500">
              Pay ₹{activePlan.price} for the {activePlan.name} Plan
            </p>

            <div className="mt-5 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
              <img
                src="https://placehold.co/220x220/ffffff/8b0038?text=Dummy+QR"
                alt="Dummy payment QR code"
                className="h-44 w-44 sm:h-52 sm:w-52"
              />
            </div>

            <p className="mt-4 font-semibold text-gray-800">
              Scan using any UPI app
            </p>

            <p className="mt-1 text-center text-xs text-gray-500">
              Demo QR only — not for real payments.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#f8e8ee] px-4 py-3 text-sm text-[#8b0038]">
              <span>🔒</span>
              <span>Secure payment process</span>
            </div>
          </div>
        </div>

        {/* Payment Note */}
        <p className="mt-6 text-center text-xs leading-5 text-gray-500">
          Membership prices and features are sample values. Update them
          according to your actual plans. The dummy QR does not accept
          payments.
        </p>

      </div>
    </div>
  );
}

export default Payment;
