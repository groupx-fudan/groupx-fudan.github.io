export const SITE = {
  title: 'Group X | Fudan University',
  shortName: 'Group X',
  description:
    'Group X is a theoretical spintronics group at Fudan University, led by Prof. Jiang Xiao. We study spin waves, magnetic textures, and spin-based computing.',
  url: 'https://groupx-fudan.github.io',
  email: 'xiaojiang@fudan.edu.cn',
  phone: '+86-21-31245235',
  address: {
    en: 'Physics Building S528, Jiangwan Campus, Fudan University, 2005 Songhu Road, Shanghai 200438, China',
    zh: '中国上海市淞沪路2005号，复旦大学江湾校区物理楼 S528，邮编 200438',
  },
  links: {
    scholar: 'https://scholar.google.com/citations?user=KR-JukUAAAAJ&hl=en',
    webofscience: 'https://webofscience.clarivate.cn/wos/author/record/B-1832-2008',
    researchgate: 'https://www.researchgate.net/profile/Jiang-Xiao-5',
    fudan: 'https://www.fudan.edu.cn/en/',
    physics: 'https://phys.fudan.edu.cn/',
  },
} as const;

export const NAV = [
  { key: 'research', href: '/research/' },
  { key: 'people', href: '/people/' },
  { key: 'publications', href: '/publications/' },
  { key: 'patents', href: '/patents/' },
  { key: 'tools', href: '/tools/' },
  { key: 'talks', href: '/talks/' },
  { key: 'teaching', href: '/teaching/' },
  { key: 'news', href: '/news/' },
] as const;
