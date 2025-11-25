"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiZap,
  FiChevronDown,
  FiChevronUp,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";
import { mainServices } from "@/data/mainServicesData"; // ✅ moved data outside

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // ✅ Handles smooth scroll when navigating via hash
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && mainServices.some((s) => s.id === hash)) {
        setSelectedService(hash);
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    };
    handleHashScroll();
    window.addEventListener("hashchange", handleHashScroll);
    return () => window.removeEventListener("hashchange", handleHashScroll);
  }, []);

  return (
    <section
      id="services"
      className="section-padding bg-background relative overflow-visible"
      aria-labelledby="services-heading"
    >
      <div className="container-custom relative z-10">
        {/* ===== Header ===== */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <FiZap className="w-4 h-4" />
            <span className="text-sm font-medium">Professional Services</span>
          </motion.div>

          <h2
            id="services-heading"
            className="text-4xl md:text-6xl font-bold mb-6 text-foreground"
          >
            Our <span className="text-gradient">Comprehensive</span> Services
          </h2>



          <motion.p
            className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Discover our end-to-end solutions designed to transform your business,
            drive growth, and deliver exceptional results across every digital touchpoint.
          </motion.p>
        </motion.div>

        {/* ===== Main Services Grid ===== */}
        {!selectedService && (
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {mainServices.map((service, index) => (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                }}
                className="group bg-gradient-card rounded-3xl p-8 shadow-card cursor-pointer transition-all duration-500 ease-out border border-border/20 hover:border-primary/30 relative overflow-visible w-full sm:w-[45%] md:w-[30%] lg:w-[22%] min-w-[260px] max-w-[320px]"
                onClick={() =>
                  setSelectedService((prev) =>
                    prev === service.id ? null : service.id
                  )
                }
                aria-expanded={selectedService === service.id}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

                <motion.div
                  className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 mx-auto group-hover:bg-primary/20 transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </motion.div>

                <h3 className="text-xl md:text-2xl font-bold text-center text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <div className="flex justify-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FiChevronDown className="h-5 w-5 text-primary" />
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* ===== Sub Services Section ===== */}
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <motion.button
              className="mb-10 flex items-center gap-3 text-primary font-bold hover:text-primary/80 transition-colors duration-200 group"
              onClick={() => setSelectedService(null)}
              whileHover={{ x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiChevronUp className="h-5 w-5 group-hover:-rotate-90 transition-transform duration-200" />
              Back to All Services
            </motion.button>

            <div className="grid gap-10 justify-center sm:grid-cols-2 md:grid-cols-3 auto-rows-fr [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))] place-items-center">
              {mainServices
                .find((s) => s.id === selectedService)!
                .subServices.map((subService, index) => (
                  <motion.article
                    key={`${selectedService}-${index}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      boxShadow: "0 20px 40px -10px rgba(0,0,0,0.25)",
                    }}
                    className="relative flex flex-col bg-gradient-to-br from-background/70 to-background/40 backdrop-blur-md rounded-3xl border border-border/30 hover:border-primary/40 transition-all duration-300 p-8 shadow-lg hover:shadow-xl hover:shadow-primary/10 min-h-[420px] max-w-[380px] w-full group"
                  >
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="flex-1 relative z-10">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-primary/20 transition-colors duration-300">
                          <FiCheckCircle className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {subService.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {subService.description}
                          </p>
                        </div>
                      </div>

                      {subService.features?.length > 0 && (
                        <div className="mt-6">
                          <h4 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
                            Key Highlights
                          </h4>
                          <ul className="space-y-2">
                            {subService.features.map((feature, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-foreground/90"
                              >
                                <FiArrowRight className="text-primary h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.article>
                ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Services;
