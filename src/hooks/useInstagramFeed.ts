import { useEffect, useState } from 'react';
import { sanitizeExternalUrl } from '../lib/safeUrl';
import type { InstagramPost } from '../types/community';

type FeedState =
  | { status: 'loading' }
  | { status: 'live'; posts: InstagramPost[] }
  | { status: 'fallback' };

function isPost(value: unknown): value is InstagramPost {
  if (typeof value !== 'object' || value === null) return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.id === 'string' &&
    typeof post.title === 'string' &&
    typeof post.thumbnail === 'string' &&
    typeof post.publishedAt === 'string' &&
    !Number.isNaN(Date.parse(post.publishedAt)) &&
    typeof post.permalink === 'string' &&
    sanitizeExternalUrl(post.permalink)?.startsWith('https://www.instagram.com/') === true
  );
}

/** Loads posts from a same-origin feed; any failure or empty list means "fallback". */
export function useInstagramFeed(feed: 'reels' | 'updates'): FeedState {
  const [state, setState] = useState<FeedState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => controller.abort(), 10000);

    fetch(`/api/${feed}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((body: Record<string, unknown>) => {
        const items = body[feed];
        const posts = Array.isArray(items) ? items.filter(isPost) : [];
        if (active) setState(posts.length > 0 ? { status: 'live', posts } : { status: 'fallback' });
      })
      .catch(() => {
        if (active) setState({ status: 'fallback' });
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [feed]);

  return state;
}
