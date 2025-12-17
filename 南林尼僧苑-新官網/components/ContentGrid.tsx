import React from 'react';
import { ContentItem, ContentType, Language } from '../types';
import { Play, FileText, BookOpen, Share2, Calendar, Headphones, Download, ExternalLink, Book } from 'lucide-react';
import { UI_STRINGS } from '../constants';

interface ContentGridProps {
  items: ContentItem[];
  language: Language;
}

const ContentGrid: React.FC<ContentGridProps> = ({ items, language }) => {
  if (items.length === 0) {
    return (
      <div className="py-20 text-center text-brand-400">
        <p className="text-lg">No content found matching your criteria.</p>
      </div>
    );
  }

  const handleRegister = (e: React.MouseEvent, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    alert(`Registration feature for "${title}" coming soon!`);
  };

  const isEvent = (tags: string[]) => tags.includes('event');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <div 
          key={item.id} 
          className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-100 flex flex-col h-full"
        >
          {/* Thumbnail Container */}
          <div className="relative h-48 overflow-hidden bg-brand-200">
             {item.thumbnail ? (
              <img 
                src={item.thumbnail} 
                alt={item.title[language]} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
               <div className="w-full h-full flex items-center justify-center text-brand-400">
                  <div className="text-center">
                    {item.type === ContentType.VIDEO && <Play size={48} />}
                    {item.type === ContentType.AUDIO && <Headphones size={48} />}
                    {item.type === ContentType.EBOOK && <BookOpen size={48} />}
                    {item.type === ContentType.PDF && <FileText size={48} />}
                    {item.type === ContentType.ARTICLE && <FileText size={48} />}
                    {item.type === ContentType.EXTERNAL_LINK && <ExternalLink size={48} />}
                  </div>
               </div>
            )}
            
            {/* Type Badge */}
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider text-white uppercase shadow-md ${
                item.type === ContentType.VIDEO ? 'bg-red-600' :
                item.type === ContentType.AUDIO ? 'bg-purple-600' :
                item.type === ContentType.EBOOK ? 'bg-amber-600' :
                item.type === ContentType.PDF ? 'bg-blue-600' :
                item.type === ContentType.EXTERNAL_LINK ? 'bg-brand-700' :
                'bg-brand-600'
              }`}>
                {item.type.replace('_', ' ')}
              </span>
            </div>

            {/* Overlay for Video/Audio */}
            {(item.type === ContentType.VIDEO || item.type === ContentType.AUDIO) && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  {item.type === ContentType.VIDEO ? (
                    <Play size={20} className="text-red-600 ml-1" />
                  ) : (
                    <Headphones size={20} className="text-purple-600" />
                  )}
                </div>
              </div>
            )}
            
            {/* Overlay for Ebook */}
             {item.type === ContentType.EBOOK && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/5 transition-colors">
                <div className="w-12 h-12 bg-amber-100/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                   <Book size={20} className="text-amber-700" />
                </div>
              </div>
            )}

            {/* Overlay for External Link */}
            {item.type === ContentType.EXTERNAL_LINK && (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-900/10 group-hover:bg-brand-900/5 transition-colors">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <ExternalLink size={24} className="text-brand-700" />
                    </div>
                </div>
            )}
          </div>

          {/* Content Body */}
          <div className="p-6 flex flex-col flex-grow">
            <div className="flex items-center text-xs text-brand-400 mb-3 space-x-2">
              <Calendar size={14} />
              <span>{item.date}</span>
            </div>
            
            <h3 className="text-xl font-serif font-bold text-brand-900 mb-3 leading-snug group-hover:text-brand-700 transition-colors">
              {item.title[language]}
            </h3>
            
            <p className="text-sm text-brand-500 mb-6 line-clamp-3 leading-relaxed flex-grow">
              {item.description[language]}
            </p>

            {/* Event Registration Button */}
            {isEvent(item.tags) && (
              <button 
                onClick={(e) => handleRegister(e, item.title[language])}
                className="w-full bg-brand-100 text-brand-800 text-sm font-bold py-2 rounded-lg hover:bg-brand-200 transition-colors mb-4 flex items-center justify-center"
              >
                <Calendar size={16} className="mr-2" />
                {UI_STRINGS.register[language]}
              </button>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-brand-50 mt-auto">
              {/* Action Button */}
              {item.type === ContentType.EXTERNAL_LINK ? (
                <a 
                    href={item.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-brand-700 hover:text-brand-900 flex items-center group/btn"
                >
                    <ExternalLink size={16} className="mr-2" /> 
                    {UI_STRINGS.visitWebsite[language]}
                </a>
              ) : (
                <button className="text-sm font-medium text-brand-700 hover:text-brand-900 flex items-center group/btn">
                    {item.type === ContentType.VIDEO && (
                    <><Play size={16} className="mr-2" /> {UI_STRINGS.watchNow[language]}</>
                    )}
                    {item.type === ContentType.AUDIO && (
                    <><Headphones size={16} className="mr-2" /> {UI_STRINGS.listenNow[language]}</>
                    )}
                    {item.type === ContentType.PDF && (
                    <><Download size={16} className="mr-2" /> {UI_STRINGS.download[language]}</>
                    )}
                    {item.type === ContentType.EBOOK && (
                    <><BookOpen size={16} className="mr-2" /> {UI_STRINGS.readMore[language]}</>
                    )}
                    {item.type === ContentType.ARTICLE && (
                    <span className="relative">
                        {UI_STRINGS.readMore[language]}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover/btn:w-full"></span>
                    </span>
                    )}
                </button>
              )}

              {/* Share Icon */}
              <button className="text-brand-300 hover:text-brand-500 transition-colors" title={UI_STRINGS.share[language]}>
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContentGrid;