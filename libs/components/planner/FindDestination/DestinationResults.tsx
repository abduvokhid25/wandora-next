import { useState } from 'react';
import { useRouter } from 'next/router';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckIcon from '@mui/icons-material/Check';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import BookmarkAddedRoundedIcon from '@mui/icons-material/BookmarkAddedRounded';
import { getDestinationImage } from '../planner.constants';

interface Destination {
  name: string;
  country: string;
  matchPercent: number;
  desc: string;
  fromPrice: string;
  categories: string[];
  image?: string;
}

interface DestinationResultsProps {
  destinations: Destination[];
  itinerary: any | null;
  itinLoading: boolean;
  onRegenerate: () => void;
  formData?: any;
}

const categoryColors: Record<string, string> = {
  History:  '#c9922a',
  Food:     '#2a9a4a',
  Nature:   '#2a7ac9',
  Culture:  '#9a2ac9',
  Shopping: '#c92a7a',
};

const parseBudgetMin = (fromPrice: string): number => {
  const m = fromPrice.replace(/[^0-9,]/g, '').replace(/,/g, '').match(/\d+/);
  return m ? parseInt(m[0], 10) : 1500;
};

const defaultWhyReasons = [
  'Matches your budget perfectly',
  'Great for your travel style',
  'Popular with similar travelers',
  'Best season to visit',
];

