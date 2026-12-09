// src/components/booking/WizardSteps.jsx
import React from "react";
import ServiceSelector from "../ServiceSelector";
import AreaSelection from "../AreaSelection";
import QuantitySelection from "../QuantitySelection";
import AppliancesCleaningSelector from "../AppliancesCleaningSelector";
import CleaningSelector from "../CarpetCleaningSelector";
import PropertyDetails from "../PropertyDetails";
import ReviewSummary from "../ReviewSummary";
import PersonalDetails from "../PersonalDetails";

const SIZED_AREAS = ["Kitchen", "Bedroom"];

export default function WizardSteps({
  step,
  service,
  setService,
  selectedAreas,
  setSelectedAreas,
  quantities,
  setQuantities,
  carpets,
  setCarpets,
  appliances,
  setAppliances,
  details,
  setDetails,
  discountCode,
  setDiscountCode,
  totalQuote,
  setCanProceed,
  handleSubmit,
  blockedDates,
  partiallyBlockedSlots,
  cleaningServices,
  areasServices,
  carpetsServices,
  appliancesServices,
  allAreas,
  loading,   // ✅ parent's loading state (true when submitting)
}) {

  switch (step) {
    case 1:
      return <ServiceSelector value={service} setValue={setService} cleaningServices={cleaningServices} />;
    case 2:
      return <AreaSelection selectedAreas={selectedAreas} setSelectedAreas={setSelectedAreas} setCanProceed={setCanProceed} areasServices={areasServices} />;
    case 3:
      return <QuantitySelection selectedAreas={selectedAreas} setSelectedAreas={setSelectedAreas} quantities={quantities} setQuantities={setQuantities} allAreas={allAreas} />;
    case 4:
      return <AppliancesCleaningSelector values={appliances} setValues={setAppliances} appliancesServices={appliancesServices} />;
    case 5:
      return <CleaningSelector values={carpets} setValues={setCarpets} carpetsServices={carpetsServices} />;
    case 6:
      // 'Your details' — address + contact in ONE screen
      return (
        <div>
          <PropertyDetails details={details} setDetails={setDetails} />
          <PersonalDetails details={details} setDetails={setDetails} blockedDates={blockedDates} partiallyBlockedSlots={partiallyBlockedSlots} hideSchedule hidePayment />
        </div>
      );
    case 7:
      return <ReviewSummary selectedAreas={selectedAreas} quantities={quantities} carpets={carpets} appliances={appliances} SIZED_AREAS={SIZED_AREAS} furnished_status={details.furnished_status} biohazard={details.biohazard} discountCode={discountCode} setDiscountCode={setDiscountCode} />;
    case 8:
      // Schedule step — date + time merged into one screen
      return <PersonalDetails details={details} setDetails={setDetails} blockedDates={blockedDates} partiallyBlockedSlots={partiallyBlockedSlots} scheduleOnly />;
    case 9:
      return (
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Final Confirmation</h2>
          <ReviewSummary selectedAreas={selectedAreas} quantities={quantities} carpets={carpets} appliances={appliances} SIZED_AREAS={SIZED_AREAS} furnished_status={details.furnished_status} biohazard={details.biohazard} discountCode={discountCode} setDiscountCode={setDiscountCode} hideDiscountInput />
          <div className="mt-6">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`px-6 py-3 rounded-xl text-slate-900 transition ${loading ? "bg-slate-300 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
            >
              {loading ? "Processing…" : "Email Quote"}
            </button>
          </div>
        </div>
      );
    default:
      return null;
  }
}
