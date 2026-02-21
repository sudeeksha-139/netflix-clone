import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-netflix-black border-t border-netflix-gray mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Social Links */}
        <div className="flex justify-center space-x-8 mb-8">
          <a
            href="#"
            className="text-netflix-lightGray hover:text-netflix-red transition"
            title="Facebook"
          >
            <Facebook size={24} />
          </a>
          <a
            href="#"
            className="text-netflix-lightGray hover:text-netflix-red transition"
            title="Twitter"
          >
            <Twitter size={24} />
          </a>
          <a
            href="#"
            className="text-netflix-lightGray hover:text-netflix-red transition"
            title="Instagram"
          >
            <Instagram size={24} />
          </a>
          <a
            href="#"
            className="text-netflix-lightGray hover:text-netflix-red transition"
            title="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Help Center</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Cookie Settings
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Account</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  Account Settings
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  My Profile
                </a>
              </li>
              <li>
                <a href="#" className="text-netflix-lightGray hover:text-netflix-red transition">
                  My Watchlist
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-netflix-gray pt-8">
          <p className="text-netflix-lightGray text-center">
            &copy; 2024 Netflix Clone. All rights reserved. This is a demo application.
          </p>
          <p className="text-netflix-lightGray text-center text-sm mt-2">
            Movie data provided by OMDB API
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
