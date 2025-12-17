import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Globe, ChevronDown, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { Language, NavItem } from '../types';
import { NAV_ITEMS, SITE_NAME, UI_STRINGS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const StupaLogo = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-brand-700">
    <path d="M12 2L15 8H9L12 2Z" fill="currentColor" />
    <path d="M7 8H17V11C17 11 17 13 12 13C7 13 7 11 7 11V8Z" fill="currentColor" />
    <path d="M5 14H19V17H5V14Z" fill="currentColor" />
    <path d="M3 18H21V22H3V18Z" fill="currentColor" />
    <path d="M12 2V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  language, 
  setLanguage, 
  activeTab, 
  setActiveTab,
  searchQuery,
  setSearchQuery
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Sticky Navbar */}
      <nav 
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              className="text-2xl font-serif font-bold text-brand-800 cursor-pointer flex items-center gap-2"
              onClick={() => setActiveTab('home')}
            >
              <div className="w-10 h-10 flex items-center justify-center bg-brand-100 rounded-full shadow-sm">
                 <StupaLogo />
              </div>
              <span className={`${isScrolled ? 'text-brand-900' : 'text-brand-900 lg:text-brand-800'} text-lg md:text-xl`}>
                {SITE_NAME[language]}
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                    activeTab === item.id 
                      ? 'text-brand-800 border-b-2 border-brand-600' 
                      : 'text-brand-600 hover:text-brand-800'
                  }`}
                >
                  {item.label[language]}
                </button>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative group">
                <input 
                  type="text"
                  placeholder={UI_STRINGS.searchPlaceholder[language]}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-1.5 rounded-full bg-brand-50/50 border border-brand-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-400 transition-all w-32 focus:w-48 text-sm"
                />
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" />
              </div>

              {/* Language Switcher */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center space-x-1 text-brand-700 hover:text-brand-900"
                >
                  <Globe size={18} />
                  <span className="text-sm font-medium uppercase">{language}</span>
                  <ChevronDown size={14} />
                </button>
                {isLangMenuOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-brand-100 py-1 overflow-hidden">
                    <button onClick={() => toggleLang(Language.ZH)} className="block w-full text-left px-4 py-2 text-sm hover:bg-brand-50 text-brand-800">繁體中文</button>
                    <button onClick={() => toggleLang(Language.EN)} className="block w-full text-left px-4 py-2 text-sm hover:bg-brand-50 text-brand-800">English</button>
                    <button onClick={() => toggleLang(Language.JP)} className="block w-full text-left px-4 py-2 text-sm hover:bg-brand-50 text-brand-800">日本語</button>
                    <button onClick={() => toggleLang(Language.FR)} className="block w-full text-left px-4 py-2 text-sm hover:bg-brand-50 text-brand-800">Français</button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="xl:hidden text-brand-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-brand-100 absolute w-full shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col p-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative w-full">
                 <input 
                  type="text"
                  placeholder={UI_STRINGS.searchPlaceholder[language]}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-brand-50 border border-brand-200 focus:outline-none focus:ring-1 focus:ring-brand-400 text-sm"
                />
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" />
              </div>

              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left font-medium py-2 ${
                    activeTab === item.id ? 'text-brand-800 pl-2 border-l-4 border-brand-600' : 'text-brand-600'
                  }`}
                >
                  {item.label[language]}
                </button>
              ))}

              <div className="border-t border-brand-100 pt-4 flex justify-between px-2">
                 <span className="text-sm text-brand-500 font-medium">Language</span>
                 <div className="flex space-x-3">
                    <button onClick={() => toggleLang(Language.ZH)} className={`text-sm ${language === Language.ZH ? 'font-bold text-brand-800' : 'text-brand-500'}`}>ZH</button>
                    <button onClick={() => toggleLang(Language.EN)} className={`text-sm ${language === Language.EN ? 'font-bold text-brand-800' : 'text-brand-500'}`}>EN</button>
                    <button onClick={() => toggleLang(Language.JP)} className={`text-sm ${language === Language.JP ? 'font-bold text-brand-800' : 'text-brand-500'}`}>JP</button>
                     <button onClick={() => toggleLang(Language.FR)} className={`text-sm ${language === Language.FR ? 'font-bold text-brand-800' : 'text-brand-500'}`}>FR</button>
                 </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-900 text-brand-200 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <StupaLogo />
                <h3 className="text-xl font-serif font-bold text-brand-100">{SITE_NAME[language]}</h3>
              </div>
              <p className="text-sm text-brand-300 leading-relaxed max-w-xs">
                {language === Language.ZH && '依律而行・清淨修學・僧俗共修・福慧雙修'}
                {language === Language.EN && 'Practice according to precepts, pure cultivation, Sangha and Laity together, cultivating both merit and wisdom.'}
                {language === Language.JP && '律に従って行い、清浄に修学し、僧俗共に修行し、福慧を共に修める。'}
                {language === Language.FR && 'Pratiquer selon les préceptes, pure cultivation, Sangha et laïcs ensemble.'}
              </p>
            </div>

            {/* Links */}
            <div className="md:col-span-1">
              <h4 className="text-lg font-medium text-brand-100 mb-4">
                 {language === Language.ZH ? '快速連結' : language === Language.EN ? 'Quick Links' : language === Language.JP ? 'リンク' : 'Liens rapides'}
              </h4>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {NAV_ITEMS.slice(0, 5).map(item => (
                   <li key={item.id}>
                     <button onClick={() => setActiveTab(item.id)} className="hover:text-white transition-colors text-left">
                       {item.label[language]}
                     </button>
                   </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-1">
               <h4 className="text-lg font-medium text-brand-100 mb-4">
                 {UI_STRINGS.contactUs[language]}
               </h4>
               <div className="space-y-2 text-sm text-brand-300">
                 <p>555 南投縣魚池鄉共和村長興巷48號</p>
                 <p>Tel: 049-2896919</p>
                 <p>Email: info@nanlin.org</p>
                 <p>Line ID: @nanlin_official</p>
               </div>
               <div className="flex space-x-4 mt-6">
                 <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors text-white" aria-label="Facebook">
                   <Facebook size={18} />
                 </a>
                 <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors text-white" aria-label="Instagram">
                   <Instagram size={18} />
                 </a>
                 <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors text-white" aria-label="Line">
                   <MessageCircle size={18} />
                 </a>
                 <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors text-white" aria-label="Twitter">
                   <Twitter size={18} />
                 </a>
               </div>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-1">
               <h4 className="text-lg font-medium text-brand-100 mb-4">
                 {UI_STRINGS.newsletterTitle[language]}
               </h4>
               <p className="text-xs text-brand-300 mb-4">
                 {UI_STRINGS.newsletterDesc[language]}
               </p>
               <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
                 <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="px-4 py-2 rounded bg-brand-800 border border-brand-700 text-brand-100 placeholder-brand-500 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
                 />
                 <button className="bg-brand-600 text-white text-sm font-bold py-2 rounded hover:bg-brand-500 transition-colors">
                    {language === Language.ZH ? '訂閱' : 'Subscribe'}
                 </button>
               </form>
            </div>
          </div>
          <div className="border-t border-brand-800 mt-12 pt-8 text-center text-xs text-brand-400">
            &copy; 2025 Daksinavana Buddhist Samgha Ashram. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;