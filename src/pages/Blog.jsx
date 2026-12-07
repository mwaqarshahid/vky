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

const Blog = () => {
  return (
    <div className="page">
      <header className="page__header">
        <h2 className="page__title">Blog</h2>
      </header>
      <div className="page__content markdown">
        <p>
          Notes published on{" "}
          <a href={MEDIUM_URL} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          .
        </p>

        {posts.length > 0 ? (
          <ol className="blog__list">
            {posts.map((post) => (
              <li className="blog__item" key={post.url}>
                <article>
                  <time className="blog__date" dateTime={post.date}>
                    {formatPostDate(post.date)}
                  </time>
                  <h3 className="blog__title">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p>{post.excerpt}</p>
                  <p>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read on {post.source}
                    </a>
                  </p>
                </article>
              </li>
            ))}
          </ol>
        ) : (
          <p>New notes will show up here.</p>
        )}
      </div>
    </div>
  );
};

export default Blog;
