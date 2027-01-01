// src/pages/Ramanand.jsx
import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaGlobe,
  FaCode,
  FaRocket,
  FaUsers,
  FaLightbulb,
  FaGraduationCap,
  FaBriefcase,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
  FaQuoteLeft,
  FaLaptopCode,
  FaMobileAlt,
  FaBrain,
  FaShieldAlt,
  FaBookOpen,
  FaHandshake,
  FaBirthdayCake,
} from 'react-icons/fa';
import { HiOutlineSparkles, HiOutlineTrendingUp } from 'react-icons/hi';
import { motion } from 'framer-motion';

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const fadeUpDelayed = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15, ease: 'easeOut' },
  },
};

/* ============================================================
   SEO CONSTANTS
   ============================================================ */
const SITE_URL = 'https://ramanandmandal.com.np';
const PAGE_URL = `${SITE_URL}/ramanand`;
const PROFILE_IMAGE = `${SITE_URL}/ramanand.png`;

const META_TITLE =
  'Ramanand Mandal — Youngest CEO in Nepal | CEO of Riseup-Tech | Nepali Tech Entrepreneur';

const META_DESCRIPTION =
  'Ramanand Mandal (born April 18, 2006) is a Nepal-based technology entrepreneur, software developer, and one of the youngest CEOs in Nepal — founder and CEO of Riseup-Tech, building Nepal-first digital platforms including Nexora, Riseup SMS, and Nexon AI.';

const META_KEYWORDS = [
  'Ramanand Mandal',
  'Ramanand Mandal CEO',
  'Ramanand Mandal Riseup-Tech',
  'youngest CEO in Nepal',
  'youngest CEO Nepal',
  'youngest tech CEO Nepal',
  'Nepal youngest CEO',
  'Nepali tech entrepreneur',
  'Riseup-Tech CEO',
  'Riseup-Tech Nepal',
  'Nexora Nepal',
  'Riseup SMS',
  'Nexon AI',
  'software developer Nepal',
  'Nepal tech founder',
  'Ramanand Mandal date of birth',
  'Ramanand Mandal biography',
  'ramanand00 github',
].join(', ');

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateCreated: '2025-01-01T00:00:00+05:45',
  dateModified: '2026-01-01T00:00:00+05:45',
  mainEntity: {
    '@type': 'Person',
    name: 'Ramanand Mandal',
    alternateName: ['ramanand00', 'Ramanand Mandal CEO', 'Youngest CEO in Nepal'],
    description:
      'Ramanand Mandal is a Nepal-based technology entrepreneur, software developer, and one of the youngest CEOs in Nepal — founder and CEO of Riseup-Tech Software Company. Born on April 18, 2006, he is building Nepal-first digital platforms including Nexora, Riseup SMS, and Nexon AI.',
    image: PROFILE_IMAGE,
    url: SITE_URL,
    birthDate: '2006-04-18',
    gender: 'Male',
    nationality: { '@type': 'Country', name: 'Nepal' },
    sameAs: [
      'https://github.com/ramanand00',
      'https://www.linkedin.com/in/ramanand-mandal-24a124324',
      'https://www.facebook.com/ramanand.mandal.np',
      'https://np.linkedin.com/company/riseup-tech-2025',
      SITE_URL,
    ],
    jobTitle: ['CEO', 'Founder', 'Software Developer', 'Technology Entrepreneur'],
    worksFor: {
      '@type': 'Organization',
      name: 'Riseup-Tech',
      url: SITE_URL,
      slogan: 'You Grow. We Manage.',
      foundingDate: '2025',
      founder: { '@type': 'Person', name: 'Ramanand Mandal' },
    },
    knowsAbout: [
      'Full-stack Development',
      'React.js',
      'Node.js',
      'React Native',
      'AI Applications',
      'SaaS',
      'Cloud Architecture',
      'Nepal Technology Ecosystem',
      'Startup Leadership',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NP',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Academia College',
    },
  },
};

