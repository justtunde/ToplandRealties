import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import "./BlogPreview.css";

const blogPosts = [
  {
    id: 1,
    title: "Step by Step Tips for Buying A House In Nigeria",
    excerpt: "Navigating the Nigerian real estate market can be challenging. Here is our comprehensive guide to buying your dream home.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    date: "May 26, 2022",
    author: "Admin",
  },
  {
    id: 2,
    title: "Things to consider when Searching for a Property for Rent in Lagos",
    excerpt: "Lagos is a vibrant city with diverse neighborhoods. Learn what to look out for when renting a property to ensure peace of mind.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    date: "June 12, 2022",
    author: "Admin",
  },
  {
    id: 3,
    title: "How To Buy A Property In Nigeria From Abroad Without Being Scammed",
    excerpt: "Diaspora investors often face risks when buying property back home. Follow these expert tips to secure your investment safely.",
    image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80",
    date: "July 05, 2022",
    author: "Admin",
  },
];

export default function BlogPreview() {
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
