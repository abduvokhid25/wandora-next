import { useState } from 'react';
import { Stack, Box } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PlaceIcon from '@mui/icons-material/Place';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

interface DayCardProps {
  day: {
    day: number;
    title: string;
    desc: string;
    totalCost: string;
    aiTip: string;
    activities: {
      time: string;
      title: string;
      desc: string;
      category: string;
      duration: string;
      cost: string;
    }[];
  };
}

const categoryColors: Record<string, string> = {
  History: '#c9922a',
  Food: '#2a9a4a',
  Nature: '#2a7ac9',
  Culture: '#9a2ac9',
  Shopping: '#c92a7a',
  default: '#6b7280',
};

const DayCard = ({ day }: DayCardProps) => {
  const [expanded, setExpanded] = useState<number[]>([0]);

  const toggleActivity = (index: number) => {
    setExpanded((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <Stack className={'day-card'}>
      {/* Day header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack>
          <h3 className={'day-title'}>{day.title}</h3>
          <p className={'day-desc'}>{day.desc}</p>
        </Stack>
        <span className={'day-cost'}>Total Cost: {day.totalCost}</span>
      </Stack>

      {/* Activities */}
      <Stack className={'activities'}>
        {day.activities.map((activity, i) => (
          // @ts-ignore
          <Box key={i} className={'activity'}>
            {/* Timeline dot */}
            <Box className={'timeline'}>
              <Box className={'timeline-dot'} />
              {i < day.activities.length - 1 && (
                <Box className={'timeline-line'} />
              )}
            </Box>

            {/* Activity content */}
            <Box className={'activity-content'}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
                className={'activity-header'}
                onClick={() => toggleActivity(i)}
              >
                <Stack direction="row" gap="16px" alignItems="flex-start">
                  <img
                    src={`https://picsum.photos/seed/${encodeURIComponent(activity.title)}/200/150`}
                    alt={activity.title}
                    style={{
                      width: '80px',
                      height: '64px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/img/hero/Greece.jpeg';
                    }}
                  />
                  <Stack>
                    <Stack direction="row" alignItems="center" gap="8px">
                      <span className={'activity-time'}>
                        <AccessTimeIcon /> {activity.time}
                      </span>
                    </Stack>
                    <span className={'activity-title'}>{activity.title}</span>
                    <Stack direction="row" gap="8px" className={'activity-tags'}>
                      <span
                        className={'activity-tag'}
                        style={{
                          color: categoryColors[activity.category] || categoryColors.default,
                          borderColor: categoryColors[activity.category] || categoryColors.default,
                        }}
                      >
                        {activity.category}
                      </span>
                    </Stack>
                  </Stack>
                </Stack>

                <Stack direction="row" alignItems="center" gap="12px">
                  <PlaceIcon className={'map-icon'} />
                  {expanded.includes(i) ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )}
                </Stack>
              </Stack>

              {/* Expanded content */}
              {expanded.includes(i) && (
                <Box className={'activity-detail'}>
                  <p className={'activity-desc'}>{activity.desc}</p>
                  <Stack direction="row" gap="16px" className={'activity-meta'}>
                    <span>
                      <AccessTimeIcon /> {activity.duration}
                    </span>
                    <span>
                      <AttachMoneyIcon /> {activity.cost}
                    </span>
                  </Stack>
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Stack>

      {/* AI Tip */}
      {day.aiTip && (
        <Stack direction="row" gap="10px" className={'ai-tip'}>
          <TipsAndUpdatesIcon className={'tip-icon'} />
          <Stack>
            <span className={'tip-title'}>AI Tips for Day {day.day}</span>
            <span className={'tip-text'}>{day.aiTip}</span>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

export default DayCard;