import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-teal-50 via-mint-50 to-emerald-50 border-t border-teal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">CA</span>
              </div>
              <span className="text-xl font-bold text-gray-800">
                R Bhargava & Associates
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your trusted partner for comprehensive accounting, taxation, and financial advisory services.
            </p>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-gray-600 text-sm">
                <MapPin size={18} className="text-teal-600 mt-0.5 flex-shrink-0" />
                <span>123 Business District, Mumbai, Maharashtra 400001</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <Phone size={18} className="text-teal-600 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <Mail size={18} className="text-teal-600 flex-shrink-0" />
                <span>contactus@rbhargavaassociates.in</span>
              </div>
            </div>
          </div>

        
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 hover:bg-teal-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 hover:bg-teal-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 hover:bg-teal-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

       
        <div className="mt-8 pt-8 border-t border-teal-200 text-center">
          <p className="text-gray-600 text-sm">
            &copy; {currentYear} R Bhargava & Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
