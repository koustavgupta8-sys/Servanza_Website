import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import servanzaLogo from "figma:asset/a81da55105a16fb1cdc2181e39aca29919ac25d3.png";

export function Footer() {
  const serviceCategories = [
    "Dining Place Services",
    "Kitchen Cleaning",
    "Bathroom Cleaning",
    "Room Cleaning",
    "Balcony Services",
    "Dog Walking",
    "Complete Home Packages",
  ];

  const quickLinks = [
    "About Us",
    "Our Services",
    "Pricing",
    "Book Service",
    "Customer Support",
    "Quality Assurance",
    "Terms & Conditions",
    "Privacy Policy",
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src={servanzaLogo}
                alt="Servanza Logo"
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold">
                Servanza
              </span>
            </div>
            <p className="text-gray-300 mb-6">
              India's leading home services platform providing
              professional cleaning and maintenance solutions at
              your doorstep.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-500" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-500" />
                <span className="text-sm">
                  support@servanza.com
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-green-500" />
                <span className="text-sm">
                  Shapoorji Palonji Shukhobristi, Kolkata
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {serviceCategories.map((service, index) => (
                <li key={index}>
                  <button className="text-gray-300 hover:text-green-500 transition-colors text-sm text-left">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button className="text-gray-300 hover:text-green-500 transition-colors text-sm text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download & Social */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Download Our App
            </h3>
            <div className="space-y-4 mb-6">
              <div className="bg-gray-800 rounded-lg p-3 cursor-pointer hover:bg-gray-700 transition-colors">
                <div className="text-xs text-gray-400">
                  Coming Soon
                </div>
                <div className="font-medium">
                  Google Play Store
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-3 cursor-pointer hover:bg-gray-700 transition-colors">
                <div className="text-xs text-gray-400">
                  Coming Soon
                </div>
                <div className="font-medium">
                  Apple App Store
                </div>
              </div>
            </div>

            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 Servanza. All rights reserved.
            </div>
            <div className="text-sm text-gray-400">
              Made with ❤️ in India | "Done For You" Services
            </div>
          </div>
        </div>
      </div>

      {/* Floating Minimum Order Banner */}
    </footer>
  );
}