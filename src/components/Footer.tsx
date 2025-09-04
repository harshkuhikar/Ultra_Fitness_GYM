import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-primary-500 to-primary-400 p-2 rounded-lg">
                <Dumbbell className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">THE ULTRA</h1>
                <p className="text-primary-500 text-sm font-semibold">FITNESS GYM</p>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your body and elevate your life with our premium fitness programs, 
              expert trainers, and state-of-the-art equipment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-dark-800 p-3 rounded-full hover:bg-primary-500 transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-dark-800 p-3 rounded-full hover:bg-primary-500 transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-dark-800 p-3 rounded-full hover:bg-primary-500 transition-colors duration-300">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-primary-500">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Services', href: '/services' },
                { name: 'Trainers', href: '/trainers' },
                { name: 'Membership', href: '/membership' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href}
                    className="text-gray-300 hover:text-primary-500 transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-primary-500">Services</h3>
            <ul className="space-y-3">
              {[
                'Personal Training',
                'Strength Training',
                'Cardio & Endurance',
                'CrossFit Training',
                'Yoga & Zumba',
                'Nutrition Guidance'
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-primary-500">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">+91-9876543210</p>
                  <p className="text-gray-400 text-sm">Mon - Sat: 6AM - 10PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">contact@theultrafitnessgym.com</p>
                  <p className="text-gray-400 text-sm">We reply within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">123 Fitness Street</p>
                  <p className="text-gray-300">Mumbai, Maharashtra 400001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-dark-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 The Ultra Fitness Gym. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;