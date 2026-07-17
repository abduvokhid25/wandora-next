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
      <section className={'planner-hero'}>
        <div className={'planner-hero__bg'} />
        <div className={'planner-hero__overlay'} />
        <div className={'planner-hero__inner'}>
          <div className={'planner-hero__content'}>
            <span className={'planner-hero__eyebrow'}>
              <AutoAwesomeRoundedIcon />
              AI-Powered Planning
            </span>
            <h1>Plan Your Perfect Trip</h1>
            <p>Tell us your preferences and let AI craft a personalised itinerary — from hidden gems to iconic landmarks.</p>
          </div>
          <div className={'planner-powered-card'}>
            <div className={'planner-powered-card__icon'}>
              <SmartToyOutlinedIcon />
            </div>
            <div className={'planner-powered-card__text'}>
              <strong>Powered by AI</strong>
              <span>Thousands of travel experiences analysed for you.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mode Selector ── */}
      <ModeSelector mode={mode} setMode={setMode} />

      {/* ── Content ── */}
      {mode === 'find'  && <FindDestination />}
      {mode === 'build' && <BuildItinerary />}
    </div>
  );
};

export default withLayoutBasic(Planner);
