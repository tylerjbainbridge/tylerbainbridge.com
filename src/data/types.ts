export interface LinkItem {
  link: string;
  text: string;
  /** A short quote from the article, without quote marks. */
  quote?: string;
}

export interface Album {
  artist: string;
  album: string;
  description?: string;
}
