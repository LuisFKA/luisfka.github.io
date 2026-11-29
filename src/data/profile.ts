export const profile = {
  name: 'Luis Fernando Kawabata de Almeida',
  shortName: 'Luis Kawabata',
  title: 'Unity Software Engineer',
  specialty: 'Gameplay & Systems Engineering',
  githubUrl: 'https://github.com/LuisFKA',
  linkedinUrl: 'https://www.linkedin.com/in/luisfernandokawabatadealmeida/',
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const portfolioUrl = `${base}/`;
