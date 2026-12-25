import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface RatingSummary {
  average: number;
  count: number;
}

interface RatingContextValue {
  sellerRating: RatingSummary;
  riderRating: RatingSummary;
  addRatings: (sellerStars: number, riderStars: number) => void;
}

interface RatingState {
  sellerTotal: number;
  sellerCount: number;
  riderTotal: number;
  riderCount: number;
}

// Preserve the dashboard baselines shown in the product examples:
// Seller 4.8 stars from 120 ratings, Rider 4.9 stars from 80 ratings.
const INITIAL_RATINGS: RatingState = {
  sellerTotal: 4.8 * 120,
  sellerCount: 120,
  riderTotal: 4.9 * 80,
  riderCount: 80,
};

const RatingContext = createContext<RatingContextValue | null>(null);

export function RatingProvider({ children }: { children: ReactNode }) {
  const [ratings, setRatings] = useState<RatingState>(INITIAL_RATINGS);

  const addRatings = useCallback((sellerStars: number, riderStars: number) => {
    setRatings((previous) => ({
      sellerTotal: previous.sellerTotal + sellerStars,
      sellerCount: previous.sellerCount + 1,
      riderTotal: previous.riderTotal + riderStars,
      riderCount: previous.riderCount + 1,
    }));
  }, []);

  const value = useMemo(
    () => ({
      sellerRating: {
        average: ratings.sellerTotal / ratings.sellerCount,
        count: ratings.sellerCount,
      },
      riderRating: {
        average: ratings.riderTotal / ratings.riderCount,
        count: ratings.riderCount,
      },
      addRatings,
    }),
    [ratings, addRatings],
  );

  return (
    <RatingContext.Provider value={value}>{children}</RatingContext.Provider>
  );
}

export function useRatings() {
  const context = useContext(RatingContext);
  if (!context) {
    throw new Error('useRatings must be used inside a RatingProvider');
  }
  return context;
}