/* ============================================================
   PROFILE DATA
   ============================================================ */
const profileInfo = [
  { label: 'Full Name', value: 'Ramanand Mandal', icon: FaBriefcase },
  { label: 'Designation', value: 'CEO, Riseup-Tech', icon: FaRocket },
  { label: 'Date of Birth', value: 'April 18, 2006', icon: FaBirthdayCake },
  { label: 'Country', value: 'Nepal', icon: FaMapMarkerAlt },
  { label: 'Role', value: 'Entrepreneur & Developer', icon: FaCode },
  { label: 'Education', value: 'BSc CSIT — Academia International College', icon: FaGraduationCap },
  { label: 'Focus', value: 'Full-stack, AI & Platforms', icon: FaBrain },
];

const skillGroups = [
  {
    title: 'Frontend',
    icon: FaLaptopCode,
    color: '#00D4FF',
    skills: [ 'React.js', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: FaCode,
    color: '#22C55E',
    skills: ['Node.js', 'Express.js', 'PHP', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Mobile',
    icon: FaMobileAlt,
    color: '#A855F7',
    skills: ['React Native', 'Expo', 'Android', 'iOS'],
  },
  {
    title: 'Exploration',
    icon: FaBrain,
    color: '#F59E0B',
    skills: ['Artificial Intelligence', 'Automation', 'UI/UX', 'SaaS', 'Cloud'],
  },
];

const companyServices = [
  'Website & Web App Development',
  'Android & iOS Applications',
  'Custom Software Development',
  'School & Office Management Systems',
  'E-commerce Platforms',
  'AI-Powered Applications & Automation',
  'Graphic Design & Digital Marketing',
  'IT Consulting & Technology Support',
  'Subscription-based SaaS Products',
];

const projects = [
  {
    name: 'Nexora',
    tag: 'Flagship Ecosystem',
    icon: HiOutlineSparkles,
    color: '#00D4FF',
    description:
      'A Nepal-first digital ecosystem uniting social networking, jobs, learning, business tools, marketplace and community — designed to create opportunities for Nepali youth.',
    divisions: ['Social', 'Work', 'Learn', 'Business', 'Marketplace', 'Tools', 'Community'],
  },
  {
    name: 'Riseup-Tech SMS',
    tag: 'SaaS Product',
    icon: FaBookOpen,
    color: '#22C55E',
    description:
      'A subscription-based School Management System built for schools, offices and organizations — with tiered plans from Basic to Enterprise.',
    divisions: ['Schools', 'Offices', 'Multi-tier Pricing', 'Cloudinary', 'MongoDB'],
  },
  {
    name: 'Riseup Identity',
    tag: 'Core Infrastructure',
    icon: FaShieldAlt,
    color: '#A855F7',
    description:
      'Unified authentication system powering the entire Riseup ecosystem — one identity for Store, Payments, Cloud, AI and Browser.',
    divisions: ['SSO', 'Developer Console', 'Ecosystem Foundation'],
  },
  {
    name: 'Nexon AI',
    tag: 'AI Desktop App',
    icon: FaBrain,
    color: '#F59E0B',
    description:
      'An AI-powered desktop application built with Tauri and OpenRouter — bringing intelligent assistance to the desktop.',
    divisions: ['Tauri', 'OpenRouter', 'Desktop'],
  },
];

const visionThemes = [
  { title: 'Employment Generation', desc: 'Create real technology jobs for Nepali youth.', icon: FaUsers },
  { title: 'Digital Independence', desc: 'Build Nepal-first platforms instead of relying on foreign apps.', icon: FaGlobe },
  { title: 'Education & Skills', desc: 'Give students practical skills and work opportunities.', icon: FaGraduationCap },
  { title: 'Business Empowerment', desc: 'Help small and large businesses go digital.', icon: FaBriefcase },
  { title: 'Technology Innovation', desc: 'Develop products with global potential.', icon: FaLightbulb },
];

const journeyTraits = [
  'Thinks about the complete business model before writing code.',
  'Asks about legal documents, registration, and policies.',
  'Prefers professional documentation over informal arrangements.',
  'Wants to understand how things work rather than copy code.',
  'Revisits decisions to improve product architecture.',
  'Balances BSc CSIT studies with running a company.',
];

const timeline = [
  { year: 'Foundation', title: 'BSc CSIT Student', desc: 'Starts building practical software skills alongside studies at Academia College.' },
  { year: 'Growth', title: 'Software Developer', desc: 'Masters full-stack development — React, Node.js, MongoDB, React Native.' },
  { year: 'Launch', title: 'CEO of Riseup-Tech', desc: 'Founds a software company with the slogan "You Grow. We Manage."' },
  { year: 'Vision', title: 'Nexora Ecosystem', desc: 'Begins building Nepal-first platforms for jobs, learning, business and community.' },
  { year: 'Future', title: 'National & Global', desc: 'Aims to establish Riseup-Tech as a nationally recognized, globally capable company.' },
];

const onlineProfiles = [
  {
    name: 'GitHub',
    handle: '@ramanand00',
    desc: 'Developer profile, repositories & technical interests',
    icon: FaGithub,
    url: 'https://github.com/ramanand00',
    color: '#ffffff',
  },
  {
    name: 'LinkedIn',
    handle: 'Ramanand Mandal',
    desc: 'Personal professional profile & career updates',
    icon: FaLinkedin,
    url: 'https://www.linkedin.com/in/ramanand-mandal-24a124324',
    color: '#0A66C2',
  },
  {
    name: 'Facebook',
    handle: 'ramanand.mandal.np',
    desc: 'Personal Facebook profile',
    icon: FaFacebook,
    url: 'https://www.facebook.com/ramanand.mandal.np',
    color: '#1877F2',
  },
  {
    name: 'Company LinkedIn',
    handle: 'Riseup-Tech',
    desc: 'Company profile & business updates',
    icon: FaLinkedin,
    url: 'https://np.linkedin.com/company/riseup-tech-2025',
    color: '#0A66C2',
  },
  {
    name: 'Website',
    handle: 'ramanandmandal.com.np',
    desc: 'Official company website',
    icon: FaGlobe,
    url: SITE_URL,
    color: '#00D4FF',
  },
];

/* ============================================================
   COMPONENT
   ============================================================ */
const Ramanand = () => {
  const [activeSkill, setActiveSkill] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* ================= SEO META ================= */}
      <Helmet>
        <title>{META_TITLE}</title>
        <meta name="description" content={META_DESCRIPTION} />
        <meta name="author" content="Ramanand Mandal" />
        <meta name="keywords" content={META_KEYWORDS} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#0A0A0F" />
        <link rel="canonical" href={PAGE_URL} />

        {/* Open Graph */}
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={META_TITLE} />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={PROFILE_IMAGE} />
        <meta property="og:image:alt" content="Ramanand Mandal — CEO of Riseup-Tech" />
        <meta property="og:site_name" content="Ramanand Mandal — Riseup-Tech" />
        <meta property="og:locale" content="en_US" />
        <meta property="profile:first_name" content="Ramanand" />
        <meta property="profile:last_name" content="Mandal" />
        <meta property="profile:username" content="ramanand00" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={META_TITLE} />
        <meta name="twitter:description" content={META_DESCRIPTION} />
        <meta name="twitter:image" content={PROFILE_IMAGE} />
        <meta name="twitter:image:alt" content="Ramanand Mandal — CEO of Riseup-Tech" />

        {/* JSON-LD: ProfilePage + Person */}
        <script type="application/ld+json">
          {JSON.stringify(STRUCTURED_DATA)}
        </script>
      </Helmet>

      <div className="bg-[#0A0A0F] text-white overflow-hidden">
        {/* ================= HERO ================= */}
        <section
          ref={heroRef}
          className="relative min-h-[85vh] flex items-center justify-center px-5 sm:px-6 lg:px-8 pt-24 pb-16"
        >
          {/* Background glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-[#00D4FF]/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,212,255,0.05),_transparent_60%)]"></div>
          </div>

          <div className="relative max-w-6xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Text */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-center lg:text-left order-2 lg:order-1"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase mb-5">
                  <HiOutlineSparkles className="text-sm" />
                  CEO Profile
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                  Ramanand{' '}
                  <span className="bg-gradient-to-r from-[#00D4FF] to-purple-400 bg-clip-text text-transparent">
                    Mandal
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-gray-300 font-medium mb-3">
                  Entrepreneur · Software Developer · Technology Leader
                </p>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                  Building Nepal-first digital platforms through{' '}
                  <span className="text-white font-semibold">Riseup-Tech Software Company</span> — creating
                  opportunities through technology, innovation and a vision for measurable impact. Born on
                  April 18, 2006, he is one of the youngest CEOs in Nepal.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00D4FF] text-[#0A0A0F] font-semibold rounded-xl hover:bg-[#00D4FF]/90 active:scale-95 transition-all shadow-lg shadow-[#00D4FF]/25"
                  >
                    Explore Biography
                    <FaArrowRight className="text-sm" />
                  </a>
                  <a
                    href="https://github.com/ramanand00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/10 active:scale-95 transition-all"
                  >
                    <FaGithub className="text-lg" />
                    View GitHub
                  </a>
                </div>

                {/* Social row */}
                <div className="flex gap-3 justify-center lg:justify-start mt-6">
                  <a
                    href="https://github.com/ramanand00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#333] hover:border-white/20 transition-all"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ramanand-mandal-24a124324"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0A66C2] hover:border-white/20 transition-all"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="https://www.facebook.com/ramanand.mandal.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1877F2] hover:border-white/20 transition-all"
                    aria-label="Facebook"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href={SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#00D4FF] hover:border-white/20 transition-all"
                    aria-label="Website"
                  >
                    <FaGlobe />
                  </a>
                </div>
              </motion.div>

              {/* Avatar card */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpDelayed}
                className="order-1 lg:order-2 flex justify-center"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#00D4FF] to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-[#14141f] to-[#0A0A0F] border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(0,212,255,0.15),_transparent_50%)]"></div>
                    <img
                      src="/ramanand.png"
                      alt="Ramanand Mandal — CEO of Riseup-Tech"
                      className="w-full h-full object-cover relative"
                      loading="eager"
                      fetchpriority="high"
                    />
                  </div>
                  {/* Floating badges */}
                  <div className="absolute -top-3 -right-3 px-3 py-1.5 bg-[#0A0A0F] border border-[#00D4FF]/30 rounded-full text-xs font-semibold text-[#00D4FF] shadow-lg">
                    🇳🇵 Nepal
                  </div>
                  <div className="absolute -bottom-3 -left-3 px-3 py-1.5 bg-[#0A0A0F] border border-purple-500/30 rounded-full text-xs font-semibold text-purple-400 shadow-lg">
                    Building Nexora
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                About <span className="text-[#00D4FF]">Ramanand</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                A technology entrepreneur turning ideas into working businesses.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-5 gap-8 items-start">
              {/* Quote + narrative */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="lg:col-span-3 space-y-6"
              >
                <div className="relative p-6 sm:p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-2xl">
                  <FaQuoteLeft className="text-[#00D4FF]/30 text-3xl mb-3" />
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    Ramanand Mandal is a Nepal-based technology entrepreneur, software developer and CEO of
                    Riseup-Tech Software Company. Born on April 18, 2006, he becomes the CEO of Riseup-Tech Software Company at a young
                    age and became one of Nepal&apos;s youngest technology company CEOs — a sharp-minded
                    builder passionate about turning ideas into complete, working systems. He is driven by
                    building scalable software products, developing innovative digital solutions and creating
                    opportunities through technology. His vision focuses on establishing a strong Nepali
                    technology ecosystem that connects employment, education, businesses, social networking
                    and digital services.
                  </p>
                </div>

                <div className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <FaCode className="text-[#00D4FF]" />
                    Professional Identity
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    He is an entrepreneur and software engineer passionate about transforming innovative ideas into impactful 
                    technology products and successful businesses. With a strong focus on software development, he specializes 
                    in building modern websites, scalable digital solutions, and user-friendly applications. As a full-stack developer, 
                    he combines technical expertise with entrepreneurial vision to create meaningful digital experiences, develop 
                    innovative products, and turn ideas into practical solutions that make a difference.
                  </p>
                </div>

                <div className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <FaRocket className="text-purple-400" />
                    Riseup-Tech Software Company
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    Riseup-Tech is a Nepal-based software and technology company where Ramanand serves as CEO.
                   
                  </p>
                  <p className="text-[#00D4FF] font-bold text-lg italic">"You Grow. We Manage."</p>
                 
                </div>
              </motion.div>

              {/* Info table */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={1}
                className="lg:col-span-2"
              >
                <div className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <HiOutlineTrendingUp className="text-[#00D4FF]" />
                    Quick Profile
                  </h3>
                  <ul className="space-y-3">
                    {profileInfo.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={i}
                          className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/5 hover:border-[#00D4FF]/30 transition-colors"
                        >
                          <div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="text-[#00D4FF] text-sm" />
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                              {item.label}
                            </p>
                            <p className="text-white text-sm">{item.value}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Technical <span className="text-[#00D4FF]">Skills</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                A full-stack developer's toolkit — from frontend interfaces to backend architecture and AI.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {skillGroups.map((group, i) => {
                const Icon = group.icon;
                return (
                  <motion.div
                    key={group.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    onMouseEnter={() => setActiveSkill(i)}
                    className={`p-6 rounded-2xl border bg-white/[0.03] transition-all duration-300 cursor-default ${
                      activeSkill === i
                        ? 'border-[#00D4FF]/40 shadow-lg shadow-[#00D4FF]/10'
                        : 'border-white/10'
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${group.color}15` }}
                    >
                      <Icon className="text-xl" style={{ color: group.color }} />
                    </div>
                    <h3 className="text-white font-semibold mb-3">{group.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= COMPANY SERVICES ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  What <span className="text-[#00D4FF]">Riseup-Tech</span> Does
                </h2>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                  As CEO, Ramanand leads a company whose business direction spans development, design,
                  consulting and subscription software — serving clients while building owned products.
                </p>
                <div className="flex items-center gap-3 p-4 bg-white/[0.03] border border-white/10 rounded-xl">
                  <FaHandshake className="text-2xl text-[#00D4FF] flex-shrink-0" />
                  <p className="text-sm text-gray-300">
                    <span className="text-white font-semibold">Slogan:</span> "You Grow. We Manage."
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={1}
                className="grid sm:grid-cols-2 gap-3"
              >
                {companyServices.map((service, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3.5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#00D4FF]/30 transition-colors"
                  >
                    <FaCheckCircle className="text-[#00D4FF] text-sm mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm leading-snug">{service}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Major <span className="text-[#00D4FF]">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                Building owned products and client solutions — not just services.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-5">
              {projects.map((project, i) => {
                const Icon = project.icon;
                return (
                  <motion.div
                    key={project.name}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className="group relative p-6 bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-2xl hover:border-[#00D4FF]/40 transition-all duration-300 overflow-hidden"
                  >
                    <div
                      className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"
                      style={{ backgroundColor: project.color }}
                    ></div>
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${project.color}15` }}
                        >
                          <Icon className="text-xl" style={{ color: project.color }} />
                        </div>
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${project.color}15`,
                            color: project.color,
                          }}
                        >
                          {project.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.divisions.map((d) => (
                          <span
                            key={d}
                            className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[11px] text-gray-400"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Nexora vision note */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-8 p-6 bg-gradient-to-r from-[#00D4FF]/10 via-purple-500/10 to-transparent border border-[#00D4FF]/20 rounded-2xl"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00D4FF]/15 flex items-center justify-center flex-shrink-0">
                  <FaUsers className="text-[#00D4FF] text-xl" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Nexora Employment Vision</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    One of his strongest stated ambitions is to create employment opportunities for more than{' '}
                    <span className="text-[#00D4FF] font-semibold">100,000 Nepali people</span> and help young
                    Nepalis find opportunities within Nepal instead of going abroad.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= VISION ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Leadership <span className="text-[#00D4FF]">Vision</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                Five themes that define his approach to building technology for Nepal.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visionThemes.map((theme, i) => {
                const Icon = theme.icon;
                return (
                  <motion.div
                    key={theme.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#00D4FF]/40 hover:bg-white/[0.05] transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#00D4FF]/10 flex items-center justify-center mb-4 group-hover:bg-[#00D4FF]/20 transition-colors">
                      <Icon className="text-[#00D4FF] text-xl" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{theme.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{theme.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= TIMELINE ================= */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                The <span className="text-[#00D4FF]">Journey</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                From student to CEO — a path built on products, not just promises.
              </p>
            </motion.div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D4FF] via-purple-500 to-transparent sm:-translate-x-1/2"></div>

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className={`relative pl-12 sm:pl-0 sm:w-1/2 ${
                      i % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'
                    }`}
                  >
                    {/* Dot */}
                    <div
                      className={`absolute left-4 sm:left-auto top-2 w-3 h-3 rounded-full bg-[#00D4FF] ring-4 ring-[#00D4FF]/20 -translate-x-1/2 sm:translate-x-0 ${
                        i % 2 === 0 ? 'sm:-right-1.5' : 'sm:-left-1.5'
                      }`}
                    ></div>
                    <div className="p-5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#00D4FF]/30 transition-colors">
                      <span className="text-[#00D4FF] text-xs font-bold uppercase tracking-wider">
                        {item.year}
                      </span>
                      <h3 className="text-white font-semibold mt-1 mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WORKING STYLE ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Entrepreneurial <span className="text-[#00D4FF]">Working Style</span>
                </h2>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                  A pattern of thinking that shows up again and again — the business model comes first, the
                  code follows. Professional documentation over informal arrangements. He is known for a
                  relentless, almost obsessive drive to understand how things work and to turn ideas into
                  working businesses.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={1}
                className="space-y-3"
              >
                {journeyTraits.map((trait, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#00D4FF]/30 transition-colors"
                  >
                    <FaCheckCircle className="text-[#00D4FF] text-sm mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm leading-relaxed">{trait}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= ONLINE PRESENCE ================= */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-center mb-10"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Online <span className="text-[#00D4FF]">Presence</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                Publicly discoverable professional profiles.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {onlineProfiles.map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                    className="group p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#00D4FF]/40 hover:bg-white/[0.05] transition-all text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="text-2xl" style={{ color: link.color }} />
                    </div>
                    <h3 className="text-white font-semibold mb-1">{link.name}</h3>
                    <p className="text-[#00D4FF] text-xs font-mono mb-2">{link.handle}</p>
                    <p className="text-gray-500 text-xs leading-relaxed">{link.desc}</p>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative p-8 sm:p-12 bg-gradient-to-br from-[#00D4FF]/15 via-purple-500/10 to-transparent border border-[#00D4FF]/30 rounded-3xl text-center overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D4FF]/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative">
                <FaRocket className="text-4xl text-[#00D4FF] mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                  Let's Build Something Meaningful
                </h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-6">
                  Whether you're a business looking for software, a student seeking skills, or a partner with
                  a vision — the door is open.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00D4FF] text-[#0A0A0F] font-semibold rounded-xl hover:bg-[#00D4FF]/90 active:scale-95 transition-all shadow-lg shadow-[#00D4FF]/25"
                  >
                    Get In Touch
                    <FaArrowRight className="text-sm" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/10 active:scale-95 transition-all"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Ramanand;