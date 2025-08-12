import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const RegistrationForm = () => {
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [entrepreneurName, setEntrepreneurName] = useState("");
  const [consent, setConsent] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");

  const handleValidateOTP = async () => {
    if (!aadhaarNumber || !entrepreneurName || !consent) {
      alert("Please fill all required fields and provide consent");
      return;
    }
  //  https://my-app-backend-t8sf.onrender.com
    try {
      const res = await fetch("https://my-app-backend-t8sf.onrender.com/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aadhaar: aadhaarNumber,
          name: entrepreneurName,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || "OTP sent successfully!");
        setOtpStep(true); // show OTP input
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (err) {
      console.error("Error sending OTP:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }
    try {
      const res = await fetch("https://my-app-backend-t8sf.onrender.com/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aadhaar: aadhaarNumber, otp }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || "OTP verified successfully!");
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (err) {
      console.error("Error verifying OTP:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
        </h1>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-government-blue text-white">
          <h2 className="text-xl font-semibold text-black">Aadhaar Verification With OTP</h2>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Aadhaar Number Field */}
            <div className="space-y-2">
              <Label htmlFor="aadhaar" className="text-base font-medium">
                1. Aadhaar Number/ आधार संख्या
              </Label>
              <Input
                id="aadhaar"
                type="text"
                placeholder="Your Aadhaar No"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="text-base"
                maxLength={12}
              />
            </div>

            {/* Entrepreneur Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">
                2. Name of Entrepreneur / उद्यमी का नाम
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Name as per Aadhaar"
                value={entrepreneurName}
                onChange={(e) => setEntrepreneurName(e.target.value)}
                className="text-base"
              />
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-8 space-y-4 text-sm">
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>Aadhaar number shall be required for Udyam Registration.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>
                  The Aadhaar number shall be of the proprietor in the case of a proprietorship firm, of the managing partner in the case of a partnership firm and of a karta in the case of a Hindu Undivided Family (HUF).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>
                  In case of a Company or a Limited Liability Partnership or a Cooperative Society or a Society or a Trust, the organisation or its authorised signatory shall provide its GSTIN and PAN along with its Aadhaar number.
                </span>
              </li>
            </ul>
          </div>

          {/* Consent Checkbox */}
          <div className="mt-8 p-4 bg-government-light rounded-lg">
            <div className="flex items-start space-x-3">
              <Checkbox
                id="consent"
                checked={consent}
                onCheckedChange={(checked) => setConsent(checked)}
                className="mt-1"
              />
              <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                I, the holder of the above Aadhaar, hereby give my consent...
              </Label>
            </div>
          </div>

          {/* Submit Button or OTP Field */}
          <div className="mt-8">
            {!otpStep ? (
              <Button
                onClick={handleValidateOTP}
                className="bg-government-blue hover:bg-government-blue/90 text-white px-8 py-2 bg-blue-900 rounded-lg font-medium"
              >
                Validate & Generate OTP
              </Button>
            ) : (
              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-base"
                />
                <Button
                  onClick={handleVerifyOTP}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-medium"
                >
                  Verify OTP
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegistrationForm;
