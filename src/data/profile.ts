export const profile = {
  name: 'Luis Fernando Kawabata de Almeida',
  shortName: 'Luis Kawabata',
  title: 'Senior Unity Developer',
  specialty: 'C# and Gameplay Systems',
  githubUrl: 'https://github.com/LuisFKA',
  linkedinUrl: 'https://www.linkedin.com/in/luisfernandokawabatadealmeida/',
  email: 'luis.fernando.kawabata@gmail.com',
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const portfolioUrl = `${base}/`;
export const resumeUrl = `${base}/resume/`;
export const pdfUrl = `${base}/Luis_Fernando_Kawabata_CV_Final.pdf`;
