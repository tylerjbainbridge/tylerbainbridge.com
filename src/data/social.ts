import {
  siGithub,
  siInstagram,
  siLastdotfm,
  siLetterboxd,
  siSpotify,
  siX,
} from 'simple-icons';

// All icon paths use a 24x24 viewBox.
const envelope =
  'M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm.5 2.2v11.6h19V6.2L12 13.6 2.5 6.2Zm2.6-.2L12 11.3 18.9 6H5.1Z';

export const social = [
  { url: 'mailto:hello@tylerbainbridge.com', label: 'email', path: envelope },
  { url: 'https://www.instagram.com/tubbytyinthetub/', label: 'instagram', path: siInstagram.path },
  { url: 'https://x.com/tubbytyinthetub', label: 'twitter', path: siX.path },
  { url: 'https://www.last.fm/user/tylerbainbridge', label: 'last.fm', path: siLastdotfm.path },
  { url: 'https://letterboxd.com/tylerbainbridge/', label: 'letterboxd', path: siLetterboxd.path },
  { url: 'https://open.spotify.com/user/1286951915', label: 'spotify', path: siSpotify.path },
  { url: 'https://github.com/tylerjbainbridge', label: 'github', path: siGithub.path },
];
