import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaWifi,
  FaShieldAlt,
  FaCar,
  FaUtensils
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const facilities = [
    { name: 'Free WiFi', icon: FaWifi },
    { name: '24/7 Security', icon: FaShieldAlt },
    { name: 'Parking', icon: FaCar },
    { name: 'Mess Service', icon: FaUtensils },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: FaFacebook, url: '#' },
    { name: 'Twitter', icon: FaTwitter, url: '#' },
    { name: 'Instagram', icon: FaInstagram, url: '#' },
    { name: 'LinkedIn', icon: FaLinkedin, url: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">CS</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Comfort Stay</h3>
                <p className="text-sm text-gray-400">Hotel & PG</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your home away from home. We provide premium accommodation with modern facilities 
              and exceptional service for both short and long-term stays.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Facilities</h4>
            <ul className="space-y-2">
              {facilities.map((facility) => (
                <li key={facility.name} className="flex items-center space-x-2">
                  <facility.icon className="text-primary-400 text-sm" />
                  <span className="text-gray-300 text-sm">{facility.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 text-sm" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Behind Ram Leela Maidan<br />
                    Baliyar Road, Waidhan<br />
                    Singrauli (M.P.) - In front MPC Hospital
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-primary-400 text-sm" />
                <a
                  href="tel:+919770236735"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm"
                >
                  +91 97702 36735
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-primary-400 text-sm" />
                <a
                  href="mailto:comfortstaypg@gmail.com"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm"
                >
                  comfortstaypg@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Comfort Stay & PG. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <span className="text-gray-400">
                Privacy Policy
              </span>
              <span className="text-gray-400">
                Terms of Service
              </span>
              <span className="text-gray-400">
                Refund Policy
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
