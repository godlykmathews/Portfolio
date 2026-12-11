import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { posts } from "../posts.js";
import { mediumPosts } from "../medium-posts.js";

const archivePosts = [...posts, ...mediumPosts].sort((a, b) => b.date.localeCompare(a.date));

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));

function PostList({ items }) {
  return (
    <ul className="post-list">
      {items.map((post) => (
        <li key={post.url ?? post.slug}>
          <div className="post-meta">
            <time className="post-date" dateTime={post.date}>{formatDate(post.date)}</time>
            {post.url && <span className="post-source">Medium</span>}
          </div>
          <div>
            <h3 className="post-title">
              {post.url
                ? <a href={post.url}>{post.title}</a>
                : <Link to={`/blog/${post.slug}`}>{post.title}</Link>}
            </h3>
            {post.summary && <p className="post-summary">{post.summary}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LatestPosts() {
  if (!posts.length) return null;
  return (
    <section className="home-section writing-section" aria-labelledby="writing-heading">
      <div className="section-heading">
        <h2 id="writing-heading">From the blog</h2>
        <Link className="text-link" to="/blog">All posts</Link>
      </div>
      <PostList items={posts.slice(0, 1)} />
    </section>
  );
}

export function Blog() {
  const years = [
    ...new Set(archivePosts.map((post) => post.date.slice(0, 4))),
  ];
  return (
    <>
      <div className="page-heading">
        <h1>Blog</h1>
        <p className="lead">
          Project notes and articles from <a href="https://medium.com/@godlykmathews">my Medium profile</a>.
        </p>
      </div>
      {years.length ? (
        years.map((year) => (
          <section className="writing-year" key={year} aria-labelledby={`year-${year}`}>
            <h2 id={`year-${year}`}>{year}</h2>
            <PostList
              items={archivePosts.filter((post) =>
                post.date.startsWith(year),
              )}
            />
          </section>
        ))
      ) : (
        <p>No posts yet.</p>
      )}
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  if (!post)
    return (
      <div className="page-heading not-found">
        <h1>Post not found.</h1>
        <p>
          <Link className="text-link" to="/blog">Back to blog</Link>
        </p>
      </div>
    );
  return (
    <article className="post-body">
      <header className="post-header">
        <h1>{post.title}</h1>
        <time className="post-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        {post.tags.length > 0 && (
          <ul className="stack" aria-label="Tags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        )}
      </header>
      <PostContent key={post.slug} load={post.load} />
      <Link className="text-link" to="/blog">All posts</Link>
    </article>
  );
}

function PostContent({ load }) {
  const [content, setContent] = useState({ html: null, error: false });
  useEffect(() => {
    let active = true;
    load().then(
      (html) => {
        if (active) setContent({ html, error: false });
      },
      () => {
        if (active) setContent({ html: null, error: true });
      },
    );
    return () => {
      active = false;
    };
  }, [load]);
  if (content.error)
    return (
      <p role="alert">
        This post couldn't load.{" "}
        <a href={window.location.href}>Reload the page</a> to try again.
      </p>
    );
  if (content.html === null) return <p role="status">Loading post…</p>;
  // HTML comes from our build-time Markdown parser and sanitizer.
  return (
    <div
      className="markdown-content"
      dangerouslySetInnerHTML={{ __html: content.html }}
    />
  );
}
