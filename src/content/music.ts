/**
 * Playlist exibida no app Music: cinco faixas do Spotify. Não há áudio no celular:
 * a prévia é visual e cada faixa tem um link para abrir no Spotify.
 */
import type { Photo } from './media';

export const PLAYLIST: { title: string; subtitle: string; gradient: string; cover?: Photo } = {
  title: 'On Repeat',
  subtitle: 'Playlist · 5 songs',
  gradient: 'linear-gradient(160deg, #1f3c88, #2fb59a)',
  /** Capa da playlist (opcional), em `public/media/`; sem ela aparece o gradiente. */
  // cover: { src: mediaUrl('capa.jpg'), alt: 'Capa da playlist' },
};

export interface Track {
  id: string;
  title: string;
  artist: string;
  /** Link da faixa no Spotify. */
  url: string;
}

const spotify = (id: string) => `https://open.spotify.com/track/${id}`;

export const TRACKS: readonly Track[] = [
  { id: '31s1pfAuukn7r3HhCLdxZ1', title: 'BB (Garupa de Moto Amarela)', artist: 'Tim Bernardes', url: spotify('31s1pfAuukn7r3HhCLdxZ1') },
  { id: '3g5FrnRdbmDQyWNiDIprts', title: 'All Star - Ao Vivo', artist: 'Nando Reis', url: spotify('3g5FrnRdbmDQyWNiDIprts') },
  { id: '1mSxbLW7fKABfeY4lGpg0E', title: 'Velha Infância', artist: 'Tribalistas', url: spotify('1mSxbLW7fKABfeY4lGpg0E') },
  { id: '2v7ywbUzCgcVohHaKUcacV', title: 'Like a Prayer', artist: 'Madonna', url: spotify('2v7ywbUzCgcVohHaKUcacV') },
  { id: '73ZlmJxexVebFozgZhEhkd', title: 'O Children', artist: 'Nick Cave & The Bad Seeds', url: spotify('73ZlmJxexVebFozgZhEhkd') },
];
