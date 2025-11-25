"use client";

import { motion } from "framer-motion";
import { FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

const teamMembers = [
    {
        name: "Rajesh Malhotra",
        role: "Founder",
        experience: "25+ years of experience in IT & business leadership",
        bio: "Visionary entrepreneur with a passion for technology and innovation, driving the company's mission to deliver cutting-edge digital solutions.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },
    {
        name: "Ansh Malhotra",
        role: "COO",
        experience: "10+ years in operations & process optimization",
        bio: "Operations expert dedicated to optimizing processes and enhancing team performance to achieve business goals efficiently.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },
    {
        name: "Shiva Bhardwaj",
        role: "DELIVERY HEAD",
        experience: "10+ years in operations & process optimization",
        bio: "Operations expert dedicated to optimizing processes and enhancing team performance to achieve business goals efficiently.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },
    {
        name: "Prerna Malhotra",
        role: "CO-FOUNDER",
        experience: "10+ years in operations & process optimization",
        bio: "Operations expert dedicated to optimizing processes and enhancing team performance to achieve business goals efficiently.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },
    {
        name: "Tanya Malhotra",
        role: "MANAGER",
        experience: "10+ years in operations & process optimization",
        bio: "Operations expert dedicated to optimizing processes and enhancing team performance to achieve business goals efficiently.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },
    {
        name: "Aman Khatri",
        role: "MANAGER",
        experience: "10+ years in operations & process optimization",
        bio: "Operations expert dedicated to optimizing processes and enhancing team performance to achieve business goals efficiently.",
        image: "",
        contact:
        {
            email: "",
            phone: "",
            linkedin: ""
        },
    },

];

const Team = () => {
    return (
        <section id="team" className="section-padding bg-background relative overflow-hidden">
            <div className="container-custom relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6">
                        <span className="text-sm font-medium">Our Team</span>
                    </div>

                    <h2
                        id="teams"
                        className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                        Meet Our <span className="text-gradient">Expert Team</span>
                    </h2>



                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-6">
                        Our leadership team brings decades of combined experience in technology, business strategy, and
                        digital innovation to deliver exceptional results for our clients.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="flex flex-wrap justify-center gap-8 mb-16">
                    {teamMembers.map((member, i) => (
                        <motion.article
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.1 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.35)",
                            }}
                            className="
                relative flex flex-col
                bg-gradient-to-br from-background/70 to-background/40
                backdrop-blur-md rounded-3xl border border-border/30 
                hover:border-primary/40 transition-all duration-300 
                p-8 shadow-lg hover:shadow-xl hover:shadow-primary/10
                w-full max-w-[380px]
              "
                        >
                            {/* Glow */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Photo */}
                            <motion.div
                                className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg mx-auto mb-6"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 200 }}
                            >
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                            </motion.div>

                            {/* Name */}
                            <h3 className="text-2xl font-semibold text-center text-foreground mb-1">
                                {member.name}
                            </h3>

                            {/* Role */}
                            <p className="text-primary font-medium text-center mb-4">
                                {member.role}
                            </p>

                            {/* Experience */}
                            <p className="text-muted-foreground text-sm text-center mb-3">
                                ⭐ {member.experience}
                            </p>

                            {/* Bio */}
                            <p className="text-muted-foreground text-center mb-6 leading-relaxed">
                                {member.bio}
                            </p>

                            {/* Contact */}
                            {/* <div className="flex flex-col gap-3 mt-auto text-sm">
                                <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition">
                                    <FiMail className="w-5 h-5" />
                                    <span>{member.contact.email}</span>
                                </div>

                                <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition">
                                    <FiPhone className="w-5 h-5" />
                                    <span>{member.contact.phone}</span>
                                </div>
                            </div> */}

                            {/* Social Icons */}
                            {/* <div className="flex gap-4 justify-center mt-6">
                                <a
                                    href={member.contact.linkedin}
                                    target="_blank"
                                    className="p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                                >
                                    <FiLinkedin className="w-6 h-6" />
                                </a>
                            </div> */}
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
