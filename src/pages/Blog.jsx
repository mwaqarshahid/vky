import React from "react";
import { MEDIUM_URL, posts } from "../data/posts";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const formatPostDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-");
  const monthName = MONTHS[Number(month) - 1];
  if (!year || !monthName || !day) return isoDate;
  return `${Number(day)} ${monthName} ${year}`;
};

const ExternalIcon = () => (
  <svg
    className="post__action-icon"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const Blog = () => {
  return (
    <div className="blog">
      <header className="page__header">
        <h2 className="page__title">Blog</h2>
        <p className="blog__intro">
          Notes published on{" "}
          <a href={MEDIUM_URL} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          .
        </p>
      </header>

      {posts.length > 0 ? (
        <ol className="blog__list">
          {posts.map((post) => (
            <li className="blog__item" key={post.url}>
              <article className="post">
                <a
                  className="post__link"
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <time className="post__date" dateTime={post.date}>
                    {formatPostDate(post.date)}
                  </time>
                  <h3 className="post__title">{post.title}</h3>
                  <p className="post__excerpt">{post.excerpt}</p>
                  <span className="post__action">
                    Read on {post.source}
                    <ExternalIcon />
                  </span>
                </a>
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="blog__empty">New notes will show up here.</p>
      )}
    </div>
  );
};

export default Blog;
