import React from 'react';
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
} from 'react-icons/fa';
import logo from '/generated-image.png'
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 font-[Suse]">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand / About */}
        <div>
          <h2 className="font-bold text-white mb-4 text-center text-4xl">FitForge</h2>
          <img src={logo} alt="" className='w-20 mx-auto' />
          <p className="text-sm leading-6">
            We provide professional fitness training with expert trainers and
            personalized plans to help you achieve your goals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-lime-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-lime-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a href="/allTrainer" className="hover:text-lime-400 transition-colors">
                Trainers
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-lime-400 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p className="text-sm">123 Fitness Street, Dhaka, Bangladesh</p>
          <p className="text-sm">Email: support@FitForge.com</p>
          <p className="text-sm">Phone: +880 013033002784</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-lime-400 hover:text-gray-900 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-lime-400 hover:text-gray-900 transition-colors"
            >
              <FaTwitter />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-lime-400 hover:text-gray-900 transition-colors"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-lime-400 hover:text-gray-900 transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-lime-400 hover:text-gray-900 transition-colors"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} FitForge. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
