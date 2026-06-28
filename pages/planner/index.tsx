import React, { useState } from 'react';
import { NextPage } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import ModeSelector from '../../libs/components/planner/ModeSelector';
import FindDestination from '../../libs/components/planner/FindDestination/FindDestination';
import BuildItinerary from '../../libs/components/planner/BuildItinerary/BuildItinerary';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
});

type PlannerMode = 'find' | 'build';

const Planner: NextPage = () => {
  const [mode, setMode] = useState<PlannerMode>('find');

  return (
    <div className={'planner-page'}>
      {/* ── Hero ── */}
      <div className={'planner-hero'}>
        <div className={'planner-hero__left'}>
          <h1 className={'planner-hero__title'}>
            AI Travel Planner&nbsp;
            <AutoAwesomeRoundedIcon className={'planner-hero__spark'} />
          </h1>
          <p className={'planner-hero__sub'}>
            Tell us your preferences and let AI create<br />the perfect trip just for you.
          </p>
        </div>
        <div className={'planner-hero__right'}>
          <div
            className={'planner-hero__img'}
            style={{ backgroundImage: `url('/img/hero/ChatGPT Image Jun 15, 2026, 01_59_14 AM.png')` }}
          />
          <div className={'planner-powered-card'}>
            <div className={'planner-powered-card__icon'}>
              <SmartToyOutlinedIcon />
            </div>
            <div className={'planner-powered-card__text'}>
              <strong>Powered by AI</strong>
              <span>Our AI analyzes thousands of travel experiences to build your perfect trip.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mode Selector ── */}
      <ModeSelector mode={mode} setMode={setMode} />

      {/* ── Content ── */}
      {mode === 'find'  && <FindDestination />}
      {mode === 'build' && <BuildItinerary />}
    </div>
  );
};

export default withLayoutBasic(Planner);
