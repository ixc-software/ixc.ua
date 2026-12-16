import React, { useState } from 'react';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HashScrollLink } from './HashScrollLink';
import { LocaleLink } from './LocaleLink';
import { useTheme } from '../ThemeProvider';
import { useLanguage } from '../i18n/LanguageProvider';
import { languageNames, languages } from '../i18n/translations';
import { loadTranslations } from '../i18n/loadLocale';
import { hreflangCode, localizePath } from '../i18n/localePath';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, t } = useLanguage();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="header glass">
      <div className="container header-content">
        <LocaleLink to="/" className="logo">
          <span className="logo-mark">
            <img src={`${import.meta.env.BASE_URL}logo-holiday.png`} alt="IXC Logo" className="logo-holiday" />
          </span>
          <h2 className="logo-text">IXC</h2>
        </LocaleLink>

        <div className="header-gap" aria-hidden="true">
          <span className="snowflake snowflake-a" />
          <span className="snowflake snowflake-b" />
          <span className="snowflake snowflake-c" />
          <span className="snowflake snowflake-d" />
        </div>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <LocaleLink to="/" onClick={() => setMenuOpen(false)}>{t.nav.home}</LocaleLink>
          <HashScrollLink to={{ pathname: '/', hash: 'products' }} onClick={() => setMenuOpen(false)}>
            {t.nav.products}
          </HashScrollLink>
          <LocaleLink to="/about-us" onClick={() => setMenuOpen(false)}>{t.nav.aboutUs}</LocaleLink>
        </nav>

        <div className="header-gap" aria-hidden="true">
          <span className="snowflake snowflake-e" />
          <span className="snowflake snowflake-f" />
        </div>

        <div className="header-actions">
          <div className="lang-switcher">
            <button
              className="lang-btn"
              onClick={() => setLangOpen(!langOpen)}
              aria-label={t.common.changeLanguage}
            >
              <Globe size={16} />
              <span>{languageNames[language]}</span>
            </button>
            <div className={`lang-dropdown glass${langOpen ? ' lang-dropdown-open' : ''}`}>
              {languages.map(lang => (
                <Link
                  key={lang}
                  to={`${localizePath(pathname, lang)}${search}${hash}`}
                  hrefLang={hreflangCode[lang]}
                  className={`lang-option ${lang === language ? 'lang-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setLangOpen(false);
                    const dest = `${localizePath(pathname, lang)}${search}${hash}`;
                    void loadTranslations(lang).then(() => navigate(dest));
                  }}
                >
                  {languageNames[lang]}
                </Link>
              ))}
            </div>
          </div>

          <button className="theme-toggle" onClick={toggleTheme} aria-label={t.common.toggleTheme} title={t.common.toggleTheme}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <HashScrollLink
            to={{ pathname: '/', hash: 'get-in-touch' }}
            className="btn btn-primary d-none-mobile"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.getFreeDemo}
          </HashScrollLink>
          <button className="menu-toggle" aria-label={t.common.menu} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <LocaleLink to="/news/ixc-recording" className="announcement-banner">
        {t.nav.bannerAnnouncement}
      </LocaleLink>
    </header>
  );
};
