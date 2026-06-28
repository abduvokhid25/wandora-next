import { NextPage } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import LuggageRoundedIcon from '@mui/icons-material/LuggageRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import ThumbUpRoundedIcon from '@mui/icons-material/ThumbUpRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';

export const getStaticProps = async ({ locale }: any) => ({
  props: { ...(await serverSideTranslations(locale, ['common'])) },
});

const FEATURES = [
  { icon: '🤖', title: 'AI-Powered Planning', desc: 'Get personalized itineraries in seconds. Our AI understands your style and preferences.' },
  { icon: '📖', title: 'Handpicked Experiences', desc: 'Every tour and activity is carefully selected for quality, value and authenticity.' },
  { icon: '🛡️', title: 'Verified & Trusted', desc: 'We work with verified local guides and partners you can trust.' },
  { icon: '🔒', title: 'Secure Booking', desc: 'Book with confidence using our secure system and 24/7 customer support.' },
];

const STEPS = [
  { num: '1', icon: '🌍', title: 'Choose Destination', desc: 'Tell us where you want to go and what you love.' },
  { num: '2', icon: '🤖', title: 'AI Creates Plan', desc: 'Our AI builds the perfect itinerary just for you.' },
  { num: '3', icon: '📅', title: 'Book Your Tour', desc: 'Book safely and easily in just a few clicks.' },
  { num: '4', icon: '🌴', title: 'Enjoy Your Journey', desc: 'Experience unforgettable moments and create memories.' },
];

const VALUES = [
  { icon: <FavoriteRoundedIcon />, title: 'Passion for Travel', desc: 'We are travelers at heart and believe in the power of exploration to change lives.' },
  { icon: <ForestRoundedIcon />, title: 'Sustainability', desc: 'We support responsible travel and work with local communities to protect our planet.' },
  { icon: <StarBorderRoundedIcon />, title: 'Integrity', desc: 'We are transparent, honest and committed to delivering the best for our travelers.' },
];

const STATS = [
  { icon: <PlaceRoundedIcon />, num: '120+', label: 'Destinations', sub: 'Around the world' },
  { icon: <LuggageRoundedIcon />, num: '5,000+', label: 'Tours', sub: 'Handpicked experiences' },
  { icon: <PeopleRoundedIcon />, num: '50,000+', label: 'Happy Travelers', sub: 'Joined our community' },
  { icon: <ThumbUpRoundedIcon />, num: '98%', label: 'Satisfaction Rate', sub: 'From our travelers' },
];

const TEAM = [
  { name: 'Alex Morgan', role: 'CEO & Founder', img: '/img/agent/agent.png' },
  { name: 'Sophia Lee', role: 'Head of Product', img: '/img/agent/agent.png' },
  { name: 'Daniel Kim', role: 'CTO', img: '/img/agent/agent.png' },
  { name: 'Maya Patel', role: 'Travel Experience Lead', img: '/img/agent/agent.png' },
];

const About: NextPage = () => {
  return (
    <div className={'about-page-new'}>
      {/* ── Story ── */}
      <div className={'about-story'}>
        <div className={'about-story__img'}>
          <img src="/img/hero/herobali.png" alt="Our Story" />
        </div>
        <div className={'about-story__text'}>
          <span className={'about-label'}>Our Story</span>
          <h1>The Journey That Became Ventura</h1>
          <p>Ventura was created with one simple goal: to make travel planning effortless, personalized, and inspiring.</p>
          <p>Instead of spending hours researching, comparing and wondering, travelers can discover destinations, plan trips with AI, and book unforgettable experiences in one place.</p>
          <p>We combine technology, local expertise, and a passion for exploration to bring the world closer to you.</p>
        </div>
      </div>

      {/* ── Mission / Vision ── */}
      <div className={'about-mv'}>
        <div className={'about-mv-card'}>
          <div className={'about-mv-card__icon'}><TrackChangesRoundedIcon /></div>
          <div className={'about-mv-card__body'}>
            <span>Our Mission</span>
            <h3>Make travel planning simple, intelligent and enjoyable.</h3>
            <p>We use AI and local expertise to create meaningful journeys for every traveler.</p>
          </div>
        </div>
        <div className={'about-mv-card'}>
          <div className={'about-mv-card__icon'}><VisibilityRoundedIcon /></div>
          <div className={'about-mv-card__body'}>
            <span>Our Vision</span>
            <h3>Become the world&apos;s most trusted AI-powered travel platform.</h3>
            <p>We envision a world where every trip is personalized, seamless and unforgettable.</p>
          </div>
        </div>
      </div>

      {/* ── Why Ventura ── */}
      <div className={'about-why'}>
        <div className={'about-why__inner'}>
          <div className={'about-section-header'}>
            <span className={'about-label'}>Why Ventura</span>
            <h2>Built for the Modern Traveler</h2>
          </div>
          <div className={'about-features-grid'}>
            {FEATURES.map((f) => (
              <div key={f.title} className={'about-feature-card'}>
                <div className={'about-feature-icon'}>{f.icon}</div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── How It Works ── */}
      <div className={'about-how'}>
        <div className={'about-how__inner'}>
          <div className={'about-section-header'}>
            <span className={'about-label'}>How It Works</span>
            <h2>Your Journey in 4 Simple Steps</h2>
          </div>
          <div className={'about-steps'}>
            {STEPS.map((s) => (
              <div key={s.num} className={'about-step'}>
                <div className={'about-step__num'}>{s.num}</div>
                <span className={'about-step__icon'}>{s.icon}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Values ── */}
      <div className={'about-values'}>
        <div className={'about-values__inner'}>
          <div className={'about-section-header'}>
            <span className={'about-label'}>Our Values</span>
            <h2>What Drives Us Every Day</h2>
          </div>
          <div className={'about-values-grid'}>
            {VALUES.map((v) => (
              <div key={v.title} className={'about-value-card'}>
                <div className={'about-value-icon'}>{v.icon}</div>
                <div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className={'about-stats'}>
        <div className={'about-stats__inner'}>
          {STATS.map((s) => (
            <div key={s.label} className={'about-stat'}>
              <div className={'about-stat__icon'}>{s.icon}</div>
              <strong>{s.num}</strong>
              <span>{s.label}</span>
              <small>{s.sub}</small>
            </div>
          ))}
        </div>
      </div>

      {/* ── Team ── */}
      <div className={'about-team'}>
        <div className={'about-team__inner'}>
          <div className={'about-section-header'}>
            <span className={'about-label'}>Meet Our Team</span>
            <h2>The People Behind Ventura</h2>
          </div>
          <div className={'about-team-grid'}>
            {TEAM.map((member) => (
              <div key={member.name} className={'about-team-card'}>
                <div className={'about-team-card__img'}>
                  <img src={member.img} alt={member.name} />
                </div>
                <div className={'about-team-card__info'}>
                  <h4>{member.name}</h4>
                  <span>{member.role}</span>
                  <div className={'about-team-socials'}>
                    <a href="#" target="_blank" rel="noopener noreferrer"><LinkedInIcon /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer"><TwitterIcon /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className={'about-cta'}>
        <div className={'about-cta__inner'}>
          <h2>Ready to explore the world?</h2>
          <p>Let AI create your next adventure.</p>
          <Link href={'/planner'} className={'about-cta-btn'}>
            Start AI Planning <AutoAwesomeRoundedIcon />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default withLayoutBasic(About);
