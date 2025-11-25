import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight, FiAward } from 'react-icons/fi';
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const TestimonialCard = ({ testimonial, isActive }: { testimonial: any, isActive: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: isActive ? 1 : 0.6,
        scale: isActive ? 1 : 0.9,
        x: isActive ? 0 : 20
      }}
      transition={{ duration: 0.5 }}
      className={`relative p-6 sm:p-8 rounded-2xl shadow-lg transition-all duration-500 border ${isActive
        ? 'bg-gradient-to-br from-background via-muted/20 to-muted/40 border-primary/40 shadow-primary/20'
        : 'bg-gradient-to-br from-muted/10 to-muted/30 border-border/20'
        }`}
      aria-labelledby={`testimonial-name-${testimonial.id}`}
    >
      {/* Subtle glow for active card */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-primary/5 blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}

      <div className="relative z-10">
        {/* Top Icons — responsive spacing */}
        <div className="flex items-center mb-4 sm:mb-6 justify-between">
          <FaQuoteLeft className="h-6 w-6 sm:h-8 sm:w-8 text-primary/80" />
          <div className="flex items-center gap-0.5 sm:gap-1">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`h-4 w-4 sm:h-5 sm:w-5 ${i < testimonial.rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
              />
            ))}
          </div>
          <FaQuoteRight className="h-6 w-6 sm:h-8 sm:w-8 text-primary/80" />
        </div>

        {/* Quote Content — responsive font size */}
        <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed italic">
          "{testimonial.content}"
        </p>

        {/* User Info — stacked on mobile, side-by-side on sm+ */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div>
            <h4 id={`testimonial-name-${testimonial.id}`} className="font-bold text-foreground text-lg sm:text-xl">
              {testimonial.name}
            </h4>
            <p className="text-primary font-medium text-sm sm:text-base">{testimonial.position}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO",
      rating: 5,
      content:
        "AnPrax transformed our digital presence. Their expertise in web development and marketing increased our online sales by 300% within 6 months. Phenomenal results!"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "CTO",
      rating: 5,
      content:
        "Working with AnPrax was a game-changer. They built our mobile app from scratch and delivered ahead of schedule. Exceptional quality and attention to detail."
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Marketing Director",
      rating: 5,
      content:
        "AnPrax's digital marketing strategies improved our brand visibility and engagement significantly. Their data-driven approach delivers measurable results."
    },
    {
      id: 4,
      name: "David Thompson",
      position: "Founder",
      rating: 5,
      content:
        "Professional and responsive team. They turned our complex ideas into a beautiful, functional platform that users love. Highly recommended!"
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () =>
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);

  const prevTestimonial = () =>
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);

  return (
    <section
      id="testimonials"
      className="section-padding bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Animated Background Elements — responsive size/position */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-4 sm:left-24 w-48 sm:w-64 h-48 sm:h-64 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.03, 0.05, 0.03] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-4 sm:right-24 w-56 sm:w-72 h-56 sm:h-72 bg-secondary/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Header — responsive spacing & text size */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full mb-4 sm:mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <FiAward className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-medium">Client Success Stories</span>
          </motion.div>

          <h2
            id="testimonials-heading"
            className="text-4xl md:text-6xl font-bold mb-6 text-foreground"
          >
            What Our <span className="text-gradient">Clients Say</span>
          </h2>



          <motion.p
            className="text-base sm:text-xl text-muted-foreground max-w-xl sm:max-w-4xl mx-auto leading-relaxed px-2 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Here's what our satisfied clients say about collaborating with{" "}
            <span className="text-primary font-semibold">AnPrax</span> and the exceptional results we delivered.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto px-2 sm:px-0">
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              role="region"
              aria-label="Client testimonials carousel"
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-2 sm:px-4">
                  <TestimonialCard testimonial={testimonial} isActive={index === currentIndex} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons — responsive positioning */}
          {testimonials.length > 1 && (
            <>
              <motion.button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-background hover:bg-primary/80 transition z-20"
                // whileHover={{ scale: 1.1 }}
                // whileTap={{ scale: 0.9 }}
                aria-label="Previous testimonial"
              >
                <FiChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.button>

              <motion.button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-background hover:bg-primary/80 transition z-20"
                // whileHover={{ scale: 1.1 }}
                // whileTap={{ scale: 0.9 }}
                aria-label="Next testimonial"
              >
                <FiChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.button>
            </>
          )}
        </div>

        {/* Dots — responsive size */}
        <div className="flex justify-center mt-8 sm:mt-12 gap-2 sm:gap-3">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentIndex
                ? 'bg-primary w-6 sm:w-8 rounded-full shadow-lg shadow-primary/30'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;