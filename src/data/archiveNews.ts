export interface ArchiveNewsItem {
  date: string;
  title: { en: string; zh: string };
  url: string;
}

const base = 'http://www.physics.fudan.edu.cn/tps/people/jxiao/news/';

export const archiveNews: ArchiveNewsItem[] = [
  {
    date: '2010-07-24',
    title: {
      en: 'Spin Seebeck effect paper published in Nature Materials',
      zh: '自旋塞贝克效应论文发表于 Nature Materials',
    },
    url: `${base}spin-seebeck-effect-paper.html`,
  },
  {
    date: '2012-05-24',
    title: {
      en: 'Spin-wave excitation paper published in PRL',
      zh: '自旋波激发论文发表于 PRL',
    },
    url: `${base}paper-about-spin-wave-excit.html`,
  },
  {
    date: '2013-02-03',
    title: {
      en: 'Spin-torque oscillator paper published in PRB (Rapid)',
      zh: '自旋力矩振荡器论文发表于 PRB Rapid',
    },
    url: `${base}paper-about-spin-torque.html`,
  },
  {
    date: '2013-02-22',
    title: {
      en: 'Spin transport in metallic thin films published in PRB (Rapid)',
      zh: '金属薄膜自旋输运论文发表于 PRB Rapid',
    },
    url: `${base}paper-about-spin-transport.html`,
  },
  {
    date: '2013-10-29',
    title: {
      en: 'Dynamical spin-spin coupling in quantum dots published in EPL',
      zh: '量子点动力学自旋耦合论文发表于 EPL',
    },
    url: `${base}paper-about-dynamical-spin.html`,
  },
  {
    date: '2013-10-29',
    title: {
      en: 'Weichao Yu joins the group',
      zh: '余伟超加入课题组',
    },
    url: `${base}mr-yu-weichao-joins-our.html`,
  },
  {
    date: '2013-11-07',
    title: {
      en: 'Spin-wave excitation in ferromagnetic insulators published in PRB',
      zh: '铁磁绝缘体中的自旋波激发论文发表于 PRB',
    },
    url: `${base}paper-on-spin-wave-excitati.html`,
  },
  {
    date: '2014-06-02',
    title: {
      en: 'Wei Guo, Haosheng Shi, and Lingjun Zhou graduate',
      zh: '郭威、史豪晟、周凌君毕业',
    },
    url: `${base}paper-on-spin-pumping-in.html`,
  },
  {
    date: '2014-08-02',
    title: {
      en: 'Spin pumping in antiferromagnets published in PRL',
      zh: '反铁磁自旋泵浦论文发表于 PRL',
    },
    url: `${base}paper-on-spin-pumping-in-2.html`,
  },
  {
    date: '2014-09-02',
    title: {
      en: 'Vahram Grigoryan completes his postdoc',
      zh: 'Vahram Grigoryan 完成博士后研究',
    },
    url: `${base}vahram-finished-his-postdoc.html`,
  },
  {
    date: '2015-01-08',
    title: {
      en: 'Spin Hall effect by surface roughness',
      zh: '表面粗糙度诱导的自旋霍尔效应',
    },
    url: `${base}spin-hall-effect-by-surface.html`,
  },
  {
    date: '2016-10-12',
    title: { en: 'Spin-wave fiber', zh: '自旋波光纤' },
    url: `${base}spin-wave-fiber.html`,
  },
  {
    date: '2017-04-28',
    title: { en: 'Spin Summit 2017 workshop', zh: 'Spin Summit 2017 研讨会' },
    url: `${base}spin-summit-2017-workshop.html`,
  },
  {
    date: '2018-01-07',
    title: {
      en: 'Rashba spin-orbit magnetoresistance by interface engineering',
      zh: '界面工程调控 Rashba 自旋轨道磁电阻',
    },
    url: `${base}rashba-spin-orbit-magnetore-2.html`,
  },
  {
    date: '2018-06-01',
    title: {
      en: 'Weichao Yu defends his PhD thesis',
      zh: '余伟超博士论文答辩',
    },
    url: `${base}weichao-defense.html`,
  },
  {
    date: '2018-08-06',
    title: {
      en: 'Energy storage via topological spin textures',
      zh: '利用拓扑自旋结构储能',
    },
    url: `${base}rashba-spin-orbit-magnetore.html`,
  },
  {
    date: '2018-10-18',
    title: {
      en: 'Sailing a magnetic domain wall with polarized spin waves',
      zh: '用偏振自旋波驱动磁畴壁',
    },
    url: `${base}sailing-a-magnetic-domain.html`,
  },
];
