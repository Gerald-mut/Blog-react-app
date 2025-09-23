import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // returns a promise therefore we can use the .then method
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw Error("Failed to fetch the data");
        }
        return response.json();
      })
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      // This will catch anytype of network error when we cant connect to the server
      .catch((error) => {
        setIsLoading(false);
        setError(error.message);
      });
  }, [url]);
  return {data, isLoading, error};
}

export default useFetch;
