import { Shield, Clock, FileCheck, Users, TrendingUp, CheckCircle2 } from "lucide-react";

interface InfoSidebarProps {
  currentStep: number;
}

const stepInfo = [
  {
    title: "Secure Verification",
    description: "Your mobile verification is encrypted with bank-grade security. We use Aadhaar-linked verification for instant data retrieval.",
    highlights: [
      "256-bit encryption",
      "Instant data fetch",
      "No manual entry required"
    ],
    icon: Shield
  },
  {
    title: "Personal Details",
    description: "Your KYC details are auto-fetched from verified sources. Review and confirm your information for accurate processing.",
    highlights: [
      "Aadhaar verified data",
      "PAN validation included",
      "Editable fields available"
    ],
    icon: FileCheck
  },
  {
    title: "Employment & Credit",
    description: "Your employment and credit history helps us match you with the best loan offers from our partner banks.",
    highlights: [
      "Multiple lender options",
      "Competitive interest rates",
      "Quick approval process"
    ],
    icon: TrendingUp
  },
  {
    title: "Document Upload",
    description: "Upload your documents securely. Our system accepts multiple formats and validates them instantly.",
    highlights: [
      "Supports PDF, JPG, PNG",
      "Instant verification",
      "Secure cloud storage"
    ],
    icon: FileCheck
  },
  {
    title: "Final Review",
    description: "Review all your details before submission. Your application will be processed within 24-48 hours.",
    highlights: [
      "Fast processing time",
      "Track application status",
      "Dedicated support team"
    ],
    icon: CheckCircle2
  }
];

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "₹500Cr+", label: "Loans Disbursed" },
  { value: "24hrs", label: "Avg. Approval Time" },
];

const InfoSidebar = ({ currentStep }: InfoSidebarProps) => {
  const info = stepInfo[currentStep - 1] || stepInfo[0];
  const Icon = info.icon;

  return (
    <div className="hidden lg:flex flex-col h-full p-8 bg-gradient-to-b from-primary/10 to-background border-l border-border">
      {/* Current Step Info */}
      <div className="flex-1">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 mb-6">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-3">
          {info.title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          {info.description}
        </p>

        <div className="space-y-3">
          {info.highlights.map((highlight, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm text-foreground">{highlight}</span>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-10 pt-8 border-t border-border">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              Trusted by thousands
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-lg font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Processing Time */}
      <div className="mt-auto pt-8">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Processing Time</p>
            <p className="text-xs text-muted-foreground">Usually within 24-48 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSidebar;
