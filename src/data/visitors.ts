export interface Visitor {
  year: number;
  name: string;
  nameZh?: string;
  affiliation: string;
}

export const visitors: Visitor[] = [
  { year: 2019, name: 'Vahram Grigoryan', nameZh: '华禾', affiliation: 'SUSTech' },
  { year: 2019, name: 'Gerrit E. W. Bauer', nameZh: '包格瑞', affiliation: 'Tohoku University' },
  { year: 2019, name: 'Weichao Yu', nameZh: '余伟超', affiliation: 'Tohoku University' },
  { year: 2019, name: 'Jin Lan', nameZh: '兰金', affiliation: 'Tianjin University' },
  { year: 2019, name: 'Peng Yan', nameZh: '严鹏', affiliation: 'UESTC' },
  { year: 2019, name: 'Yunshan Cao', nameZh: '曹云姗', affiliation: 'UESTC' },
  { year: 2018, name: 'Cheng Wang', nameZh: '汪晨', affiliation: 'UESTC' },
  { year: 2018, name: 'Hancheng Wang', nameZh: '王瀚晨', affiliation: 'Beihang University' },
  { year: 2017, name: 'Yaroslav Tserkovnyak', affiliation: 'UCLA' },
  { year: 2015, name: 'Gerrit E. W. Bauer', nameZh: '包格瑞', affiliation: 'Tohoku University' },
  { year: 2015, name: 'Matthew Daniels', affiliation: 'Carnegie Mellon University' },
  { year: 2014, name: 'Zhu Shaoqi', nameZh: '朱少奇', affiliation: 'Peking University' },
  { year: 2014, name: 'Yan Zhou', nameZh: '周艳', affiliation: 'University of Hong Kong' },
  { year: 2014, name: 'Daowei Wang', nameZh: '王道伟', affiliation: 'University of Hong Kong' },
  { year: 2013, name: 'Di Xiao', nameZh: '肖笛', affiliation: 'Carnegie Mellon University' },
  { year: 2013, name: 'Wang Yao', nameZh: '姚望', affiliation: 'University of Hong Kong' },
  { year: 2013, name: 'Xuhui Wang', nameZh: '王旭辉', affiliation: 'KAUST' },
  { year: 2013, name: 'Yanting Chen', nameZh: '陈彦廷', affiliation: 'TU Delft' },
  { year: 2012, name: 'Xuhui Wang', nameZh: '王旭辉', affiliation: 'KAUST' },
  { year: 2012, name: 'Wang Yao', nameZh: '姚望', affiliation: 'University of Hong Kong' },
  { year: 2010, name: 'Wang Yao', nameZh: '姚望', affiliation: 'University of Hong Kong' },
  { year: 2010, name: 'Xuhui Wang', nameZh: '王旭辉', affiliation: 'KAUST' },
  { year: 2010, name: 'Stefan Bretzel', affiliation: 'TU Delft' },
  { year: 2010, name: 'Fatemeh KakoJabori', affiliation: 'TU Delft' },
];
