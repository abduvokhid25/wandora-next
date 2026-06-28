import { useState } from 'react';
import Link from 'next/link';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SendIcon from '@mui/icons-material/Send';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LanguageIcon from '@mui/icons-material/Language';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const EXPLORE_LINKS = [
  { label: 'Tours', href: '/tours' },
  { label: 'AI Planner', href: '/planner' },
  { label: 'Destinations', href: '/explore' },
  { label: 'Guides', href: '/guides' },
  { label: 'Events', href: '#' },
  { label: 'Travel Inspiration', href: '#' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '#' },
  { label: 'Partners', href: '#' },
  { label: 'Press & Media', href: '#' },
  { label: 'Sustainability', href: '#' },
  { label: 'Affiliate Program', href: '#' },
];

const SUPPORT_LINKS = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Help Center', href: '/faq' },
  { label: 'Contact Us', href: '/cs' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cancellation Policy', href: '#' },
];

const SOCIAL_LINKS = [
  { icon: <InstagramIcon />, label: 'Instagram', href: '#' },
  { icon: <TwitterIcon />,   label: 'X (Twitter)', href: '#' },
  { icon: <FacebookOutlinedIcon />, label: 'Facebook', href: '#' },
  { icon: <LinkedInIcon />,  label: 'LinkedIn', href: '#' },
  { icon: <YouTubeIcon />,   label: 'YouTube', href: '#' },
];

const Footer = () => {
  const [email, setEmail] = useState('');

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className={'footer-new'}>
      {/* ── Main columns ── */}
      <div className={'footer-new__main'}>
        <div className={'footer-new__inner'}>

          {/* Brand */}
          <div className={'footer-brand'}>
            <div className={'footer-brand__logo'}>
              <FlightTakeoffIcon className={'footer-brand__plane'} />
              <span>VENTURA</span>
            </div>
            <p className={'footer-brand__tagline'}>AI-Powered Travel Experiences</p>
            <p className={'footer-brand__desc'}>
              Discover the world with AI-powered travel planning and unforgettable experiences.
              We handle the details, you focus on making memories.
            </p>
            <div className={'footer-brand__stats'}>
              <div className={'footer-stat'}>
                <PersonOutlineIcon />
                <div>
                  <strong>10K+</strong>
                  <span>Happy Travelers</span>
                </div>
              </div>
              <div className={'footer-stat'}>
                <AutoAwesomeIcon />
                <div>
                  <strong>50+</strong>
                  <span>Destinations</span>
                </div>
              </div>
              <div className={'footer-stat'}>
                <AccessTimeIcon />
                <div>
                  <strong>24/7</strong>
                  <span>Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className={'footer-col'}>
            <h4 className={'footer-col__title'}>EXPLORE</h4>
            <nav className={'footer-col__links'}>
              {EXPLORE_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={'footer-col__link'}>
                  <ChevronRightIcon /> {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div className={'footer-col'}>
            <h4 className={'footer-col__title'}>COMPANY</h4>
            <nav className={'footer-col__links'}>
              {COMPANY_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={'footer-col__link'}>
                  <ChevronRightIcon /> {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Support */}
          <div className={'footer-col'}>
            <h4 className={'footer-col__title'}>SUPPORT</h4>
            <nav className={'footer-col__links'}>
              {SUPPORT_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={'footer-col__link'}>
                  <ChevronRightIcon /> {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Follow Us */}
          <div className={'footer-col'}>
            <h4 className={'footer-col__title'}>FOLLOW US</h4>
            <div className={'footer-socials'}>
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} className={'footer-social-link'} target="_blank" rel="noopener noreferrer">
                  <span className={'footer-social-icon'}>{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Newsletter ── */}
      <div className={'footer-newsletter'}>
        <div className={'footer-newsletter__inner'}>
          <div className={'footer-newsletter__left'}>
            <div className={'footer-newsletter__icon-wrap'}>
              <MailOutlineIcon />
            </div>
            <div className={'footer-newsletter__copy'}>
              <h3 className={'footer-newsletter__title'}>Stay Inspired</h3>
              <p className={'footer-newsletter__desc'}>
                Get travel inspiration, exclusive offers and AI travel tips straight to your inbox.
              </p>
            </div>
          </div>

          <div className={'footer-newsletter__right'}>
            <div className={'footer-newsletter__form'}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className={'footer-newsletter__input'}
              />
              <button className={'footer-newsletter__btn'}>
                Subscribe <SendIcon />
              </button>
            </div>
            <p className={'footer-newsletter__privacy'}>
              <LockOutlinedIcon /> We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className={'footer-bottom'}>
        <div className={'footer-bottom__inner'}>
          <span className={'footer-bottom__copy'}>© 2026 Ventura. All rights reserved.</span>
          <span className={'footer-bottom__love'}>
            Made with <FavoriteIcon className={'footer-bottom__heart'} /> for travelers.
          </span>
          <div className={'footer-bottom__right'}>
            <button className={'footer-bottom__lang'}>
              <LanguageIcon /> English <KeyboardArrowDownIcon />
            </button>
            <button className={'footer-bottom__currency'}>
              USD ($) <KeyboardArrowDownIcon />
            </button>
            <button className={'footer-bottom__top'} onClick={scrollTop}>
              Back to top <KeyboardArrowUpIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
