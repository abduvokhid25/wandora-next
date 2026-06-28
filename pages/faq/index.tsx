import { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export const getStaticProps = async ({ locale }: any) => ({
  props: { ...(await serverSideTranslations(locale, ['common'])) },
});

const CATEGORIES = ['All', 'Bookings', 'Payments', 'AI Planner', 'Tours', 'Account', 'Destinations'];

const FAQ_DATA = [
  {
    category: 'Bookings',
    q: 'How do I book a tour on Ventura?',
    a: 'Browse our tour listings, select your preferred tour, choose dates and number of travelers, then proceed to checkout. You can pay securely online and receive instant confirmation.',
  },
  {
    category: 'AI Planner',
    q: 'Can I customize my itinerary with AI Planner?',
    a: 'Yes! Our AI Planner lets you input your preferences, travel dates, budget, and interests to generate a personalized day-by-day itinerary. You can then edit, save, and book directly from the plan.',
  },
  {
    category: 'Payments',
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and bank transfers for select destinations.',
  },
  {
    category: 'Bookings',
    q: 'How can I cancel or change my booking?',
    a: 'Go to My Page → Bookings, select the booking you wish to modify, and choose Cancel or Change Dates. Cancellation policies vary by tour — review the specific policy before booking.',
  },
  {
    category: 'Bookings',
    q: 'Do you offer travel insurance?',
    a: 'We partner with trusted travel insurance providers. You can add insurance during checkout to protect your booking against cancellations, medical emergencies, and travel delays.',
  },
  {
    category: 'Account',
    q: 'Is my personal information secure?',
    a: 'Absolutely. We use industry-standard SSL encryption and never sell your data to third parties. Read our Privacy Policy for full details on how we handle your information.',
  },
  {
    category: 'Tours',
    q: 'How do I contact a guide?',
    a: 'Once your booking is confirmed, you can message your assigned guide directly through your booking dashboard. You can also browse guide profiles in the Guides section.',
  },
  {
    category: 'Tours',
    q: 'What languages do guides speak?',
    a: 'Our guides speak a variety of languages including English, Spanish, French, German, Mandarin, Japanese, and more. Language availability is shown on each guide\'s profile page.',
  },
  {
    category: 'AI Planner',
    q: 'Can I save my itinerary and edit it later?',
    a: 'Yes. Signed-in users can save any AI-generated itinerary to their account. Access saved itineraries from My Page → Saved Plans at any time to continue editing.',
  },
];

const Faq: NextPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  const filtered = FAQ_DATA.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchSearch = item.q.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className={'faq-page'}>
      <div className={'faq-breadcrumb'}>
        <Link href={'/'}>Home</Link>
        <NavigateNextIcon />
        <span>FAQ</span>
      </div>

      <div className={'faq-hero'}>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to the most common questions about Ventura.</p>
        <div className={'faq-search'}>
          <SearchRoundedIcon className={'faq-search-icon'} />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className={'faq-tabs'}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`faq-tab${activeCategory === cat ? ' active' : ''}`}
            onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={'faq-body'}>
        <div className={'faq-list'}>
          {filtered.map((item, i) => (
            <div key={i} className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <div className={'faq-item__q'} onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <span>{item.q}</span>
                <ExpandMoreRoundedIcon className={`faq-chevron${openIndex === i ? ' open' : ''}`} />
              </div>
              {openIndex === i && <div className={'faq-item__a'}>{item.a}</div>}
            </div>
          ))}
        </div>

        <div className={'faq-sidebar'}>
          <div className={'faq-sidebar-card'}>
            <div className={'faq-sidebar-img'}>🧳</div>
            <h3>Still have questions?</h3>
            <p>Our support team is here to help you 24/7.</p>
            <Link href={'/cs'} className={'faq-contact-btn'}>
              Contact Us <ArrowForwardRoundedIcon />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withLayoutBasic(Faq);
