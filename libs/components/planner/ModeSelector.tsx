import React from 'react';
import ExploreIcon from '@mui/icons-material/Explore';
import MapIcon from '@mui/icons-material/Map';

type PlannerMode = 'find' | 'build';

interface ModeSelectorProps {
  mode: PlannerMode;
  setMode: (mode: PlannerMode) => void;
}

const ModeSelector = ({ mode, setMode }: ModeSelectorProps) => {
  return (
    <div className={'mode-selector'}>
      <div className={'mode-tabs'}>
        <button
          className={`mode-tab${mode === 'find' ? ' active' : ''}`}
          onClick={() => setMode('find')}
        >
          <ExploreIcon />
          <span>Find My Destination</span>
        </button>
        <button
          className={`mode-tab${mode === 'build' ? ' active' : ''}`}
          onClick={() => setMode('build')}
        >
          <MapIcon />
          <span>Build My Itinerary</span>
        </button>
      </div>
    </div>
  );
};

export default ModeSelector;
