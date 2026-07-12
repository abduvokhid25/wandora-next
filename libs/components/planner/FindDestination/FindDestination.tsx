import { useRef, useState } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client';
import FindForm from './FindForm';
import DestinationResults from './DestinationResults';
import { GET_RECOMMENDED_DESTINATIONS } from '../../../../apollo/user/query';
import { CREATE_ITINERARY } from '../../../../apollo/user/mutation';
import { T } from '../../../types/common';
import { sweetMixinErrorAlert } from '../../../sweetAlert';
import { normalizeChipInterests, normalizeFindTravelerCount, normalizeTravelStyle } from '../planner.constants';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const FindDestination = () => {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [itinerary, setItinerary]     = useState<any>(null);
  const formRef = useRef<any>(null);

  const [createItinerary, { loading: itinLoading }] = useMutation(CREATE_ITINERARY, {
    onCompleted: (data: T) => {
      setItinerary(data?.createItinerary || null);
    },
    onError: async (error) => {
      const msg = error.graphQLErrors?.[0]?.message || error.message || 'Could not build itinerary.';
      await sweetMixinErrorAlert(msg);
    },
  });

  const [getDestinations, { loading: destLoading }] = useLazyQuery(GET_RECOMMENDED_DESTINATIONS, {
    onCompleted: (data: T) => {
      const dests: any[] = data?.getRecommendedDestinations || [];
      setDestinations(dests);

      if (dests.length === 0) return;

      const fd   = formRef.current;
      const top  = dests[0];
      const days = parseInt(fd.days, 10) || 5;
      const ppl  = normalizeFindTravelerCount(fd.travelers);
      const ints = Array.from(new Set([...normalizeChipInterests(fd.interests), ...normalizeTravelStyle(fd.travelStyle)]));

      createItinerary({
        variables: {
          input: {
            destination: top.name,
            days,
            budget: fd.budget,
            people: ppl,
            interests: ints,
          },
        },
      });
    },
    onError: async (error) => {
      const msg = error.graphQLErrors?.[0]?.message || error.message || 'Unable to find destinations.';
      await sweetMixinErrorAlert(msg);
    },
  });

  const loading = destLoading || itinLoading;

  const handleSubmit = (formData: any) => {
    formRef.current = formData;
    setDestinations([]);
    setItinerary(null);

    const days = parseInt(formData.days, 10) || 5;
    const ppl  = normalizeFindTravelerCount(formData.travelers);
    const ints = Array.from(new Set([...normalizeChipInterests(formData.interests), ...normalizeTravelStyle(formData.travelStyle)]));

    getDestinations({
      variables: {
        input: {
          days,
          budget: formData.budget,
          people: ppl,
          interests: ints,
        },
      },
    });
  };

  const handleRegenerate = () => {
    if (formRef.current) handleSubmit(formRef.current);
  };

  return (
    <div className={'find-destination'}>
      <FindForm onSubmit={handleSubmit} loading={loading} />

      {destinations.length > 0 ? (
        <DestinationResults
          destinations={destinations}
          itinerary={itinerary}
          itinLoading={itinLoading}
          onRegenerate={handleRegenerate}
          formData={formRef.current}
        />
      ) : destLoading ? (
        <div className={'rec-loading-panel'}>
          <AutoAwesomeIcon className={'loading-spark'} />
          <p>AI is finding your perfect destination…</p>
        </div>
      ) : (
        <div className={'rec-empty-panel'}>
          <span className={'rec-empty-spark'}>✦</span>
          <p>Fill in your preferences and let AI build the perfect trip for you!</p>
        </div>
      )}
    </div>
  );
};

export default FindDestination;
