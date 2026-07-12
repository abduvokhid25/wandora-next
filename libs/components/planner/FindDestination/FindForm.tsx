import { useState } from 'react';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PeopleIcon from '@mui/icons-material/People';
import TuneIcon from '@mui/icons-material/Tune';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import CloseIcon from '@mui/icons-material/Close';
import { FIND_TRAVELER_OPTIONS } from '../planner.constants';
import { TourType } from '../../../enums/tour.enum';

const TOUR_TYPE_LABELS: Record<string, string> = {
  [TourType.ADVENTURE]: 'Adventure',
  [TourType.CULTURAL]:  'Cultural',
  [TourType.BEACH]:     'Beach & Relaxation',
  [TourType.HIKING]:    'Hiking & Nature',
  [TourType.CITY]:      'City Explorer',
};

const budgetOptions = ['$500 – $1,000', '$1,000 – $2,000', '$2,000 – $5,000', '$5,000+'];
const dayOptions = ['3 days', '5 days', '7 days', '10 days', '14 days'];
const travelStyleOptions = Object.values(TourType);
const travelerOptions = FIND_TRAVELER_OPTIONS.map((option) => option.label);
const climateOptions = ['Any', 'Warm & Sunny', 'Cool & Mild', 'Tropical', 'Winter / Snow'];
const INTEREST_CHIPS = ['Culture', 'Food', 'Nature', 'History', 'Adventure', 'Beach', 'Shopping', 'Nightlife'];

interface FindFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

const FindForm = ({ onSubmit, loading }: FindFormProps) => {
  const [formData, setFormData] = useState({
    budget: '$1,000 – $2,000',
    days: '5 days',
    travelStyle: TourType.CULTURAL,
    travelers: '2 Adults',
    climate: 'Warm & Sunny',
  });
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Culture', 'Food']);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const toggleInterest = (chip: string) => {
    setSelectedInterests((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
    );
  };

  const handleSubmit = () => {
    onSubmit({ ...formData, interests: selectedInterests.length ? selectedInterests : ['Culture'] });
  };

  return (
    <div className={'find-form'}>
      <div className={'find-form-header'}>
        <span className={'find-form-title'}>Your Travel Preferences</span>
        <TuneIcon className={'find-form-tune'} />
      </div>

      <div className={'find-form-body'}>
        {/* Budget */}
        <div className={'form-field'}>
          <label><AttachMoneyIcon /> Budget Range</label>
          <select value={formData.budget} onChange={(e) => handleChange('budget', e.target.value)}>
            {budgetOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        {/* Days + Travelers */}
        <div className={'form-row'}>
          <div className={'form-field'}>
            <label><CalendarTodayIcon /> Trip Duration</label>
            <select value={formData.days} onChange={(e) => handleChange('days', e.target.value)}>
              {dayOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div className={'form-field'}>
            <label><PeopleIcon /> Travelers</label>
            <select value={formData.travelers} onChange={(e) => handleChange('travelers', e.target.value)}>
              {travelerOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>

        {/* Interests chips */}
        <div className={'form-field'}>
          <label>Interests</label>
          <div className={'interest-chips'}>
            {INTEREST_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                className={`interest-chip${selectedInterests.includes(chip) ? ' active' : ''}`}
                onClick={() => toggleInterest(chip)}
              >
                {chip}
                {selectedInterests.includes(chip) && <CloseIcon />}
              </button>
            ))}
          </div>
        </div>

        {/* Travel Style + Climate */}
        <div className={'form-row'}>
          <div className={'form-field'}>
            <label><TuneIcon /> Travel Style</label>
            <select value={formData.travelStyle} onChange={(e) => handleChange('travelStyle', e.target.value)}>
              {travelStyleOptions.map((opt) => <option key={opt} value={opt}>{TOUR_TYPE_LABELS[opt]}</option>)}
            </select>
          </div>
          <div className={'form-field'}>
            <label><ThermostatIcon /> Climate</label>
            <select value={formData.climate} onChange={(e) => handleChange('climate', e.target.value)}>
              {climateOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>
      </div>

      <button className={'find-btn'} onClick={handleSubmit} disabled={loading}>
        {loading ? (
          'Generating…'
        ) : (
          <>
            <AutoAwesomeIcon /> Generate with AI
          </>
        )}
      </button>

      <p className={'find-form-note'}>
        🔒 Your preferences are private and secure.
      </p>
    </div>
  );
};

export default FindForm;
