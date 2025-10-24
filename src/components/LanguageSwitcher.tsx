import React from 'react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useTheme } from '../hooks/useTheme';

interface LanguageSwitcherProps {
  className?: string;
  dropdownPosition?: 'left' | 'right';
}

/**
 * 语言切换组件 - 使用增强版国际化API
 */
export function LanguageSwitcher({
  className = '',
  dropdownPosition = 'right'
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { language, changeLanguage, supportedLanguages } = useLanguage();
  const { isDark } = useTheme();
  
  const currentLanguage = supportedLanguages.find(lang => lang.code === language);
  
  // 处理语言切换
  const handleLanguageChange = (langCode: string) => {
    changeLanguage(langCode as any);
    setIsOpen(false);
  };
  
  // 点击外部关闭下拉菜单
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.language-switcher-container')) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  return (
    <div className={`language-switcher-container relative ${className}`}>
      <button 
        className="language-switcher-button px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all flex items-center gap-2 w-full md:w-auto"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="切换语言"
      >
        <span className="text-lg">{currentLanguage?.flag}</span>
        <span className="text-sm hidden md:inline">{currentLanguage?.name}</span>
        <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {isOpen && (
        <div 
          className={`language-dropdown absolute mt-2 rounded-lg shadow-lg z-50 min-w-[150px] ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white/90 border-gray-200'} backdrop-blur-md ${dropdownPosition === 'right' ? 'right-0' : 'left-0'}`}
        >
          {supportedLanguages.map((lang) => (
            <button
              key={lang.code}
              className={`w-full text-left px-4 py-2 flex items-center gap-2 transition-colors ${lang.code === language ? 'bg-blue-600/20 text-blue-500 dark:text-blue-400' : isDark ? 'hover:bg-gray-800 text-gray-200' : 'hover:bg-gray-100'}`}
              onClick={(e) => {
                e.stopPropagation();
                handleLanguageChange(lang.code);
              }}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * 国际化文本展示组件 - 展示如何使用变量替换功能
 */
export function I18nTextWithVariables({
  messageKey,
  variables = {},
  className = ''
}: {
  messageKey: string;
  variables?: Record<string, string>;
  className?: string;
}) {
  const { t } = useLanguage();
  
  return (
    <span className={className}>
      {t(messageKey, '', variables)}
    </span>
  );
}