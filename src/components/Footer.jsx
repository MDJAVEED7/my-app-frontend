const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-government-header to-blue-900 text-white mt-12 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* UDYAM Registration Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">UDYAM REGISTRATION</h3>
            <div className="space-y-2 text-sm">
              <p>Ministry of MSME</p>
              <p>Udyog Bhawan - New Delhi</p>
              <div className="mt-4">
                <p><strong>Email:</strong> champions@gov.in</p>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold">Contact Us</h4>
                <p>For Grievances / Problems</p>
              </div>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  ▶ CHAMPIONS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  ▶ MSME Samadhaan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  ▶ MSME Sambandh
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  ▶ MSME Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  ▶ Entrepreneurship Skill Development Programme (ESDP)
                </a>
              </li>
            </ul>
          </div>

          {/* Video Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Video</h3>
            <div className="bg-black/20 rounded-lg p-4 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-blue-600 to-blue-800 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl mb-2">▶</div>
                  <div className="text-sm font-semibold">Udyam Registration</div>
                  <div className="text-xs">www.udyamregistration.gov.in</div>
                </div>
              </div>
              <div className="mt-2 text-xs text-center">
                <span>0:00 / 0:47</span>
              </div>
            </div>
          </div>

          {/* Additional Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  Government of India
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  Ministry of MSME
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  Digital India
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-200 transition-colors">
                  Make in India
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm">
          <p>&copy; 2024 Ministry of Micro, Small & Medium Enterprises, Government of India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;