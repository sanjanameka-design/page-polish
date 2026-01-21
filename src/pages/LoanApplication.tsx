import { useState } from "react";
import { ArrowLeft, ArrowRight, Phone, Shield, CheckCircle2, AlertCircle, FileText, User, Briefcase, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import StepIndicator from "@/components/StepIndicator";
import FormCard from "@/components/FormCard";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import FileUploadZone from "@/components/FileUploadZone";
import InfoSidebar from "@/components/InfoSidebar";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Verify Mobile & Fetch Data" },
  { id: 2, title: "Review & Edit Personal Details" },
  { id: 3, title: "Review & Edit Employment and Credit Details" },
  { id: 4, title: "Select Loan & Upload Documents" },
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

// Mock fetched data (simulating auto-fetched from Aadhaar-linked data)
const mockFetchedData = {
  firstName: "Maya",
  lastName: "Reddy",
  dateOfBirth: "1992-09-22",
  panCard: "FIHMP6789L",
  email: "maya.reddy@example.com",
  aadhaarCard: "3887 2202 4544",
  mobileNumber: "8019904780",
  employmentStatus: "salaried",
  companyName: "NovaTech Services Pvt Ltd",
  monthlyIncome: "78000",
  residentialStatus: "rented",
  addressLine1: "Flat 402, Green Valley Apartments",
  city: "Hyderabad",
  state: "Telangana",
  pincode: "500084",
  loanType: "education",
  loanAmount: "500000",
};

const LoanApplication = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [authConsent, setAuthConsent] = useState(false);
  
  // Form data state (pre-filled after OTP verification)
  const [formData, setFormData] = useState({
    ...mockFetchedData,
  });

  // Uploaded documents state
  const [documents, setDocuments] = useState({
    itr: null as File | null,
    photo: null as File | null,
    payslip1: null as File | null,
    payslip2: null as File | null,
    payslip3: null as File | null,
  });

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSendOTP = () => {
    if (mobileNumber.length === 10 && authConsent) {
      setOtpSent(true);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setIsVerified(true);
      // After verification, move to step 2 with pre-filled data
      setTimeout(() => setCurrentStep(2), 800);
    }
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log("Form submitted:", { formData, documents });
    alert("Application submitted successfully!");
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Summary row component for review step
  const SummaryRow = ({ label, value, highlighted }: { label: string; value: string; highlighted?: boolean }) => (
    <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
      <span className="text-muted-foreground text-sm">{label}:</span>
      <span className={cn("text-sm font-medium", highlighted && "text-primary")}>{value || "—"}</span>
    </div>
  );

  const DocumentStatus = ({ label, file }: { label: string; file: File | null }) => (
    <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
      <span className="text-muted-foreground text-sm">{label}:</span>
      {file ? (
        <span className="text-sm font-medium text-success flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4" />
          {file.name}
        </span>
      ) : (
        <span className="text-sm font-medium text-destructive flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          Not Uploaded
        </span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Main Content */}
      <div className="flex-1 max-w-4xl px-4 py-8 md:py-12 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Secure Application</span>
          </div>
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
          {/* Step 1: Mobile Verification */}
          {currentStep === 1 && (
            <FormCard
              title="Step 1: Mobile Verification"
              subtitle="Verify your Aadhaar-linked mobile number to auto-fetch your details"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 bg-accent/50 rounded-lg border border-accent">
                  <Shield className="w-5 h-5 text-primary" />
                  <p className="text-sm text-accent-foreground">
                    Your data is secured with bank-grade encryption and will only be used for loan processing.
                  </p>
                </div>

                <FormInput
                  label="Enter Aadhaar-Linked Mobile Number"
                  placeholder="10-digit mobile number"
                  value={mobileNumber}
                  onChange={setMobileNumber}
                  type="tel"
                  required
                  hint="Enter the mobile number linked to your Aadhaar for instant data fetch"
                />

                {otpSent && !isVerified && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <FormInput
                      label="Enter OTP"
                      placeholder="6-digit OTP"
                      value={otp}
                      onChange={setOtp}
                      type="text"
                      required
                      hint="OTP sent to your mobile number"
                    />
                    <Button
                      onClick={handleVerifyOTP}
                      disabled={otp.length !== 6}
                      className="w-full h-12 bg-success hover:bg-success/90 text-success-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Verify OTP
                    </Button>
                  </div>
                )}

                {isVerified && (
                  <div className="flex items-center gap-3 p-4 bg-success/10 rounded-lg border border-success/30 animate-in fade-in duration-300">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <p className="text-sm text-success font-medium">
                      Mobile verified successfully! Fetching your details...
                    </p>
                  </div>
                )}

                <div className="flex items-start space-x-3 pt-2">
                  <Checkbox 
                    id="consent" 
                    checked={authConsent}
                    onCheckedChange={(checked) => setAuthConsent(checked as boolean)}
                    className="mt-0.5"
                  />
                  <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    I authorize this bank to securely fetch my personal, income, and KYC details via my Aadhaar-linked mobile number for instant pre-approval checks.
                  </label>
                </div>
              </div>
            </FormCard>
          )}

          {/* Step 2: Personal Details */}
          {currentStep === 2 && (
            <FormCard
              title="Review & Edit Personal Details"
              subtitle="Your details have been auto-fetched. You may edit any field if needed."
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg border border-accent mb-6">
                  <User className="w-5 h-5 text-primary" />
                  <p className="text-sm text-accent-foreground italic">
                    *Review the pre-filled data. You may edit any field if needed.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormInput
                    label="First Name"
                    value={formData.firstName}
                    onChange={(v) => updateFormData("firstName", v)}
                    required
                  />
                  <FormInput
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(v) => updateFormData("lastName", v)}
                    required
                  />
                  <FormInput
                    label="Date of Birth"
                    value={formData.dateOfBirth}
                    onChange={(v) => updateFormData("dateOfBirth", v)}
                    type="date"
                    required
                  />
                  <FormInput
                    label="PAN Card"
                    value={formData.panCard}
                    disabled
                    hint="PAN cannot be edited as it's verified from source"
                  />
                  <FormInput
                    label="E-Mail ID"
                    value={formData.email}
                    onChange={(v) => updateFormData("email", v)}
                    type="email"
                    required
                  />
                  <FormInput
                    label="Aadhaar Card"
                    value={formData.aadhaarCard}
                    disabled
                    hint="Aadhaar cannot be edited as it's verified from source"
                  />
                </div>
              </div>
            </FormCard>
          )}

          {/* Step 3: Employment, Income & Address */}
          {currentStep === 3 && (
            <FormCard
              title="Step 3: Employment, Income & Address"
              subtitle="Please review and update your employment and address details"
            >
              {/* Employment Section */}
              <div className="space-y-6">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Employment Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormSelect
                    label="Employment Status"
                    value={formData.employmentStatus}
                    onChange={(v) => updateFormData("employmentStatus", v)}
                    options={employmentStatuses}
                    required
                  />
                  <FormInput
                    label="Company Name"
                    value={formData.companyName}
                    onChange={(v) => updateFormData("companyName", v)}
                    required
                  />
                  <FormInput
                    label="UAN / PF Number"
                    placeholder="Enter UAN or PF Number"
                  />
                  <FormInput
                    label="Monthly Income (₹)"
                    value={formData.monthlyIncome}
                    onChange={(v) => updateFormData("monthlyIncome", v)}
                    type="number"
                    required
                  />
                </div>
              </div>

              {/* Credit Details Section */}
              <div className="space-y-6 mt-8 pt-6 border-t border-border">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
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
                    value={formData.residentialStatus}
                    onChange={(v) => updateFormData("residentialStatus", v)}
                    options={residentialStatuses}
                  />
                </div>
              </div>

              {/* Address Section */}
              <div className="space-y-6 mt-8 pt-6 border-t border-border">
                <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Address Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormInput
                    label="Address Line 1"
                    value={formData.addressLine1}
                    onChange={(v) => updateFormData("addressLine1", v)}
                    className="md:col-span-2"
                    required
                  />
                  <FormInput 
                    label="City" 
                    value={formData.city}
                    onChange={(v) => updateFormData("city", v)}
                    required 
                  />
                  <FormInput 
                    label="State" 
                    value={formData.state}
                    onChange={(v) => updateFormData("state", v)}
                    required 
                  />
                  <FormInput 
                    label="Pincode" 
                    value={formData.pincode}
                    onChange={(v) => updateFormData("pincode", v)}
                    required 
                  />
                </div>
              </div>
            </FormCard>
          )}

          {/* Step 4: Loan & Documents */}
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
                    value={formData.loanType}
                    onChange={(v) => updateFormData("loanType", v)}
                    options={loanTypes}
                    required
                  />
                  <FormInput
                    label="Desired Loan Amount (₹)"
                    value={formData.loanAmount}
                    onChange={(v) => updateFormData("loanAmount", v)}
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
                    onFileSelect={(file) => setDocuments(prev => ({ ...prev, itr: file }))}
                  />
                  <FileUploadZone
                    label="Applicant Photo"
                    required
                    accept=".jpg,.png,.jpeg"
                    onFileSelect={(file) => setDocuments(prev => ({ ...prev, photo: file }))}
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
                      onFileSelect={(file) => setDocuments(prev => ({ ...prev, payslip1: file }))}
                    />
                    <FileUploadZone
                      label="Month 2"
                      required
                      accept=".pdf,.jpg,.png"
                      compact
                      onFileSelect={(file) => setDocuments(prev => ({ ...prev, payslip2: file }))}
                    />
                    <FileUploadZone
                      label="Month 3"
                      required
                      accept=".pdf,.jpg,.png"
                      compact
                      onFileSelect={(file) => setDocuments(prev => ({ ...prev, payslip3: file }))}
                    />
                  </div>
                </div>
              </div>
            </FormCard>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && (
            <div className="space-y-6">
              {/* Loan & Contact Details */}
              <FormCard title="Loan & Contact Details">
                <div className="space-y-1">
                  <SummaryRow label="Mobile Number" value={formData.mobileNumber} />
                  <SummaryRow label="Loan Type" value={loanTypes.find(l => l.value === formData.loanType)?.label || formData.loanType} highlighted />
                  <SummaryRow label="Loan Amount (₹)" value={Number(formData.loanAmount).toLocaleString('en-IN')} highlighted />
                </div>
              </FormCard>

              {/* Applicant Details */}
              <FormCard title="Applicant Details">
                <div className="space-y-1">
                  <SummaryRow label="First Name" value={formData.firstName} />
                  <SummaryRow label="Last Name" value={formData.lastName} />
                  <SummaryRow label="Email" value={formData.email} />
                  <SummaryRow label="Pan Card" value={formData.panCard} />
                  <SummaryRow label="Date Of Birth" value={formData.dateOfBirth} />
                  <SummaryRow label="Employment Status" value={employmentStatuses.find(e => e.value === formData.employmentStatus)?.label || ""} />
                  <SummaryRow label="Company Name" value={formData.companyName} />
                  <SummaryRow label="Monthly Income" value={`₹${Number(formData.monthlyIncome).toLocaleString('en-IN')}`} />
                  <SummaryRow label="Residential Status" value={residentialStatuses.find(r => r.value === formData.residentialStatus)?.label || ""} />
                  <SummaryRow label="Address Line1" value={formData.addressLine1} />
                  <SummaryRow label="City" value={formData.city} />
                  <SummaryRow label="State" value={formData.state} />
                  <SummaryRow label="Pincode" value={formData.pincode} />
                  <SummaryRow label="Aadhaar Card" value={formData.aadhaarCard} />
                  <SummaryRow label="Address" value={`${formData.addressLine1}\n${formData.city}, ${formData.state}\n${formData.pincode}`} />
                </div>
              </FormCard>

              {/* Uploaded Documents */}
              <FormCard title="Uploaded Documents">
                <div className="space-y-1">
                  <DocumentStatus label="Last 3 Years ITR" file={documents.itr} />
                  <DocumentStatus label="Last 3 Months Payslips" file={documents.payslip1 && documents.payslip2 && documents.payslip3 ? documents.payslip1 : null} />
                  <DocumentStatus label="Applicant Photo" file={documents.photo} />
                </div>
              </FormCard>

              {/* Terms & Consent */}
              <FormCard>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox id="terms" className="mt-0.5" />
                    <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I hereby declare that all the information provided is true and accurate to the best of my knowledge. I authorize the bank to verify my details and make credit enquiries as necessary.
                    </label>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Checkbox id="privacy" className="mt-0.5" />
                    <label htmlFor="privacy" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I have read and agree to the <span className="text-primary underline cursor-pointer">Terms of Service</span> and <span className="text-primary underline cursor-pointer">Privacy Policy</span>.
                    </label>
                  </div>
                </div>
              </FormCard>
            </div>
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
          
          {currentStep === 1 && !otpSent && (
            <Button
              onClick={handleSendOTP}
              disabled={mobileNumber.length !== 10 || !authConsent}
              className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
            >
              <Phone className="w-4 h-4 mr-2" />
              Send OTP
            </Button>
          )}

          {currentStep === 1 && otpSent && !isVerified && (
            <Button
              disabled
              className="h-12 px-8 bg-muted text-muted-foreground"
            >
              Verify OTP Above
            </Button>
          )}

          {currentStep > 1 && currentStep < 5 && (
            <Button
              onClick={handleNext}
              className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}

          {currentStep === 5 && (
            <Button
              onClick={handleSubmit}
              className="h-12 px-8 bg-success hover:bg-success/90 text-success-foreground shadow-lg shadow-success/25"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Application
            </Button>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:block w-80 xl:w-96 min-h-screen sticky top-0">
        <InfoSidebar currentStep={currentStep} />
      </div>
    </div>
  );
};

export default LoanApplication;