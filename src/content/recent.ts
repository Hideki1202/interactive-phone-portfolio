/**
 * "What I've been up to": posts do LinkedIn, resumidos em inglês. Cada card leva ao post original.
 * O texto é um resumo do que o post diz, não uma tradução literal.
 */
export interface RecentPost {
  id: string;
  title: string;
  summary: string;
  /** Link público do post no LinkedIn. */
  url: string;
}

export const RECENT_POSTS: readonly RecentPost[] = [
  {
    id: 'picpay-two-years',
    title: 'Two years at PicPay',
    summary:
      'I started in the IT team at PicPay and, in my second year, moved to A&E (Audiences and Ecosystems), where I work on features for PicPay Shop: delivery, event tickets and flight tickets, among others.',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7507785317526208512/',
  },
  {
    id: 'oxford-climate',
    title: 'Oxford Climate Change Challenge',
    summary:
      'With a team from Instituto J&F, I took part in the Oxford Climate Change Challenge and submitted YBY, a bioreflective panel that cools school spaces passively, aimed at places with little infrastructure.',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7507776596389490689/',
  },
  {
    id: 'expotech-kronos',
    title: 'Presenting Kronos at ExpoTech',
    summary:
      'I helped build Kronos, a task management platform, and presented it at ExpoTech, the technology fair of Instituto J&F, where students show the apps and projects they built during the year.',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7399281833970126848/',
  },
  {
    id: 'agile-workshop',
    title: 'Agile methods for first-year students',
    summary:
      'Together with classmates, I taught an agile methodologies workshop (Scrum, Kanban and sprints) to first-year students at Germinare Tech, to support their interdisciplinary project.',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7333496888333099008/',
  },
];
