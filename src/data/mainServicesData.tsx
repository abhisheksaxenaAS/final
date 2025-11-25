import {
    FiCode,
    FiCloud,
    FiBarChart2,
    FiSliders,
    FiShield,
    FiUser,
} from "react-icons/fi";

export const mainServices = [
    {
        id: "software-development",
        title: "Software Development Services",
        icon: FiCode,
        subServices: [
            {
                title: "Web Development Services",
                description:
                    "Responsive, scalable, and high-performing web development tailored to your business.",
                features: [
                    "Responsive Design",
                    "Performance Optimization",
                    "SEO & Accessibility Ready",
                    "Custom Web Application Development",
                    "E-commerce & PWA Solutions",
                    "Secure & Scalable Architecture",
                ],
            },
            {
                title: "Custom Software Development",
                description:
                    "Tailored software solutions to meet unique business requirements.",

                features: [
                    "Requirement Analysis & Planning",
                    "Custom Architecture & Design",
                    "System Integration & Automation",
                    "Scalable & Secure Solutions",
                    "Maintenance & Ongoing Support",
                    "Performance Optimization & Testing",
                ],
            },
            {
                title: "Software Development for Startups",
                description:
                    "End-to-end software development for startups quickly and cost-effectively.",

                features: [
                    "MVP Development for Quick Launch",
                    "Scalable Architecture for Growth",
                    "Agile Development & Iterative Releases",
                    "Product Design & UX/UI Optimization",
                    "Integration with Third-Party Services",
                    "Post-Launch Support & Maintenance",
                ],
            },
            {
                title: "Cross-Platform App Development",
                description:
                    "Develop apps that run seamlessly on both iOS and Android using a single codebase.",

                features: [
                    "Single Codebase for iOS & Android",
                    "Rapid Development & Deployment",
                    "Consistent UI/UX Across Platforms",
                    "Performance Optimization & Testing",
                    "Integration with APIs & Services",
                    "Ongoing Support & Updates",
                ],
            },
            {
                title: "CRM Software Development",
                description:
                    "Custom CRM solutions for managing customer relationships efficiently.",

                features: [
                    "Contact & Lead Management",
                    "Sales Pipeline Tracking",
                    "Automated Workflow & Task Management",
                    "Analytics & Reporting Dashboards",
                    "Integration with Third-Party Tools",
                    "Customizable Modules & User Roles",
                ],
            },
        ],
    },
    {
        id: "it-outsourcing",
        title: "IT Outsourcing Services",
        icon: FiCloud,
        subServices: [
            {
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure and migration services.",

                features: [
                    "Cloud Migration & Deployment",
                    "Infrastructure as a Service (IaaS) Setup",
                    "Security Implementation & Compliance",
                    "DevOps & Continuous Integration",
                    "24/7 Monitoring & Support",
                    "Cost Optimization & Scalability",
                ],
            },
            {
                title: "AI/ML Services",
                description:
                    "Intelligent AI/ML solutions to automate tasks and gain insights.",

                features: [
                    "Predictive Analytics & Forecasting",
                    "Natural Language Processing (NLP)",
                    "Computer Vision & Image Recognition",
                    "Recommendation Systems",
                    "Model Training & Deployment",
                    "Data Cleaning, Processing & Optimization",
                ],
            },
        ],
    },
    {
        id: "software-consulting",
        title: "Software Consulting Services",
        icon: FiBarChart2,
        subServices: [
            {
                title: "Software Consulting",
                description:
                    "Professional consulting to optimize your software strategy.",

                features: [
                    "Technology & Architecture Assessment",
                    "Business Process Analysis",
                    "Software Strategy & Roadmap Planning",
                    "System Integration Consulting",
                    "Performance & Security Audits",
                    "Post-Implementation Support",
                ],
            },
            {
                title: "SEO & SEM",
                description:
                    "Boost online visibility with search engine optimization and marketing.",

                features: [
                    "Keyword Research & Analysis",
                    "On-Page SEO Optimization",
                    "Off-Page SEO & Link Building",
                    "Technical SEO Audits",
                    "Google Ads & PPC Campaigns",
                    "Performance Tracking & Analytics",
                ],
            },
            {
                title: "Digital Marketing",
                description:
                    "Full-service strategies to grow your brand and conversions.",

                features: [
                    "Social Media Marketing & Management",
                    "Content Marketing & Strategy",
                    "Email Marketing Campaigns",
                    "Search Engine Marketing (SEM)",
                    "Analytics & Performance Reporting",
                    "Paid Advertising & Retargeting",
                ],
            },
        ],
    },
    {
        id: "creative-branding",
        title: "Creative & Branding Solutions",
        icon: FiSliders,
        subServices: [
            {
                title: "Logo Designing Services",
                description:
                    "Unique, professional, and memorable logos that capture your brand's essence.",

                features: [
                    "Custom Logo Concepts",
                    "Multiple Design Variations",
                    "Scalable Vector Designs",
                    "Brand Identity Alignment",
                    "High-Resolution Exports",
                    "Revisions & Final Deliverables",
                ],
            },
            {
                title: "Pamphlet Designing Services",
                description:
                    "Creative and impactful pamphlet designs to communicate your message effectively.",

                features: [
                    "Custom Layouts & Templates",
                    "Eye-Catching Visuals",
                    "Print & Digital Ready Designs",
                    "Target Audience Focused",
                    "Brand Color & Typography Integration",
                    "Revisions & Final Files",
                ],
            },
            {
                title: "Content Writing",
                description:
                    "Engaging and SEO-friendly content to boost your online presence.",

                features: [
                    "Website Content",
                    "Blog & Article Writing",
                    "Product Descriptions",
                    "Social Media Content",
                    "SEO Optimization",
                    "Proofreading & Editing",
                ],
            },
        ],
    },
    {
        id: "erp-crm",
        title: "ERP/CRM Solutions",
        icon: FiShield,
        subServices: [
            {
                title: "Salesforce",
                description:
                    "Cloud-based CRM platform to manage sales, service, and marketing automation efficiently.",

                features: [
                    "Sales Cloud for Sales Automation",
                    "Service Cloud for Customer Support",
                    "Marketing Cloud & Campaign Management",
                    "Analytics & Reporting Dashboards",
                    "Custom App Development on Salesforce Platform",
                    "Integration with Third-Party Tools",
                ],
            },
            {
                title: "Microsoft Dynamics 365",
                description:
                    "Comprehensive ERP & CRM platform to streamline business processes and improve customer engagement.",

                features: [
                    "Sales & Customer Relationship Management",
                    "Finance & Operations Automation",
                    "Marketing & Customer Insights",
                    "Customizable Workflows & Dashboards",
                    "Integration with Microsoft Office Suite",
                    "Cloud & On-Premise Deployment Options",
                ],
            },
            {
                title: "Odoo",
                description:
                    "Open-source ERP & CRM platform providing modular solutions for all business functions.",

                features: [
                    "Sales, CRM, and Marketing Automation",
                    "Inventory & Warehouse Management",
                    "Accounting & Financial Management",
                    "Human Resources & Payroll",
                    "Customizable Modules & Apps",
                    "Integration with E-commerce & Third-Party Apps",
                ],
            },
        ],
    },
    {
        id: "rpo-services",
        title: "RPO Services",
        icon: FiUser,
        subServices: [
            {
                title: "Full Recruitment Outsourcing",
                description:
                    "End-to-end recruitment solutions to manage your hiring efficiently.",

                features: [
                    "Candidate Sourcing & Screening",
                    "Interview Scheduling & Coordination",
                    "Offer Management & Onboarding",
                    "Talent Pool Development",
                    "Recruitment Metrics & Reporting",
                    "Custom Hiring Strategies",
                ],
            },

            {
                title: "Recruitment Process Consulting",
                description:
                    "Optimizing your internal recruitment process and improving hiring efficiency.",

                features: [
                    "Process Audit & Gap Analysis",
                    "Workflow Optimization",
                    "ATS & HR Tech Integration",
                    "Employer Branding Support",
                    "Talent Market Insights & Benchmarking",
                    "Training & Support for Internal HR Teams",
                ],
            },
        ],
    },
    {
        id: "staffing-services",
        title: "Staffing Services",
        icon: FiUser,
        subServices: [


            {
                title: "Contract Staffing",
                description:
                    "Flexible staffing solutions to support your teams with skilled professionals as per project needs.",

                features: [
                    "Short-term & Long-term Staffing",
                    "Domain-specific Experts",
                    "Flexible Engagement Models",
                    "Rapid Candidate Deployment",
                    "Performance Tracking",
                    "Seamless Integration with Existing Teams",
                ],

            },
            {
                title: "Technology Staffing",
                description:
                    "Expert IT talent to strengthen your technology initiatives and ensure smooth project delivery.",
                features: [
                    "On-Demand IT Talent",
                    "Expertise in Emerging Technologies",
                    "Project-Specific Technical Teams",
                    "End-to-End Tech Hiring Support",
                    "Scalable Workforce Solutions",
                    "Thorough Technical Screening & Assessment",
                ],
            },
            {
                title: "Recruitment Process Outsourcing",
                description:
                    "Complete recruitment management to reduce hiring costs and improve talent acquisition efficiency.",
                features: [
                    "Full-Cycle Recruitment Management",
                    "Dedicated Hiring Specialists",
                    "Data-Driven Recruitment Strategies",
                    "Reduced Time-to-Hire",
                    "Cost-Effective Hiring Operations",
                    "Scalable RPO Models for All Business Sizes",
                ],
            },
            {
                title: "HR Outsourcing Solutions",
                description:
                    "End-to-end HR services to streamline people operations and enhance workforce productivity.",
                features: [
                    "Payroll Processing & Compliance",
                    "Employee Onboarding & Documentation",
                    "HR Policy Development",
                    "Performance & Attendance Management",
                    "Employee Relations & Support",
                    "HR Analytics & Reporting",
                ],
            },

        ],
    },

];
