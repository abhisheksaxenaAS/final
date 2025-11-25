import { motion, LazyMotion, domAnimation } from "framer-motion";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import heroImage from "@/assets/heroImage.webp";

const Hero = () => {
  // Smooth scroll for buttons
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black mt-30"
      aria-labelledby="hero-title"
    >
      {/* ✅ Background Image */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover aspect-[16/9]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        width="1920"
        height="1080"
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-90" aria-hidden="true"></div>

      <LazyMotion features={domAnimation}>
        {/* 🔵 Animated Background Glows (disabled if reduced motion) */}
        {!reduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl will-change-transform"
              aria-hidden="true"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-20 right-20 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl will-change-transform"
              aria-hidden="true"
            />
          </>
        )}

        {/* ✅ Main Content */}
        <div className="relative z-10 container-custom text-center text-white px-4 md:px-0">
          <header className="mb-8">
            <h1
              id="hero-title"
              className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg leading-tight"
            >
              Building Brands and{" "}
              <span className="text-gradient">Boosting Businesses</span>
            </h1>

            <p className="text-xl md:text-2xl mb-4 text-gray-200 max-w-3xl mx-auto">
              Your 360° Digital Marketing Services and IT Outsourcing Partner
            </p>

            <p className="text-lg mb-12 text-gray-300 max-w-2xl mx-auto">
              Ready to conquer the market? Let's do it with our best digital marketing
              services and cutting-edge technology solutions!
            </p>
          </header>

          {/* ✅ Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(255, 138, 0, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("services")}
              className="btn-primary bg-gradient-primary flex items-center gap-2 text-lg animate-glow"
            >
              View Our Services
              <FiArrowRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="btn-secondary flex items-center gap-2 text-lg"
            >
              <FiPlay className="h-5 w-5" aria-hidden="true" />
              Book A Call With Us
            </motion.button>
          </motion.div>
        </div>
      </LazyMotion>
    </section>
  );
};

export default Hero;
