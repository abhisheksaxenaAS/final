import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiMail,
  FiChevronDown,
} from "react-icons/fi";


const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const headerRef = useRef<HTMLDivElement | null>(null);

  // ✅ Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Handle ESC close for dropdown and menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ✅ Handle outside click for dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (openDropdown) {
        const dropdownElement = dropdownRefs.current[openDropdown];
        if (dropdownElement && !dropdownElement.contains(e.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  // ✅ Navigation items
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    {
      name: "Services",
      href: "#services",
      subItems: [
        { name: "Software Development Services", href: "#services" },
        { name: "IT Outsourcing Services", href: "#services" },
        { name: "Software Consulting Services", href: "#services" },
        { name: "Creative & Branding Solutions", href: "#services" },
        { name: "ERP/CRM Solutions", href: "#services" },
        { name: "Staffing Services", href: "#services" },
        { name: "RPO Services", href: "#services" },
      ],
    },
    { name: "Team", href: "#team" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" },
  ];

  // ✅ Scroll handler with dynamic offset
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);

    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        const headerHeight = headerRef.current?.offsetHeight || 0;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      } else if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <>
      {/* ===== Top Contact Bar ===== */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 bg-secondary text-secondary-foreground py-2.5 text-sm z-50 h-12"
        role="banner"
        aria-label="Company contact information"
      >
        <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center space-x-2" itemProp="telephone">
              <FiPhone className="h-4 w-4 flex-shrink-0 text-primary" />
              <a
                href="tel:+918587895564"
                className="hover:text-primary hover:underline transition-colors"
              >
                +91-858-789-5564
              </a>
            </div>
            <div className="flex items-center space-x-2" itemProp="email">
              <FiMail className="h-4 w-4 flex-shrink-0 text-primary" />
              <a
                href="mailto:sales@anprax.com"
                className="hover:text-primary hover:underline transition-colors"
              >
                sales@anprax.com
              </a>
            </div>
          </div>
          <div className="hidden md:block text-center md:text-right">
            <span>Ready to transform your business? Let's get started!</span>
          </div>
        </div>
      </motion.div>

      {/* ===== Main Header ===== */}
      <motion.header
        ref={headerRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-12 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-background/70"
          }`}
        role="banner"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">

            {/* === Logo === */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              aria-label="Go to homepage"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <img
                  src="/favicon96.webp"
                  alt="AnPrax Logo - Professional IT Services Company in New Delhi"
                  className="w-8 h-8 rounded-sm object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-foreground">
                An<span className="text-gradient">Prax</span>
              </span>
            </motion.a>

            {/* === Desktop Navigation === */}
            <nav
              className="hidden md:flex items-center space-x-8"
              role="navigation"
              aria-label="Main navigation"
            >
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  ref={(el) => {
                    if (item.subItems) dropdownRefs.current[item.name] = el;
                  }}
                >
                  {item.subItems ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleDropdown(item.name)}
                      className="flex items-center text-foreground hover:text-primary transition-colors duration-300 font-medium space-x-1"
                      aria-expanded={openDropdown === item.name}
                      aria-haspopup="true"
                      aria-controls={`dropdown-${item.name}`}
                    >
                      <span>{item.name}</span>
                      <FiChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${openDropdown === item.name ? "rotate-180" : ""
                          }`}
                      />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavClick(item.href)}
                      className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
                    >
                      {item.name}
                    </motion.button>
                  )}

                  {item.subItems && openDropdown === item.name && (
                    <div
                      id={`dropdown-${item.name}`}
                      className="absolute left-0 mt-2 w-64 bg-background border border-border rounded-2xl shadow-card p-3 z-50"
                      role="menu"
                      aria-label={`${item.name} submenu`}
                    >
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.name}
                          onClick={() => handleNavClick(sub.href)}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-foreground hover:bg-muted/50 transition-colors text-sm"
                          role="menuitem"
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* === CTA Button === */}
            <div className="hidden md:flex">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 cursor-pointer bg-gradient-primary px-4 py-2 rounded-lg shadow-lg"
                onClick={() => handleNavClick("#contact")}
                aria-label="Get started with our services"
              >
                <span className="text-white font-semibold text-lg">
                  Get Started
                </span>
              </motion.div>
            </div>

            {/* === Mobile Menu Button === */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={
                isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"
              }
            >
              {isMobileMenuOpen ? (
                <FiX className="h-6 w-6 text-foreground" />
              ) : (
                <FiMenu className="h-6 w-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* === Mobile Menu === */}
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{
            opacity: isMobileMenuOpen ? 1 : 0,
            x: isMobileMenuOpen ? "0%" : "100%",
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-t"
          role="navigation"
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="container-custom py-4">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <div key={item.name} className="flex flex-col">
                  {item.subItems ? (
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="flex justify-between items-center text-left text-foreground hover:text-primary transition-colors duration-300 font-medium py-2"
                      aria-expanded={openDropdown === item.name}
                      aria-haspopup="true"
                    >
                      {item.name}
                      <FiChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${openDropdown === item.name ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className="text-left text-foreground hover:text-primary transition-colors duration-300 font-medium py-2"
                    >
                      {item.name}
                    </button>
                  )}

                  {item.subItems && openDropdown === item.name && (
                    <div
                      className="ml-4 flex flex-col space-y-1"
                      role="menu"
                      aria-label={`${item.name} submenu`}
                    >
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.name}
                          onClick={() => handleNavClick(sub.href)}
                          className="text-left text-sm text-foreground hover:text-primary py-1"
                          role="menuitem"
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary mt-4 text-left"
              >
                Get Started
              </button>
            </nav>
          </div>


        </motion.div>
      </motion.header>

    </>
  );
};

export default Header;
