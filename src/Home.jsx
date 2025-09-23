import { useEffect, useState } from "react";
import BlogList from "./BlogList";

const Home = () => {
  const [blogs, setBlogs] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null)

  useEffect(() => {
    // returns a promise therefore we can use the .then method
    fetch("http://localhost:8000/blogs")
      .then((response) => {
        if (!response.ok) {
          throw Error("Failed to fetch the data");
        }
        return response.json();
      })
      .then((data) => {
        setBlogs(data);
        setIsLoading(false);
      })
      // This will catch anytype of network error when we cant connect to the server
      .catch((error) => {
        setIsLoading(false);
        setError(error.message);
      });
  }, []);

  return (
    <div className="Home">
      {error && <div>{error}</div>}
      {isLoading && <div>loading...</div>}
      {blogs && <BlogList blogs={blogs} title="All blogs title" />}
    </div>
  );
};

export default Home;
