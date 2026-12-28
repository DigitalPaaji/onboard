"use client";

import { useState } from "react";
import Step1Basics from "./steps/Step1Basics";
import SuccessPage from "./steps/SuccessPage";
import Step2Audience from "./steps/Step2Audience";
import Step3Brand from "./steps/Step3Brand";
import Step4Social from "./steps/Step4Social";
import Step5Competitors from "./steps/Step5Competitors";
import Step6Goals from "./steps/Step6Goals";
import Step7Budget from "./steps/Step7Budget";
import Step8Content from "./steps/Step8Content";
import Step9Comms from "./steps/Step9Comms";


/////designation    bizmodel  brandfont in_house_team  target_location showcasing_videos 
//   contact_for_approvals
////    -youBetter
const INITIAL_DATA = {
  // Step 1
  bizName: "",
  ownerName: "",
  designation:"",
  email: "",
  phone: "",
  website: "",
  city: "",
  bizDesc: "",
  bizAge: "",

  // Step 2
  ageRange: "",
  gender: "",
  custLocation: "",
  incomeLevel: "",
  custProblem: "",
  custValues: [],
  bizmodel:"B2B",

  // Step 3
  brandPersonality: [],
  brandColors: "",
  logoStatus: "",
  brandAdmire: "",
  brandFeel: "",
  brandfont:"",
  // Step 4
  platforms: [],
  handles: "",
  followers: "",
  postFreq: "",
  whatWorked: "",
  paidAdsBefore: "",
  in_house_team : "",

  // Step 5
  competitors: "",
  compBetter: "",
  // youBetter: "",
  usp: "",

  // Step 6
  primaryGoal: "",
  win3months: "",
  vision1yr: "",
  avoidThis: "",

  // Step 7
  budget: "",
  wantAds: "",
  budgetFlex: "",
  target_location:"No",
  // Step 8
  contentTypes: [],
  contentLang: "",
  contentAssets: "",
  noContent: "",
  inspoAccounts: "",
  showcasing_videos :"Yes",

  // Step 9
  commChannel: "",
  updateFreq: "",
  approval: "",
  mktgKnowledge: "",
  anythingElse: "",
  contact_for_approvals:""
};

const STEPS = [
  { label: "Basics", component: Step1Basics },
  { label: "Audience", component: Step2Audience },
  { label: "Brand", component: Step3Brand },
  { label: "Social", component: Step4Social },
  { label: "Competition", component: Step5Competitors },
  { label: "Goals", component: Step6Goals },
  { label: "Budget", component: Step7Budget },
  { label: "Content", component: Step8Content },
  { label: "Comms", component: Step9Comms },
];


