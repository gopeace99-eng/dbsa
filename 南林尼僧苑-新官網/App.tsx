import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ContentGrid from './components/ContentGrid';
import Assistant from './components/Assistant';
import { Language, ContentType } from './types';
import { MOCK_CONTENT, UI_STRINGS, NAV_ITEMS, SUB_CATEGORIES } from './constants';
import { Mail, Phone, MapPin, ArrowRight, Book, Heart, Users, Calendar, Car, Clock, Gift } from 'lucide-react';

function App() {
  const [language, setLanguage] = useState<Language>(Language.ZH);
  const [activeTab, setActiveTab] = useState('home'); 
  const [activeSubTab, setActiveSubTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Reset sub-tab when main tab changes
  useEffect(() => {
    setActiveSubTab('all');
  }, [activeTab]);

  // Helper to get content by tag or type based on the active tab
  const filteredContent = useMemo(() => {
    let content = MOCK_CONTENT;
    let queryLower = searchQuery.toLowerCase().trim();

    if (queryLower) {
      content = content.filter(item => 
        item.title[language].toLowerCase().includes(queryLower) ||
        item.description[language].toLowerCase().includes(queryLower) ||
        item.tags.some(tag => tag.toLowerCase().includes(queryLower))
      );
    } else {
      // First filter by Main Category
      switch (activeTab) {
        case 'news':
          content = content.filter(i => i.tags.includes('news'));
          break;
        case 'about':
          content = content.filter(i => i.tags.includes('about'));
          break;
        case 'precepts':
          content = content.filter(i => i.tags.includes('precepts'));
          break;
        case 'stupa':
          content = content.filter(i => i.tags.includes('stupa'));
          break;
        // 'institute' removed from top-level tabs, content is now under 'about'
        case 'master':
          content = content.filter(i => i.tags.includes('master'));
          break;
        case 'volunteers':
          content = content.filter(i => i.tags.includes('volunteers'));
          break;
        case 'teachings':
          content = content.filter(i => i.tags.includes('teachings'));
          break;
        case 'links':
          content = content.filter(i => i.tags.includes('links'));
          break;
        case 'contact':
          content = []; 
          break;
        case 'home':
        default:
          // Just show top 6 items as featured, prioritizing 'event' tag for upcoming events
          content = content.filter(i => i.tags.includes('event') || i.tags.includes('news')).slice(0, 6); 
          break;
      }

      // Then filter by Sub Category if not 'all'
      if (activeSubTab !== 'all') {
        content = content.filter(i => {
             return i.tags.includes(activeSubTab);
        });
      }
    }

    return content;
  }, [activeTab, activeSubTab, searchQuery, language]);

  const getSlogan = () => {
    switch (activeTab) {
      case 'news': return UI_STRINGS.sloganNews[language];
      case 'about': return UI_STRINGS.sloganAbout[language];
      case 'precepts': return UI_STRINGS.sloganPrecepts[language];
      case 'stupa': return UI_STRINGS.sloganStupa[language];
      case 'institute': return UI_STRINGS.sloganInstitute[language];
      case 'master': return UI_STRINGS.sloganMaster[language];
      case 'volunteers': return UI_STRINGS.sloganVolunteers[language];
      case 'teachings': return UI_STRINGS.sloganTeachings[language];
      case 'links': return UI_STRINGS.sloganLinks[language];
      case 'contact': return UI_STRINGS.sloganContact[language];
      default: return '';
    }
  };

  const currentSubCategories = (SUB_CATEGORIES as any)[activeTab];

  return (
    <Layout 
      language={language} 
      setLanguage={setLanguage}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
    >
      {/* Home View */}
      {activeTab === 'home' && !searchQuery && (
        <>
          <Hero language={language} />
          
          {/* Latest News / Ticker */}
          <div className="bg-brand-800 text-white py-4 overflow-hidden shadow-inner">
             <div className="container mx-auto px-4 flex items-center">
                <span className="font-bold bg-brand-600 px-3 py-1 text-xs rounded mr-4 shrink-0 tracking-wider">LATEST</span>
                <div className="text-sm font-light tracking-wide whitespace-nowrap animate-marquee">
                   {language === Language.ZH ? '2025.02.05 - 齋天法會 | 2025.08.10 - 蒙山法會 | 2025.10.15 - 功德衣法會 | 2026.01.29 - 新年開塔' : 
                    '2025.02.05 - Zhitian Ceremony | 2025.08.10 - Mengshan Ceremony | 2025.10.15 - Merit Robe Ceremony | 2026.01.29 - New Year Stupa Opening'}
                </div>
             </div>
          </div>

          {/* Home Main Entrances */}
          <div className="container mx-auto px-4 py-16 -mt-10 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* About Card */}
                <div 
                    onClick={() => setActiveTab('about')}
                    className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-brand-600 hover:-translate-y-2 transition-transform cursor-pointer group"
                >
                    <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-700 group-hover:bg-brand-700 group-hover:text-white transition-colors">
                        <Users size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-brand-900 mb-2">{UI_STRINGS.navCardAbout[language]}</h3>
                    <p className="text-brand-500 text-sm mb-4">
                        {language === Language.ZH ? '了解南林的緣起、法脈傳承與道場精神。' : 'Learn about Nanlin\'s origins, lineage, and spirit.'}
                    </p>
                    <div className="text-brand-600 font-medium text-sm flex items-center">
                        {UI_STRINGS.readMore[language]} <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>

                {/* Resources Card (Institute) - Now Redirects to About -> Institute */}
                <div 
                    onClick={() => { setActiveTab('about'); setActiveSubTab('institute'); }}
                    className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-brand-500 hover:-translate-y-2 transition-transform cursor-pointer group"
                >
                    <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                        <Book size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-brand-900 mb-2">{UI_STRINGS.navCardResources[language]}</h3>
                    <p className="text-brand-500 text-sm mb-4">
                        {language === Language.ZH ? '依律學佛，福慧雙修，分級循序漸進的修學體制。' : 'Study by precepts, cultivate merit and wisdom with a progressive system.'}
                    </p>
                    <div className="text-brand-500 font-medium text-sm flex items-center">
                        {UI_STRINGS.readMore[language]} <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>

                {/* Support Card (Volunteers) */}
                <div 
                    onClick={() => setActiveTab('volunteers')}
                    className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-brand-400 hover:-translate-y-2 transition-transform cursor-pointer group"
                >
                    <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <Heart size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-brand-900 mb-2">{UI_STRINGS.navCardSupport[language]}</h3>
                    <p className="text-brand-500 text-sm mb-4">
                        {language === Language.ZH ? '僧俗和合，共護道場，累積福德資糧。' : 'Sangha and Laity together protecting the monastery.'}
                    </p>
                    <div className="text-brand-400 font-medium text-sm flex items-center">
                        {UI_STRINGS.readMore[language]} <ArrowRight size={16} className="ml-1" />
                    </div>
                </div>
            </div>
          </div>

          <div className="container mx-auto px-4 pb-16">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-brand-200 pb-4">
               <div>
                  <h2 className="text-3xl font-serif font-bold text-brand-900">
                    {language === Language.ZH ? '精選內容' : language === Language.EN ? 'Featured Content' : '注目のコンテンツ'}
                  </h2>
                  <p className="text-brand-500 mt-2">
                    {language === Language.ZH ? '最新法訊與修學資源' : 'Latest news and practice resources'}
                  </p>
               </div>
            </div>
            <ContentGrid items={filteredContent} language={language} />
          </div>

          {/* Newsletter Section on Home */}
          <div className="bg-brand-50 py-16">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-serif font-bold text-brand-900 mb-4">{UI_STRINGS.newsletterTitle[language]}</h2>
              <p className="text-brand-600 mb-8 max-w-2xl mx-auto">{UI_STRINGS.newsletterDesc[language]}</p>
              <form className="max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="flex-grow px-4 py-3 rounded-lg border border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <button className="bg-brand-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-800 transition-colors">
                  {language === Language.ZH ? '訂閱' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </>
      )}

      {/* Specific Section Views */}
      {activeTab !== 'home' && activeTab !== 'contact' && (
        <div className="min-h-[80vh]">
           {/* Section Header */}
           <div className="bg-brand-100 py-20 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3">
                 <div className="w-96 h-96 rounded-full bg-brand-400 blur-3xl"></div>
              </div>
              <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3">
                 <div className="w-64 h-64 rounded-full bg-brand-600 blur-3xl"></div>
              </div>
              
              <div className="container mx-auto px-4 relative z-10 text-center">
                 <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-900 mb-6 capitalize tracking-wide">
                   {searchQuery ? (language === Language.ZH ? '搜尋結果' : 'Search Results') : NAV_ITEMS.find(n => n.id === activeTab)?.label[language]}
                 </h1>
                 {!searchQuery && (
                    <div className="inline-block relative">
                        <span className="absolute -top-4 -left-4 text-4xl text-brand-300 opacity-50 font-serif">“</span>
                        <p className="text-xl md:text-2xl text-brand-700 font-light italic px-6">
                            {getSlogan()}
                        </p>
                        <span className="absolute -bottom-4 -right-4 text-4xl text-brand-300 opacity-50 font-serif">”</span>
                    </div>
                 )}
                 {searchQuery && (
                    <p className="text-brand-600">
                      Found {filteredContent.length} results for "{searchQuery}"
                    </p>
                 )}
              </div>
           </div>
           
           {/* Sub-Category Tabs */}
           {currentSubCategories && !searchQuery && (
             <div className="container mx-auto px-4 mb-10">
               <div className="flex justify-center space-x-2 flex-wrap gap-y-2">
                 {currentSubCategories.map((sub: any) => (
                   <button
                     key={sub.id}
                     onClick={() => setActiveSubTab(sub.id)}
                     className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                       activeSubTab === sub.id 
                         ? 'bg-brand-700 text-white shadow-md' 
                         : 'bg-white text-brand-600 border border-brand-200 hover:bg-brand-50'
                     }`}
                   >
                     {sub.label[language]}
                   </button>
                 ))}
               </div>
             </div>
           )}

           {/* Section Content */}
           <div className="container mx-auto px-4 pb-16">
              <ContentGrid items={filteredContent} language={language} />
           </div>
        </div>
      )}

      {/* Contact View */}
      {activeTab === 'contact' && !searchQuery && (
         <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-serif font-bold text-brand-900 mb-4">
                  {UI_STRINGS.contactUs[language]}
               </h2>
               <div className="w-20 h-1 bg-brand-600 mx-auto mb-6"></div>
               <p className="text-xl text-brand-600 italic">
                  {UI_STRINGS.sloganContact[language]}
               </p>
            </div>

            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
               {/* Contact Info Side */}
               <div className="bg-brand-800 p-12 text-white md:w-2/5 flex flex-col justify-between relative overflow-hidden">
                  {/* Decorative Circle */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-5 rounded-full"></div>
                  
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-8 border-b border-brand-600 pb-4 inline-block">
                      {language === Language.ZH ? '參訪資訊' : 'Visit Us'}
                    </h3>
                    <p className="text-brand-200 leading-relaxed mb-10 text-lg">
                      {UI_STRINGS.websiteConclusion[language]}
                    </p>
                  </div>
                  
                  <div className="space-y-8">
                     <div className="flex items-start space-x-4 group">
                        <div className="p-3 bg-brand-700 rounded-lg group-hover:bg-brand-600 transition-colors">
                            <MapPin className="text-brand-200" size={24} />
                        </div>
                        <div>
                           <p className="font-bold text-brand-100 mb-1">{language === Language.ZH ? '地址' : 'Address'}</p>
                           <p className="text-brand-300 text-sm leading-relaxed">
                             {language === Language.ZH 
                               ? '555 南投縣魚池鄉共和村長興巷48號' 
                               : 'No. 48, Changxing Ln., Gonghe Vil., Yuchi Township, Nantou County 555, Taiwan'}
                           </p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4 group">
                        <div className="p-3 bg-brand-700 rounded-lg group-hover:bg-brand-600 transition-colors">
                            <Mail className="text-brand-200" size={24} />
                        </div>
                         <div>
                           <p className="font-bold text-brand-100 mb-1">Email</p>
                           <p className="text-brand-300 text-sm">info@nanlin.org</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4 group">
                        <div className="p-3 bg-brand-700 rounded-lg group-hover:bg-brand-600 transition-colors">
                            <Phone className="text-brand-200" size={24} />
                        </div>
                         <div>
                           <p className="font-bold text-brand-100 mb-1">{language === Language.ZH ? '電話' : 'Phone'}</p>
                           <p className="text-brand-300 text-sm">049-2896919</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4 group">
                        <div className="p-3 bg-brand-700 rounded-lg group-hover:bg-brand-600 transition-colors">
                            <Clock className="text-brand-200" size={24} />
                        </div>
                         <div>
                           <p className="font-bold text-brand-100 mb-1">{language === Language.ZH ? '開放時間' : 'Opening Hours'}</p>
                           <p className="text-brand-300 text-sm">08:00 - 17:00</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4 group">
                        <div className="p-3 bg-brand-700 rounded-lg group-hover:bg-brand-600 transition-colors">
                            <Gift className="text-brand-200" size={24} />
                        </div>
                         <div>
                           <p className="font-bold text-brand-100 mb-1">{language === Language.ZH ? '法寶流通' : 'Dharma Distribution'}</p>
                           <p className="text-brand-300 text-sm">Available on site.</p>
                        </div>
                     </div>
                  </div>
               </div>
               
               {/* Map / Form Side */}
               <div className="p-12 md:w-3/5 bg-brand-50 relative flex flex-col">
                  {/* Google Map Embed Placeholder */}
                  <div className="w-full h-64 bg-brand-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative group mb-8">
                      <div className="absolute inset-0 bg-cover bg-center opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700" style={{backgroundImage: 'url("https://picsum.photos/800/600?grayscale")'}}></div>
                      <div className="relative z-10 bg-white/90 p-6 rounded-lg shadow-lg text-center backdrop-blur-sm">
                          <MapPin size={48} className="mx-auto text-brand-600 mb-2" />
                          <p className="font-bold text-brand-800">View on Google Maps</p>
                      </div>
                  </div>

                  {/* Transport Info */}
                  <div className="bg-white p-6 rounded-xl shadow-md border border-brand-100 flex-grow">
                      <h4 className="text-lg font-bold text-brand-900 mb-4 flex items-center">
                        <Car className="mr-2 text-brand-600" />
                        {language === Language.ZH ? '交通指引' : 'Transportation'}
                      </h4>
                      <div className="space-y-4 text-sm text-brand-600">
                          <div>
                            <p className="font-bold text-brand-800 mb-1">{language === Language.ZH ? '自駕' : 'Self-Driving'}</p>
                            <p>{language === Language.ZH ? '國道六號 -> 愛蘭交流道 -> 台21線 -> 魚池市區。' : 'National Highway 6 -> Ailan Interchange -> Route 21 -> Yuchi Township.'}</p>
                          </div>
                          <div>
                            <p className="font-bold text-brand-800 mb-1">{language === Language.ZH ? '大眾運輸' : 'Public Transport'}</p>
                            <p>{language === Language.ZH ? '搭乘「台灣好行」日月潭線公車至魚池站下車。' : 'Take the "Taiwan Trip" Sun Moon Lake Bus to Yuchi Station.'}</p>
                          </div>
                      </div>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* Global AI Assistant */}
      <Assistant language={language} />
    </Layout>
  );
}

export default App;