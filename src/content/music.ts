/**
 * Playlist exibida no app Music. ATENÇÃO: faixas e artistas são EXEMPLOS;
 * troque pelas músicas que você realmente ouve. Não há áudio: é só uma prévia visual.
 */
import type { Photo } from './media';

export const PLAYLIST: { title: string; subtitle: string; gradient: string; cover?: Photo } = {
  title: 'Coding Mix',
  subtitle: 'Playlist · sample',
  gradient: 'linear-gradient(160deg, #1f3c88, #2fb59a)',
  /** Capa da playlist (opcional), em `public/media/`; sem ela aparece o gradiente. */
  // cover: { src: mediaUrl('capa.jpg'), alt: 'Capa da playlist' },
};

export interface Track {
  id: string;
  title: string;
  artist: string;
}

export const TRACKS: readonly Track[] = [
  { id: 't1', title: 'Sample Track 1', artist: 'Add your favorite artist' },
  { id: 't2', title: 'Sample Track 2', artist: 'Add your favorite artist' },
  { id: 't3', title: 'Sample Track 3', artist: 'Add your favorite artist' },
  { id: 't4', title: 'Sample Track 4', artist: 'Add your favorite artist' },
];
