export interface Patent {
  title?: { en: string; zh: string };
  number: string;
  application?: string;
  inventors?: string;
  filed?: string;
  granted?: string;
  note?: { en: string; zh: string };
}

const patentList: Patent[] = [
  {
    title: {
      en: 'A computing device and its computing method',
      zh: '一种计算器件及其计算方法',
    },
    number: 'ZL 2018 1 0913713.5',
    inventors: 'Xiao, J., Yu, W. & Lan, J.',
    filed: '2018-08-10',
    granted: '2021-01-01',
  },
  {
    title: {
      en: 'Logic computing',
      zh: '逻辑计算',
    },
    number: 'US 16/420,067',
    note: { en: 'US Patent Application', zh: '美国专利申请' },
    inventors: 'Xiao, J., Yu, W. & Lan, J.',
    filed: '2019-05-22',
  },
  {
    title: {
      en: 'Method and system for coupling any two qubits in a multi-qubit superconducting system',
      zh: '多超导量子比特中任意两个比特耦合的方法及其系统',
    },
    number: 'ZL 2018 1 0380235.6',
    inventors: 'Yu, D., Wu, J., Xiao, J., Chen, Y., Chen, W. & Weng, W.',
    filed: '2018-04-25',
    granted: '2020-04-17',
  },
  {
    title: { en: 'A spin-wave wave plate', zh: '一种自旋波波片' },
    number: 'ZL 2016 1 1261974.0',
    inventors: 'Lan, J., Yu, W. & Xiao, J.',
    filed: '2016-12-31',
    granted: '2019-05-31',
  },
  {
    title: {
      en: 'A spin-wave polarizer with selective filtering',
      zh: '一种具有选择性滤波特性的自旋波起偏器',
    },
    number: 'ZL 2016 1 1261990.X',
    inventors: 'Yu, W., Lan, J. & Xiao, J.',
    filed: '2016-12-31',
    granted: '2019-05-31',
  },
  {
    title: {
      en: 'A spin-wave diode with unidirectional transmission',
      zh: '一种具有单向导通特性的自旋波二极管',
    },
    number: 'ZL 2015 1 0103742.1',
    inventors: 'Yu, W., Lan, J. & Xiao, J.',
    filed: '2015-03-10',
    granted: '2017-12-01',
  },
  {
    title: {
      en: 'A spin-wave directional transmission waveguide structure',
      zh: '一种自旋波定向传输波导结构',
    },
    number: 'ZL 2015 1 0123320.0',
    inventors: 'Lan, J., Yu, W. & Xiao, J.',
    filed: '2015-03-20',
    granted: '2017-11-10',
  },
  {
    title: {
      en: 'A reconfigurable spin-wave waveguide network based on magnetic domain walls',
      zh: '一种基于磁畴壁的可重构自旋波导线网络',
    },
    number: 'ZL 2015 1 0457444.2',
    inventors: 'Yu, W. & Xiao, J.',
    filed: '2015-07-30',
    granted: '2017-07-28',
  },
  {
    title: {
      en: 'True random number generator',
      zh: '真随机数生成器',
    },
    number: 'ZL 2022 1 1003034.7',
    application: 'CN202211003034.7',
    inventors: 'Xiao, J. & Chen, X.',
    filed: '2022-08-19',
  },
];

// Newest first, using the grant date when available and the filing date otherwise.
export const patents = patentList.sort((a, b) =>
  (b.granted ?? b.filed ?? '').localeCompare(a.granted ?? a.filed ?? '')
);
