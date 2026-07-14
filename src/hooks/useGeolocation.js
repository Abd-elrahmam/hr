import { useState, useCallback } from "react";

// Wraps the browser Geolocation API for GPS-based attendance check-in/out
const useGeolocation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getPosition = useCallback(() => {
    setError(null);
    setLoading(true);
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const err = new Error("Geolocation is not supported by this browser");
        setError(err.message);
        setLoading(false);
        reject(err);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLoading(false);
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          setLoading(false);
          const message =
            err.code === 1
              ? "Location permission denied. Please enable location access."
              : "Unable to retrieve your location. Please try again.";
          setError(message);
          reject(new Error(message));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  }, []);

  return { getPosition, loading, error };
};

export default useGeolocation;
