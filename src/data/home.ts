export interface HomeItem {
  href: string;
  title: string;
  hint?: string;
  remark?: string;
}

export const projects: HomeItem[] = [
  {
    href: 'https://github.com/dundun6x/website',
    title: 'website',
    hint: 'github.com',
    remark: 'this site',
  },
  {
    href: 'https://github.com/dundun6x/dotfiles',
    title: 'dotfiles',
    hint: 'github.com',
    remark: 'shell and cli tool configs synced across machines',
  },
  {
    href: 'https://github.com/dundun6x/shelf-app',
    title: 'shelf-app',
    hint: 'github.com',
    remark: 'also known as not enough history',
  },
  {
    href: 'https://github.com/dundun6x/undr-lang',
    title: 'undr-lang',
    hint: 'github.com',
    remark: 'a functional markup language, inspired by typst',
  },
  {
    href: 'https://github.com/dundun6x/pi-manipulate',
    title: 'pi-manipulate',
    hint: 'github.com',
    remark: 'aggressive manipulation tool for pi coding agent',
  },
  {
    href: 'https://github.com/sixx-archive',
    title: 'sixx-archive',
    hint: 'github.com',
    remark: 'pretty empty, left most stuff on my old pc',
  },
];

export const socials: HomeItem[] = [
  {
    href: 'https://github.com/dundun6x',
    title: 'github',
    hint: 'github.com/dundun6x',
  },
  {
    href: 'mailto:dundun6x@gmail.com',
    title: 'email',
    hint: 'dundun6x@gmail.com',
  },
];

export const credits: HomeItem[] = [
  {
    href: 'https://dot.cards/miimows',
    title: 'miimows at videocult',
    remark: 'background artwork',
    hint: 'dot.cards',
  },
];
