import { MdArrowOutward } from "react-icons/md";
import { blogPosts } from "../data/siteData";
import "./styles/Blog.css";

const Blog = () => {
  return (
    <div className="blog-section section-container" id="blog">
      <div className="blog-container">
        <h2 className="blog-title">
          Blog <span>/</span> Build log
        </h2>
        <div className="blog-list">
          {blogPosts.map((post) => (
            <article className="blog-item" key={post.title}>
              <div className="blog-meta">
                <h5>{post.tag}</h5>
                <h5>{post.date}</h5>
              </div>
              <div className="blog-body">
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                {post.link && (
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                    className="blog-link"
                  >
                    Read <MdArrowOutward />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
