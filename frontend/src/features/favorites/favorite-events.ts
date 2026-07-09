"use client";

export const favoriteUpdatedEventName = "smartorder:favorites-updated";

export type FavoriteUpdatedEventDetail = {
  countDelta?: number;
  isFavorite?: boolean;
  productId?: string;
};

export function emitFavoriteUpdated(detail: FavoriteUpdatedEventDetail) {
  window.dispatchEvent(
    new CustomEvent<FavoriteUpdatedEventDetail>(favoriteUpdatedEventName, {
      detail,
    }),
  );
}

export function listenFavoriteUpdated(
  listener: (detail: FavoriteUpdatedEventDetail) => void,
) {
  function handleFavoriteUpdated(event: Event) {
    listener((event as CustomEvent<FavoriteUpdatedEventDetail>).detail);
  }

  window.addEventListener(favoriteUpdatedEventName, handleFavoriteUpdated);

  return () => {
    window.removeEventListener(favoriteUpdatedEventName, handleFavoriteUpdated);
  };
}
