import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Team", href: "#team" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Careers", href: "#careers" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Software Development",
  "IT Outsourcing",
  "Software Consulting",
  "Creative & Branding",
  "ERP/CRM Solutions",
  "Staffing Services",
  "RPO Services",
];

const socialLinks = [
  { icon: FaFacebookF, href: "https://facebook.com/anprax", label: "Facebook" },
  { icon: FaXTwitter, href: "https://x.com/anprax", label: "Twitter" },
  { icon: FaLinkedinIn, href: "https://linkedin.com/company/anprax", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com/anprax", label: "Instagram" },
  { icon: FaYoutube, href: "https://youtube.com/@anprax", label: "YouTube" },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AnPrax Solutions India Pvt. Ltd.",
  url: "https://anprax.com",
  logo: "https://anprax.com/favicon96.webp",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-858-789-5564",
    contactType: "customer service",
    email: "sales@anprax.com",
    areaServed: "IN",
    availableLanguage: "en",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "802-803, 8th Floor, Pearl Best Heights-I, Netaji Subhash Place",
    addressLocality: "New Delhi",
    postalCode: "110034",
    addressCountry: "IN",
  },
  sameAs: [
    "https://facebook.com/anprax",
    "https://x.com/anprax",
    "https://linkedin.com/company/anprax",
    "https://instagram.com/anprax",
    "https://youtube.com/@anprax",
  ],
};

const Footer = () => {
  const navigate = useNavigate();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      // Fallback: navigate to contact page if section not found
      navigate("/contact");
    }
  };

  return (
    <footer
      className="bg-gradient-hero text-white relative overflow-hidden"
      role="contentinfo"
      aria-label="Footer"
    >
      {/* Animated Background Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-custom pt-20 pb-12">
          <motion.div
            className="grid lg:grid-cols-4 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.1, duration: 0.6 },
              },
            }}
          >
            {/* Company Info */}
            <motion.div variants={{ visible: { opacity: 1, y: 0 } }}>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <img
                    src="/favicon96.webp"
                    alt="AnPrax Logo"
                    className="w-8 h-8 rounded-sm object-contain"
                  />
                </div>
                <span className="text-2xl font-bold">
                  An<span className="text-primary">Prax</span>
                </span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Your trusted partner for digital transformation. We help
                businesses thrive with innovative tech solutions.
              </p>

              <div className="space-y-4 text-gray-300">
                <div className="flex items-start gap-3">
                  <FiPhone className="h-5 w-5 text-primary mt-0.5" />
                  <a
                    href="tel:+918587895564"
                    className="hover:text-primary transition-colors duration-300"
                  >
                    +91-858-789-5564
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FiMail className="h-5 w-5 text-primary mt-0.5" />
                  <a
                    href="mailto:sales@anprax.com"
                    className="hover:text-primary transition-colors duration-300"
                  >
                    sales@anprax.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="h-5 w-5 text-primary mt-0.5" />
                  <p className="leading-snug">
                    802-803, 8th Floor, Pearl Best Heights-I,
                    <br />
                    Netaji Subhash Place, New Delhi - 110034
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={{ visible: { opacity: 1, y: 0 } }}>
              <h3 className="text-xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-gray-300 hover:text-primary transition-colors duration-300 hover:translate-x-1 transform block"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div variants={{ visible: { opacity: 1, y: 0 } }}>
              <h3 className="text-xl font-bold mb-6">Our Services</h3>
              <ul className="space-y-3 text-gray-300">
                {services.map((service) => (
                  <li key={service}>
                    <button
                      onClick={() => handleNavClick("#services")}
                      className="hover:text-primary transition-colors duration-300 hover:translate-x-1 transform block text-left"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Connect + CTA */}
            <motion.div variants={{ visible: { opacity: 1, y: 0 } }}>
              <h3 className="text-xl font-bold mb-6">Let’s Build Together</h3>
              <p className="text-gray-300 mb-6">
                Have a project in mind? Reach out to explore how we can bring your vision to life.
              </p>

              {/* ✅ Replaced "Book a Slot" with professional CTA */}
              <motion.button
                onClick={handleContactClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full h-[48px] px-6 bg-gradient-primary rounded-lg font-semibold text-white hover:shadow-lg transition-all duration-300 mb-6"
              >
                Start a Project
              </motion.button>

              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container-custom py-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-gray-400 text-center md:text-left"
            >
              <p>&copy;2025 AnPrax Solutions India Pvt. Ltd. All rights reserved.</p>
              <p className="text-sm mt-1">
                Crafted with ❤️ by the AnPrax team |{" "}
                <a href="/privacy-policy" className="hover:text-primary">
                  Privacy Policy
                </a>{" "}
                |{" "}
                <a href="/terms-of-service" className="hover:text-primary">
                  Terms of Service
                </a>
              </p>
            </motion.div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
              aria-label="Scroll to top"
            >
              <FaArrowUp className="h-6 w-6" />
            </motion.button>
          </div>
        </div>

        {/* Schema */}
        <script type="application/ld+json" className="sr-only">
          {JSON.stringify(organizationSchema)}
        </script>
      </div>
    </footer>
  );
};

export default Footer;