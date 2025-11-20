import { motion } from 'motion/react';
import { Phone, Mail, MapPin } from 'lucide-react';
import footerLogo from 'figma:asset/ad58ac232b52ab9f925a339818f721f34b63a700.png';

export function Footer() {
  const quickLinks = [
    { name: 'Legal Disclaimers', href: '#' },
    { name: 'Terms of Use', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Site Map', href: '#' }
  ];

  return (
    <footer className="relative">
      {/* Main Footer Section */}
      <div className="relative py-16" style={{ backgroundColor: '#223555' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Law Firm Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-white mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Law Firm
              </h4>
              
              {/* Logo */}
              <div className="mb-4">
                <img src={footerLogo} alt="Singhtoro Law PA" className="h-8 mb-4" />
              </div>
              
              <p className="text-white mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Empowered by Passion,
              </p>
              <p className="text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Driven by Trust
              </p>
            </motion.div>

            {/* Quick Links Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-white mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Quick Links
              </h4>
              
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="transition-colors duration-300 hover:text-white"
                      style={{ color: '#CBD5E0', fontFamily: 'Nunito, sans-serif' }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Business Address Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-white mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
                BUSINESS ADDRESS
              </h4>
              
              {/* Address */}
              <div className="mb-4">
                <p style={{ color: '#CBD5E0', fontFamily: 'Nunito, sans-serif' }}>
                  1954 Airport Rd Chamblee Suite 103 , Chamblee GA , 30341
                </p>
              </div>

              {/* By Appointment */}
              <div className="mb-4">
                <p className="text-white mb-1" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  BY APPOINTMENT
                </p>
                <p style={{ color: '#CBD5E0', fontFamily: 'Nunito, sans-serif' }}>
                  23 Warren Miller Dr. SW Suite D6 Atlanta, GA 30336
                </p>
              </div>

              {/* Email */}
              <div className="mb-4">
                <p className="text-white mb-1" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  E-MAIL
                </p>
                <a
                  href="mailto:claims@singhtorolaw.com"
                  className="transition-colors duration-300"
                  style={{ color: '#CBD5E0', fontFamily: 'Nunito, sans-serif' }}
                >
                  claims@singhtorolaw.com
                </a>
              </div>

              {/* Phone Numbers */}
              <div className="space-y-2">
                <motion.a
                  href="tel:+4044808668"
                  className="flex items-center gap-3 px-6 py-3 rounded-lg transition-all duration-300"
                  style={{ 
                    backgroundColor: '#DC2626',
                    fontFamily: 'Nunito, sans-serif'
                  }}
                  whileHover={{ backgroundColor: '#B91C1C', scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span className="text-white">+404 480 8668</span>
                </motion.a>

                <motion.a
                  href="tel:+19127153007"
                  className="flex items-center gap-3 px-6 py-3 rounded-lg transition-all duration-300"
                  style={{ 
                    backgroundColor: '#DC2626',
                    fontFamily: 'Nunito, sans-serif'
                  }}
                  whileHover={{ backgroundColor: '#B91C1C', scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span className="text-white">+912 715 3007</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="py-4" style={{ backgroundColor: '#DC2626' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-white text-center text-sm" style={{ fontFamily: 'Nunito, sans-serif' }}>
            2024 | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}