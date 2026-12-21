export interface CourseTerm {
  label: { en: string; zh: string };
  years: string;
  note?: { en: string; zh: string };
}

export interface Course {
  title: { en: string; zh: string };
  level?: { en: string; zh: string };
  terms: CourseTerm[];
}

export const fudanCourses: Course[] = [
  {
    title: { en: 'Quantum Mechanics I', zh: '量子力学 I' },
    terms: [
      {
        label: { en: 'Fall', zh: '秋季' },
        years: '2025 · 2023 · 2021 · 2020 · 2018 · 2016 · 2014 · 2012',
        note: {
          en: '2012 taught as teaching assistant for Prof. Su Ruken',
          zh: '2012 年担任苏汝铿教授助教',
        },
      },
      {
        label: { en: 'Spring', zh: '春季' },
        years: '2025 · 2023',
        note: { en: 'For mathematics majors', zh: '数学系' },
      },
    ],
  },
  {
    title: { en: 'Quantum Mechanics II', zh: '量子力学 II' },
    terms: [
      {
        label: { en: 'Spring', zh: '春季' },
        years: '2026 · 2024 · 2022 · 2021 · 2020 · 2019',
      },
      {
        label: { en: 'Fall', zh: '秋季' },
        years: '2017 · 2015',
        note: { en: 'For graduate students', zh: '研究生课程' },
      },
    ],
  },
  {
    title: { en: 'Advanced Electrodynamics', zh: '高等电动力学' },
    level: { en: 'Graduate course', zh: '研究生课程' },
    terms: [
      {
        label: { en: 'Spring', zh: '春季' },
        years: '2013 · 2011 · 2010',
      },
    ],
  },
  {
    title: { en: 'College Physics', zh: '大学物理' },
    terms: [
      {
        label: { en: 'Fall', zh: '秋季' },
        years: '2011',
        note: { en: 'Medical school', zh: '医学院' },
      },
      {
        label: { en: 'Spring', zh: '春季' },
        years: '2014 · 2012',
        note: { en: 'For mathematics majors', zh: '数学系' },
      },
    ],
  },
];

export interface ReadingCourse {
  term: { en: string; zh: string };
  title: string;
  titleZh?: string;
  reading: string;
  participants?: string[];
  featured?: boolean;
}

