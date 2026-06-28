import { useState } from 'react';
import { Stack, Box } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import MapIcon from '@mui/icons-material/Map';
import DayCard from './DayCard';
import { getDestinationImage } from '../planner.constants';

interface ItineraryViewProps {
  itinerary: any;
}

const ItineraryView = ({ itinerary }: ItineraryViewProps) => {
  const [activeDay, setActiveDay] = useState(0);
  const plan = itinerary?.generatedPlan as { days: any[] };

  if (!plan?.days) return null;

  const coverImage = getDestinationImage(itinerary.destination);

  return (
    <Stack className={'itinerary-view'}>
      {/* Cover image */}
      {coverImage && (
        <Box
          className={'itinerary-cover'}
          style={{ backgroundImage: `url(${coverImage})` }}
        />
      )}

      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" alignItems="center" gap="8px">
          <AutoAwesomeIcon className={'ai-icon'} />
          <span className={'ai-label'}>AI Generated Plan</span>
        </Stack>
        <Stack direction="row" gap="12px">
          <button className={'save-plan-btn'}>
            <BookmarkBorderIcon /> Save Plan
          </button>
          <button className={'book-btn'}>
            <CalendarMonthIcon /> Book Tours
          </button>
        </Stack>
      </Stack>

      {/* Title */}
      <h2 className={'itinerary-title'}>
        {itinerary.days}-Day {itinerary.destination} Itinerary
      </h2>

      {/* Meta */}
      <Stack direction="row" gap="16px" className={'itinerary-meta'}>
        <span><PeopleIcon /> {itinerary.people} Adults</span>
        <span>•</span>
        <span>⏱ Balanced Pace</span>
        <span>•</span>
        <span><AttachMoneyIcon /> {itinerary.budget} per person</span>
      </Stack>

      {/* Day tabs */}
      <Stack direction="row" gap="8px" className={'day-tabs'}>
        {plan.days.map((day: any, i: number) => (
          <Box
            key={i}
            className={`day-tab ${activeDay === i ? 'active' : ''}`}
            onClick={() => setActiveDay(i)}
          >
            Day {day.day}
          </Box>
        ))}
      </Stack>

      {/* Active day content */}
      <DayCard day={plan.days[activeDay]} />

      {/* Footer */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        className={'itinerary-footer'}
      >
        <Stack direction="row" alignItems="center" gap="8px">
          <AutoAwesomeIcon className={'ai-icon'} />
          <span className={'footer-note'}>
            This itinerary is 100% personalized for you.
          </span>
        </Stack>
        <button className={'map-btn'}>
          <MapIcon /> View on Map
        </button>
      </Stack>
    </Stack>
  );
};

export default ItineraryView;