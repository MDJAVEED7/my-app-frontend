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

  const handleValidateOTP = () => {
    if (!aadhaarNumber || !entrepreneurName || !consent) {
      alert("Please fill all required fields and provide consent");
      return;
    }
    alert("OTP validation initiated!");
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
          <h2 className="text-xl font-semibold">Aadhaar Verification With OTP</h2>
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
                  In case of a Company or a Limited Liability Partnership or a Cooperative Society or a Society or a Trust, the organisation or its authorised signatory shall provide its GSTIN(As per applicability of CGST Act 2017 and as notified by the ministry of MSME{" "}
                  <a href="#" className="text-government-blue underline">
                    vide S.O. 1055(E) dated 05th March 2021
                  </a>
                  ) and PAN along with its Aadhaar number.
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
                onCheckedChange={(checked) => setConsent(checked as boolean)}
                className="mt-1"
              />
              <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                I, the holder of the above Aadhaar, hereby give my consent to Ministry of MSME, Government of India, for using my Aadhaar number as allotted by UIDAI for Udyam Registration. NIC / Ministry of MSME, Government of India, have informed me that my aadhaar data will not be stored/shared. / मैं, आधार धारक, इस बात की सहमति देता हूं कि उद्यम पंजीकरण के लिए यूआईडीएआई द्वारा आवंटित मेरा आधार नंबर का उपयोग करने के लिए भारत सरकार के एमएसएमई मंत्रालय। एनआईसी / एमएसएमई मंत्रालय, भारत सरकार ने मुझे सूचित किया है कि मेरा आधार डेटा संग्रहीत/साझा नहीं किया जाएगा।
              </Label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <Button 
              onClick={handleValidateOTP}
              className="bg-government-blue hover:bg-government-blue/90 text-white px-8 py-2"
            >
              Validate & Generate OTP
            </Button>
          </div>

          {/* Additional Information */}
          <div className="mt-8 p-4 border border-border rounded-lg">
            <h3 className="text-base font-medium text-government-blue mb-2">
              Activities (NIC codes) not covered under MSMED Act, 2006 for Udyam Registration
            </h3>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegistrationForm;