import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const services = [
  { name: "Standard Clean", href: "/services/standard-clean" },
  { name: "Deep Clean", href: "/services/deep-clean" },
  { name: "Move-In/Move-Out", href: "/services/move-in-out" },
  { name: "Commercial Clean", href: "/services/commercial" },
  { name: "Hotel & Airbnb", href: "/services/hotel-airbnb" },
  { name: "Post-Construction", href: "/services/post-construction" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
  { name: "Apply Now", href: "/careers" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo & About */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-3 sm:space-y-4">
            <Image
              src="/logo.png"
              alt="464 PRO CLEANING CO"
              width={160}
              height={60}
              className="h-10 sm:h-14 w-auto"
            />
            <p className="text-gray-light text-xs sm:text-sm leading-relaxed">
              Professional cleaning services for homes and businesses. Serving
              Bucks County, Philadelphia, and surrounding areas.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm sm:text-lg mb-3 sm:mb-4">Our Services</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors inline-block py-0.5 min-h-[32px] sm:min-h-0 flex items-center"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm sm:text-lg mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors inline-block py-0.5 min-h-[32px] sm:min-h-0 flex items-center"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-semibold text-sm sm:text-lg mb-3 sm:mb-4">Contact Us</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href="tel:267-365-7201"
                  className="flex items-center gap-2 sm:gap-3 text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors min-h-[44px] sm:min-h-0"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  267-365-7201
                </a>
              </li>
              <li>
                <a
                  href="mailto:464procleaningco@gmail.com"
                  className="flex items-center gap-2 sm:gap-3 text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors min-h-[44px] sm:min-h-0 break-all sm:break-normal"
                >
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  464procleaningco@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 sm:gap-3 text-gray-light text-xs sm:text-sm">
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>Bucks County, Philadelphia &amp; Surrounding Areas</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-light mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-gray-light text-xs sm:text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} 464 PRO CLEANING CO. All rights
              reserved.
            </p>
            <div className="flex gap-4 sm:gap-6">
              <Link
                href="/privacy"
                className="text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors min-h-[44px] sm:min-h-0 flex items-center"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-light text-xs sm:text-sm hover:text-silver active:text-silver transition-colors min-h-[44px] sm:min-h-0 flex items-center"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
