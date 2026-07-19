import { useCallback, useState } from 'react';

export type GeolocationStatus = 'idle' | 'locating' | 'granted' | 'denied' | 'unsupported' | 'error';

interface GeolocationState {
  status: GeolocationStatus;
  position: { lat: number; lng: number } | null;
  errorMessage: string | null;
}

/**
 * Wraps the browser Geolocation API with the states a UI actually needs:
 * idle -> locating -> granted | denied | error | unsupported.
 *
 * Nothing here touches the Zustand store — this is deliberately local/
 * self-contained so it can be dropped into ProduceMap, the marketplace
 * filter bar, or a listing form's "use my current location" button
 * without any store changes.
 */
export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    status: 'idle',
    position: null,
    errorMessage: null,
  });

  const request = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setState({ status: 'unsupported', position: null, errorMessage: 'Geolocation is not supported on this device.' });
      return;
    }

    setState((s) => ({ ...s, status: 'locating', errorMessage: null }));

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          status: 'granted',
          position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          errorMessage: null,
        });
      },
      (err) => {
        const status: GeolocationStatus = err.code === err.PERMISSION_DENIED ? 'denied' : 'error';
        const errorMessage =
          err.code === err.PERMISSION_DENIED
            ? 'Location access was denied. You can still browse by county.'
            : 'Could not determine your location. Try again, or browse by county instead.';
        setState({ status, position: null, errorMessage });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5 * 60 * 1000 }
    );
  }, []);

  const clear = useCallback(() => {
    setState({ status: 'idle', position: null, errorMessage: null });
  }, []);

  return { ...state, request, clear };
}
