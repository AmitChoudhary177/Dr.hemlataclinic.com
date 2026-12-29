
import React from "react";

const blogs = [
  {
    category: "SKIN CARE",
    title: "Daily Skincare Routine for Healthy and Glowing Skin",
    description: "Learn about cleansing, moisturising and sun protection for a healthy skincare routine.",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "ACNE CARE",
    title: "Acne Problems: Causes and Effective Skin Care",
    description: "Understand common acne triggers and the importance of suitable skincare and expert guidance.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "HAIR CARE",
    title: "Common Reasons Behind Hair Fall",
    description: "Explore possible reasons for hair fall and simple habits that support healthy hair.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "PIGMENTATION",
    title: "Understanding Pigmentation and Uneven Skin Tone",
    description: "Learn about pigmentation, sun exposure and daily habits for better skin care.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "SKIN WELLNESS",
    title: "Why Is Sunscreen Important for Your Skin?",
    description: "Understand how sun protection fits into a daily skincare routine throughout the year.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "HAIR WELLNESS",
    title: "How to Build a Healthy Hair Care Routine",
    description: "Discover useful hair washing, scalp care and hair maintenance practices.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Blog() {
  return (
    <section className="blog-page">

      <div className="blog-hero">
        <span className="blog-label">BLOG & SKINCARE INSIGHTS</span>
        <h1>Explore Our <span>Latest Blogs</span></h1>
        <p>
          Helpful information, skincare tips and hair care insights
          for your everyday wellness.
        </p>
      </div>

      <div className="blog-container">

        <div className="blog-heading">
          <span className="blog-label">OUR ARTICLES</span>
          <h2>Latest Skin & Hair <span>Care Blogs</span></h2>
          <p>Explore our latest articles and wellness guides.</p>
        </div>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <article className="blog-card" key={index}>

              <div className="blog-image">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                />
                <span className="blog-category">
                  {blog.category}
                </span>
              </div>

              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>

                <a href="/contact">
                  Know More →
                </a>
              </div>

            </article>
          ))}
        </div>

        <div className="blog-cta">
          <h2>Take Care of Your Skin & Hair</h2>
          <p>
            Connect with Dr. Hemlata Skin & Hair Clinic
            for consultation and personalised guidance.
          </p>
          <a href="/contact">Contact Us →</a>
        </div>

        <p className="blog-disclaimer">
          Disclaimer: Blog content is for general educational purposes
          and does not replace professional medical consultation.
        </p>

      </div>
    </section>
  );
}
