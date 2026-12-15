// GitHub Pages serves the export under /landing-serverlessscanner; a local build serves it at the root.
export const basePath = process.env.GITHUB_ACTIONS ? '/landing-serverlessscanner' : '';

/** A file under public/, with the base path in front. */
export const asset = (path: string): string => `${basePath}/${path.replace(/^\//, '')}`;

export const links = {
  repo: 'https://github.com/LorenGrz/ServerlessScanner',
  portfolio: 'https://lorengrz.github.io/',
  email: 'mailto:lorenzograizzaro55@gmail.com',
} as const;

// The main action: the same words in the nav, the hero and the close (taste copy.md, rule 5).
export const mainAction = 'Ver el código';
