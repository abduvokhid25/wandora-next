import { useState } from 'react';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { BUILD_INTEREST_OPTIONS } from '../planner.constants';

const destinationOptions = [
  { name: 'Istanbul, Turkey', image: '/img/destinations/istanbul.jpg' },
  { name: 'Tokyo, Japan', image: '/img/destinations/tokyo.jpg' },
  { name: 'Bali, Indonesia', image: '/img/destinations/bali.jpg' },
  { name: 'Paris, France', image: '/img/destinations/paris.jpg' },
  { name: 'Dubai, UAE', image: '/img/destinations/dubai.jpg' },
  { name: 'Barcelona, Spain', image: '/img/destinations/barcelona.jpg' },
  { name: 'Rome, Italy', image: '/img/destinations/rome.jpg' },
  { name: 'New York, USA', image: '/img/destinations/new-york.jpg' },
];

const dayOptions = ['3', '5', '7', '10', '14'];
const budgetOptions = ['$500 – $1,000', '$1,000 – $2,000', '$2,000 – $5,000', '$5,000+'];
const travelerOptions = ['1', '2', '3', '4'];
const paceOptions = ['Relaxed', 'Balanced', 'Intensive'];

const interestOptions = BUILD_INTEREST_OPTIONS.map((option) => option.label);

interface BuildFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

const BuildForm = ({ onSubmit, loading }: BuildFormProps) => {
  const [destination, setDestination] = useState(destinationOptions[0]);
  const [days, setDays] = useState('5');
  const [budget, setBudget] = useState('$1,000 – $2,000');
  const [travelers, setTravelers] = useState('2');
  const [pace, setPace] = useState('Balanced');
  const [interests, setInterests] = useState<string[]>(['History & Culture', 'Food & Dining']);
  const [showDestDropdown, setShowDestDropdown] = useState(false);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : prev.length < 3
        ? [...prev, interest]
        : prev
    );
  };

  const handleSubmit = () => {
    onSubmit({
      destination: destination.name,
      days: parseInt(days),
      budget,
      people: parseInt(travelers),
      pace,
      interests,
    });
  };

  return (
    <div className={'build-form'}>
      <span className={'build-form-title'}>Tell us about your trip</span>

      <div className={'build-form-body'}>

        {/* Destination */}
        <div className={'form-field full'}>
          <label><LocationOnIcon /> Destination</label>
          <div
            className={'dest-select'}
            onClick={() => setShowDestDropdown((prev) => !prev)}
          >
            <img src={destination.image} alt={destination.name} />
            <span>{destination.name}</span>
            <span className={'dest-arrow'}>▼</span>

            {showDestDropdown && (
              <div
                className={'dest-dropdown'}
                onClick={(e) => e.stopPropagation()}
              >
                {destinationOptions.map((dest) => (
                  <div
                    key={dest.name}
                    className={`dest-option ${dest.name === destination.name ? 'active' : ''}`}
                    onClick={() => {
                      setDestination(dest);
                      setShowDestDropdown(false);
                    }}
                  >
                    <img src={dest.image} alt={dest.name} />
                    <span>{dest.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Days + Budget */}
        <div className={'planner-form-row'}>
          <div className={'form-field'}>
            <label><CalendarTodayIcon /> Travel days</label>
            <select value={days} onChange={(e) => setDays(e.target.value)}>
              {dayOptions.map((d) => (
                <option key={d} value={d}>{d} Days</option>
              ))}
            </select>
          </div>
          <div className={'form-field'}>
            <label><AttachMoneyIcon /> Budget (per person)</label>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              {budgetOptions.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Travelers + Pace */}
        <div className={'planner-form-row'}>
          <div className={'form-field'}>
            <label><PeopleIcon /> Travelers</label>
            <select value={travelers} onChange={(e) => setTravelers(e.target.value)}>
              {travelerOptions.map((t) => (
                <option key={t} value={t}>{t} {parseInt(t) === 1 ? 'Adult' : 'Adults'}</option>
              ))}
            </select>
          </div>
          <div className={'form-field'}>
            <label>⏱ Travel pace</label>
            <select value={pace} onChange={(e) => setPace(e.target.value)}>
              {paceOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Interests */}
        <div className={'form-field full'}>
          <label>❤️ Interests (Select up to 3)</label>
          <div className={'interest-chips'}>
            {interestOptions.map((interest) => (
              <div
                key={interest}
                className={`interest-chip ${interests.includes(interest) ? 'active' : ''}`}
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        className={'build-btn'}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? 'Building your itinerary...' : (
          <>
            Build My Itinerary <AutoAwesomeIcon />
          </>
        )}
      </button>

      <p className={'build-form-note'}>
        🔒 Your preferences help us craft the perfect itinerary for you.
      </p>
    </div>
  );
};

export default BuildForm;
