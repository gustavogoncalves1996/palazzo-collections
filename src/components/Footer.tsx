import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-light tracking-wider mb-6">
              PALAZZO COLLECTIONS
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Curating the world's most extraordinary luxury properties for
              discerning clients seeking unparalleled elegance and exclusivity.
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-widest mb-6 font-medium">CONTACT</h4>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1" />
                <span>info@palazzocollections.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1" />
                <span>+377 98 06 36 36</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span>Monaco, Monte Carlo</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm tracking-widest mb-6 font-medium">FOLLOW</h4>
            <div className="space-y-3 text-gray-600">
              <a href="#" className="block hover:text-black transition-colors">
                Instagram
              </a>
              <a href="#" className="block hover:text-black transition-colors">
                LinkedIn
              </a>
              <a href="#" className="block hover:text-black transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2025 Palazzo Collections. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
