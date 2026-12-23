export const PROFILE_URL = 'https://www.pi.fyi/u/tyler';

// Which recs to show: music, film, and anything that points at a link.
const THING_TYPES = new Set([
  'music', 'song', 'album', 'artist', 'playlist',
  'film', 'movie',
  'link', 'youtube_video', 'newsletter', 'article',
]);

export interface Rec {
  title: string;
  link: string;
  text: string;
}

/** Reads a string from the page data, which is written as a JavaScript string. */
const unescape = (value = '') =>
  JSON.parse(`"${value.replace(/\\x([0-9a-f]{2})/gi, '\\u00$1')}"`) as string;

/**
 * Finds the recs in the data that pi.fyi puts in the public profile page.
 * The RSS feed is simpler, but it does not say what kind of thing a rec is.
 */
export function parseRecs(html: string): Rec[] {
  const string = '"((?:[^"\\\\]|\\\\.)*)"';
  const posts = html.split(/node:\$R\[\d+\]=\{__typename:"FeedItem"/).slice(1);

  return posts.flatMap((post) => {
    // Skip replies, star ratings, and re-recs.
    if (!/^,id:"\w+",type:"ADD_RECOMMENDATION"/.test(post)) return [];

    const id = post.match(/targetRec:\$R\[\d+\]=\{__typename:"Rec",id:"(\w+)"/)?.[1];
    const title = unescape(post.match(new RegExp(`[,{]title:${string}`))?.[1]).trim();
    const text = unescape(post.match(new RegExp(`[,{]content:${string}`))?.[1]).trim();
    const thing = post.match(/entity:\$R\[\d+\]=\{__typename:"Entity".*?,type:"(\w+)"/s)?.[1];
    const hasLink = post.includes('actualType:"LINK"');

    if (!id || !title || !(hasLink || (thing && THING_TYPES.has(thing)))) return [];
    return [{ title, text, link: `https://www.pi.fyi/rec/${id}` }];
  });
}

/** Tyler's newest matching recs. Returns an empty list if pi.fyi does not answer. */
export async function getRecs(max: number): Promise<Rec[]> {
  try {
    const response = await fetch(PROFILE_URL, {
      headers: { 'User-Agent': 'tylerbainbridge.com' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`profile returned ${response.status}`);

    const recs = parseRecs(await response.text());
    if (recs.length === 0) throw new Error('no recs found, the page format may have changed');
    return recs.slice(0, max);
  } catch (error) {
    console.error('Could not load pi.fyi recs:', error);
    return [];
  }
}
