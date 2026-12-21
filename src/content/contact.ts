/** Perfil e links de contato exibidos no app Contacts e no Notes. */
export const REPO_URL = 'https://github.com/Hideki1202/interactive-phone-portfolio';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/matheus-hideki-oshiro-ueno/';

export const EMAIL = 'hidekimatheus12@gmail.com';
export const GITHUB_URL = 'https://github.com/Hideki1202';

import { mediaUrl, type Photo } from './media';

export interface Profile {
  name: string;
  initials: string;
  title: string;
  notes: string;
  /**
   * Sua foto de perfil, usada em todo o celular (Contacts, Messages, ProjTok, InstaMe).
   * Coloque o arquivo em `public/media/` e use, por exemplo:
   * `photo: { src: mediaUrl('perfil.jpg'), alt: 'Photo of Matheus' }`.
   * Sem foto, aparecem as iniciais.
   */
  photo?: Photo;
}

export const PROFILE: Profile = {
  name: 'Matheus Hideki Oshiro Ueno',
  initials: 'MH',
  /** Cargo exibido sob o nome; ajuste para o seu. */
  title: 'Software Developer',
  photo: { src: mediaUrl('profile.jpeg'), alt: 'Photo of Matheus' },
  notes: 'Feel free to reach out. I am always happy to chat about projects and opportunities.',
};

export const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from your portfolio')}`;
