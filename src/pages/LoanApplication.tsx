import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import StepIndicator from "@/components/StepIndicator";
import FormCard from "@/components/FormCard";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import FileUploadZone from "@/components/FileUploadZone";

const steps = [
  { id: 1, title: "Verify Mobile & Fetch Data" },
  { id: 2, title: "Personal Details" },
  { id: 3, title: "Employment & Credit" },
  { id: 4, title: "Loan & Documents" },
  { id: 5, title: "Review & Submit" },
];

const loanTypes = [
  { value: "personal", label: "Personal Loan" },
  { value: "home", label: "Home Loan" },
  { value: "education", label: "Education Loan" },
  { value: "vehicle", label: "Vehicle Loan" },
  { value: "business", label: "Business Loan" },
];

const employmentStatuses = [
  { value: "salaried", label: "Salaried" },
  { value: "self-employed", label: "Self Employed" },
  { value: "business", label: "Business Owner" },
  { value: "retired", label: "Retired" },
];

const residentialStatuses = [
  { value: "owned", label: "Owned" },
  { value: "rented", label: "Rented" },
  { value: "family", label: "Living with Family" },
];

const LoanApplication = () => {
  const [currentStep, setCurrentStep] = useState(3);

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Loan Application
          </h1>
          <p className="mt-2 text-muted-foreground">
            Complete all steps to submit your application
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={steps} currentStep={currentStep} />

        {/* Form Content */}
        <div className="mt-8 space-y-6">
          {currentStep === 3 && (
            <FormCard
              title="Step 3: Employment, Income & Address"
              subtitle="Please review and update your employment and address details"
            >
              {/* Employment Section */}
              <div className="space-y-6">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-primary rounded-full" />
                  Employment Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormSelect
                    label="Employment Status"
                    value="salaried"
                    options={employmentStatuses}
                    required
                  />
                  <FormInput
                    label="Company Name"
                    value="NovaTech Services Pvt Ltd"
                    required
                  />
                  <FormInput
                    label="UAN / PF Number"
                    placeholder="Enter UAN or PF Number"
                  />
                  <FormInput
                    label="Monthly Income (₹)"
                    value="78000"
                    type="number"
                    required
                  />
                </div>
              </div>

              {/* Credit Details Section */}
              <div className="space-y-6 mt-8 pt-6 border-t border-border">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-primary rounded-full" />
                  Credit Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormInput
                    label="CIBIL Score"
                    placeholder="Enter your CIBIL score"
                  />
                  <FormInput
                    label="Recent Enquiries"
                    placeholder="Number of recent credit enquiries"
                  />
                  <FormInput
                    label="Settlements"
                    placeholder="Any loan settlements"
                  />
                  <FormInput
                    label="EMI Bounces"
                    placeholder="Number of EMI bounces"
                  />
                  <FormInput
                    label="Credit Card Utilization"
                    placeholder="e.g., 40%"
                  />
                  <FormSelect
                    label="Residential Stability"
                    placeholder="Select stability period"
                    options={[
                      { value: "1", label: "Less than 1 year" },
                      { value: "3", label: "1-3 years" },
                      { value: "5", label: "3-5 years" },
                      { value: "10", label: "More than 5 years" },
                    ]}
                  />
                  <FormInput
                    label="Existing EMI (₹)"
                    placeholder="Total existing EMI amount"
                    type="number"
                  />
                  <FormSelect
                    label="Residential Status"
                    value="rented"
                    options={residentialStatuses}
                  />
                </div>
              </div>

              {/* Address Section */}
              <div className="space-y-6 mt-8 pt-6 border-t border-border">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-primary rounded-full" />
                  Address Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormInput
                    label="Address Line 1"
                    value="Flat 402, Green Valley Apartments"
                    className="md:col-span-2"
                    required
                  />
                  <FormInput label="City" value="Hyderabad" required />
                  <FormInput label="State" value="Telangana" required />
                  <FormInput label="Pincode" value="500084" required />
                </div>
              </div>
            </FormCard>
          )}

          {currentStep === 4 && (
            <FormCard
              title="Step 4: Loan Requirement & Document Upload"
              subtitle="Select your loan type and upload required documents"
            >
              {/* Loan Details */}
              <div className="space-y-6">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-primary rounded-full" />
                  Loan Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormSelect
                    label="Loan Type"
                    value="education"
                    options={loanTypes}
                    required
                  />
                  <FormInput
                    label="Desired Loan Amount (₹)"
                    placeholder="Enter amount"
                    type="number"
                    required
                  />
                </div>
              </div>

              {/* Documents Section */}
              <div className="space-y-6 mt-8 pt-6 border-t border-border">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-primary rounded-full" />
                  Required Documents
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FileUploadZone
                    label="Last 3 Years ITR/Form 16"
                    required
                    accept=".pdf,.jpg,.png"
                  />
                  <FileUploadZone
                    label="Applicant Photo"
                    required
                    accept=".jpg,.png,.jpeg"
                  />
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-medium text-foreground mb-4">
                    Last 3 Months Payslips
                    <span className="text-destructive ml-1">*</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <FileUploadZone
                      label="Month 1"
                      required
                      accept=".pdf,.jpg,.png"
                      compact
                    />
                    <FileUploadZone
                      label="Month 2"
                      required
                      accept=".pdf,.jpg,.png"
                      compact
                    />
                    <FileUploadZone
                      label="Month 3"
                      required
                      accept=".pdf,.jpg,.png"
                      compact
                    />
                  </div>
                </div>
              </div>
            </FormCard>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="h-12 px-6 border-border hover:bg-muted"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentStep === 5}
            className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoanApplication;
