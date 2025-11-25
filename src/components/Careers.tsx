"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    FiBriefcase,
    FiCalendar,
    FiMapPin,
    FiUsers,
    FiAward,
    FiTrendingUp,
} from "react-icons/fi";

interface Job {
    id: string;
    title: string;
    location: string;
    type: string;
    posted: string;
    description?: string;
}

// ✅ Job Card
const JobCard = ({ job, index }: { job: Job; index: number }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="group flex flex-col justify-between bg-gradient-card p-6 sm:p-8 rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 border border-border/20 hover:border-primary/30 w-full sm:w-[45%] lg:w-[30%] xl:w-[22%] min-h-[280px]"
            aria-labelledby={`job-title-${job.id}`}
        >
            <div>
                <h3
                    id={`job-title-${job.id}`}
                    className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors"
                >
                    {job.title}
                </h3>
                {job.description && (
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {job.description}
                    </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                        <FiMapPin className="h-4 w-4 flex-shrink-0 text-primary/80" />
                        {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                        <FiBriefcase className="h-4 w-4 flex-shrink-0 text-primary/80" />
                        {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                        <FiCalendar className="h-4 w-4 flex-shrink-0 text-primary/80" />
                        {job.posted}
                    </span>
                </div>
            </div>

            <motion.button
                onClick={() =>
                    window.open(
                        "https://docs.google.com/forms/d/e/1FAIpQLSfd7b78EP2ULFJ25D_XqHX6cmHgpYZD8cL0Jqx0aZBzO5xGyg/viewform?usp=header",
                        "_blank"
                    )
                }
                className="btn-primary bg-gradient-primary py-2 px-6 text-sm mt-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Apply for ${job.title} position`}
            >
                Apply Now
            </motion.button>
        </motion.article>
    );
};

// ✅ Careers Section
const Careers = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const jobOpenings: Job[] = [
        {
            id: "frontend-developer",
            title: "Frontend Developer",
            location: "Delhi, India",
            type: "Full-time",
            posted: "24-Sep-2025",
            description:
                "Design and develop responsive web interfaces using React, TypeScript, and modern CSS frameworks to deliver seamless user experiences.",
        },
        {
            id: "backend-developer",
            title: "Backend Developer",
            location: "Delhi, India",
            type: "Full-time",
            posted: "24-Sep-2025",
            description:
                "Build and maintain robust, scalable server-side applications and APIs using Node.js, Python, or Java to support business operations efficiently.",
        },
        {
            id: "ui-ux-designer",
            title: "UI/UX Designer",
            location: "Delhi, India",
            type: "Contract",
            posted: "25-Sep-2025",
            description:
                "Design engaging, user-centered interfaces and craft smooth user experiences for both web and mobile applications using modern design tools.",
        },
    ];

    // ✅ Structured Data (SEO Schema)
    const jobSchemas = jobOpenings.map((job) => ({
        "@context": "https://schema.org/",
        "@type": "JobPosting",
        title: job.title,
        description: job.description,
        datePosted: new Date().toISOString().split("T")[0],
        employmentType: job.type,
        hiringOrganization: {
            "@type": "Organization",
            name: "AnPrax Solutions India Pvt. Ltd.",
            sameAs: "https://anprax.com",
        },
        jobLocation: {
            "@type": "Place",
            address: {
                "@type": "PostalAddress",
                addressLocality: job.location.split(",")[0],
                addressCountry: "IN",
            },
        },
    }));

    return (
        <section
            id="careers"
            className="section-padding bg-background relative overflow-hidden"
            aria-labelledby="careers-heading"
        >
            {/* ✨ Animated Backgrounds */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.02, 0.04, 0.02],
                    }}
                    transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.03, 0.05, 0.03],
                    }}
                    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
                />
            </div>

            {/* 🧩 Main Content */}
            <div className="container-custom relative z-10">
                {/* Header */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6">
                        <FiUsers className="w-4 h-4" />
                        <span className="text-sm font-medium">Join Our Team</span>
                    </div>

                    <h2
                        id="careers-heading"
                        className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                        Join Our <span className="text-gradient">Team</span>
                    </h2>



                    <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                        Explore our current job openings and be a part of our dynamic team
                        of passionate professionals building innovative digital solutions.
                    </p>
                </motion.div>

                {/* Job Cards */}
                <div className="flex flex-wrap justify-center gap-8 mb-16">
                    {jobOpenings.map((job, index) => (
                        <JobCard key={job.id} job={job} index={index} />
                    ))}
                </div>

                {/* SEO Schema */}
                {jobSchemas.map((schema, index) => (
                    <script
                        key={index}
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                    />
                ))}

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-24 text-center relative"
                >
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-12 rounded-3xl border border-primary/20 relative overflow-hidden">
                        <div className="absolute top-4 right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
                        <div className="absolute bottom-4 left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>

                        <div className="relative z-10">
                            <div className="flex justify-center mb-6">
                                <FiAward className="h-12 w-12 text-primary" />
                            </div>

                            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                                Ready to Join Our Team?
                            </h3>

                            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                                If you're passionate about technology and innovation, we'd love
                                to hear from you. Start your journey with a team that values
                                creativity, collaboration, and excellence.
                            </p>

                            <motion.a
                                href="#contact"
                                className="btn-primary bg-gradient-primary px-8 py-4 text-lg font-medium inline-flex items-center gap-3"
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 10px 25px rgba(255, 138, 0, 0.4)",
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Get in Touch
                                <FiTrendingUp className="h-5 w-5" />
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Careers;
