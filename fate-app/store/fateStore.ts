import { create } from 'zustand';
import { PROFILES, type Profile } from '@/data/mock';

type FateState = {
  onboardingDone: boolean;
  locationSharing: boolean;
  likedIds: string[];
  passedIds: string[];
  mutualIds: string[];
  claimedVenueIds: string[];
  deck: Profile[];
  completeOnboarding: () => void;
  setLocationSharing: (on: boolean) => void;
  like: (id: string) => void;
  pass: (id: string) => void;
  claimVenue: (id: string) => void;
  resetDeck: () => void;
};

/** Simulate mutual match ~50% of the time for demo feel */
function shouldMutualMatch(id: string) {
  const hash = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return hash % 2 === 0;
}

export const useFateStore = create<FateState>((set, get) => ({
  onboardingDone: false,
  locationSharing: false,
  likedIds: [],
  passedIds: [],
  mutualIds: [],
  claimedVenueIds: [],
  deck: [...PROFILES],

  completeOnboarding: () => set({ onboardingDone: true }),

  setLocationSharing: (on) => set({ locationSharing: on }),

  like: (id) => {
    const { likedIds, mutualIds, deck } = get();
    if (likedIds.includes(id)) return;

    const nextLiked = [...likedIds, id];
    const nextMutual = shouldMutualMatch(id) ? [...mutualIds, id] : mutualIds;

    set({
      likedIds: nextLiked,
      mutualIds: nextMutual,
      deck: deck.filter((p) => p.id !== id),
    });
  },

  pass: (id) => {
    const { passedIds, deck } = get();
    set({
      passedIds: [...passedIds, id],
      deck: deck.filter((p) => p.id !== id),
    });
  },

  claimVenue: (id) => {
    const { claimedVenueIds } = get();
    if (claimedVenueIds.includes(id)) return;
    set({ claimedVenueIds: [...claimedVenueIds, id] });
  },

  resetDeck: () =>
    set({
      deck: [...PROFILES],
      likedIds: [],
      passedIds: [],
      mutualIds: [],
      claimedVenueIds: [],
    }),
}));
