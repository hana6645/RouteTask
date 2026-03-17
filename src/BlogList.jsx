import { Link } from "react-router-dom";

function BlogList({ blogs }) {
  return (
    <div>
      <h2>ALL BLOGS</h2>
      {blogs.map((blog) => (
        <div key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>
            <h3>{blog.title}</h3>
          </Link>
        </div>
      ))}
      <Link to="/createblog">create new blog </Link>
    </div>
  );
}

export default BlogList;