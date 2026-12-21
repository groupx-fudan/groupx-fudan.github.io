export interface Grant {
  years: string;
  title: { en: string; zh: string };
  category: { en: string; zh: string };
  code: string;
}

export const grants: Grant[] = [
  {
    years: '2018–2020',
    title: { en: 'Spintronics', zh: '自旋电子学' },
    category: { en: 'NSFC Excellent Young Scholars', zh: '国家自然科学基金优秀青年基金' },
    code: '11722430',
  },
  {
    years: '2015–2018',
    title: {
      en: 'Theory of spin-wave excitation, transport, and detection in magnetic insulators and their applications',
      zh: '磁性绝缘体中的自旋波激发、传输、探测及其应用的理论研究',
    },
    category: { en: 'NSFC General Program', zh: '国家自然科学基金面上项目' },
    code: '11474065',
  },
  {
    years: '2011–2013',
    title: {
      en: 'Generalized transport theory in nanostructures',
      zh: '纳米结构中的广义输运理论',
    },
    category: { en: 'NSFC Young Scientists Fund', zh: '国家自然科学基金青年基金' },
    code: '11004036',
  },
  {
    years: '2010',
    title: {
      en: 'Spin caloritronics in magnetic structures',
      zh: '磁性结构中的自旋热电效应的研究',
    },
    category: { en: 'NSFC Director’s Fund', zh: '国家自然科学基金科学部主任基金' },
    code: '10944004',
  },
];