export default function Home() {
  const [data, setData] = useState(INITIAL_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const StepComponent = STEPS[currentStep].component;
  const isLastStep = currentStep === STEPS.length - 1;

  const update = (fields) => {
    setData((previousData) => ({
      ...previousData,
      ...fields,
    }));

    if (submitError) {
      setSubmitError("");
    }
  };
// 1-nuoYKPYwzAbSWu7olXu7ZOGg5VlWDygTRNikYumx4g
  const handleSubmit = async () => {
    if (isSubmitting) return;

submitToCrm()
  };


const submitToCrm = async()=>{
try {
   const baseUrl = `https://crmapi.crm.digitalpaaji.com/api/v1/onboarding/create`
    // const baseUrl = `http://localhost:8000/api/v1/onboarding/create`

const fullData = {
  // Basic Information
  ownerName: data.ownerName || "",
  businessName: data.bizName || "",
  designation: data.designation || "",
  phone: data.phone || "",
  email: data.email || "",
  city: data.city || "",
  website: data.website || "",




  industry: data.industry || "",
  businessDesc: data.bizDesc || "",
  bizmodel: data.bizmodel || "",

  // Customer
  customersValues: data.custValues || "",
  ownerAgeRange: data.ageRange || "",
  gender: data.gender || "",
  customersLocation: data.custLocation || "",
  customersProblem: data.custProblem || "",

  // Content
  contentTypes: data.contentTypes || "",
  brandAdmire: data.brandAdmire || "",
  contentAssets: data.contentAssets || "",
  contentLanguage: data.contentLang || "",
  noContent: data.noContent || "",
  inspirationAccounts: data.inspoAccounts || "",
  showcasing_videos: data.showcasing_videos || "",
  communicationChannel: data.commChannel || "",
  updateFrequency: data.updateFreq || "",
  approval: data.approval || "",
  digitalMarketingKnowledge: data.mktgKnowledge || "",

  // Goals
  primaryGoal: data.primaryGoal || "",
  avoidThis: data.avoidThis || "",
  winIn3Months: data.win3months || "",
  visionIn1Year: data.vision1yr || "",


  whatWorked: data.whatWorked || "",

  // Brand
  brandPersonality: data.brandPersonality || "",
  logoStatus: data.logoStatus || "",
  brandColors: data.brandColors || "",
  brandFeel: data.brandFeel || "",
  brandfont: data.brandfont || "",
  handles: data.handles || "",
  competitors: data.competitors || "",
  competitorsBetter: data.compBetter || "",
  // youBetter: data.youBetter || "",
  usp: data.usp || "",

  // Services
  wantAds: data.wantAds || "",
  budgetFlexibility: data.budgetFlex || "",
  target_location: data.target_location || "",

  // Marketing
  platforms: data.platforms || "",
  postFrequency: data.postFreq || "",
  paidAdsBefore: data.paidAdsBefore || "",
  in_house_team: data.in_house_team || "",
  budget: data.budget || "",


 

  followers: data.followers || "",

  // Start
  businessAge: data.bizAge || "",
 
  anythingElse: data.anythingElse || "",
  contact_for_approvals: data.contact_for_approvals || "",
  incomeLevel: data.incomeLevel || ""
};

const response = await fetch(baseUrl, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(fullData),
});

const result = await response.json();


   if (result?.success === false) {
        throw new Error(result.message || "Form submission failed.");
      }

 setSubmitted(true);


} catch (error) {
   setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
} finally {
      setIsSubmitting(false);
    }
}




  const goNext = async (event) => {
    event?.preventDefault();

    if (isSubmitting) return;

    if (!isLastStep) {
      setCurrentStep((previousStep) => previousStep + 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    await handleSubmit();
  };

  const goBack = () => {
    if (isSubmitting || currentStep === 0) return;

    setSubmitError("");
    setCurrentStep((previousStep) => previousStep - 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setCurrentStep(0);
    setSubmitted(false);
    setSubmitError("");
    setIsSubmitting(false);
  };

  if (submitted) {
    return <SuccessPage data={data} onReset={handleReset} />;
  }

  return (
    <div
      style={{
        background: "#F7F5F2",
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <header className="sticky top-0 z-50 flex items-center justify-between border-b-2 border-[#E2DEDA] bg-white px-4 py-3 sm:px-6 lg:px-10">
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 18,
          }}
        >
          <img
            src="/logo.webp"
            alt="Digital Paaji"
            className="h-10 object-contain sm:h-12"
          />
        </div>

        <div className="text-[10px] tracking-[0.5px] text-[#888] sm:text-xs">
          Client Onboarding Form
        </div>
      </header>

      <div className="overflow-x-auto border-b border-[#E2DEDA] bg-white">
        <div className="mx-auto flex min-w-[650px] max-w-[780px] px-4 sm:px-8">
          {STEPS.map((step, index) => {
            const isDone = index < currentStep;
            const isActive = index === currentStep;

            return (
              <div
                key={step.label}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "14px 4px",
                  gap: 6,
                  opacity: isActive || isDone ? 1 : 0.4,
                  borderBottom: isActive
                    ? "2px solid #E8540A"
                    : isDone
                      ? "2px solid #1A9E6A"
                      : "2px solid transparent",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: isActive
                      ? "#E8540A"
                      : isDone
                        ? "#1A9E6A"
                        : "#F0EDE9",
                    color: isActive || isDone ? "white" : "#888",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {isDone ? "✓" : index + 1}
                </div>

                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    color: isActive
                      ? "#E8540A"
                      : isDone
                        ? "#1A9E6A"
                        : "#888",
                    whiteSpace: "nowrap",
                  }}
                >
                  {step.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <main className="mx-auto max-w-[780px] px-4 pb-10 pt-8 sm:px-5 sm:pt-10">
        {submitError && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold">
              !
            </span>

            <div>
              <p className="font-semibold">Submission failed</p>
              <p className="mt-0.5">{submitError}</p>
            </div>
          </div>
        )}

        <StepComponent
          data={data}
          update={update}
          onNext={goNext}
          onBack={currentStep > 0 ? goBack : null}
          stepNumber={currentStep + 1}
          totalSteps={STEPS.length}
          isSubmitting={isSubmitting}
          isLastStep={isLastStep}
        />
      </main>

      {isSubmitting && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]">
          <div className="flex min-w-[260px] flex-col items-center rounded-2xl bg-white px-8 py-7 shadow-2xl">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F3D4C5] border-t-[#E8540A]" />

            <p className="mt-4 font-semibold text-[#222]">
              Submitting your details
            </p>

            <p className="mt-1 text-center text-sm text-[#777]">
              Please do not close or refresh this page.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}