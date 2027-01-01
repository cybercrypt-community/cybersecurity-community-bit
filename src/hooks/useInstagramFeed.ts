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

type Posts = Record<'reels' | 'updates', InstagramPost[]>;

let request: Promise<Posts> | null = null;

/** Both sections share one request. */
function loadPosts(): Promise<Posts> {
  request ??= fetch('/api/posts', { signal: AbortSignal.timeout(10000) })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((body: Record<string, unknown>) => {
      const list = (items: unknown) => (Array.isArray(items) ? items.filter(isPost) : []);
      return { reels: list(body.reels), updates: list(body.updates) };
    });
  return request;
}

/** Loads one section's posts; any failure or empty list means "fallback". */
export function useInstagramFeed(section: keyof Posts): FeedState {
  const [state, setState] = useState<FeedState>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    loadPosts().then(
      (posts) => {
        if (!active) return;
        const items = posts[section];
        setState(items.length > 0 ? { status: 'live', posts: items } : { status: 'fallback' });
      },
      () => {
        if (active) setState({ status: 'fallback' });
      },
    );
    return () => {
      active = false;
    };
  }, [section]);

  return state;
}
