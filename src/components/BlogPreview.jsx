import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import { fetchBlogPosts } from "../services";
import "./BlogPreview.css";

export default function BlogPreview() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts().then((data) => {
      setBlogPosts(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <section className="blog-preview section"><div className="container"><p className="text-center">Loading blog posts...</p></div></section>;
  }

  return (
    <section className="blog-preview section">
      <div className="container">
        <div className="section-header text-center">
          <div className="gold-line mx-auto" />
          <h2>Our Blog</h2>
          <p>Latest news, insights, and tips from the real estate market</p>
        </div>

        <div className="blog-preview__grid">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              className="blog-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="blog-card__image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-card__content">
                <div className="blog-card__meta">
                  <span>
                    <Calendar size={14} /> {post.date}
                  </span>
                  <span>
                    <User size={14} /> {post.author}
                  </span>
                </div>
                <h3>
                  <Link to="#!">{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <Link to="#!" className="blog-card__read-more">
                  Read More <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
