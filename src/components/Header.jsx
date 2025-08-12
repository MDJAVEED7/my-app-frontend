import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="bg-government-header text-white bg-blue-900">
      {/* Top bar with government emblem */}
      <div className="border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-government-header font-bold text-sm">🇮🇳</span>
              </div>
              <div className="text-sm">
                <div className="font-semibold">सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय</div>
                <div className="text-white/90">Ministry of Micro, Small & Medium Enterprises</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Home
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              NIC Code
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Useful Documents
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Print / Verify
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Update Details
            </Button>
          </div>
          <Button variant="ghost" className="text-white hover:bg-white/10">
            Login
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;