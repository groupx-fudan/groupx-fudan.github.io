export const profile = {
  basics: [
    {
      label: { en: 'Name', zh: '姓名' },
      value: { en: 'XIAO, JIANG · 萧 江 · 肖 江', zh: 'XIAO, JIANG · 萧 江 · 肖 江' },
    },
    {
      label: { en: 'Year of birth', zh: '出生年份' },
      value: { en: '1979', zh: '1979' },
    },
    {
      label: { en: 'Place of birth', zh: '出生地' },
      value: { en: 'Jiangxi Province, China', zh: '中国江西省' },
    },
    {
      label: { en: 'Family', zh: '家庭' },
      value: {
        en: 'Married; one daughter (born 2012) and one son (born 2015).',
        zh: '已婚，育有一女（2012 年）和一子（2015 年）。',
      },
    },
  ],
  employment: [
    {
      period: { en: '01/2015 – present', zh: '2015.01 – 至今' },
      role: { en: 'Xie Xide Junior Professor', zh: '谢希德青年教授' },
      org: {
        en: 'Department of Physics, Fudan University, Shanghai, China',
        zh: '复旦大学物理学系，中国上海',
      },
    },
    {
      period: { en: '12/2012 – 12/2014', zh: '2012.12 – 2014.12' },
      role: { en: 'Professor', zh: '教授' },
      org: {
        en: 'Department of Physics, Fudan University, Shanghai, China',
        zh: '复旦大学物理学系，中国上海',
      },
    },
    {
      period: { en: '10/2009 – 12/2012', zh: '2009.10 – 2012.12' },
      role: { en: 'Associate Professor', zh: '副教授' },
      org: {
        en: 'Department of Physics, Fudan University, Shanghai, China',
        zh: '复旦大学物理学系，中国上海',
      },
    },
    {
      period: { en: '11/2006 – 08/2009', zh: '2006.11 – 2009.08' },
      role: { en: 'Postdoc', zh: '博士后' },
      org: {
        en: 'Theoretical Physics Group (Gerrit Bauer’s group), Kavli Institute of NanoScience, Delft University of Technology, Delft, The Netherlands',
        zh: '代尔夫特理工大学 Kavli 纳米科学研究所理论物理组（Gerrit Bauer 课题组），荷兰代尔夫特',
      },
    },
  ],
  education: [
    {
      period: { en: '2001 – 2006', zh: '2001 – 2006' },
      degree: { en: 'Ph.D. in Physics', zh: '物理学博士' },
      org: { en: 'Georgia Institute of Technology, Atlanta, GA, USA', zh: '佐治亚理工学院，美国亚特兰大' },
      advisor: { en: 'Prof. Andrew Zangwill', zh: 'Andrew Zangwill 教授' },
      thesis: {
        en: 'Spin-transfer torque in magnetic nanostructures',
        zh: '磁性纳米结构中的自旋转移力矩',
      },
      thesisUrl: 'http://etd.gatech.edu/theses/available/etd-05262006-104853/',
    },
    {
      period: { en: '2002 – 2005', zh: '2002 – 2005' },
      degree: { en: 'M.S. in Applied Mathematics', zh: '应用数学硕士' },
      org: { en: 'Georgia Institute of Technology, Atlanta, GA, USA', zh: '佐治亚理工学院，美国亚特兰大' },
    },
    {
      period: { en: '1997 – 2001', zh: '1997 – 2001' },
      degree: { en: 'B.S. in Physics', zh: '物理学学士' },
      org: { en: 'Peking University, Beijing, China', zh: '北京大学，中国北京' },
    },
  ],
  beyond: {
    quiz: {
      url: 'http://www.worldatlas.com/geoquiz/current.htm',
      before: {
        en: 'I am a geography fan. I have liked geography since a very young age, so I always have a huge world map in my room, and I used to take the ',
        zh: '我从小就是个地理迷，房间里一直挂着一幅巨大的世界地图，也时不时参加网上的 ',
      },
      link: { en: 'Geography Quiz', zh: 'Geography Quiz' },
      after: { en: ' from time to time.', zh: '。' },
    },
    winsIntro: {
      en: 'I submitted correct answers a couple of times—four of them were the first correct answers submitted, winning a 100-dollar prize from the website each time. The pictures of the correct answers are linked below:',
      zh: '有几次我提交的答案正确，其中四次是最先提交的正确答案，每次都赢得了该网站的 100 美元奖励。正确答案的截图见以下链接：',
    },
    wins: [
      {
        label: { en: 'Bergen, Norway', zh: '挪威卑尔根' },
        url: 'http://www.physics.fudan.edu.cn/tps/people/jxiao/geoquiz/geoquiz_bergen.html',
      },
      {
        label: { en: 'The Republic of Kiribati', zh: '基里巴斯共和国' },
        url: 'http://www.physics.fudan.edu.cn/tps/people/jxiao/geoquiz/geoquiz_hania.html',
      },
      {
        label: { en: 'Hania, Crete Island, Greece', zh: '希腊克里特岛哈尼亚' },
        url: 'http://www.physics.fudan.edu.cn/tps/people/jxiao/geoquiz/geoquiz_kirabati.html',
      },
      {
        label: { en: 'Pyongyang, North Korea', zh: '朝鲜平壤' },
        url: 'http://www.physics.fudan.edu.cn/tps/people/jxiao/geoquiz/geoquiz_pyongyang.html',
      },
    ],
    travelIntro: {
      en: 'Maybe for the same reason, I am also enthusiastic about traveling. So far, I have travelled to over 30 countries:',
      zh: '也许也是因为这个原因，我也热衷于旅行。到目前为止，我已经去过 30 多个国家：',
    },
    travel: {
      en: [
        { region: 'Asia (14)', countries: 'China, Thailand, Cambodia, Vietnam, Iran, Japan, Turkey, Israel, Singapore, South Korea, Qatar, Uzbekistan, Pakistan, Kazakhstan' },
        { region: 'Europe (18)', countries: 'The Netherlands, Norway, Spain, Belgium, Greece, France, Monaco, Germany, United Kingdom, Austria, Denmark, Hungary, Slovakia, Poland, Czech Republic, Italy, Switzerland, Russia' },
        { region: 'North/South America (6)', countries: 'United States, Mexico, Argentina, Panama, Canada, Peru' },
        { region: 'Africa (1)', countries: 'Kenya' },
      ],
      zh: [
        { region: '亚洲（14）', countries: '中国、泰国、柬埔寨、越南、伊朗、日本、土耳其、以色列、新加坡、韩国、卡塔尔、乌兹别克斯坦、巴基斯坦、哈萨克斯坦' },
        { region: '欧洲（18）', countries: '荷兰、挪威、西班牙、比利时、希腊、法国、摩纳哥、德国、英国、奥地利、丹麦、匈牙利、斯洛伐克、波兰、捷克、意大利、瑞士、俄罗斯' },
        { region: '北美/南美（6）', countries: '美国、墨西哥、阿根廷、巴拿马、加拿大、秘鲁' },
        { region: '非洲（1）', countries: '肯尼亚' },
      ],
    },
  },
};
