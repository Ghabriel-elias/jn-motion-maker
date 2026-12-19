import { useEffect, useState } from "react";

export function useElapsedSeconds(start = 0) {
  const [seconds, setSeconds] = useState(start);

  useEffect(() => {
    const id = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return seconds;
}
