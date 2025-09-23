import { useEffect, useState } from 'react';
import BlogList from "./BlogList";

const Home = () => {

    const [blogs, setBlogs] = useState(null)

  const handleDelete = (id) => {
    const newBlogs = blogs.filter(blog => blog.id !== id);
    setBlogs(newBlogs);
  }

  useEffect( () => {
    // returns a promise therefore we can use the .then method
    fetch('http://localhost:8000/blogs')
    .then(response => {
      return response.json()
    })
    .then(data => {
      setBlogs(data);
    })
  }, []);

    return (
        <div className="Home">
           {blogs && <BlogList blogs={blogs} title="All blogs title" handleDelete={handleDelete} />}
        </div>
     );
}

export default Home;