export const readingCourses: ReadingCourse[] = [
  {
    term: { en: 'Fall 2026', zh: '2026 秋' },
    title: 'SYNC: The Emerging Science of Spontaneous Order',
    titleZh: '同步：自发秩序的新兴科学',
    reading: 'Strogatz, S. H. (Hyperion, 2003)',
    participants: ['许从睿', '熊霖', '黄荣郅', '衣沛如', '于欣泓', '戴晴琴', '陈斌', '马若般', '汪崇州', '肖勃', '曾祥山', '夏子安', '方宇舜', '赵霁明', '陈进铭', '余伟超', '肖江'],
    featured: true,
  },
  {
    term: { en: 'Spring 2026', zh: '2026 春' },
    title: 'Top Ten Ideas of Physics: Foundations for Understanding the Universe',
    titleZh: '物理学的十大思想：理解宇宙的基础',
    reading: 'Zee, A. (Princeton University Press, 2025)',
    participants: ['衣沛如', '王昱天', '许从睿', '夏子安', '熊霖', '曾祥山', '黄荣郅', '陈斌', '马若般', '王炯杰', '刘允文', '戴晴琴', '汪崇州', '肖江'],
    featured: true,
  },
  {
    term: { en: 'Fall 2025', zh: '2025 秋' },
    title: 'A Different Universe: Reinventing Physics From the Bottom Down',
    titleZh: '不同的宇宙：自下而上重新发明物理学',
    reading: 'Laughlin, R. B. (Basic Books, 2005)',
    participants: ['肖江', '余伟超', '戴晴琴', '熊霖', '黄荣郅', '许从睿', '汪崇州', '曾祥山', '夏子安', '刘允文', '王炯杰', '马若般', '方宇舜', '陈斌', '王昱天', '张环宇'],
    featured: true,
  },
  {
    term: { en: 'Spring 2025', zh: '2025 春' },
    title: 'Sleeping Beauties in Theoretical Physics: 26 Surprising Insights',
    titleZh: '理论物理中的“睡美人”：26 个令人惊讶的洞见',
    reading: 'Padmanabhan, T. (Springer, Cham, 2015)',
    participants: ['肖江', '余伟超', '戴晴琴', '熊霖', '黄荣郅', '张环宇', '汪崇州', '夏子安', '刘允文', '王炯杰', '王昱天', '方宇舜', '陈斌', '马若般', '许从睿'],
    featured: true,
  },
  {
    term: { en: 'Fall 2024', zh: '2024 秋' },
    title: 'Probability and Computing',
    titleZh: '概率与计算',
    reading: 'Mitzenmacher, M. & Upfal, E. (Cambridge University Press, 2017)',
    participants: ['戴晴琴', '张环宇', '马若般', '夏子安', '王昱天', '华辰松', '黄荣郅', '熊霖', '汪崇州', '刘允文', '肖江', '王炯杰', '陈斌', '余伟超', '方宇舜', '曾祥山'],
    featured: true,
  },
  {
    term: { en: 'Spring 2024', zh: '2024 春' },
    title: 'The Laws of Thermodynamics: A Very Short Introduction',
    titleZh: '热力学定律：牛津通识读本',
    reading: 'Atkins, P. W. (Oxford University Press, 2010)',
    participants: ['汪崇州', '王炯杰', '王昱天', '夏子安', '肖江', '熊霖', '余伟超', '张环宇', '陈斌', '方宇舜', '华辰松', '黄荣郅', '刘允文', '马若般'],
  },
  {
    term: { en: 'Spring 2024', zh: '2024 春' },
    title: 'Combinatorics: A Very Short Introduction',
    titleZh: '组合数学：牛津通识读本',
    reading: 'Wilson, R. J. (Oxford University Press, 2016)',
    participants: ['陈斌', '方宇舜', '华辰松', '黄荣郅', '刘允文', '马若般', '童俐文', '汪崇州', '王炯杰', '王昱天', '夏子安', '肖江', '熊霖', '余伟超', '张环宇'],
  },
  {
    term: { en: 'Fall 2023', zh: '2023 秋' },
    title: 'Fly by Night Physics',
    titleZh: '夜间飞行物理学',
    reading: 'Zee, A. (Princeton University Press, 2020)',
    participants: ['陈斌', '方宇舜', '汪崇州', '黄荣郅', '刘允文', '马若般', '舒驰', '华辰松', '王炯杰', '王昱天', '夏子安', '肖江', '熊霖', '叶镇嘉', '余伟超', '张环宇'],
  },
  {
    term: { en: 'Spring 2023', zh: '2023 春' },
    title: 'Mathematical Physics: A Modern Introduction to Its Foundations',
    titleZh: '数学物理：其基础的现代导论',
    reading: 'Hassani, S. (Springer, 2013), Chapter 1 onward',
  },
  {
    term: { en: 'Fall 2022', zh: '2022 秋' },
    title: 'The Variational Principles of Mechanics',
    titleZh: '力学的变分原理',
    reading: 'Lanczos, C. (Dover Publications, 1986)',
    participants: ['王炯杰', '王昱天', '刘允文', '夏子安', '华辰松', '汪崇州', '马若般', '余伟超', '肖江'],
  },
  {
    term: { en: 'Spring 2022', zh: '2022 春' },
    title: 'Superconductivity',
    titleZh: '超导',
    reading: 'Ginzburg, V. & Andryushin, E. A. (World Scientific, 2004)',
    participants: ['王炯杰', '王昱天', '刘允文', '张家斌', '夏子安', '余伟超', '肖江'],
  },
  {
    term: { en: 'Fall 2021', zh: '2021 秋' },
    title: 'Non-Hermitian Physics',
    titleZh: '非厄米物理',
    reading: 'Ashida, Y., Gong, Z. & Ueda, M. Advances in Physics 69, 249–435 (2020)',
    participants: ['王炯杰', '王昱天', '刘允文', '陈锡恒', '张家斌', '夏子安', '雷敏', '丁浩轶', '张贺皖', '舒畅', '汪崇州', '余伟超', '肖江'],
  },
  {
    term: { en: 'Spring 2021', zh: '2021 春' },
    title: 'Synchronization: A Universal Concept in Nonlinear Sciences',
    titleZh: '同步：非线性科学中的普遍概念',
    reading: 'Pikovsky, A., Rosenblum, M. & Kurths, J. (Cambridge University Press, 2001)',
    participants: ['王炯杰', '王昱天', '刘允文', '陈锡恒', '张家斌', '肖江'],
  },
  {
    term: { en: 'Fall 2020', zh: '2020 秋' },
    title: 'Discourse on Fourier Series',
    titleZh: '傅里叶级数论',
    reading: 'Lanczos, C. (SIAM, 2016)',
    participants: ['王炯杰', '王昱天', '刘允文', '曹景煜', '陈锡恒', '张家斌', '肖江'],
  },
  {
    term: { en: 'Fall 2019', zh: '2019 秋' },
    title: 'Micromagnetics with COMSOL',
    titleZh: '用 COMSOL 做微磁学',
    reading: 'Several LLG models implemented in COMSOL',
    participants: ['胡雯婕', '廖阳辉', '王炯杰', '王昱天', '刘允文', '陈锡恒', '张家斌', '余伟超', '肖江'],
  },
  {
    term: { en: 'Fall 2019', zh: '2019 秋' },
    title: 'The Versatile Soliton',
    titleZh: '多才多艺的孤子',
    reading: 'Filippov, A. T. (Birkhäuser, 2000)',
    participants: ['王昱天', '王炯杰', '张宗帅', '曹景煜', '刘允文', '张家斌', '肖江'],
  },
  {
    term: { en: 'Spring 2019', zh: '2019 春' },
    title: 'Introduction to Superconducting Quantum Computation',
    titleZh: '超导量子计算导论',
    reading: 'Wendin, G. & Shumeiko, V. S., arXiv:cond-mat/0508729; Gambetta, J. M. et al., npj Quantum Information 3, 2 (2017)',
    participants: ['邹杰', '刘文博', '羊远哲', '朱津纬', '石申阳', '王炯杰', '叶梦', '张家斌', '余伟超', '肖江'],
  },
  {
    term: { en: 'Fall 2018', zh: '2018 秋' },
    title: 'Introduction to Quantum Computation and Information',
    titleZh: '量子计算与量子信息导论',
    reading: 'Kaye, P., Laflamme, R. & Mosca, M. (Oxford University Press, 2007)',
    participants: ['李蕴婷', '李添翼', '刘文博', '卢鹏', '陈恭正', '张家斌', '余伟超', '肖江'],
  },
  {
    term: { en: 'Fall 2017', zh: '2017 秋' },
    title: 'Micromagnetics with COMSOL',
    titleZh: '用 COMSOL 做微磁学',
    reading: 'Several LLG models implemented in COMSOL',
    participants: ['赵元晟', '陈恭正', '张家斌', '余伟超', '兰金', '肖江'],
  },
  {
    term: { en: 'Spring 2017', zh: '2017 春' },
    title: 'Introduction to Neural Networks',
    titleZh: '神经网络导论',
    reading: 'Kroese, B. & van der Smagt, P. (1996)',
    participants: ['赵元晟', '宋鸿康', '陈恭正', '张家斌', '余伟超', '兰金', '肖江'],
  },
  {
    term: { en: 'Fall 2016', zh: '2016 秋' },
    title: 'Solid State Physics',
    titleZh: '固体物理',
    reading: 'Arovas, D., Lecture Notes on Solid State Physics (UCSD, 2015)',
    participants: ['赵元晟', '宋鸿康', '陈恭正', '张家斌', '余伟超', '兰金', '肖江'],
  },
];
