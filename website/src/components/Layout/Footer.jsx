// src/components/Layout/Footer.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaGithub, 
  FaInstagram, 
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaArrowUp,
  FaHeart
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import logo from '../../assets/logo.png';

const Footer = () => {
  const [settings, setSettings] = useState({
    companyPhone: '9827399860',
    companyEmail: 'mail@riseuptech.com.np',
    companyAddress: 'Tilathi-Koiladi Rural Municipality-2, Launiya, Saptari, Nepal',
    facebook: '',
    twitter: '',
    linkedin: '',
    github: '',
    instagram: '',
    youtube: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    fetchSettings();
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchSettings = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const response = await fetch(`${apiUrl}/website/settings`);
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      
      if (data.success && data.data) {
        setSettings(prev => ({ ...prev, ...data.data }));
      }
    } catch (error) {
      console.error('❌ Error fetching settings:', error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinksConfig = [
    { key: 'facebook', icon: FaFacebook, label: 'Facebook', color: '#1877F2' },
    { key: 'twitter', icon: FaTwitter, label: 'Twitter', color: '#1DA1F2' },
    { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', color: '#0A66C2' },
    { key: 'github', icon: FaGithub, label: 'GitHub', color: '#ffffff' },
    { key: 'instagram', icon: FaInstagram, label: 'Instagram', color: '#E4405F' },
    { key: 'youtube', icon: FaYoutube, label: 'YouTube', color: '#FF0000' },
  ];

  const availableSocialLinks = socialLinksConfig
    .filter(({ key }) => {
      const url = settings[key];
      return url && url.trim() !== '' && url !== '#';
    })
    .map(({ key, icon, label, color }) => ({
      icon,
      label,
      url: settings[key],
      color,
    }));

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact', path: '/contact' },
  ];

  const legalLinks = [
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Cookies Policy', path: '/cookies' },
  ];

  if (loading) {
    return (
      <footer className="bg-[#0A0A0F] border-t border-[#00D4FF]/10">
        <div className="px-6 py-16 flex flex-col justify-center items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-[#00D4FF]/20 rounded-full"></div>
            <div className="absolute inset-0 w-12 h-12 border-4 border-[#00D4FF] border-t-transparent rounded-full animate-spin"></div>
          </div>
          <span className="text-gray-400 text-sm">Loading...</span>
        </div>
      </footer>
    );
  }

  return (
    <>
      {/* Scroll to Top Button - Mobile Optimized */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-br from-[#00D4FF] to-[#0088cc] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#00D4FF]/30 transition-all duration-300 active:scale-90 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>

      <footer className="relative bg-[#0A0A0F] border-t border-[#00D4FF]/10 overflow-hidden">
        {/* Decorative gradient orbs - subtle on mobile */}
        <div className="absolute top-0 left-1/4 w-48 h-48 bg-[#00D4FF]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top accent bar */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent"></div>

        <div className="relative px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          
          {/* ============ BRAND SECTION ============ */}
          <div className="pt-10 pb-8 text-center md:text-left md:flex md:items-center md:justify-between md:gap-6 border-b border-white/5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00D4FF]/20 rounded-xl blur-lg group-hover:bg-[#00D4FF]/40 transition-all"></div>
                <img src={logo} alt="Riseup-Tech" className="relative h-12 w-auto" />
              </div>
              <div>
                <span className="block text-white font-bold text-xl tracking-tight">Riseup-Tech</span>
                <span className="block text-[#00D4FF] text-[10px] font-medium tracking-[0.2em] uppercase">Software Company</span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-sm leading-relaxed mt-4 md:mt-0 md:max-w-sm">
              Building Digital Excellence through innovative software solutions, web development, and mobile applications.
            </p>
          </div>

          {/* ============ SOCIAL LINKS - Mobile Prominent ============ */}
          {availableSocialLinks.length > 0 && (
            <div className="py-8 border-b border-white/5">
              <p className="text-center text-gray-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                Follow Us
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {availableSocialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center text-gray-400 border border-white/10 transition-all duration-300 active:scale-90 hover:text-white hover:border-white/20"
                      aria-label={social.label}
                      style={{ '--brand-color': social.color }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = social.color;
                        e.currentTarget.style.boxShadow = `0 8px 24px ${social.color}40`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                        e.currentTarget.style.boxShadow = '';
                      }}
                    >
                      <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============ LINKS GRID - Mobile 2 Col, Desktop 4 Col ============ */}
          <div className="py-8 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            
            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-[#00D4FF] rounded-full"></span>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center text-gray-400 hover:text-[#00D4FF] transition-all text-sm"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-[#00D4FF] transition-all duration-300 mr-0 group-hover:mr-2"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-[#00D4FF] rounded-full"></span>
                Legal
              </h4>
              <ul className="space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center text-gray-400 hover:text-[#00D4FF] transition-all text-sm"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-[#00D4FF] transition-all duration-300 mr-0 group-hover:mr-2"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info - Full width on mobile */}
            <div className="col-span-2 lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-[#00D4FF] rounded-full"></span>
                Get In Touch
              </h4>
              <ul className="space-y-3">
                {/* Address */}
                <li>
                  <div className="flex items-start gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/5 hover:border-[#00D4FF]/30 transition-colors">
                    <div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-[#00D4FF] text-sm" />
                    </div>
                    <span className="text-gray-400 text-sm leading-relaxed pt-1">
                      {settings.companyAddress || 'Tilathi-Koiladi Rural Municipality-2, Launiya, Saptari, Nepal'}
                    </span>
                  </div>
                </li>
                {/* Phone */}
                <li>
                  <a
                    href={`tel:${settings.companyPhone || '9827399860'}`}
                    className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/5 hover:border-[#00D4FF]/30 hover:bg-white/[0.05] transition-all active:scale-[0.98] group"
                  >
                    <div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#00D4FF]/20 transition-colors">
                      <FaPhone className="text-[#00D4FF] text-sm" />
                    </div>
                    <span className="text-gray-400 group-hover:text-white text-sm transition-colors">
                      {settings.companyPhone || '9827399860'}
                    </span>
                  </a>
                </li>
                {/* Email */}
                <li>
                  <a
                    href={`mailto:${settings.companyEmail || 'mail@riseuptech.com.np'}`}
                    className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/5 hover:border-[#00D4FF]/30 hover:bg-white/[0.05] transition-all active:scale-[0.98] group"
                  >
                    <div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#00D4FF]/20 transition-colors">
                      <FaEnvelope className="text-[#00D4FF] text-sm" />
                    </div>
                    <span className="text-gray-400 group-hover:text-white text-sm transition-colors break-all">
                      {settings.companyEmail || 'mail@riseuptech.com.np'}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* ============ BOTTOM BAR ============ */}
          <div className="py-6 border-t border-white/5">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <p className="text-center sm:text-left text-xs text-gray-500">
                © {new Date().getFullYear()}{' '}
                <span className="text-gray-300 font-semibold">Riseup-Tech Software Company</span>
                <span className="hidden sm:inline">. All rights reserved.</span>
              </p>
              
              <p className="flex items-center gap-1.5 text-xs text-gray-500">
                Crafted with 
                <FaHeart className="text-[#00D4FF] animate-pulse" size={10} />
                in Nepal
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;