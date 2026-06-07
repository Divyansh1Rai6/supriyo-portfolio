import { Link } from "react-router";
import { Mail, MapPin, Linkedin, FileDown } from "lucide-react";
import { personalInfo, navLinks } from "../../lib/supriyo-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#2c2c2c] text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-[#ff8f00] mb-4">
              {personalInfo.name}
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              {personalInfo.title} from {personalInfo.institution}
            </p>
            <p className="text-sm text-gray-400 mb-6">
              Specializing in DPR preparation, factory setup consultation, and process optimization for non-tyre rubber manufacturing units across India.
            </p>
            <div className="flex flex-col space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#ff8f00]" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-[#ff8f00] transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#ff8f00]" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-[#ff8f00] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="text-sm hover:text-[#ff8f00] transition-colors flex items-center space-x-2"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-[#ff8f00] transition-colors flex items-center space-x-2"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved. | Rubber Technology Consulting Services
          </p>
        </div>
      </div>
    </footer>
  );
}
