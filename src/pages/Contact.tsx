"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock,
    FiSend,
    FiCheckCircle,
    FiUsers,
} from "react-icons/fi";
import { submitContactForm } from "@/api/contactForm";

// Animation variant for fade-up consistency
const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay },
    }),
};

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Centralized contact information
    const contactInfo = [
        {
            icon: FiMapPin,
            title: "Visit Our Office",
            details: [
                "802-803, 8th Floor",
                "Pearl Best Heights-I",
                "Netaji Subhash Place",
                "New Delhi - 110034",
            ],
        },
        {
            icon: FiPhone,
            title: "Call Us",
            details: [{ label: "+91-870-945-5238", link: "tel:+918709455238" }],
        },
        {
            icon: FiMail,
            title: "Email Us",
            details: [{ label: "sales@anprax.com", link: "mailto:sales@anprax.com" }],
        },
        {
            icon: FiClock,
            title: "Working Hours",
            details: [
                "Monday - Friday: 9AM - 6PM",
                "Saturday & Sunday: Closed",
            ],
        },
    ];

    const services = [
        "Software Development Services",
        "IT Outsourcing Services",
        "Software Consulting Services",
        "Creative & Branding Solutions",
        "ERP/CRM Solutions",
        "RPO Services",
        "Other",
    ];

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email))
            newErrors.email = "Invalid email address";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            await submitContactForm(formData);
            setIsSubmitted(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                service: "",
                message: "",
            });
            setTimeout(() => setIsSubmitted(false), 3000);
        } catch (error: any) {
            console.error("Form submission failed:", error.message);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            className="section-padding bg-muted/30 relative overflow-hidden"
            aria-labelledby="contact-heading"
        >
            {/* Subtle animated background */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.04, 0.02] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ scale: [1.1, 1, 1.1], opacity: [0.03, 0.05, 0.03] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
                />
            </div>

            <div className="container-custom relative z-10">
                {/* Header */}
                <motion.div
                    ref={ref}
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center mb-20"
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6"
                        variants={fadeUp}
                        custom={0.2}
                    >
                        <FiUsers className="w-4 h-4" />
                        <span className="text-sm font-medium">Get In Touch</span>
                    </motion.div>

                    <h2
                        id="contact-heading"
                        className="text-4xl md:text-6xl font-bold mb-6 text-foreground"
                    >
                        Get In <span className="text-gradient">Touch</span>
                    </h2>

                    <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                        Ready to start your next project? Let's collaborate and bring your
                        ideas to life.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        variants={fadeUp}
                        custom={0.3}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold text-foreground mb-4">
                            Let's Start a Conversation
                        </h3>
                        <p className="text-muted-foreground text-lg">
                            Whether you need a new website, mobile app, or custom software —
                            we’re ready to help with a free consultation.
                        </p>

                        <div className="space-y-6">
                            {contactInfo.map((info, i) => (
                                <motion.div
                                    key={info.title}
                                    variants={fadeUp}
                                    custom={0.4 + i * 0.1}
                                    className="flex items-start gap-4 p-6 bg-gradient-card rounded-xl shadow-card border border-border/20"
                                >
                                    <div className="p-3 bg-gradient-primary rounded-lg flex-shrink-0">
                                        <info.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-2">
                                            {info.title}
                                        </h4>
                                        {info.details.map((detail: any, j: number) =>
                                            typeof detail === "string" ? (
                                                <p key={j} className="text-muted-foreground">
                                                    {detail}
                                                </p>
                                            ) : (
                                                <a
                                                    key={j}
                                                    href={detail.link}
                                                    className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                                                >
                                                    {detail.label}
                                                </a>
                                            )
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            variants={fadeUp}
                            custom={0.9}
                            className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-2xl border border-primary/20"
                        >
                            <h4 className="text-xl font-bold mb-4 text-foreground">
                                Need Immediate Assistance?
                            </h4>
                            <p className="text-muted-foreground mb-6">
                                Our support team is available during business hours for urgent
                                queries.
                            </p>
                            <a
                                href="tel:+918709455238"
                                className="btn-primary bg-white text-secondary hover:bg-gray-100 inline-flex items-center gap-2"
                            >
                                <FiPhone className="h-4 w-4" /> Call Now: +91-870-945-5238
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        variants={fadeUp}
                        custom={0.5}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border/20"
                    >
                        {isSubmitted ? (
                            <div
                                className="text-center py-12"
                                aria-live="polite"
                                role="status"
                            >
                                <FiCheckCircle className="h-16 w-16 text-success mx-auto mb-6" />
                                <h3 className="text-2xl font-bold text-foreground mb-4">
                                    Thank You!
                                </h3>
                                <p className="text-muted-foreground">
                                    Your message has been sent successfully. We'll get back to you
                                    shortly.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {["name", "email", "phone", "company"].map((id) => (
                                        <div key={id}>
                                            <label
                                                htmlFor={id}
                                                className="block text-sm font-medium text-foreground mb-2"
                                            >
                                                {id === "name"
                                                    ? "Full Name *"
                                                    : id === "email"
                                                        ? "Email Address *"
                                                        : id === "phone"
                                                            ? "Phone Number *"
                                                            : "Company Name"}
                                            </label>
                                            <input
                                                id={id}
                                                name={id}
                                                type={id === "email" ? "email" : "text"}
                                                value={(formData as any)[id]}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 bg-background border ${errors[id]
                                                        ? "border-red-500"
                                                        : "border-border focus:ring-2 focus:ring-primary"
                                                    } rounded-lg transition-all`}
                                                placeholder={`Your ${id}`}
                                                required={["name", "email", "phone"].includes(id)}
                                            />
                                            {errors[id] && (
                                                <p className="text-red-500 text-sm mt-1">{errors[id]}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <label
                                        htmlFor="service"
                                        className="block text-sm font-medium text-foreground mb-2"
                                    >
                                        Service of Interest
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="">Select a service</option>
                                        {services.map((s) => (
                                            <option key={s} value={s}>
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-foreground mb-2"
                                    >
                                        Project Details *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows={5}
                                        required
                                        className={`w-full px-4 py-3 bg-background border ${errors.message
                                                ? "border-red-500"
                                                : "border-border focus:ring-2 focus:ring-primary"
                                            } rounded-lg resize-none transition-all`}
                                        placeholder="Tell us about your project requirements..."
                                    />
                                    {errors.message && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Sending Message...
                                        </>
                                    ) : (
                                        <>
                                            <FiSend className="h-5 w-5" /> Send Message
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