const DestinationResults = ({ destinations, itinerary, itinLoading, onRegenerate, formData }: DestinationResultsProps) => {
  const router = useRouter();
  const [expandedDay, setExpandedDay] = useState<number | null>(0);
  const [saved, setSaved] = useState(false);
  const top = destinations[0];
  if (!top) return null;

  const handleSaveTrip = () => {
    const days = parseInt(formData?.days, 10) || itinerary?.days || 5;
    const trip = {
      id:         `trip-${Date.now()}`,
      title:      `${days}-Day ${top.name} Itinerary`,
      destination: top.name,
      country:     top.country,
      days,
      travelers:   formData?.travelers ? `${formData.travelers} Traveler${formData.travelers === '1' ? '' : 's'}` : '2 Travelers',
      budget:      formData?.budget || top.fromPrice || '$1,500',
      interests:   formData?.interests || top.categories || [],
      status:      'saved' as const,
      createdAt:   new Date().toISOString(),
      coverImage:  coverImg,
      itinerary,
    };

    try {
      const existing = JSON.parse(localStorage.getItem('ventura_ai_trips') || '[]');
      localStorage.setItem('ventura_ai_trips', JSON.stringify([trip, ...existing]));
    } catch {}

    setSaved(true);
    setTimeout(() => void router.push('/dashboard/ai-trips'), 800);
  };

  const coverImg = (() => {
    if (top.image) return top.image;
    const local = getDestinationImage(top.name, top.country);
    return local || '/img/hero/hero1.jpg';
  })();

  const totalBudget = parseBudgetMin(top.fromPrice || '1500');
  const breakdown = {
    Flights:   Math.round(totalBudget * 0.35),
    Stay:      Math.round(totalBudget * 0.30),
    Food:      Math.round(totalBudget * 0.18),
    Transport: Math.round(totalBudget * 0.17),
  };

  const whyReasons: string[] =
    top.categories?.length ? top.categories : defaultWhyReasons;

  const plan = itinerary?.generatedPlan as { days: any[] } | undefined;
  const days       = itinerary?.days    || 5;
  const travelers  = itinerary?.people  || 2;
  const pct        = top.matchPercent   || 0;

  return (
    <>
      {/* ── Center Panel ── */}
      <div className={'ai-recommendation-panel'}>
        {/* Header */}
        <div className={'rec-header'}>
          <div className={'rec-header-left'}>
            <AutoAwesomeIcon className={'rec-spark'} />
            <span className={'rec-title'}>AI Recommendation</span>
          </div>
          <button className={'regenerate-btn'} onClick={onRegenerate}>
            ↻ Regenerate
          </button>
        </div>

        {/* Destination hero card */}
        <div
          className={'rec-dest-card'}
          style={{ backgroundImage: `url(${coverImg})` }}
        >
          <div className={'rec-dest-overlay'}>
            <span className={'rec-best-badge'}>Best Match</span>
            <h2 className={'rec-dest-name'}>
              {top.name}{top.country ? `, ${top.country}` : ''}
            </h2>
            {top.desc && <p className={'rec-dest-desc'}>{top.desc}</p>}
          </div>
        </div>

        {/* Stats */}
        <div className={'rec-stats'}>
          <div className={'rec-stat'}>
            <span className={'stat-value'}>{days}</span>
            <span className={'stat-label'}>Days</span>
          </div>
          <div className={'rec-stat'}>
            <span className={'stat-value'}>{top.fromPrice || `$${totalBudget}`}</span>
            <span className={'stat-label'}>Est. Budget</span>
          </div>
          <div className={'rec-stat'}>
            <span className={'stat-value'}>{travelers}</span>
            <span className={'stat-label'}>Travelers</span>
          </div>
          <div className={'rec-stat'}>
            <span className={'stat-value'}>{pct}%</span>
            <span className={'stat-label'}>AI Match</span>
          </div>
        </div>

        {/* Itinerary section */}
        <div className={'rec-itinerary'}>
          <h3 className={'rec-itinerary-title'}>Your Suggested Itinerary</h3>

          {itinLoading ? (
            <>
              {[1, 2, 3].map((n) => (
                <div key={n} className={'rec-day-skeleton'} />
              ))}
            </>
          ) : plan?.days?.map((day: any, i: number) => {
            const isOpen = expandedDay === i;
            const places = day.activities?.map((a: any) => a.title).slice(0, 2).join(' · ') || '';
            const firstCat = day.activities?.[0]?.category || '';
            const catColor = categoryColors[firstCat] || '#6b7280';
            return (
              <div key={i} className={'rec-day-card'}>
                <div className={'rec-day-header'} onClick={() => setExpandedDay(isOpen ? null : i)}>
                  <div className={'day-num'}>{day.day || i + 1}</div>
                  <div
                    className={'day-img'}
                    style={{
                      background: `linear-gradient(135deg, ${catColor}33, ${catColor}66)`,
                    }}
                  />
                  <div className={'day-info'}>
                    <div className={'day-title'}>{day.title}</div>
                    {places && <div className={'day-places'}>{places}</div>}
                  </div>
                  {firstCat && <span className={'day-badge'}>{firstCat}</span>}
                  <KeyboardArrowDownIcon className={`day-arrow${isOpen ? ' open' : ''}`} />
                </div>

                {isOpen && day.activities?.length > 0 && (
                  <div className={'rec-day-body'}>
                    {day.activities.map((act: any, ai: number) => {
                      const actColor = categoryColors[act.category] || '#6b7280';
                      return (
                        <div key={ai} className={'act-row'}>
                          <span className={'act-dot'} />
                          <span className={'act-time'}>{act.time || ''}</span>
                          <span className={'act-title'}>{act.title}</span>
                          {act.category && (
                            <span className={'act-cat'} style={{ color: actColor, borderColor: actColor }}>
                              {act.category}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer actions */}
        <div className={'rec-footer'}>
          <button
            className={`save-trip-btn${saved ? ' saved' : ''}`}
            onClick={handleSaveTrip}
            disabled={saved}
          >
            {saved ? <><BookmarkAddedRoundedIcon /> Saved!</> : 'Save Trip'}
          </button>
          <button className={'customize-btn'}>Customize More</button>
          <button className={'book-trip-btn'}>Book This Trip →</button>
        </div>
      </div>

      {/* ── Right Sidebar ── */}
      <div className={'rec-sidebar'}>
        {/* Why this trip? */}
        <div className={'sidebar-card'}>
          <h4 className={'sidebar-title'}>Why this trip?</h4>
          {whyReasons.slice(0, 5).map((reason, i) => (
            <div key={i} className={'why-item'}>
              <CheckIcon className={'why-check'} />
              <span className={'why-text'}>{reason}</span>
            </div>
          ))}
        </div>

        {/* Budget breakdown */}
        <div className={'sidebar-card'}>
          <h4 className={'sidebar-title'}>Estimated Budget</h4>
          {Object.entries(breakdown).map(([label, amount]) => (
            <div key={label} className={'budget-row'}>
              <span className={'budget-label'}>{label}</span>
              <span className={'budget-amount'}>${amount}</span>
            </div>
          ))}
          <div className={'budget-total-row'}>
            <span>Total</span>
            <strong>${totalBudget}</strong>
          </div>
        </div>

        {/* AI Confidence */}
        <div className={'sidebar-card'}>
          <h4 className={'sidebar-title'}>AI Confidence</h4>
          <div className={'confidence-wrap'}>
            <div
              className={'confidence-ring'}
              style={{
                background: `conic-gradient(#c9922a ${pct}%, #f0ece4 0)`,
              }}
            >
              <div className={'confidence-inner'}>
                <span className={'confidence-pct'}>{pct}%</span>
              </div>
            </div>
            <p className={'confidence-note'}>Based on your preferences</p>
            {pct >= 80 && (
              <p className={'confidence-sub'}>Excellent match!</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DestinationResults;
