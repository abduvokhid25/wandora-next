import { useState } from 'react';
import { Stack } from '@mui/material';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/router';
import BuildForm from './BuildForm';
import ItineraryView from './ItineraryView';
import { CREATE_ITINERARY } from '../../../../apollo/user/mutation';
import { T } from '../../../types/common';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { getJwtToken } from '../../../auth';
import { sweetMixinErrorAlert } from '../../../sweetAlert';
import { normalizeBuildInterests } from '../planner.constants';

const BuildItinerary = () => {
  const router = useRouter();
  const [itinerary, setItinerary] = useState<any>(null);

  const [createItinerary, { loading }] = useMutation(CREATE_ITINERARY, {
    onCompleted: (data: T) => {
      setItinerary(data?.createItinerary);
    },
    onError: async (error) => {
      const message = error.graphQLErrors?.[0]?.message || error.message || 'Unable to build itinerary right now.';
      await sweetMixinErrorAlert(message);
    },
  });

  const handleSubmit = async (formData: any) => {
    if (!getJwtToken()) {
      await sweetMixinErrorAlert('Please login first to build and save your itinerary.');
      await router.push('/login');
      return;
    }

    const interests = normalizeBuildInterests(formData.interests);

    await createItinerary({
      variables: {
        input: {
          destination: formData.destination,
          days: formData.days,
          budget: formData.budget,
          people: formData.people,
          interests,
        },
      },
    });
  };

  return (
    <Stack className={'build-itinerary'} direction="row">
      {/* Chap — Forma */}
      <BuildForm onSubmit={handleSubmit} loading={loading} />

      {/* O'ng — Natija */}
      {itinerary ? (
        <ItineraryView itinerary={itinerary} />
      ) : (
        <Stack className={'itinerary-empty'}>
          <AutoAwesomeIcon className={'empty-icon'} />
          <p>Fill in your trip details and we'll build a personalized itinerary!</p>
        </Stack>
      )}
    </Stack>
  );
};

export default BuildItinerary;
