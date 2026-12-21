import { marked } from 'marked';

export type NewsTag =
  | 'magnonics'
  | 'transport'
  | 'cavitronics'
  | 'caloritronics'
  | 'neuromorphic'
  | 'unconventional'
  | 'probabilistic'
  | 'dynamics'
  | 'afm'
  | 'simulation'
  | 'milestones'
  | 'workshop';

export const newsTags: Record<NewsTag, { en: string; zh: string }> = {
  magnonics: { en: 'Magnonics', zh: '磁振子学' },
  transport: { en: 'Spin transport', zh: '自旋输运' },
  cavitronics: { en: 'Spin cavitronics', zh: '自旋腔电子学' },
  caloritronics: { en: 'Spin caloritronics', zh: '自旋热电子学' },
  neuromorphic: { en: 'Neuromorphic computing', zh: '神经形态计算' },
  unconventional: { en: 'Unconventional computing', zh: '非常规计算' },
  probabilistic: { en: 'Probabilistic computing', zh: '概率计算' },
  dynamics: { en: 'Spin dynamics', zh: '自旋动力学' },
  afm: { en: 'Antiferromagnetic spintronics', zh: '反铁磁自旋电子学' },
  simulation: { en: 'Micromagnetic simulation', zh: '微磁学模拟' },
  milestones: { en: 'Milestones', zh: '组内动态' },
  workshop: { en: 'Workshop', zh: '研讨会' },
};

export interface NewsItem {
  slug: string;
  date: string;
  tag: NewsTag;
  image?: string;
  title: { en: string; zh: string };
  summary: { en: string; zh: string };
  body: { en: string; zh: string };
  original: 'en' | 'zh';
  featured?: boolean;
}

const link = (text: string, url: string) => `[${text}](${url})`;

const ASSET_BASE = import.meta.env.BASE_URL;

const cleanMarkdown = (source: string) =>
  source
    .replace(/^\n+/, '')
    .replace(/\n+$/, '')
    .replace(/\(\/files\/news_images\//g, '(/images/news/')
    .replace(/\(\/images\/news\//g, `(${ASSET_BASE}images/news/`);

function render(source: string) {
  const html = marked.parse(cleanMarkdown(source), { async: false }) as string;
  return html
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<img /g, '<img loading="lazy" decoding="async" ');
}

const items: NewsItem[] = [
  {
    slug: 'spin-hall-magnetoresistance',
    date: '2014-11-18',
    tag: 'transport',
    title: {
      en: 'A new explanation for spin Hall magnetoresistance',
      zh: '自旋霍尔磁电阻的一种新解释',
    },
    summary: {
      en: 'Vahram Grigoryan’s paper proposes an interfacial Rashba origin for the magnetoresistance of metal films on ferromagnetic insulators—and a thickness experiment to tell the mechanisms apart.',
      zh: 'Vahram Grigoryan 的论文提出，金属/铁磁绝缘体薄膜中的磁电阻可能源于界面 Rashba 自旋轨道耦合，并给出区分不同机制的厚度实验方案。',
    },
    original: 'en',
    body: {
      en: `Vahram Grigoryan’s paper on intrinsic magnetoresistance in metal films on ferromagnetic insulators has been published in *Physical Review B* **90**, 161412(R) (2014).

In the paper, we predict a magnetoresistance produced by interfacial Rashba spin–orbit coupling in a normal-metal/ferromagnetic-insulator bilayer. Like the recently discovered spin Hall magnetoresistance, the effect depends on the angle between the current and the magnetization.

Because the two mechanisms share the same phenomenology, we propose a film-thickness measurement that can tell whether the interfacial Rashba effect or the bulk spin Hall effect is responsible.

**Reference:** Grigoryan, V. L., Guo, W., Bauer, G. E. W. & Xiao, J. Intrinsic magnetoresistance in metal films on ferromagnetic insulators. *Phys. Rev. B* **90**, 161412(R) (2014). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.90.161412')}`,
      zh: `Vahram Grigoryan 关于金属/铁磁绝缘体薄膜中本征磁电阻的论文发表于 *Physical Review B* **90**, 161412(R) (2014)。

文中，我们预言了由界面 Rashba 自旋轨道耦合产生的磁电阻。与近年来发现的自旋霍尔磁电阻类似，这一效应依赖于电流与磁化方向之间的夹角。

由于两种机制在现象学上相同，我们提出通过测量金属膜厚依赖关系，来判断究竟是界面 Rashba 效应还是体自旋霍尔效应主导了磁电阻。

**参考文献：** Grigoryan, V. L., Guo, W., Bauer, G. E. W. & Xiao, J. Intrinsic magnetoresistance in metal films on ferromagnetic insulators. *Phys. Rev. B* **90**, 161412(R) (2014). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.90.161412')}`,
    },
  },
  {
    slug: 'spin-wave-diode',
    date: '2015-11-17',
    tag: 'magnonics',
    image: '/images/news/sw_diode-2_med.png',
    title: { en: 'Spin-wave diode', zh: '自旋波二极管' },
    summary: {
      en: 'Jin Lan and Weichao Yu’s PRX paper proposes a rewritable magnonic platform and demonstrates a spin-wave diode inside it.',
      zh: '兰金与余伟超发表于 PRX 的论文提出了一种可重写的磁振子平台，并在其中实现了自旋波二极管。',
    },
    original: 'en',
    body: {
      en: `Jin Lan and Weichao Yu’s joint paper on the spin-wave diode has been published in *Physical Review X*.

Magnonics aims to store and process information with magnons—collective spin excitations that can propagate with little dissipation. Many magnonic structures have been proposed, but a unified and scalable platform has been missing. In this work, we propose a rewritable magnonic architecture and demonstrate a spin-wave diode within it.

**Reference:** Lan, J., Yu, W., Wu, R. & Xiao, J. Spin-Wave Diode. *Phys. Rev. X* **5**, 041049 (2015). ${link('DOI', 'https://doi.org/10.1103/PhysRevX.5.041049')}`,
      zh: `兰金与余伟超关于自旋波二极管的合作论文发表于 *Physical Review X*。

磁振子学希望用磁振子——能够低耗散传播的自旋集体激发——来存储与处理信息。人们提出了许多磁振子结构，但一直缺少统一、可扩展的平台。在这项工作中，我们提出了一种可重写的磁振子架构，并在其中实现了自旋波二极管。

**参考文献：** Lan, J., Yu, W., Wu, R. & Xiao, J. Spin-Wave Diode. *Phys. Rev. X* **5**, 041049 (2015). ${link('DOI', 'https://doi.org/10.1103/PhysRevX.5.041049')}`,
    },
  },
  {
    slug: 'changjia-cai-thesis',
    date: '2017-06-12',
    tag: 'milestones',
    title: {
      en: 'Changjia Cai presents his undergraduate thesis',
      zh: '蔡畅嘉的本科毕业论文组内答辩',
    },
    summary: {
      en: 'Changjia Cai presented a thesis on Markov-process-based traffic decisions and will continue his studies in the United States.',
      zh: '蔡畅嘉以《基于马尔科夫过程的交通决策》为题完成本科毕业论文答辩，毕业后将赴美国留学。',
    },
    original: 'zh',
    body: {
      zh: `2013 级本科生蔡畅嘉的毕业论文今天在组内答辩，题目是《基于马尔科夫过程的交通决策》。

蔡畅嘉毕业后将赴美国留学，预祝他学业有成！`,
      en: `Changjia Cai, an undergraduate in the 2013 cohort, presented his thesis, “Traffic Decisions Based on Markov Processes,” to the group today.

He will continue his studies in the United States. We wish him every success.`,
    },
  },
  {
    slug: 'undergraduate-theses-2018',
    date: '2018-06-12',
    tag: 'milestones',
    title: {
      en: 'Fanqing Xu and Yuansheng Zhao present their theses',
      zh: '徐凡清、赵元晟本科毕业论文组内答辩',
    },
    summary: {
      en: 'Two undergraduates from the 2014 cohort reported on Cherenkov radiation and on magnon relaxation and diffusion.',
      zh: '两位 2014 级本科生分别报告了 Cherenkov 辐射的物理与应用，以及磁振子的弛豫与扩散。',
    },
    original: 'zh',
    body: {
      zh: `2018 年 6 月 1 日，2014 级的徐凡清、赵元晟两位物理系本科生在组内报告了各自的本科毕业论文。他们的论文题目分别是《深入探讨 Cherenkov radiation 的物理及应用》和《磁振子弛豫与扩散的研究》。`,
      en: `On 1 June 2018, two physics undergraduates from the 2014 cohort, Fanqing Xu and Yuansheng Zhao, presented their senior theses to the group.

Their topics were “The Physics and Applications of Cherenkov Radiation” and “Relaxation and Diffusion of Magnons.”`,
    },
  },
  {
    slug: 'antiferromagnetic-domain-wall',
    date: '2018-10-18',
    tag: 'magnonics',
    image: '/images/news/spin-wave-polarizer_med.jpeg',
    title: {
      en: 'An antiferromagnetic domain wall as a spin-wave polarizer',
      zh: '反铁磁畴壁作为自旋波偏振器',
    },
    summary: {
      en: 'A domain wall can polarize and retard spin waves—two basic ingredients for full control of magnon polarization.',
      zh: '畴壁可以使自旋波偏振并产生延迟——这是完整操控磁振子偏振的两个基本构件。',
    },
    original: 'en',
    body: {
      en: `Jin Lan and Weichao Yu’s third joint paper on spin-wave polarization has been published in *Nature Communications*.

We extend our work on spin-wave devices to the polarization degree of freedom. An antiferromagnetic domain wall can act as a spin-wave polarizer and a spin-wave retarder—two basic components for polarization control. Together they allow full manipulation of spin-wave polarization, in close analogy with polarized light.

**Reference:** Lan, J., Yu, W. & Xiao, J. Antiferromagnetic domain wall as spin wave polarizer and retarder. *Nat. Commun.* **8**, 178 (2017). ${link('DOI', 'https://doi.org/10.1038/s41467-017-00265-5')}`,
      zh: `兰金与余伟超关于自旋波偏振的第三篇合作论文发表于 *Nature Communications*。

我们把自旋波器件的研究推进到偏振自由度。反铁磁畴壁可以充当自旋波偏振器与自旋波延迟器——这是偏振操控的两个基本元件。二者结合，可以实现对自旋波偏振的完整操控，这与偏振光的情形非常相似。

**参考文献：** Lan, J., Yu, W. & Xiao, J. Antiferromagnetic domain wall as spin wave polarizer and retarder. *Nat. Commun.* **8**, 178 (2017). ${link('DOI', 'https://doi.org/10.1038/s41467-017-00265-5')}`,
    },
  },
  {
    slug: 'jin-lan-tianjin',
    date: '2018-11-22',
    tag: 'milestones',
    title: {
      en: 'Jin Lan joins Tianjin University',
      zh: '兰金博士加入天津大学',
    },
    summary: {
      en: 'After four years in the group, Dr. Jin Lan became an associate professor in the Department of Physics at Tianjin University.',
      zh: '在课题组工作四年后，兰金博士出任天津大学物理系副教授。',
    },
    original: 'zh',
    body: {
      zh: `兰金博士今年 8 月从复旦大学博士后流动站出站，结束了他学术生涯中从学生到老师的重要过渡阶段，现为天津大学物理系副教授。

感谢兰金博士这四年来在复旦的出色工作，并预祝他在天津大学继续做出优秀的科研成果。`,
      en: `In August 2018, Dr. Jin Lan completed his postdoctoral appointment at Fudan and moved to Tianjin University as an associate professor in the Department of Physics—a major step from student to faculty.

We thank Jin for four years of excellent work at Fudan and wish him continuing success in Tianjin.`,
    },
  },
  {
    slug: 'weichao-yu-tohoku',
    date: '2019-03-28',
    tag: 'milestones',
    title: {
      en: 'Weichao Yu appointed assistant professor at Tohoku University',
      zh: '余伟超博士赴日本东北大学任助理教授',
    },
    summary: {
      en: 'Weichao Yu joined the Institute for Materials Research at Tohoku University in April 2019.',
      zh: '余伟超博士于 2019 年 4 月加入日本东北大学金属材料研究所。',
    },
    original: 'zh',
    body: {
      zh: `余伟超博士将于 2019 年 4 月 1 日起加入日本东北大学金属材料研究所，担任助理教授。

余伟超博士于 2013 年 9 月加入本课题组，并于 2018 年 6 月以出色的表现博士毕业。在赴日本履职之前，他在本课题组继续从事了大半年的博士后研究。`,
      en: `Dr. Weichao Yu will join the Institute for Materials Research at Tohoku University as an assistant professor on 1 April 2019.

Weichao joined the group in September 2013 and completed his PhD with distinction in June 2018. Before leaving for Japan, he continued as a postdoc in the group for most of a year.`,
    },
  },
  {
    slug: 'spin-x-workshop',
    date: '2019-10-09',
    tag: 'workshop',
    image: '/images/news/spin-x-program_med.jpeg',
    title: { en: 'The first Spin X Workshop', zh: '首届 Spin X 研讨会' },
    summary: {
      en: 'Ten speakers from China, Japan, and the Netherlands met in Shanghai for a day of spin mechanics, spin cavitronics, and topological magnetism.',
      zh: '来自中国、日本和荷兰的十位报告人相聚上海，交流自旋力学、自旋腔电子学与拓扑磁性。',
    },
    original: 'en',
    body: {
      en: `The first Spin X Workshop was held on 7 October 2019 at the Baolong Hotel in Shanghai. Ten invited speakers from China, Japan, and the Netherlands shared ideas across spintronics—from spin mechanics and spin cavitronics to topological effects in magnetic systems.

The discussions ran more than two hours past the scheduled close.`,
      zh: `首届 Spin X 研讨会于 2019 年 10 月 7 日在上海宝隆宾馆举行。来自中国、日本和荷兰的十位受邀报告人分享了自旋电子学方面的研究，从自旋力学、自旋腔电子学到磁系统中的拓扑效应。

研讨会气氛热烈，讨论一直持续到原定结束时间之后两个多小时。`,
    },
  },
  {
    slug: 'dissipative-coupling',
    date: '2019-11-29',
    tag: 'cavitronics',
    image: '/images/news/screen-shot-2019-11-29-at_med.png',
    featured: true,
    title: {
      en: 'A new mechanism for dissipative coupling',
      zh: '耗散耦合的新机制',
    },
    summary: {
      en: 'How a hidden third mode explains level attraction in a YIG–cavity system—and why the coupling must be dissipative.',
      zh: '一个隐藏的第三模式如何解释 YIG-腔系统中的能级吸引，以及为什么耦合必须是耗散性的。',
    },
    original: 'en',
    body: {
      en: `This work began at a KITS workshop in Beijing, where Prof. Can-ming Hu reported an unusual energy-level crossing—level attraction—in a YIG–cavity system. Level attraction is very different from the usual repulsive anti-crossing of two resonances.

Prof. Xiao proposed that the effect shares the same physics as two precessing ferromagnets coupled through spin pumping and spin-transfer torque, and gave a coupled-harmonic-oscillator analogy. The key ingredient is a dissipative coupling. In a mechanical analogue, it can be produced by friction, a viscous force, or a third oscillator with high dissipation.

To explain the experiment completely, we modeled the YIG–cavity system and identified the third dissipative mode: a degenerate cavity mode of orthogonal polarization, strongly damped by leakage through the ports. Extending the model from the semiclassical to the quantum regime, we derived a non-Hermitian Hamiltonian for an effective two-mode system from a three-mode description. The model explains all the observations.

![A coupled-oscillator picture of dissipative coupling](/images/news/screen-shot-2019-11-29-at_med.png)

![The third, dissipative cavity mode inferred from the experiment](/images/news/screen-shot-2019-11-29-at_med-2.png)

The work was a collaboration with Dr. Weichao Yu, Mr. Jiongjie Wang, and Dr. Huaiyang Yuan (SUSTech).

**References**
1. Harder, M. et al. Level attraction due to dissipative magnon–photon coupling. *Phys. Rev. Lett.* **121**, 137203 (2018).
2. Tserkovnyak, Y., Brataas, A., Bauer, G. E. W. & Halperin, B. I. Nonlocal magnetization dynamics in ferromagnetic heterostructures. *Rev. Mod. Phys.* **77**, 1375 (2005).
3. Yu, W., Wang, J., Yuan, H. Y. & Xiao, J. Prediction of attractive level crossing via a dissipative mode. *Phys. Rev. Lett.* **123**, 227201 (2019). ${link('DOI', 'https://doi.org/10.1103/PhysRevLett.123.227201')}`,
      zh: `这项工作始于北京的一次 KITS 研讨会。会上，加拿大曼尼托巴大学的胡灿明教授报告了 YIG-腔系统中的一种非典型能级交叉——能级吸引。它与两个共振相遇时常见的排斥型反交叉非常不同。

肖江教授在报告后提出，这一现象与十多年前 Yaroslav Tserkovnyak 教授研究过的、通过自旋泵浦与自旋转移力矩耦合的两个进动铁磁体具有相同的物理，并给出了简单的耦合谐振子类比。关键在于耦合必须是耗散性的。在机械类比中，耗散耦合可以由摩擦、粘滞力，或一个高耗散的第三振子实现。

为了完整解释实验，我们进行了建模与模拟，最终确认 YIG-腔系统中的耗散模式是正交偏振的简并腔模——它因通过端口泄漏而具有高耗散。我们把模型从半经典推广到量子情形，从三模系统导出了有效二模系统的非厄米哈密顿量，模型可以很好地解释实验中的所有观测。

![耗散耦合的耦合振子图像](/images/news/screen-shot-2019-11-29-at_med.png)

![从实验中推断出的第三个耗散腔模](/images/news/screen-shot-2019-11-29-at_med-2.png)

这项工作由余伟超博士、王炯杰同学（当时为低年级本科生）与南方科技大学的袁怀洋博士合作完成。

**参考文献**
1. Harder, M. et al. Level attraction due to dissipative magnon–photon coupling. *Phys. Rev. Lett.* **121**, 137203 (2018).
2. Tserkovnyak, Y., Brataas, A., Bauer, G. E. W. & Halperin, B. I. Nonlocal magnetization dynamics in ferromagnetic heterostructures. *Rev. Mod. Phys.* **77**, 1375 (2005).
3. Yu, W., Wang, J., Yuan, H. Y. & Xiao, J. Prediction of attractive level crossing via a dissipative mode. *Phys. Rev. Lett.* **123**, 227201 (2019). ${link('DOI', 'https://doi.org/10.1103/PhysRevLett.123.227201')}`,
    },
  },
  {
    slug: 'spin-wave-computing',
    date: '2020-02-22',
    tag: 'magnonics',
    image: '/images/news/sw_circuits-2_med.png',
    featured: true,
    title: { en: 'Spin-wave computing', zh: '自旋波计算' },
    summary: {
      en: 'A purely magnetic in-memory architecture that uses static textures for memory and spin waves for processing.',
      zh: '一种纯磁性的存内计算架构：用静态磁结构存储数据，用自旋波进行处理。',
    },
    original: 'en',
    body: {
      en: `The two main limits of present computing are energy dissipation and speed. Both trace back to the von Neumann architecture, where memory and processing are separate and must communicate through a data bus. The von Neumann bottleneck costs both time and energy.

Spin-based technologies are known for speed and non-volatility, but have mostly been used for storage. We propose an in-memory computing architecture of purely magnetic nature: a static magnetic texture stores data, while its dynamical excitation—the spin wave—processes it. The hardware could be built from existing racetrack memories and synthetic antiferromagnets.

Two mechanisms we studied earlier make logic possible. First, an antiferromagnetic domain wall or magnetic gate can act as a spin-wave polarizer or wave plate, allowing polarization to be manipulated much as light is. Second, the inverse effect: the response of a domain wall to an injected spin wave depends on polarization.

![A spin-wave logic architecture built from magnetic textures](/images/news/figure-3_med.jpeg)

The architecture meets five essential requirements for logic, supports a universal gate through the double-threshold domain-wall motion, and can evolve between conventional logic and neuromorphic computing.

The work was led by Dr. Weichao Yu, with contributions from Dr. Jin Lan.

**References**
1. Lan, J., Yu, W. & Xiao, J. Antiferromagnetic domain wall as spin wave polarizer and retarder. *Nat. Commun.* **8**, 178 (2017).
2. Yu, W., Lan, J. & Xiao, J. Polarization-selective spin wave driven domain-wall motion in antiferromagnets. *Phys. Rev. B* **98**, 144422 (2018).
3. Yu, W., Lan, J. & Xiao, J. Magnetic logic gate based on polarized spin waves. *Phys. Rev. Appl.* **13**, 024055 (2020). ${link('DOI', 'https://doi.org/10.1103/PhysRevApplied.13.024055')}`,
      zh: `当前计算技术的两个主要问题是日益严重的能耗与有限的速度。二者的根源都可以追溯到冯·诺依曼架构：数据存储与处理分别在存储器与中央处理器中完成，必须通过数据总线通信。所谓冯·诺依曼瓶颈不仅降低速度，也浪费大量能量。

基于自旋的技术以高速与非易失性著称，但目前主要用于存储，例如已产业化的 STT-MRAM 与赛道存储器。为了绕过冯·诺依曼瓶颈，我们不再只把自旋用于存储，而是提出一种纯磁性的存内计算结构：用静态磁结构存储数据，用其动态激发——自旋波——进行处理。该架构可以利用现有的赛道存储器与合成反铁磁体构建，硬件上极为简单。

实现逻辑功能依赖我们此前研究过的两个物理机制。第一，反铁磁畴壁或磁栅结构可以充当自旋波偏振器或波片，从而像操控光一样完整操控自旋波偏振。第二，是偏振效应的逆效应：反铁磁畴壁对注入自旋波的响应依赖于偏振。

![由磁结构构建的自旋波逻辑架构](/images/news/figure-3_med.jpeg)

这一自旋波存内计算架构具有几个重要特点：它满足逻辑应用的五项基本要求，可以作为构建完整算术逻辑单元的基本单元；借助畴壁运动的双阈值行为，它实现了通用逻辑门，即所有逻辑操作都可以在同一硬件结构中完成；最后，该架构是可演化的，可以在传统逻辑计算与神经形态计算之间切换。

论文中的想法主要由当时的博士生余伟超博士（现于日本东北大学）在其博士期间完成，磁栅部分得到了博士后兰金博士（现于天津大学）的帮助。

**参考文献**
1. Lan, J., Yu, W. & Xiao, J. Antiferromagnetic domain wall as spin wave polarizer and retarder. *Nat. Commun.* **8**, 178 (2017).
2. Yu, W., Lan, J. & Xiao, J. Polarization-selective spin wave driven domain-wall motion in antiferromagnets. *Phys. Rev. B* **98**, 144422 (2018).
3. Yu, W., Lan, J. & Xiao, J. Magnetic logic gate based on polarized spin waves. *Phys. Rev. Appl.* **13**, 024055 (2020). ${link('DOI', 'https://doi.org/10.1103/PhysRevApplied.13.024055')}`,
    },
  },
  {
    slug: 'loop-theory',
    date: '2020-04-19',
    tag: 'cavitronics',
    image: '/images/news/screen-shot-2020-04-19-at_med.png',
    title: {
      en: 'A loop theory for scattering in cavities',
      zh: '腔中散射的回路理论',
    },
    summary: {
      en: 'A graphical method for reflection and transmission in multi-mode cavities—simple enough to use without calculation.',
      zh: '一种计算多模腔反射与透射的图形方法——简单到几乎无需计算。',
    },
    original: 'en',
    body: {
      en: `Continuing our work on coupled systems, we developed a graphical loop theory for transmission and reflection in a general coupled system with multiple internal modes. The method is simple enough that no calculation is needed.

Input–output formalisms are central to cavity–matter physics, but existing theories usually handle only one internal mode. Modern cavity experiments naturally involve many modes from both cavity and matter, and the standard expressions become unwieldy.

![An input–output diagram for a multi-mode cavity](/images/news/screen-shot-2020-04-19-at_med.png)

Mimicking Feynman diagrams and using basic graph theory, we propose a loop theory that calculates and visualizes reflection and transmission for arbitrary multi-mode cavities. It applies to Hermitian and non-Hermitian systems—photonic, optomechanical, optomagnetic, and classical coupled oscillators.

![Loop diagrams for a multi-mode system](/images/news/screen-shot-2020-04-19-at_med-2.png)

The work was done with Dr. Huaiyang Yuan (SUSTech, now Utrecht) and Dr. Weichao Yu (Tohoku).

**Reference:** Yuan, H. Y., Yu, W. & Xiao, J. Loop theory for input-output problems in cavities. *Phys. Rev. A* **101**, 043824 (2020). ${link('DOI', 'https://doi.org/10.1103/PhysRevA.101.043824')}`,
      zh: `延续对耦合系统的研究，我们发展了一种简单的图形化回路理论，用于计算一般多内模耦合系统的透射与反射。这一图形方法简单到几乎不需要计算。

输入-输出形式化对于理解光与物质相互作用至关重要，但现有理论通常只处理单个内模的腔系统。然而，新兴的腔-物质物理天然涉及腔与物质的多个模式；随着模式数增加，传统表达式会变得难以处理。

![多模腔的输入-输出图](/images/news/screen-shot-2020-04-19-at_med.png)

我们模仿费曼图的方法，并利用图论的基本概念，提出一种回路理论，可以计算并可视化任意多模腔的反射与透射谱。该理论适用于厄米与非厄米相互作用的各种系统，包括纯光子体系、光机械体系、光磁体系，甚至经典耦合振子。

![多模系统的回路图](/images/news/screen-shot-2020-04-19-at_med-2.png)

这项工作与南方科技大学（现荷兰乌得勒支大学）的袁怀洋博士和日本东北大学的余伟超博士合作完成。

**参考文献：** Yuan, H. Y., Yu, W. & Xiao, J. Loop theory for input-output problems in cavities. *Phys. Rev. A* **101**, 043824 (2020). ${link('DOI', 'https://doi.org/10.1103/PhysRevA.101.043824')}`,
    },
  },
  {
    slug: 'gongzheng-chen-thesis',
    date: '2020-11-24',
    tag: 'milestones',
    title: {
      en: 'Gongzheng Chen defends his master’s thesis',
      zh: '陈恭正硕士论文答辩',
    },
    summary: {
      en: 'Gongzheng Chen successfully defended a thesis on the numerical simulation of ferroelectric domain-wall dynamics.',
      zh: '陈恭正以《铁电畴壁动力学的数值模拟研究》为题顺利完成硕士论文答辩。',
    },
    original: 'zh',
    body: {
      zh: `2020 年 7 月 25 日，陈恭正同学成功举行了他的硕士论文答辩，论文题目是《铁电畴壁动力学的数值模拟研究》。答辩委员会成员包括同济大学刘要稳教授、电子科技大学严鹏教授，以及天津大学兰金教授。

经过一个多小时的报告和质询，答辩委员会一致建议授予陈恭正同学硕士学位。恭喜陈恭正！`,
      en: `On 25 July 2020, Gongzheng Chen successfully defended his master’s thesis, “Numerical Simulation of Ferroelectric Domain-Wall Dynamics.”

The committee included Prof. Yaowen Liu (Tongji University), Prof. Peng Yan (University of Electronic Science and Technology of China), and Prof. Jin Lan (Tianjin University). After the presentation and questions, the committee unanimously recommended that Gongzheng be awarded the master’s degree. Congratulations, Gongzheng!`,
    },
  },
  {
    slug: 'skew-scattering',
    date: '2021-03-16',
    tag: 'magnonics',
    image: '/images/news/screen-shot-2021-03-16-at_med.png',
    title: {
      en: 'Skew scattering and side jump of spin waves',
      zh: '自旋波越过磁结构的偏斜散射与侧跳',
    },
    summary: {
      en: 'Treating spin waves and magnetic textures as particles reveals two scattering patterns familiar from electrons in metals.',
      zh: '把自旋波与磁结构当作粒子，可以揭示两种在金属电子输运中早已熟悉的散射模式。',
    },
    original: 'en',
    body: {
      en: `We continue to simplify the interplay between spin waves and magnetic textures by treating both as particle-like objects, so that their interaction becomes a collision.

In a magnetic system, a spin wave and a magnetic texture are elementary excitations with fast and slow dynamics on a homogeneous background. Understanding their interaction is central to building purely magnetic logic devices.

![Skew scattering and side jump of a spin-wave packet](/images/news/screen-shot-2021-03-16-at_med.png)

Using the collective-coordinate method, we describe the texture and the spin-wave packet simultaneously. We identify two basic scattering patterns: magnonic skew scattering and side jump, analogous to electron scattering by impurities. A skyrmion—a topologically nontrivial texture—produces skew scattering, while a magnetic bubble—topologically trivial—produces a side jump. Extending these concepts from electrons to magnons gives an intuitive picture of magnetic phenomena.

The work was done with Prof. Jin Lan (Tianjin University).

**Reference:** Lan, J. & Xiao, J. Skew scattering and side jump of spin wave across magnetic texture. *Phys. Rev. B* **103**, 054428 (2021). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.103.054428')}`,
      zh: `我们继续简化自旋波与磁结构之间的相互作用：把磁结构与自旋波都视为类粒子对象，它们的相互作用就变成了一次粒子碰撞。

在磁系统中，自旋波与磁结构可视为均匀背景上的两类基本激发，分别具有快与慢的动力学。理解它们的相互作用，是我们构建纯磁性逻辑器件的核心。

![自旋波包的偏斜散射与侧跳](/images/news/screen-shot-2021-03-16-at_med.png)

描述这类软物体动力学的一个有力工具是集体坐标方法：它关注主要运动，忽略次要形变。在这项工作中，我们同时用集体坐标描述磁结构与自旋波包。由此识别出自旋波越过磁结构的两种基本散射模式：磁振子偏斜散射与侧跳，它们与金属中电子被杂质散射的情形十分相似。如图所示，自旋波包被斯格明子——一种拓扑非平凡的磁结构——散射时发生偏斜散射，而被磁泡——拓扑平凡的结构——散射时发生侧跳。把偏斜散射与侧跳的概念从电子系统推广到磁系统，使我们能够直观地理解磁现象。

这项工作与课题组前成员、天津大学兰金教授合作完成。

**参考文献：** Lan, J. & Xiao, J. Skew scattering and side jump of spin wave across magnetic texture. *Phys. Rev. B* **103**, 054428 (2021). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.103.054428')}`,
    },
  },
  {
    slug: 'adiabatic-binary-networks',
    date: '2021-10-07',
    tag: 'neuromorphic',
    image: '/images/news/screen-shot-2021-09-24-at_med.png',
    title: {
      en: 'An adiabatic method for training binary neural networks',
      zh: '训练二值神经网络的绝热方法',
    },
    summary: {
      en: 'A physics-inspired training trick turns conventional networks into binary ones without sacrificing accuracy.',
      zh: '一个受物理启发的训练技巧，可以把传统神经网络转化为二值网络，而不牺牲精度。',
    },
    original: 'en',
    body: {
      en: `We proposed a new training method for binary neural networks, in which activations and/or weights take the values ±1.

The work is in computer science, but its starting point was physics: we wanted to realize neural networks in MTJ-based MRAM hardware. To simplify the hardware, it helps to binarize the network first.

Binary networks save storage and speed up inference, since floating-point matrix multiplication can be replaced by XNOR operations. Training them is difficult because binary values have no gradient, so back-propagation cannot be used directly. Our adiabatic method tunes real-valued weights and activations smoothly toward binary values, avoiding the gradient error.

![A dense network trained to binary weights and activations](/images/news/screen-shot-2021-09-24-at_med.png)

We tested it on handwritten-digit recognition with a dense network, spoken-digit and dog–cat recognition with convolutional networks, and 10-class image recognition with ResNet20 and VGG-Small. Performance was nearly identical to full-precision networks.

The method requires no change to network structure or size—only a few lines in existing back-propagation code. It was led by Yuansheng Zhao, now a PhD student at the University of Tokyo.

**Reference:** Zhao, Y. & Xiao, J. An adiabatic method to train binarized artificial neural networks. *Sci. Rep.* **11**, 19797 (2021). ${link('DOI', 'https://doi.org/10.1038/s41598-021-99191-2')}`,
      zh: `我们提出了一种实现二值神经网络的新训练方法：神经元的激活值和/或权重取 +1 与 -1 两个值。

这项工作最终完全属于计算机科学领域，除借用物理学中常用的绝热方法外，与物理关系不大。事实上，我们最初的目标是在基于 MTJ 的 MRAM 物理系统中实现人工神经网络。但为了简化硬件，先把网络二值化会高效得多。

与使用浮点权重和激活值的传统神经网络相比，二值网络可以节省大量存储，并显著加速推理，因为繁重的浮点矩阵乘法可以替换为简单的位运算 XNOR。二值化的优势显而易见，但训练一个与二值权重和激活值配合的网络非常困难。主要障碍之一是二值中没有梯度，因此广泛使用的反向传播算法无法直接使用。为解决这一问题，我们提出绝热训练方法：让实值权重/激活值以平滑的方式绝热地趋近二值，从而避免梯度误差。

![训练到二值权重与激活值的全连接网络](/images/news/screen-shot-2021-09-24-at_med.png)

我们在多个任务上测试了该方法，包括全连接网络的手写数字识别、卷积网络的语音数字识别与猫狗识别，以及 ResNet20 或 VGG-Small 的十类图像识别。所有任务中，二值网络的性能都与全精度实值网络几乎相同。

与其他二值化方法相比，绝热训练方法最本质的优势是简单：它不要求改变网络结构或规模，只需在现有反向传播代码中修改几行。我们相信该方法可以直接用于工业级应用。这项工作主要由课题组前成员赵元晟完成，他目前在日本东京大学攻读博士。

**参考文献：** Zhao, Y. & Xiao, J. An adiabatic method to train binarized artificial neural networks. *Sci. Rep.* **11**, 19797 (2021). ${link('DOI', 'https://doi.org/10.1038/s41598-021-99191-2')}`,
    },
  },
  {
    slug: 'hopfield-magnetic-textures',
    date: '2021-11-09',
    tag: 'neuromorphic',
    image: '/images/news/screen-shot-2021-11-19-at_med.png',
    title: {
      en: 'A Hopfield network that learns in magnetic textures',
      zh: '在磁结构中自行学习的 Hopfield 网络',
    },
    summary: {
      en: 'Conducting magnetic films with inhomogeneous textures can train themselves by Hebbian learning.',
      zh: '具有非均匀磁结构的导电磁性薄膜可以按照 Hebbian 规则自主训练。',
    },
    original: 'en',
    body: {
      en: `Artificial intelligence must eventually move from software to hardware. Neuromorphic hardware needs materials and devices that can emulate neurons and synapses with reprogrammable weights. Existing approaches require external computation to train the network; we would like the hardware to learn by itself.

We distinguish two stages of natural learning: the system can be adjusted by external stimuli, and the system knows how to adjust. Most physical systems, including memristors, achieve the first but not the second.

![A magnetic texture as a synaptic network](/images/news/screen-shot-2021-11-19-at_med.png)

We propose a hardware scheme that achieves the second. Conducting magnetic films with inhomogeneous textures form a synaptic network; the weights are stored as a conductance matrix defined by distributed electrical contacts. Because the magnetic texture is plastic, currents can train the network through current-induced spin-transfer torque. The texture adjusts autonomously according to Hebbian learning—the required plasticity and competence are built into the physical process.

![On-chip training and inference of a four-node Hopfield network](/images/news/screen-shot-2021-11-19-at_360.png)

We numerically demonstrated on-chip training and inference of a four-node Hopfield network. The work was led by Dr. Weichao Yu, now on the faculty of Fudan’s Institute for Nanoelectronic Devices and Quantum Computing, in collaboration with Prof. Gerrit E. W. Bauer (Tohoku).

**Reference:** Yu, W., Xiao, J. & Bauer, G. E. W. Hopfield neural network in magnetic textures with intrinsic Hebbian learning. *Phys. Rev. B* **104**, L180405 (2021). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.104.L180405')}`,
      zh: `为了发挥其最终潜力，人工智能必须从基于软件的算法走向基于硬件的神经形态算法。对人工神经网络而言，这需要能够模拟类神经元激活与可重写权重突触的材料和器件。据我们所知，现有实现突触的方法都需要外部计算来训练网络。我们更希望硬件能够自然地学习，减少甚至无需外部干预。

我们把基于物理系统的自然学习分为两个阶段：一，物理系统可以通过外部刺激被调节；二，物理系统知道如何调节。包括忆阻器在内的大多数物理系统能够实现第一阶段，即存储的权重可以通过外部刺激改变。但大多数系统并不知道如何调节，因此需要外部计算机运行算法（如反向传播）来计算调节量。

![作为突触网络的磁结构](/images/news/screen-shot-2021-11-19-at_med.png)

本文提出一种能够实现第二阶段自然学习的硬件方案：硬件本身知道如何根据输入调节。我们用具有非均匀磁结构的导电磁性薄膜作为突触网络。权重存储为由分布式电极定义的电导矩阵。由于磁结构具有塑性，电流可以通过电流诱导的自旋转移力矩调制磁结构，从而训练网络。与传统实现不同，可塑的磁结构按照 Hebbian 学习原理自主训练网络。Hebb 规则所需的突触“可塑性”与“能力”内建于物理过程之中。

![四节点 Hopfield 网络的片上训练与推理](/images/news/screen-shot-2021-11-19-at_360.png)

作为原理验证，我们数值模拟了一个四节点 Hopfield 网络的片上训练与推理。这项工作主要由余伟超博士完成，他现在是复旦大学纳米电子器件与量子计算研究所的教师，并与日本东北大学的 Gerrit E. W. Bauer 教授合作。

**参考文献：** Yu, W., Xiao, J. & Bauer, G. E. W. Hopfield neural network in magnetic textures with intrinsic Hebbian learning. *Phys. Rev. B* **104**, L180405 (2021). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.104.L180405')}`,
    },
  },
  {
    slug: 'master-theses-2022',
    date: '2022-05-23',
    tag: 'milestones',
    title: {
      en: 'Jiabin Zhang and Xiheng Chen defend their master’s theses',
      zh: '张家斌、陈锡恒硕士论文答辩',
    },
    summary: {
      en: 'Two master’s students defended theses on COMSOL-based micromagnetics and on the control and application of magnetic structures.',
      zh: '两位硕士研究生分别以基于 COMSOL 的微磁学模拟、磁结构调控与应用为题完成答辩。',
    },
    original: 'zh',
    body: {
      zh: `2022 年 5 月 23 日，张家斌和陈锡恒两位同学成功举行了线上硕士论文答辩，论文题目分别是《基于 COMSOL 的时域与频域微磁学模拟研究》和《基于微磁学理论的磁结构调控与应用》。答辩委员会成员包括同济大学刘要稳教授、苏州纳米所曾中明研究员、天津大学兰金副教授、复旦大学吴义政教授。

两位同学经过共两个多小时的报告和质询答辩，答辩委员会一致建议授予张家斌和陈锡恒两位同学硕士学位。恭喜张家斌和陈锡恒！`,
      en: `On 23 May 2022, Jiabin Zhang and Xiheng Chen successfully defended their master’s theses online. Their topics were “Time- and Frequency-Domain Micromagnetic Simulations Based on COMSOL” and “Control and Applications of Magnetic Structures Based on Micromagnetic Theory.”

The committee included Prof. Yaowen Liu (Tongji University), Prof. Zhongming Zeng (Suzhou Institute of Nano-Tech and Nano-Bionics), Prof. Jin Lan (Tianjin University), and Prof. Yizheng Wu (Fudan University). After more than two hours of presentations and questions, the committee unanimously recommended that both be awarded the master’s degree. Congratulations, Jiabin and Xiheng!`,
    },
  },
  {
    slug: 'mtj-true-random-numbers',
    date: '2022-09-01',
    tag: 'probabilistic',
    image: '/images/news/screen-shot-2022-08-27-at_med-3.png',
    title: {
      en: 'A fast true random-number generator based on an MTJ',
      zh: '基于磁隧道结的快速真随机数发生器',
    },
    summary: {
      en: 'A millitesla field lowers the switching barrier and pushes an MTJ random-number generator from kilohertz to gigahertz.',
      zh: '毫特斯拉量级的磁场降低翻转势垒，把 MTJ 随机数发生器的速率从千赫兹提升到吉赫兹。',
    },
    original: 'en',
    body: {
      en: `Random numbers are essential to information technology, especially security. Most are pseudorandom, generated by algorithms. A compact, fast true random number generator (TRNG) is highly desirable.

A magnetic tunnel junction can act as a TRNG by using thermally activated random switching. But the MTJ-based TRNG typically operates at only about 1 kHz.

![A die, and an MTJ whose free-layer fluctuation becomes a random-number source](/images/news/screen-shot-2022-08-27-at_med-3.png)

In this work, we showed theoretically and by simulation that a millitesla magnetic field can greatly reduce the barrier between the two equilibrium states, increasing the generation rate from kilohertz to gigahertz. The field has little effect on readout.

The method is simple and could make MTJ-based TRNGs commercially competitive. The work was led by Xiheng Chen, who completed his master’s at Fudan and moved to industry.

**Reference:** Chen, X., Zhang, J. & Xiao, J. Magnetic-tunnel-junction-based true random-number generator with enhanced generation rate. *Phys. Rev. Applied* **18**, L021002 (2022). ${link('DOI', 'https://doi.org/10.1103/PhysRevApplied.18.L021002')}`,
      zh: `随机数在许多信息技术中不可或缺，尤其是与网络安全相关的技术。如今大多数随机数是由数学算法生成的伪随机数。一个紧凑、快速的真随机数发生器（TRNG）因此非常值得追求。

利用磁隧道结（MTJ）中热激活的随机磁化翻转，可以构建 TRNG。但基于 MTJ 的 TRNG 通常只能工作在约 1 kHz 的较低频率。

![骰子，以及自由层涨落成为随机数来源的 MTJ](/images/news/screen-shot-2022-08-27-at_med-3.png)

在一篇新论文中，我们从理论上证明并通过模拟确认：施加毫特斯拉量级的磁场可以显著降低两个平衡态之间的势垒，从而把基于 MTJ 的 TRNG 的随机数产生速率提高许多个数量级，从 kHz 提升到 GHz。重要的是，所加磁场对 MTJ 中随机数的读出几乎没有影响。

本文提出了一种简单而有效的方法，使 MTJ 成为快速真随机数发生器。该方法的实际实现有望让基于 MTJ 的 TRNG 成为具有商业竞争力的器件，用于众多依赖随机数的应用。

这项工作主要由陈锡恒完成，他最近从复旦大学硕士毕业并进入工业界。

**参考文献：** Chen, X., Zhang, J. & Xiao, J. Magnetic-tunnel-junction-based true random-number generator with enhanced generation rate. *Phys. Rev. Applied* **18**, L021002 (2022). ${link('DOI', 'https://doi.org/10.1103/PhysRevApplied.18.L021002')}`,
    },
  },
  {
    slug: 'frequency-domain-micromagnetics',
    date: '2023-05-04',
    tag: 'simulation',
    image: '/images/news/skyrmion_spectrum.png',
    title: {
      en: 'Micromagnetic simulations: a frequency-domain approach',
      zh: '微磁学模拟：频域新方法',
    },
    summary: {
      en: 'A COMSOL-based module computes spin-wave eigenmodes and dispersions across many frequencies at once.',
      zh: '一个基于 COMSOL 的模块可以同时计算多个频率下的自旋波本征模与色散。',
    },
    original: 'en',
    body: {
      en: `We developed a frequency-domain micromagnetic simulation module based on COMSOL Multiphysics. It speeds up and improves the accuracy of magnetic dynamics simulations, especially for spin-wave dispersions.

Micromagnetics solves the Landau–Lifshitz–Gilbert equation. Most packages, such as OOMMF and MuMax3, work in the time domain. Our module computes many frequencies simultaneously, which is much faster and avoids the time-step and duration constraints that limit time-domain accuracy at high frequencies. It also uses COMSOL’s ability to include dipolar fields and complex interactions.

![Eigenmodes and excitation spectrum of a skyrmion](/images/news/skyrmion_spectrum.png)

We benchmarked the module on domain walls and skyrmions. The primary contributor was Jiabin Zhang.

**Reference:** Zhang, J., Yu, W., Chen, X. & Xiao, J. A frequency-domain micromagnetic simulation module based on COMSOL Multiphysics. *AIP Advances* **13**, 055108 (2023). ${link('DOI', 'https://doi.org/10.1063/5.0143262')}`,
      zh: `我们开发了一个基于 COMSOL Multiphysics 的新型频域微磁学模拟模块。这一新方法有望提高磁动力学模拟的速度与精度，尤其是在研究磁振子系统中的自旋波色散时。

微磁学模拟对于理解材料中磁化的复杂动力学至关重要，其基础是 Landau-Lifshitz-Gilbert（LLG）方程。传统上，大多数微磁学软件（如 OOMMF 与 MuMax3）在时域工作。我们开发的频域模块可以同时计算多个频率，从而显著加快模拟过程。其突出特点之一是能够准确计算自旋波本征模与色散，这对于理解磁性材料在各种应用中的行为十分关键。

![斯格明子的本征模与激发谱](/images/news/skyrmion_spectrum.png)

频域方法的优势是多方面的。首先，由于可并行化，它比时域模拟快得多，使研究者能够探索更宽的频率范围，而不必承受时域方法漫长的计算时间。其次，频域方法在高频下具有更高精度，而时域模拟常受时间步长与模拟时长限制。此外，该模块可以与 COMSOL 的现有功能结合，纳入偶极场等复杂相互作用，从而拓展其适用范围。

我们通过畴壁与斯格明子等复杂磁结构的三个基准例子展示了模块的有效性。这项工作的主要贡献者是张家斌。

**参考文献：** Zhang, J., Yu, W., Chen, X. & Xiao, J. A frequency-domain micromagnetic simulation module based on COMSOL Multiphysics. *AIP Advances* **13**, 055108 (2023). ${link('DOI', 'https://doi.org/10.1063/5.0143262')}`,
    },
  },
  {
    slug: 'afmr-linewidth',
    date: '2024-10-04',
    tag: 'afm',
    image: '/images/news/AFMR_Linewidth.png',
    featured: true,
    title: {
      en: 'New insights into antiferromagnetic resonance',
      zh: '反铁磁共振线宽的新认识',
    },
    summary: {
      en: 'The unexpectedly broad AFMR linewidth comes from a damping-like part of the exchange torque—normally assumed to be dissipationless.',
      zh: '反铁磁共振线宽意外增宽，源于交换力矩中通常被认为无耗散的类阻尼分量。',
    },
    original: 'en',
    body: {
      en: `Antiferromagnets have no stray fields and respond at terahertz frequencies, making them attractive for fast, dense spintronics. Yet their dynamics are not fully understood.

One puzzle is that antiferromagnetic resonance (AFMR) linewidths are broader than ferromagnetic resonance linewidths, even when Gilbert damping is similar. In this work, we show that the broadening comes from a damping-like component of the exchange torque, which is usually assumed to be dissipationless. Gilbert damping modifies the eigenstates: the two sublattice magnetizations acquire a phase delay during precession, tilting the exchange torque from field-like toward damping-like.

![AFMR with and without Gilbert damping](/images/news/AFMR_Linewidth.png)

Two alternative interpretations agree. The transverse part of the exchange coupling acts as a dissipative coupling, lowering the AFMR frequency and raising the damping rate. And the antiferromagnetic eigenmodes resemble two-mode squeezed states.

The work was led by Yutian Wang and published in *Physical Review B*.

**Reference:** Wang, Y. & Xiao, J. Mechanism for broadened linewidth in antiferromagnetic resonance. *Phys. Rev. B* **110**, 134409 (2024). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.110.134409')}`,
      zh: `反铁磁材料没有杂散场，并能在太赫兹频段快速响应，因此被认为是实现快速、高密度自旋电子学的重要材料。然而，人们对它们的动力学仍未完全理解。

一个令人困惑的问题是：即使 Gilbert 阻尼相近，反铁磁共振（AFMR）的线宽也比铁磁共振更宽。在这项工作中，我们发现，线宽增宽来自交换力矩中出现的类阻尼分量——人们通常认为交换力矩是无耗散的。Gilbert 阻尼改变了本征态：两个亚晶格的磁化在进动中获得相位延迟，使交换力矩从类场项倾斜出类阻尼项。

![有无 Gilbert 阻尼时的反铁磁共振](/images/news/AFMR_Linewidth.png)

另外两种解释也给出了一致的图像：交换耦合的横向分量充当耗散耦合，降低 AFMR 频率并提高阻尼率；反铁磁本征模则类似于双模压缩态。

这项工作主要由王昱天完成，发表于 *Physical Review B*。

**参考文献：** Wang, Y. & Xiao, J. Mechanism for broadened linewidth in antiferromagnetic resonance. *Phys. Rev. B* **110**, 134409 (2024). ${link('DOI', 'https://doi.org/10.1103/PhysRevB.110.134409')}`,
    },
  },
  {
    slug: 'pbit-sensing',
    date: '2025-03-25',
    tag: 'probabilistic',
    image: '/images/news/pbit-sensing.png',
    title: {
      en: 'Turning Noise into a Powerful Sensing Tool',
      zh: '让噪声成为灵敏的传感工具',
    },
    summary: {
      en: 'A probabilistic bit can turn its own randomness into a sensor: an external signal shifts the odds of 0 and 1, and the statistics of the bitstream reveal the signal.',
      zh: '概率比特可以把自身的随机性变成传感器：外部信号改变 0 与 1 的出现概率，而比特流的统计规律揭示了信号。',
    },
    original: 'en',
    body: {
      en: `Noise is usually treated as an enemy of precision measurement. What if randomness itself could become the sensing mechanism?

In a study published in *Applied Physics Letters*, we explored how probabilistic bits—p-bits—can be used for measurement and sensing. Unlike a conventional bit, which settles at 0 or 1, a p-bit fluctuates continuously between the two states. An external signal changes the probability of finding it in either state.

That sensitivity is the sensing principle. By recording a stream of random outputs and analysing their statistics, we can infer the strength of the signal acting on the p-bit. Instead of suppressing fluctuations, the measurement makes use of them.

![Probabilistic bits for measurement and sensing](/images/news/pbit-sensing.png)

*Figure 1. Probabilistic-bit measurements. Top: reference distributions at zero field, initial temperature, and the start of timekeeping. Bottom: shifted distributions caused by a magnetic field, a temperature change, or the passage of time.*

The work extends p-bits beyond their familiar role as building blocks for unconventional computing and points toward sensors that exploit the intrinsic randomness of physical systems.

**Publication:** Y. Liu and J. Xiao, “Application of probabilistic bits in measurement and sensing,” *Applied Physics Letters* **126**, 122403 (2025). [DOI](https://doi.org/10.1063/5.0253449)`,
      zh: `噪声通常被视为精密测量的敌人。但如果随机性本身就可以成为传感机制呢？

在一项发表于 *Applied Physics Letters* 的研究中，我们探讨了如何利用概率比特（p-bit）进行测量与传感。与最终稳定在 0 或 1 的传统比特不同，p-bit 会在两个状态之间持续随机涨落。外部信号会改变它处于任一状态的概率。

这种敏感性正是传感的原理。通过记录一连串随机输出并分析其统计规律，就可以反推出作用在 p-bit 上的信号强度。测量不再压制涨落，而是把涨落当作资源。

![用于测量与传感的概率比特](/images/news/pbit-sensing.png)

*图 1. 概率比特测量示意。上：零磁场、初始温度和计时开始时的参考分布；下：磁场、温度变化或时间流逝导致的分布偏移。*

这项工作把 p-bit 从非常规计算的基本单元拓展到传感领域，为利用物理系统内禀随机性的新型传感技术提供了思路。

**参考文献：** Y. Liu and J. Xiao, “Application of probabilistic bits in measurement and sensing,” *Applied Physics Letters* **126**, 122403 (2025). [DOI](https://doi.org/10.1063/5.0253449)`,
    },
  },
  {
    slug: 'wave-computing',
    date: '2025-09-30',
    tag: 'unconventional',
    image: '/images/news/wave-computing.png',
    title: {
      en: 'Letting Waves Solve Optimization Problems',
      zh: '让波动来求解优化问题',
    },
    summary: {
      en: 'Optimization problems can be encoded into a network of coupled wave elements, letting collective dynamics search for a solution in parallel.',
      zh: '优化问题可以被编码进耦合波动单元组成的网络，让集体动力学并行地寻找解。',
    },
    original: 'en',
    body: {
      en: `Finding the shortest delivery route, scheduling thousands of tasks, or designing an efficient network may seem like very different challenges. Yet they all belong to a broad class of mathematical problems known as optimization problems. As these problems grow in size, finding good solutions can become increasingly demanding for conventional computers.

In a study published in *Physical Review Applied*, we explored a different approach to computation—using the collective dynamics of waves.

Waves naturally interact, interfere, and organize themselves into complex patterns. By constructing a network of interacting dynamical elements, an optimization problem can be encoded into the physical properties of the network. As the system evolves, its collective behavior can be used to identify candidate solutions.

![Wave computing based on dynamical networks](/images/news/wave-computing.png)

*Figure 1. A wave-based dynamical network. (a) Graph representation with functional devices on nodes and edges; the orange subgraph forms a one-dimensional chain for the number-partitioning problem. (b) Signal operations in the frequency and time domains. (c) Crossbar construction of the network.*

Unlike conventional computers that execute a sequence of programmed instructions, wave-based computers can exploit the inherently parallel nature of physical systems.

This research contributes to the growing field of unconventional computing and offers new perspectives on how naturally occurring physical processes could be harnessed to tackle computationally challenging problems.

**Publication:** Y. Liu and J. Xiao, “Wave computing based on dynamical networks: Applications in optimization problems,” *Physical Review Applied* **24**, 034082 (2025). [DOI](https://doi.org/10.1103/xztx-sf2h)`,
      zh: `寻找最短配送路线、为数千项任务安排日程，或设计一个高效网络，看起来似乎是截然不同的问题。但它们都属于同一类数学问题——优化问题。随着问题规模增大，传统计算机寻找好解变得越来越困难。

在一项发表于 *Physical Review Applied* 的研究中，我们探索了一条不同的计算路径：利用波动的集体动力学。

波会自然地相互作用、干涉，并组织成复杂图案。通过构造由相互作用的动力学单元组成的网络，可以把优化问题编码进网络的物理性质中。随着系统演化，其集体行为可以用来寻找候选解。

![基于动力学网络的波动计算](/images/news/wave-computing.png)

*图 1. 基于波动的动力学网络。(a) 节点与边带有功能器件的图表示，橙色子图构成用于数划分问题的一维链；(b) 频域与时域中的信号操作；(c) 网络的交叉阵列构造。*

与按程序逐条执行指令的传统计算机不同，基于波动的计算可以发挥物理系统内在的并行性。

这项研究属于不断发展的非常规计算领域，也为利用自然发生的物理过程解决计算难题提供了新的视角。

**参考文献：** Y. Liu and J. Xiao, “Wave computing based on dynamical networks: Applications in optimization problems,” *Physical Review Applied* **24**, 034082 (2025). [DOI](https://doi.org/10.1103/xztx-sf2h)`,
    },
  },
  {
    slug: 'resonance-probing',
    date: '2025-02-11',
    tag: 'cavitronics',
    image: '/images/news/resonance-probing.png',
    title: {
      en: 'What Do We Really See in a Resonance Spectrum?',
      zh: '共振谱中我们究竟看到了什么？',
    },
    summary: {
      en: 'The same coupled resonators can show peaks, dips, or split features depending on where the probes are attached—so spectra must be read together with the measurement geometry.',
      zh: '同一对耦合谐振腔会因探针连接方式不同而呈现峰、谷或劈裂——因此解读谱线时必须同时考虑测量几何。',
    },
    original: 'en',
    body: {
      en: `Imagine listening to a musical instrument from different positions in a room. Although the instrument remains the same, the sound you hear may change considerably depending on where you listen.

A similar phenomenon occurs when scientists investigate coupled resonant systems.

In a study published in *Optics Express*, we examined how the configuration of measurement probes influences the interpretation of scattering-parameter (S-parameter) spectra.

S-parameters describe how electromagnetic signals are reflected and transmitted through a system. They are widely used to investigate resonances and interactions in optical, microwave, and magnetic systems. Features such as peaks, dips, and spectral splitting are often used to identify the underlying physical modes.

However, the measured spectrum depends not only on the resonant system itself but also on how signals are introduced and detected.

![Different probing configurations of coupled resonators](/images/news/resonance-probing.png)

*Figure 1. Probing two coupled modes with S-parameters. The modes couple directly (g) and indirectly through the probing channel (g′). The measured spectrum therefore contains contributions from both the system and the probing geometry.*

The study highlights the importance of distinguishing the intrinsic properties of a system from the signatures introduced by the measurement process.

These insights provide useful guidance for interpreting experimental spectra and designing measurements in a wide range of coupled physical systems, from photonic devices to cavity magnonics.

**Publication:** J. Wang and J. Xiao, “Interpreting S-parameter spectra in coupled resonant systems: the role of probing configurations,” *Optics Express* **33**, 7146–7154 (2025). [DOI](https://doi.org/10.1364/OE.551120)`,
      zh: `想象在房间的不同位置聆听同一件乐器。乐器没有变化，但你听到的声音可能因位置不同而明显改变。

研究耦合共振系统时，也会出现类似的现象。

在一项发表于 *Optics Express* 的研究中，我们考察了测量探针的配置如何影响对散射参数（S 参数）谱的解读。

S 参数描述电磁信号如何被系统反射和透射，广泛应用于光学、微波和磁性系统中的共振与相互作用研究。人们常通过峰、谷和谱线劈裂等特征来识别系统内部的物理模式。

然而，测得的谱不仅取决于共振系统本身，也取决于信号如何被引入和检测。

![耦合谐振腔的不同探测配置](/images/news/resonance-probing.png)

*图 1. 用 S 参数探测两个耦合模式。两个模式既直接耦合（g），也通过探测通道间接耦合（g′），因此测得的谱同时包含系统与探测几何的贡献。*

这项研究强调了区分系统固有性质与测量过程所引入特征的重要性。

这些认识有助于更准确地解读实验谱线，并指导从光子器件到腔磁振子学等广泛耦合系统中的测量设计。

**参考文献：** J. Wang and J. Xiao, “Interpreting S-parameter spectra in coupled resonant systems: the role of probing configurations,” *Optics Express* **33**, 7146–7154 (2025). [DOI](https://doi.org/10.1364/OE.551120)`,
    },
  },
  {
    slug: 'afm-spin-waves',
    date: '2025-10-01',
    tag: 'afm',
    image: '/images/news/afm-spin-waves.png',
    title: {
      en: 'Exploring Spin Waves in Antiferromagnetic Thin Films',
      zh: '探索反铁磁薄膜中的自旋波',
    },
    summary: {
      en: 'Micromagnetic simulations show how exchange and dipolar interactions shape spin-wave propagation in antiferromagnetic thin films.',
      zh: '微磁学模拟揭示了交换作用与偶极相互作用如何共同塑造反铁磁薄膜中的自旋波传播。',
    },
    original: 'en',
    body: {
      en: `In an ordinary magnet, neighboring magnetic moments tend to point in the same direction. In an antiferromagnet, however, they point in opposite directions, largely canceling each other out. Despite their seemingly quiet magnetic appearance, antiferromagnets possess remarkably rich and fast internal dynamics.

In a study published in *Chinese Physics B*, we investigated how spin waves propagate in antiferromagnetic thin films using micromagnetic simulations.

Spin waves are collective oscillations of magnetic moments that can transport energy and information without requiring the movement of electric charges. Their behavior is governed by several competing magnetic interactions, including the short-range exchange interaction and the long-range magnetic dipolar interaction.

![Spin waves in an antiferromagnetic thin film](/images/news/afm-spin-waves.png)

*Figure 4. Spin-wave dispersion and mode profiles in antiferromagnetic thin films for perpendicular (a) and in-plane (b, c) magnetization. The red and blue profiles show the net magnetization projected onto two transverse directions.*

The study explores how these interactions jointly shape the properties of spin waves in thin-film geometries. Numerical simulations provide a way to visualize the underlying magnetic dynamics and investigate the relationship between spin-wave frequency and wavelength.

Understanding these fundamental properties is an important step toward developing antiferromagnetic magnonics, an emerging field that seeks to exploit the exceptionally fast dynamics of antiferromagnets for future information technologies.

**Publication:** J. Wang and J. Xiao, “Micromagnetic study of the dipolar-exchange spin waves in antiferromagnetic thin films,” *Chinese Physics B* **34**, 107505 (2025). [DOI](https://doi.org/10.1088/1674-1056/addaa4)`,
      zh: `在普通磁体中，相邻磁矩倾向于指向同一方向；而在反铁磁体中，它们指向相反方向，几乎相互抵消。尽管磁外观显得“安静”，反铁磁体内部却拥有丰富而快速的动力学。

在一项发表于 *Chinese Physics B* 的研究中，我们用微磁学模拟研究了自旋波如何在反铁磁薄膜中传播。

自旋波是磁矩的集体振荡，可以在不需要电荷移动的情况下输运能量和信息。其行为由多种相互竞争的磁相互作用共同决定，包括短程交换作用和长程磁偶极作用。

![反铁磁薄膜中的自旋波](/images/news/afm-spin-waves.png)

*图 4. 反铁磁薄膜中的自旋波色散与模式分布：垂直磁化 (a) 与面内磁化 (b, c)。红色与蓝色曲线表示净磁化在两个横向方向上的投影。*

研究探讨了这些相互作用如何共同塑造薄膜几何中的自旋波性质。数值模拟使人们能够直观看到磁动力学，并研究自旋波频率与波长之间的关系。

理解这些基本性质是发展反铁磁磁振子学的重要一步。这一新兴领域希望利用反铁磁体极快的动力学，为未来信息技术提供新的可能。

**参考文献：** J. Wang and J. Xiao, “Micromagnetic study of the dipolar-exchange spin waves in antiferromagnetic thin films,” *Chinese Physics B* **34**, 107505 (2025). [DOI](https://doi.org/10.1088/1674-1056/addaa4)`,
    },
  },
  {
    slug: 'polarization-dissipation',
    date: '2025-04-18',
    tag: 'magnonics',
    image: '/images/news/polarization-dissipation.png',
    title: {
      en: 'How the Shape of a Spin Wave Affects Its Energy Loss',
      zh: '自旋波的“形状”如何影响能量耗散',
    },
    summary: {
      en: 'The ellipticity and orientation of spin-wave polarization are linked to how quickly magnetic energy dissipates.',
      zh: '自旋波偏振的椭圆率与取向，与磁能耗散的快慢密切相关。',
    },
    original: 'en',
    body: {
      en: `When a spinning top gradually slows down, it loses energy through friction. Magnetic moments undergoing precession experience a similar process, known as magnetic damping. But does the shape of their motion influence how quickly energy is lost?

In a study published in *Physical Review B*, we investigated the fundamental connection between spin-wave polarization and dissipation.

A spin wave consists of magnetic moments precessing collectively around their equilibrium directions. During this motion, the tip of each magnetic moment may trace a circle or an ellipse. This geometrical property is known as spin-wave polarization.

![Connection between spin-wave polarization and dissipation](/images/news/polarization-dissipation.png)

*Figure 2. Magnetization trajectories in the complex plane for two coupled macrospins. Top row: without Gilbert damping (α = 0), the two trajectories remain in phase. Bottom row: with damping (α = 0.2), a phase delay appears and the trajectory becomes elliptical. Right- and left-handed components are shown separately.*

The study establishes a connection between the geometry of magnetic motion and its dissipative behavior. This provides a physical perspective on why different spin-wave modes can exhibit different decay rates, even within the same magnetic material.

Energy dissipation is one of the major challenges in developing spin-wave-based information technologies. Understanding its relationship with polarization may offer new opportunities for controlling spin-wave lifetimes through the design of magnetic structures and their dynamical modes.

**Publication:** Y. Wang, J. Wang, R. Ma, and J. Xiao, “Connection between spin-wave polarization and dissipation,” *Physical Review B* **111**, 134431 (2025). [DOI](https://doi.org/10.1103/PhysRevB.111.134431)`,
      zh: `陀螺逐渐慢下来时，会通过摩擦损失能量。发生进动的磁矩也经历类似的过程，称为磁阻尼。但进动轨迹的“形状”是否会影响能量耗散的快慢？

在一项发表于 *Physical Review B* 的研究中，我们考察了自旋波偏振与耗散之间的基本联系。

自旋波是磁矩围绕平衡方向集体进动的结果。在这种运动中，每个磁矩的端点可能画出一个圆或一个椭圆。这一几何性质称为自旋波偏振。

![自旋波偏振与耗散的联系](/images/news/polarization-dissipation.png)

*图 2. 两个耦合宏自旋在复平面中的磁化轨迹。上排：无 Gilbert 阻尼（α = 0）时两条轨迹保持一致相位；下排：有阻尼（α = 0.2）时出现相位延迟，轨迹变为椭圆。图中分别给出右旋与左旋分量。*

研究建立了磁运动几何与耗散行为之间的联系，从物理上解释了为什么即使在同一磁性材料中，不同自旋波模式也可以有不同的衰减速率。

能量耗散是发展自旋波信息技术的主要挑战之一。理解耗散与偏振的关系，或许能让我们通过设计磁结构及其动力学模式来调控自旋波寿命。

**参考文献：** Y. Wang, J. Wang, R. Ma, and J. Xiao, “Connection between spin-wave polarization and dissipation,” *Physical Review B* **111**, 134431 (2025). [DOI](https://doi.org/10.1103/PhysRevB.111.134431)`,
    },
  },
  {
    slug: 'alternating-spintronics',
    date: '2026-01-09',
    tag: 'transport',
    image: '/images/news/alternating-spintronics.png',
    title: {
      en: 'When a Spin Valve Behaves Like a Capacitor',
      zh: '当自旋阀表现得像电容器',
    },
    summary: {
      en: 'Under an alternating drive, a spin valve can exhibit capacitor-like behavior and serve as a compact spintronic resonator.',
      zh: '在交流驱动下，自旋阀可以表现出类似电容的行为，并用作紧凑的自旋电子谐振器。',
    },
    original: 'en',
    body: {
      en: `Spin valves are among the most important inventions in spintronics. Their ability to change electrical resistance depending on the relative orientation of magnetic layers has revolutionized magnetic sensing and data storage. But what happens when a spin valve is driven by an alternating current?

In a Letter published in *Physical Review B*, we explored a less familiar aspect of spin valves—their capacitive behavior under alternating electrical signals.

In conventional electronics, resistors dissipate energy, while capacitors temporarily store and release it. Spin valves are traditionally understood primarily as magnetically controlled resistors. Under alternating driving conditions, however, their dynamical response can give rise to capacitor-like electrical behavior.

![Capacitive behavior of spin valves](/images/news/alternating-spintronics.png)

*Figure 2. Impedance of a spin valve. (a, b) Magnitude and phase of Z in the parallel and antiparallel configurations. (c, d) Magnitude and argument of Z versus driving frequency, showing the capacitive-like response at low frequencies and the transition to resistive behavior.*

The work further explores how this capacitive response can be harnessed in resonator designs, extending the functionality of spin valves beyond their conventional resistive applications.

By bringing the concepts of alternating-current electronics into spintronics, this research opens a new perspective on designing multifunctional magnetic devices for signal processing and frequency-dependent electronic applications.

**Publication:** Y. Liu and J. Xiao, “Alternating spintronics: Capacitive behavior of spin valves and resonator applications,” *Physical Review B* **113**, L020403 (2026). [DOI](https://doi.org/10.1103/c6b8-mrds)`,
      zh: `自旋阀是自旋电子学中最重要的发明之一。它能够根据磁性层相对取向改变电阻，深刻改变了磁传感与数据存储。但当自旋阀受到交流驱动时，会发生什么？

在一篇发表于 *Physical Review B* 的快报中，我们探讨了自旋阀一个不太为人熟知的方面——它在交流电信号下的电容行为。

在传统电路中，电阻耗散能量，而电容则暂时储存并释放能量。自旋阀通常被理解为磁控电阻。然而在交流驱动下，其动力学响应可以产生类似电容的电学行为。

![自旋阀的电容行为](/images/news/alternating-spintronics.png)

*图 2. 自旋阀的阻抗。(a, b) 平行与反平行构型下 Z 的幅值与相位；(c, d) Z 的幅值与辐角随驱动频率的变化，显示低频下的类电容响应以及向电阻行为的转变。*

这项工作进一步探索了如何把这种电容响应用于谐振器设计，将自旋阀的功能拓展到传统电阻应用之外。

通过把交流电子学的概念引入自旋电子学，这项研究为设计用于信号处理和频率相关应用的多功能磁性器件提供了新视角。

**参考文献：** Y. Liu and J. Xiao, “Alternating spintronics: Capacitive behavior of spin valves and resonator applications,” *Physical Review B* **113**, L020403 (2026). [DOI](https://doi.org/10.1103/c6b8-mrds)`,
    },
  },
  {
    slug: 'spin-wave-polarization',
    date: '2026-07-01',
    tag: 'magnonics',
    image: '/images/news/spin-wave-polarization.png',
    title: {
      en: 'Uncovering the Hidden Geometry of Spin Waves',
      zh: '揭示自旋波偏振的几何结构',
    },
    summary: {
      en: 'Spin-wave polarization is more than a picture of precession: its ellipticity, orientation, and rotation direction are fingerprints of the magnetic environment.',
      zh: '自旋波偏振不只是进动轨迹的图像：它的椭圆率、取向与旋转方向都是磁环境的“指纹”。',
    },
    original: 'en',
    body: {
      en: `Light waves can be linearly, circularly, or elliptically polarized. Less well known is that spin waves—the collective oscillations of magnetic moments—also possess polarization, with a rich geometrical structure of their own.

In a study published in the *Journal of Magnetism and Magnetic Materials*, we took a closer look at the physical origins of spin-wave polarization in ferromagnets.

When a magnetic moment is disturbed from its equilibrium direction, it begins to precess. In an idealized environment, this motion may trace a perfect circle. In real magnetic systems, however, different magnetic interactions can distort the trajectory into an ellipse and influence its orientation.

![Anatomy of spin-wave polarization](/images/news/spin-wave-polarization.png)

*Figure 1. How different magnetic interactions shape spin-wave polarization: magnetic field, uniaxial anisotropy, Heisenberg exchange, Dzyaloshinskii–Moriya interaction, and magnetic dipole–dipole interaction. Each panel illustrates the resulting precession trajectory.*

The study examines how the underlying magnetic environment shapes these polarization properties, providing a physical framework for understanding the geometry of spin-wave motion.

Polarization is more than a geometrical curiosity. It is closely related to how spin waves interact with other excitations, transfer angular momentum, and dissipate energy. A deeper understanding of its origins could therefore provide additional ways to manipulate spin waves in future magnonic devices.

**Publication:** Y. Wang, R. Ma, and J. Xiao, “Anatomy of spin wave polarization in ferromagnets,” *Journal of Magnetism and Magnetic Materials* **649**, 174112 (2026). [DOI](https://doi.org/10.1016/j.jmmm.2026.174112)`,
      zh: `光波可以是线偏振、圆偏振或椭圆偏振。较少人知道的是，磁矩的集体振荡——自旋波——同样具有偏振，并且拥有丰富的几何结构。

在一项发表于 *Journal of Magnetism and Magnetic Materials* 的研究中，我们仔细考察了铁磁体中自旋波偏振的物理起源。

当磁矩偏离平衡方向时，它会开始进动。在理想环境中，这种运动可能画出一个完美的圆。但在真实磁性系统中，不同磁相互作用会使轨迹变成椭圆，并影响其取向。

![自旋波偏振的几何结构](/images/news/spin-wave-polarization.png)

*图 1. 不同磁相互作用如何塑造自旋波偏振：磁场、单轴各向异性、Heisenberg 交换、Dzyaloshinskii–Moriya 相互作用以及磁偶极相互作用。每个子图展示相应的进动轨迹。*

研究考察了底层磁环境如何塑造这些偏振性质，为理解自旋波运动的几何提供了物理框架。

偏振不仅是一个几何问题。它与自旋波如何与其他激发相互作用、如何传递角动量以及如何耗散能量密切相关。更深入地理解其起源，有望为未来磁振子器件提供更多操控自旋波的手段。

**参考文献：** Y. Wang, R. Ma, and J. Xiao, “Anatomy of spin wave polarization in ferromagnets,” *Journal of Magnetism and Magnetic Materials* **649**, 174112 (2026). [DOI](https://doi.org/10.1016/j.jmmm.2026.174112)`,
    },
  },
  {
    slug: 'dissipative-synchronization',
    date: '2026-09-14',
    tag: 'dynamics',
    image: '/images/news/dissipative-synchronization.png',
    title: {
      en: 'How Energy Loss Can Help Oscillators Synchronize',
      zh: '能量耗散如何帮助振子同步',
    },
    summary: {
      en: 'Dissipative coupling can bring oscillators into synchrony, showing that energy loss can create collective order rather than only destroy it.',
      zh: '耗散耦合可以让振子走向同步，表明能量损失不仅能破坏秩序，也能促成集体协调。',
    },
    original: 'en',
    body: {
      en: `Fireflies flashing in unison, audiences clapping in rhythm, and pendulum clocks swinging together are all familiar examples of synchronization. Despite their differences, these phenomena share a common principle: interacting oscillators can spontaneously organize themselves into a collective rhythm.

In a study in *Physical Review E*, we investigated how synchronization can be enhanced through an apparently counterintuitive mechanism—dissipative coupling.

Dissipation is usually associated with the loss of energy and is often considered undesirable. However, when oscillators interact through a shared dissipative process, energy loss can also influence their relative motion and promote collective order.

![Synchronization enhanced by dissipative coupling](/images/news/dissipative-synchronization.png)

*Figure 1. Experimental verification with coupled LC resonators. (a) Circuit schematic of the two nonlinear LC resonators coupled through a shared element. (b, c) Measured synchronization phase diagrams for weak and strong nonlinearity, showing the regions of synchronized and unsynchronized motion.*

The research highlights how dissipation, rather than simply weakening oscillations, can play a constructive role in bringing interacting oscillators into synchronization.

These findings offer insights into the collective behavior of dynamical systems and may inspire new approaches to designing synchronized oscillator networks, coherent signal sources, and oscillator-based computing architectures.

**Publication:** X. Zeng, J. Wang, and J. Xiao, “Synchronization enhancement by dissipative coupling,” *Physical Review E* **114**, 034210 (2026). [DOI](https://doi.org/10.1103/48xl-kkq1)`,
      zh: `萤火虫同步闪烁、观众齐声鼓掌、钟摆步调一致，都是我们熟悉的同步现象。尽管表现各异，它们背后有一个共同原理：相互作用的振子可以自发组织成集体的节奏。

在一项发表于 *Physical Review E* 的研究中，我们探讨了如何通过一种看似反直觉的机制——耗散耦合——来增强同步。

耗散通常与能量损失联系在一起，往往被视为不利因素。然而，当振子通过共同的耗散过程发生相互作用时，能量损失也可以影响它们的相对运动，并促进集体秩序。

![耗散耦合增强同步](/images/news/dissipative-synchronization.png)

*图 1. 耦合 LC 谐振腔的实验验证。(a) 两个非线性 LC 谐振腔通过共享元件耦合的电路示意；(b, c) 弱非线性与强非线性下测得的同步相图，显示同步与不同步区域。*

这项研究说明，耗散并不只是削弱振荡，它还可以在促使相互作用振子同步方面发挥建设性作用。

这些发现有助于理解动力系统的集体行为，并可能启发同步振子网络、相干信号源以及基于振子的计算架构的新设计。

**参考文献：** X. Zeng, J. Wang, and J. Xiao, “Synchronization enhancement by dissipative coupling,” *Physical Review E* **114**, 034210 (2026). [DOI](https://doi.org/10.1103/48xl-kkq1)`,
    },
  },
  {
    slug: 'wang-liu-phd-defense',
    date: '2026-06-01',
    tag: 'milestones',
    image: '/images/news/jiongjie-wang-defense.jpg',
    title: {
      en: 'Jiongjie Wang and Yunwen Liu defend their PhD theses',
      zh: '王炯杰、刘允文博士论文答辩',
    },
    summary: {
      en: 'Jiongjie Wang and Yunwen Liu successfully defended their PhD theses. Congratulations to both!',
      zh: '王炯杰与刘允文顺利完成博士论文答辩，祝贺两位！',
    },
    original: 'zh',
    body: {
      zh: `2026 年 6 月 1 日，王炯杰、刘允文两位同学顺利完成博士论文答辩。

![王炯杰博士论文答辩合影](/images/news/jiongjie-wang-defense.jpg)

*图 1. 王炯杰博士论文答辩合影（2026 年 6 月 1 日）。*

![刘允文博士论文答辩合影](/images/news/yunwen-liu-defense.jpg)

*图 2. 刘允文博士论文答辩合影（2026 年 6 月 1 日）。*

祝贺两位博士！`,
      en: `On 1 June 2026, Jiongjie Wang and Yunwen Liu successfully defended their PhD theses.

![Group photo after Jiongjie Wang’s PhD defense](/images/news/jiongjie-wang-defense.jpg)

*Figure 1. Group photo after Jiongjie Wang’s PhD defense (1 June 2026).*

![Group photo after Yunwen Liu’s PhD defense](/images/news/yunwen-liu-defense.jpg)

*Figure 2. Group photo after Yunwen Liu’s PhD defense (1 June 2026).*

Congratulations to both!`,
    },
  },
  {
    slug: 'yutian-wang-phd-defense',
    date: '2025-11-26',
    tag: 'milestones',
    image: '/images/news/yutian-wang-defense.jpg',
    title: {
      en: 'Yutian Wang defends his PhD thesis and heads to Tohoku University',
      zh: '王昱天博士论文答辩，将赴东北大学开展博士后研究',
    },
    summary: {
      en: 'Yutian Wang successfully defended his PhD thesis. Congratulations! He is heading to Prof. Gerrit Bauer’s group at Tohoku University for a postdoc.',
      zh: '王昱天顺利完成博士论文答辩，祝贺！他即将前往日本东北大学 Gerrit Bauer 教授课题组从事博士后研究。',
    },
    original: 'zh',
    body: {
      zh: `2025 年 11 月 26 日，王昱天同学顺利完成博士论文答辩。

![王昱天博士论文答辩现场](/images/news/yutian-wang-defense.jpg)

*图 1. 王昱天博士论文答辩现场（2025 年 11 月 26 日）。*

祝贺王昱天博士！他即将前往日本东北大学 Gerrit Bauer 教授课题组从事博士后研究。`,
      en: `On 26 November 2025, Yutian Wang successfully defended his PhD thesis.

![Yutian Wang presenting at his PhD defense](/images/news/yutian-wang-defense.jpg)

*Figure 1. Yutian Wang presenting at his PhD defense (26 November 2025).*

Congratulations, Dr. Wang! He is heading to Prof. Gerrit Bauer’s group at Tohoku University for a postdoctoral position.`,
    },
  },
  {
    slug: 'spin-seebeck-nature-materials',
    date: '2010-07-24',
    tag: 'caloritronics',
    title: {
      en: 'Spin Seebeck effect paper published in Nature Materials',
      zh: '自旋塞贝克效应论文发表于 Nature Materials',
    },
    summary: {
      en: 'Our joint theory–experiment paper on the spin Seebeck effect was published in Nature Materials, together with a related paper and a News & Views piece.',
      zh: '课题组参与的理论与实验合作论文发表于 Nature Materials，同期还发表了相关论文与 News & Views 评述。',
    },
    original: 'en',
    body: {
      en: `Our joint theory–experiment paper on the spin Seebeck effect has been published in *Nature Materials*, together with a related paper on the spin Seebeck effect in ferromagnetic semiconductors. The topic also appeared in a *News & Views* article in the same issue.

**Publication:** Uchida, K. et al. Spin Seebeck insulator. *Nature Materials* **9**, 894–897 (2010). [DOI](https://doi.org/10.1038/nmat2856)`,
      zh: `我们参与的理论与实验合作论文《Spin Seebeck insulator》发表于 *Nature Materials*，同期还发表了关于铁磁半导体中自旋塞贝克效应的相关论文，并配有 *News & Views* 评述。

**参考文献：** Uchida, K. et al. Spin Seebeck insulator. *Nature Materials* **9**, 894–897 (2010). [DOI](https://doi.org/10.1038/nmat2856)`,
    },
  },
  {
    slug: 'spin-wave-excitation-prl',
    date: '2012-05-24',
    tag: 'magnonics',
    title: {
      en: 'Spin-wave excitation paper published in PRL',
      zh: '自旋波激发论文发表于 PRL',
    },
    summary: {
      en: 'A PRL paper predicts a new type of surface spin wave induced by easy-axis surface anisotropy, with a low excitation threshold and large excitation power.',
      zh: '一篇发表于 PRL 的论文预言了由易轴表面各向异性诱导的新型表面自旋波，其激发阈值低、激发功率大。',
    },
    original: 'en',
    body: {
      en: `Our paper on spin-wave excitation by spin current in magnetic insulator thin films has been published in *Physical Review Letters*.

The paper predicts a new type of surface spin wave induced by easy-axis surface anisotropy. The required excitation current is small, while the resulting excitation power is large.

**Publication:** Xiao, J. & Bauer, G. E. W. Spin-wave excitation in magnetic insulators by spin-transfer torque. *Phys. Rev. Lett.* **108**, 217204 (2012). [DOI](https://doi.org/10.1103/PhysRevLett.108.217204)`,
      zh: `我们关于磁性绝缘体薄膜中自旋流激发自旋波的论文发表于 *Physical Review Letters*。

该文预言了由易轴表面各向异性诱导的一类新型表面自旋波：所需的激发电流很小，而产生的激发功率很大。

**参考文献：** Xiao, J. & Bauer, G. E. W. Spin-wave excitation in magnetic insulators by spin-transfer torque. *Phys. Rev. Lett.* **108**, 217204 (2012). [DOI](https://doi.org/10.1103/PhysRevLett.108.217204)`,
    },
  },
  {
    slug: 'spin-torque-oscillator-prb',
    date: '2013-02-03',
    tag: 'dynamics',
    title: {
      en: 'Spin-torque oscillator paper published in PRB (Rapid)',
      zh: '自旋力矩振荡器论文发表于 PRB Rapid',
    },
    summary: {
      en: 'We predicted that a synthetic ferromagnet can be driven into precession by a current without an external magnetic field—a route to field-free spin-torque oscillators.',
      zh: '我们预言铁磁耦合的合成反铁磁结构可以在无外场条件下被电流驱动进入进动，为无外场自旋力矩振荡器提供了方案。',
    },
    original: 'en',
    body: {
      en: `Our paper on a field-free spin-torque oscillator using a synthetic ferromagnet has been published in *Physical Review B* as a Rapid Communication.

We predict that a ferromagnetically coupled synthetic ferromagnet can be excited into dynamical precessional states by an applied current without any external magnetic field. Such an oscillator uses current-induced magnetization dynamics and the giant magnetoresistance effect to generate microwave signals, with potential applications in wireless communications.

The work was carried out with Dr. Yan Zhou and Prof. F. C. Zhang at the University of Hong Kong, and Prof. Gerrit Bauer at Tohoku University and TU Delft.

**Publication:** Zhou, Y., Xiao, J., Bauer, G. E. W. & Zhang, F. C. Field-free synthetic-ferromagnet spin torque oscillator. *Phys. Rev. B* **87**, 020409(R) (2013). [DOI](https://doi.org/10.1103/PhysRevB.87.020409)`,
      zh: `我们关于利用合成反铁磁实现无外场自旋力矩振荡器的论文以快报形式发表于 *Physical Review B*。

我们预言，铁磁耦合的合成反铁磁结构可以在没有外加磁场的情况下，由电流驱动进入动力学进动态。这类振荡器利用电流诱导的磁化动力学与巨磁电阻效应产生微波信号，在无线通信中有潜在应用。

这项工作与香港大学的周艳博士、张富春教授，以及日本东北大学和代尔夫特理工大学的 Gerrit Bauer 教授合作完成。

**参考文献：** Zhou, Y., Xiao, J., Bauer, G. E. W. & Zhang, F. C. Field-free synthetic-ferromagnet spin torque oscillator. *Phys. Rev. B* **87**, 020409(R) (2013). [DOI](https://doi.org/10.1103/PhysRevB.87.020409)`,
    },
  },
  {
    slug: 'spin-transport-metallic-thin-films',
    date: '2013-02-22',
    tag: 'transport',
    title: {
      en: 'Spin transport in metallic thin films published in PRB (Rapid)',
      zh: '金属薄膜自旋输运论文发表于 PRB Rapid',
    },
    summary: {
      en: 'A light-metal film sandwiched between insulators can host a giant spin Hall conductivity and a transverse electric polarization from interfacial spin-orbit coupling.',
      zh: '夹在两层绝缘体之间的轻金属薄膜可因界面自旋轨道耦合产生巨大的自旋霍尔电导与横向电极化。',
    },
    original: 'en',
    body: {
      en: `Our paper on spin transport in a metallic thin film sandwiched by insulators has been published in *Physical Review B* as a Rapid Communication.

We predict theoretically that when a normal metallic thin film without bulk spin-orbit coupling—such as Cu or Al—is sandwiched by two insulators, interfacial spin-orbit coupling produces two prominent effects: a giant spin-Hall conductivity from surface scattering and a transverse electric polarization from the spin-dependent phase shift in the spinor wave functions.

The sandwich structure could offer an alternative to heavy metals such as Pt for generating and detecting spin currents. The work was done with Dr. Xuhui Wang and Prof. Aurelien Manchon at KAUST and Prof. Sadamichi Maekawa at JAEA.

**Publication:** Wang, X., Xiao, J., Manchon, A. & Maekawa, S. Spin-Hall conductivity and electric polarization in metallic thin films. *Phys. Rev. B* **87**, 081407(R) (2013). [DOI](https://doi.org/10.1103/PhysRevB.87.081407)`,
      zh: `我们关于夹层绝缘体金属薄膜中自旋输运的论文以快报形式发表于 *Physical Review B*。

我们从理论上预言：当没有体自旋轨道耦合的普通金属薄膜（如 Cu 或 Al）夹在两层绝缘体之间时，界面自旋轨道耦合会产生两个显著效应——由表面散射引起的巨大自旋霍尔电导，以及由旋量波函数中自旋相关相移导致的横向电极化。

这种夹层结构有望替代 Pt 等重金属，作为自旋流的源与探测器。这项工作与 KAUST 的王旭辉博士、Aurelien Manchon 教授以及日本原子能研究开发机构的前川祯通教授合作完成。

**参考文献：** Wang, X., Xiao, J., Manchon, A. & Maekawa, S. Spin-Hall conductivity and electric polarization in metallic thin films. *Phys. Rev. B* **87**, 081407(R) (2013). [DOI](https://doi.org/10.1103/PhysRevB.87.081407)`,
    },
  },
  {
    slug: 'dynamical-spin-coupling-quantum-dots',
    date: '2013-10-29',
    tag: 'dynamics',
    title: {
      en: 'Dynamical spin-spin coupling in quantum dots published in EPL',
      zh: '量子点动力学自旋耦合论文发表于 EPL',
    },
    summary: {
      en: 'A rotating magnetic field can mediate a tunable, dynamical spin–spin coupling between two quantum dots—distinct from the static RKKY interaction.',
      zh: '旋转磁场可以在两个量子点之间介导可调的动力学自旋耦合，区别于静态的 RKKY 相互作用。',
    },
    original: 'en',
    body: {
      en: `Vahram Grigoryan’s paper on the dynamical spin–spin coupling of quantum dots has been published in *Europhysics Letters*.

We predict a new type of indirect dynamical spin–spin interaction between two quantum dots in a common electron continuum bath under a rotating magnetic field. Spin is pumped from one dot into the continuum and absorbed by the other, and vice versa. Unlike the static RKKY coupling, this dynamical interaction is tunable through the rotating field and can be used to construct a controllable Bell state.

Congratulations to Vahram!

**Publication:** Grigoryan, V. & Xiao, J. Dynamical spin-spin coupling of quantum dots. *EPL* **104**, 17008 (2013). [DOI](https://doi.org/10.1209/0295-5075/104/1/17008)`,
      zh: `Vahram Grigoryan 关于量子点动力学自旋耦合的论文发表于 *Europhysics Letters*。

我们预言，在旋转磁场下，处于共同电子连续谱环境中的两个量子点之间会出现一种新的间接动力学自旋–自旋相互作用：自旋从一个量子点被泵浦到连续谱中，再被另一个量子点吸收，反之亦然。与静态的 RKKY 耦合不同，这种动力学耦合可以通过旋转磁场调节，并可用于构建可控的 Bell 态。

祝贺 Vahram！

**参考文献：** Grigoryan, V. & Xiao, J. Dynamical spin-spin coupling of quantum dots. *EPL* **104**, 17008 (2013). [DOI](https://doi.org/10.1209/0295-5075/104/1/17008)`,
    },
  },
  {
    slug: 'weichao-yu-joins-group',
    date: '2013-10-29',
    tag: 'milestones',
    title: {
      en: 'Weichao Yu joins the group',
      zh: '余伟超加入课题组',
    },
    summary: {
      en: 'Weichao Yu, a graduate of Tongji University, joined Group X in the fall of 2013 to start his PhD studies in spintronics.',
      zh: '毕业于同济大学的余伟超于 2013 年秋季加入课题组，开始自旋电子学方向的博士研究。',
    },
    original: 'en',
    body: {
      en: `Mr. Weichao Yu, who graduated from Tongji University, joined our group in the fall of 2013 to begin his PhD studies in spintronics. He will work on magnonics simulation.

Welcome to the group!`,
      zh: `毕业于同济大学的余伟超同学于 2013 年秋季加入课题组，开始自旋电子学方向的博士研究。他将从事磁振子学模拟工作。

欢迎加入课题组！`,
    },
  },
  {
    slug: 'spin-wave-excitation-ferromagnetic-insulators',
    date: '2013-11-07',
    tag: 'magnonics',
    title: {
      en: 'Spin-wave excitation in ferromagnetic insulators published in PRB',
      zh: '铁磁绝缘体中的自旋波激发论文发表于 PRB',
    },
    summary: {
      en: 'A self-consistent theory of a Pt/YIG bilayer shows how spin-transfer torque and spin pumping excite surface spin waves and lower the threshold current.',
      zh: 'Pt/YIG 双层的自洽理论表明，自旋转移力矩与自旋泵浦如何共同激发表面自旋波并降低阈值电流。',
    },
    original: 'en',
    body: {
      en: `Our paper on spin-wave excitation in ferromagnetic insulators by a spin Hall current has been published in *Physical Review B*.

In a Pt/YIG bilayer, a charge current induces a spin Hall current that exerts spin-transfer torque on the YIG magnetization and excites spin waves. We developed a self-consistent theory including spin diffusion in Pt and spin-wave dynamics in YIG with spin pumping and dipole–dipole interaction. Both spin-transfer torque and spin pumping strongly affect surface spin-wave modes, while easy-axis surface anisotropy creates a new type of surface spin wave that lowers the excitation threshold and enhances the output power.

The work was carried out with Dr. Yan Zhou at the University of Hong Kong, Dr. Hujun Jiao and Mr. Yanting Chen at TU Delft, and Prof. Gerrit Bauer at Tohoku University.

**Publication:** Zhou, Y., Jiao, H., Chen, Y., Bauer, G. E. W. & Xiao, J. Current-induced spin-wave excitation in Pt/YIG bilayer. *Phys. Rev. B* **88**, 184403 (2013). [DOI](https://doi.org/10.1103/PhysRevB.88.184403)`,
      zh: `我们关于自旋霍尔电流在铁磁绝缘体中激发自旋波的论文发表于 *Physical Review B*。

在 Pt/YIG 双层中，电荷电流产生自旋霍尔电流，对 YIG 磁化施加自旋转移力矩并激发出自旋波。我们建立了包含 Pt 中自旋扩散以及 YIG 中自旋波动力学的自洽理论，并考虑了自旋泵浦与偶极–偶极相互作用。研究发现，自旋转移力矩与自旋泵浦都会强烈影响表面自旋波模式，而易轴表面各向异性会诱导出一种新型表面自旋波，从而降低激发阈值电流并增强激发功率。

这项工作与香港大学周艳博士、代尔夫特理工大学的焦虎军博士和陈彦廷同学，以及日本东北大学 Gerrit Bauer 教授合作完成。

**参考文献：** Zhou, Y., Jiao, H., Chen, Y., Bauer, G. E. W. & Xiao, J. Current-induced spin-wave excitation in Pt/YIG bilayer. *Phys. Rev. B* **88**, 184403 (2013). [DOI](https://doi.org/10.1103/PhysRevB.88.184403)`,
    },
  },
  {
    slug: 'guo-shi-zhou-graduation',
    date: '2014-06-02',
    tag: 'milestones',
    title: {
      en: 'Wei Guo, Haosheng Shi, and Lingjun Zhou graduate',
      zh: '郭威、史豪晟、周凌君毕业',
    },
    summary: {
      en: 'Wei Guo, Haosheng Shi, and Lingjun Zhou successfully defended their theses and will move on to teaching and PhD studies.',
      zh: '郭威、史豪晟、周凌君顺利通过论文答辩，分别赴中学任教和赴美加攻读博士。',
    },
    original: 'en',
    body: {
      en: `On 27 May 2014, Wei Guo, Haosheng Shi, and Lingjun Zhou successfully defended their theses. All three will graduate this summer.

Guo Wei will teach physics at the international section of Pu Dong Shang De School. Shi Haosheng will continue his PhD studies at North Carolina State University in the USA, and Zhou Lingjun will pursue his PhD at the University of Manitoba in Canada.

Congratulations to all of you!`,
      zh: `2014 年 5 月 27 日，郭威、史豪晟、周凌君三位同学顺利通过论文答辩，并于当年夏天毕业。

郭威将前往浦东尚德学校国际部担任物理教师；史豪晟将赴美国北卡罗来纳州立大学继续攻读博士；周凌君将赴加拿大曼尼托巴大学攻读博士。

祝贺三位！`,
    },
  },
  {
    slug: 'spin-pumping-antiferromagnets-prl',
    date: '2014-08-02',
    tag: 'afm',
    title: {
      en: 'Spin pumping in antiferromagnets published in PRL',
      zh: '反铁磁自旋泵浦论文发表于 PRL',
    },
    summary: {
      en: 'Contrary to the common expectation, spin pumping from the two compensating sublattices of an antiferromagnet adds constructively rather than cancelling.',
      zh: '与通常的预期相反，反铁磁体中两个补偿亚晶格的自旋泵浦相互加强而非抵消。',
    },
    original: 'en',
    body: {
      en: `Our paper predicting significant spin pumping in antiferromagnets has been published in *Physical Review Letters*.

Spin pumping is well known in ferromagnets, but in an antiferromagnet it is often expected to vanish because the two sublattices compensate each other. We argue that this simple picture is wrong: at antiferromagnetic resonance, the two sublattice magnetizations precess in the same direction with a π phase difference, so their spin pumping currents add constructively.

Because antiferromagnetic resonance occurs at terahertz frequencies, the pumped spin current can be much larger than in a ferromagnet for a similar precession cone angle. The work was done with Dr. Ran Cheng and Prof. Qian Niu at UT Austin and Prof. Arne Brataas at NTNU.

**Publication:** Cheng, R., Xiao, J., Niu, Q. & Brataas, A. Spin pumping and spin-transfer torques in antiferromagnets. *Phys. Rev. Lett.* **113**, 057601 (2014). [DOI](https://doi.org/10.1103/PhysRevLett.113.057601)`,
      zh: `我们预言反铁磁体中存在显著自旋泵浦的论文发表于 *Physical Review Letters*。

铁磁体中的自旋泵浦已为人熟知，但反铁磁体由于两个亚晶格相互补偿，人们通常认为其自旋泵浦会消失。我们指出这一简单图像并不正确：在反铁磁共振时，两个亚晶格的磁化实际上沿同一方向进动，并带有 π 相位差，因此它们的自旋泵浦流相互加强而非抵消。

由于反铁磁共振频率处于太赫兹频段，在相近的进动锥角下，反铁磁自旋泵浦流可以远大于铁磁体。这项工作与得克萨斯大学奥斯汀分校的成然博士、牛谦教授以及挪威科技大学的 Arne Brataas 教授合作完成。

**参考文献：** Cheng, R., Xiao, J., Niu, Q. & Brataas, A. Spin pumping and spin-transfer torques in antiferromagnets. *Phys. Rev. Lett.* **113**, 057601 (2014). [DOI](https://doi.org/10.1103/PhysRevLett.113.057601)`,
    },
  },
  {
    slug: 'vahram-grigoryan-postdoc',
    date: '2014-09-02',
    tag: 'milestones',
    title: {
      en: 'Vahram Grigoryan completes his postdoc',
      zh: 'Vahram Grigoryan 完成博士后研究',
    },
    summary: {
      en: 'Vahram Grigoryan finished his postdoctoral term in August 2014 after working on spin quantum dots and spin transport in magnetic thin films.',
      zh: 'Vahram Grigoryan 于 2014 年 8 月完成博士后研究，期间从事自旋量子点与磁性薄膜自旋输运研究。',
    },
    original: 'en',
    body: {
      en: `Vahram, who came from Armenia, joined our group as a postdoctoral fellow in early 2012 and completed several papers on spin quantum dots and spin transport in magnetic thin-film structures.

He finished his postdoctoral term in August 2014 and moved on to join Prof. Ke Xia’s group for another postdoc position. We wish him a successful future!`,
      zh: `来自亚美尼亚的 Vahram 于 2012 年初加入课题组从事博士后研究，期间完成了多篇关于自旋量子点与磁性薄膜结构中自旋输运的论文。

他于 2014 年 8 月完成博士后工作，随后加入夏钶教授课题组继续博士后研究。祝他未来一切顺利！`,
    },
  },
  {
    slug: 'spin-hall-effect-surface-roughness',
    date: '2015-01-08',
    tag: 'transport',
    title: {
      en: 'Spin Hall effect by surface roughness',
      zh: '表面粗糙度诱导的自旋霍尔效应',
    },
    summary: {
      en: 'Surface roughness in ultrathin light-metal films can drive a spin Hall angle comparable to bulk gold—without heavy elements.',
      zh: '超薄轻金属薄膜中的表面粗糙度可以产生与体材料金相当的强自旋霍尔角，而无需重元素。',
    },
    original: 'en',
    body: {
      en: `Lingjun Zhou’s paper on inducing a spin Hall effect merely by a rough surface of a metallic thin film has been published in *Physical Review B*.

The spin Hall effect and its inverse provide an interconversion between spin and charge currents. So far, large effects have relied on heavy elements with strong spin-orbit interaction. We propose a new mechanism using surface roughness in ultrathin films to enhance the spin Hall effect without heavy elements. Our analysis of Cu and Al films suggests that surface roughness can drive a spin Hall angle comparable to bulk Au, arising only from the side-jump contribution rather than skew scattering.

The work was done with Dr. Vahram Grigoryan, Prof. Sadamichi Maekawa, and Dr. Xuhui Wang.

**Publication:** Zhou, L., Grigoryan, V. L., Maekawa, S., Wang, X. & Xiao, J. Spin Hall effect by surface roughness. *Phys. Rev. B* **91**, 045407 (2015). [DOI](https://doi.org/10.1103/PhysRevB.91.045407)`,
      zh: `周凌君关于仅由金属薄膜表面粗糙度诱导自旋霍尔效应的论文发表于 *Physical Review B*。

自旋霍尔效应及其逆效应实现了自旋流与电荷流之间的相互转换。此前，要实现较大的效应通常依赖于具有强自旋轨道耦合的重元素。我们提出一种利用超薄薄膜表面粗糙度、无需重元素即可增强自旋霍尔效应的新机制。对 Cu 和 Al 薄膜的分析表明，表面粗糙度可以驱动与体材料金相当的自旋霍尔角，且该效应仅来自侧跳（side-jump）贡献而非偏斜散射。

这项工作与 Vahram Grigoryan 博士、前川祯通教授和王旭辉博士合作完成。

**参考文献：** Zhou, L., Grigoryan, V. L., Maekawa, S., Wang, X. & Xiao, J. Spin Hall effect by surface roughness. *Phys. Rev. B* **91**, 045407 (2015). [DOI](https://doi.org/10.1103/PhysRevB.91.045407)`,
    },
  },
  {
    slug: 'spin-wave-fiber',
    date: '2016-10-12',
    tag: 'magnonics',
    title: {
      en: 'Spin-wave fiber',
      zh: '自旋波光纤',
    },
    summary: {
      en: 'A proposed spin-wave fiber confines and guides spin waves by total reflection at magnetic domain walls, in analogy with an optical fiber.',
      zh: '一项工作提出利用磁畴壁处的全反射来约束和传输自旋波的“自旋波光纤”，类比于光学光纤。',
    },
    original: 'en',
    body: {
      en: `Weichao Yu and Jin Lan’s second joint paper on a spin-wave fiber has been published in *Physical Review B* as a Rapid Communication.

Continuing our work on novel spin-wave devices, we propose a spin-wave fiber that transmits spin waves via total reflection at magnetic domain walls, mimicking an optical fiber. Magnonics aims to achieve unified information storage and processing using magnons—collective excitations that can propagate with little dissipation—but a unified and scalable platform has been missing.

The work was a collaboration with Dr. Jin Lan, Mr. Weichao Yu, and Prof. Ruqian Wu of our department, with Yu and Lan contributing equally.

**Publication:** Yu, W., Lan, J., Wu, R. & Xiao, J. Magnetic Snell’s law and spin-wave fiber with Dzyaloshinskii–Moriya interaction. *Phys. Rev. B* **94**, 140410(R) (2016). [DOI](https://doi.org/10.1103/PhysRevB.94.140410)`,
      zh: `余伟超与兰金关于自旋波光纤的第二篇合作论文以快报形式发表于 *Physical Review B*。

延续对新型自旋波器件的探索，我们提出一种自旋波光纤：它利用磁畴壁处的全反射来传输自旋波，类似于光学光纤。磁振子学希望利用磁振子——能够低耗散传播的集体激发——实现信息存储与处理的统一，但一直缺少统一、可扩展的平台。

这项工作由本系的兰金博士、余伟超同学与吴如乾教授合作完成，余伟超与兰金贡献相同。

**参考文献：** Yu, W., Lan, J., Wu, R. & Xiao, J. Magnetic Snell’s law and spin-wave fiber with Dzyaloshinskii–Moriya interaction. *Phys. Rev. B* **94**, 140410(R) (2016). [DOI](https://doi.org/10.1103/PhysRevB.94.140410)`,
    },
  },
  {
    slug: 'spin-summit-2017',
    date: '2017-04-28',
    tag: 'workshop',
    title: {
      en: 'Spin Summit 2017 workshop',
      zh: 'Spin Summit 2017 研讨会',
    },
    summary: {
      en: 'The first Spin Summit workshop brought the spintronics community to Jinggangshan, Jiangxi, in August 2017 for formal and informal discussion.',
      zh: '首届 Spin Summit 研讨会于 2017 年 8 月在江西井冈山举行，为自旋电子学研究者提供充分的正式与非正式交流机会。',
    },
    original: 'en',
    body: {
      en: `Spin Summit 2017 is the first workshop of the Spin Summit series, focusing on the fundamental and applied aspects of spintronics.

The meeting took place in August 2017 in the Jinggangshan mountains of Jiangxi Province, China—away from noisy metropolitan areas and an ideal place to escape the summer heat. The workshop aimed to promote effective and mutually beneficial interactions among participants, with plenty of formal and informal discussion time.`,
      zh: `Spin Summit 2017 是 Spin Summit 系列的首届研讨会，聚焦自旋电子学的基础与应用研究。

会议于 2017 年 8 月在中国江西省井冈山举行。这里远离喧嚣的大都市，也是避暑的理想地点。研讨会旨在通过充分的正式与非正式讨论，促进参会者之间有效而互利的交流。`,
    },
  },
  {
    slug: 'rashba-spin-orbit-magnetoresistance',
    date: '2018-01-07',
    tag: 'transport',
    title: {
      en: 'Rashba spin-orbit magnetoresistance by interface engineering',
      zh: '界面工程调控 Rashba 自旋轨道磁电阻',
    },
    summary: {
      en: 'A Cu/YIG bilayer with a Pt-decorated interface shows the spin-orbit magnetoresistance predicted by Vahram Grigoryan—without relying on a heavy metal.',
      zh: '界面修饰 Pt 的 Cu/YIG 双层中观测到 Vahram Grigoryan 预言的界面自旋轨道磁电阻，而无需依赖重金属。',
    },
    original: 'en',
    body: {
      en: `The spin Hall magnetoresistance (SMR) appears in heavy-metal/ferromagnetic-insulator bilayers, where the resistance depends on the magnetization orientation through the (inverse) spin Hall effect in the heavy metal.

In 2014, our former postdoc Vahram Grigoryan predicted a similar magnetoresistance that requires no heavy metal. In light metals such as Cu or Al, inversion-symmetry breaking at the interface creates an interfacial Rashba spin-orbit interaction, which produces the new effect. To test this idea, we collaborated with Prof. Di Wu’s experimental group at Nanjing University. We chose a Cu/YIG bilayer and decorated the interface with scattered Pt islands to enhance the Rashba interaction. Control experiments ruled out an SMR origin, confirming the spin-orbit magnetoresistance predicted earlier.

**Publication:** Zhou, L. et al. Observation of spin-orbit magnetoresistance in metallic thin films on magnetic insulators. *Science Advances* **4**, eaao3318 (2018). [DOI](https://doi.org/10.1126/sciadv.aao3318)`,
      zh: `自旋霍尔磁电阻（SMR）出现在重金属/铁磁绝缘体双层中，其电阻通过重金属中的（逆）自旋霍尔效应依赖于磁化取向。

2014 年，课题组前博士后 Vahram Grigoryan 预言了一种不需要重金属的类似磁电阻效应。在 Cu、Al 等轻金属中，界面反演对称性破缺会产生界面 Rashba 自旋轨道相互作用，从而产生这一新效应。为验证这一设想，我们与南京大学吴迪教授的实验组合作，选择 Cu/YIG 双层，并在界面修饰分散的 Pt 岛以增强 Rashba 相互作用。对照实验排除了 SMR 的来源，证实了此前预言的界面自旋轨道磁电阻。

**参考文献：** Zhou, L. et al. Observation of spin-orbit magnetoresistance in metallic thin films on magnetic insulators. *Science Advances* **4**, eaao3318 (2018). [DOI](https://doi.org/10.1126/sciadv.aao3318)`,
    },
  },
  {
    slug: 'weichao-yu-phd-defense',
    date: '2018-06-01',
    tag: 'milestones',
    title: {
      en: 'Weichao Yu defends his PhD thesis',
      zh: '余伟超博士论文答辩',
    },
    summary: {
      en: 'On 30 May 2018, Weichao Yu successfully defended his PhD thesis on spin-wave dynamics based on magnetic textures.',
      zh: '2018 年 5 月 30 日，余伟超以《基于磁结构的自旋波动力学》为题顺利完成博士论文答辩。',
    },
    original: 'zh',
    body: {
      zh: `2018 年 5 月 30 日，余伟超同学成功举行了他的博士论文答辩。他的博士论文题目是《基于磁结构的自旋波动力学》，全文长达 300 页，囊括了博士期间的多项研究成果。

答辩委员会由北京师范大学夏钶教授，复旦大学金晓峰、吴义政、高春雷教授，同济大学刘要稳教授，南京大学吴镝教授，以及北京航空航天大学于海明教授等七位教授组成。经过报告与质询，答辩委员会一致建议授予余伟超同学博士学位。恭喜余伟超！

合影（左起）：刘要稳、高春雷、金晓峰、夏钶、余伟超、肖江、于海明、吴义政、吴镝。`,
      en: `On 30 May 2018, Weichao Yu successfully defended his PhD thesis, “Spin-wave dynamics based on magnetic textures.” The thesis ran to about 300 pages and brought together many results from his five years of PhD research.

The committee included Prof. Ke Xia (Beijing Normal University), Prof. Xiaofeng Jin, Prof. Yizheng Wu, and Prof. Chunlei Gao (Fudan University), Prof. Yaowen Liu (Tongji University), Prof. Di Wu (Nanjing University), and Prof. Haiming Yu (Beihang University). After the presentation and questions, the committee unanimously recommended that Weichao be awarded the PhD degree. Congratulations, Weichao!`,
    },
  },
  {
    slug: 'energy-storage-topological-spin-textures',
    date: '2018-08-06',
    tag: 'magnonics',
    title: {
      en: 'Energy storage via topological spin textures',
      zh: '利用拓扑自旋结构储能',
    },
    summary: {
      en: 'A “spin battery” based on topological spin textures could store energy without the degradation of chemical batteries—and integrate with spintronic circuits.',
      zh: '一种基于拓扑自旋结构的“自旋电池”可以像化学电池一样储能，却不会随充放电循环退化，并可与自旋电子电路集成。',
    },
    original: 'en',
    body: {
      en: `Magnetic structures are usually studied for information storage and processing. In collaboration with Prof. Yaroslav Tserkovnyak, we proposed using the topological nature of spin textures for energy storage—a “spin battery.”

The idea is analogous to a twisted rod: energy is loaded by applying opposite torques at the ends, stored as twisting, and locked in by fusing the ends. A magnetic rod works similarly, with the winding taking place in spin space rather than mechanical space. Applying opposite spin torques creates a spin spiral; pinning or fusing the ends prevents it from unwinding. Opening the ends releases the energy as magnetization dynamics, which can be harvested electrically through a spin-motive force. Unlike chemical batteries, such a topological spin battery does not degrade with repeated charge–discharge cycles.

The work was published in *Physical Review Letters* as an Editors’ Suggestion and was done with Prof. Yaroslav Tserkovnyak at UCLA. The idea began during his visit to Fudan in the summer of 2017.

**Publication:** Tserkovnyak, Y. & Xiao, J. Energy storage via topological spin textures. *Phys. Rev. Lett.* **121**, 127701 (2018). [DOI](https://doi.org/10.1103/PhysRevLett.121.127701)`,
      zh: `磁结构通常被用于信息存储与处理。我们与 Yaroslav Tserkovnyak 教授合作，提出利用自旋结构的拓扑性质来储存能量，即一种“自旋电池”。

这一想法可以类比于一根被扭转的杆：在两端施加相反的力矩，能量以扭曲的形式储存在杆中，再将两端固定以防解扭。磁性杆也可以以类似方式储能，只不过扭转发生在自旋空间而非机械空间。通过施加相反的自旋力矩，可以在磁性杆中形成自旋螺旋；将两端钉扎或融合可以防止其解开。打开两端后，储存的能量会以磁化动力学的形式释放，并可通过自旋电动势进行电学收集。与化学电池不同，这种拓扑自旋电池不会随反复充放电而退化。

该工作发表于 *Physical Review Letters*，并被选为编辑推荐，与 UCLA 的 Yaroslav Tserkovnyak 教授合作完成；想法始于 2017 年夏天他访问复旦期间。

**参考文献：** Tserkovnyak, Y. & Xiao, J. Energy storage via topological spin textures. *Phys. Rev. Lett.* **121**, 127701 (2018). [DOI](https://doi.org/10.1103/PhysRevLett.121.127701)`,
    },
  },
  {
    slug: 'sailing-magnetic-domain-wall',
    date: '2018-10-18',
    tag: 'magnonics',
    title: {
      en: 'Sailing a magnetic domain wall with polarized spin waves',
      zh: '用偏振自旋波驱动磁畴壁',
    },
    summary: {
      en: 'An antiferromagnetic domain wall moves only when driven by spin waves with one linear polarization, and stays still under the orthogonal one.',
      zh: '反铁磁畴壁只在某一特定线偏振自旋波驱动下运动，而对正交偏振的自旋波没有响应。',
    },
    original: 'en',
    body: {
      en: `Weichao Yu and Jin Lan’s fourth joint paper on controlling antiferromagnetic domain walls with polarized spin waves has been published in *Physical Review B*.

We find that an antiferromagnetic domain wall is pushed forward when the injected spin waves are polarized along one specific linear direction, while the orthogonal polarization leaves it unaffected—much like sailing a ship by harnessing a polarized wind. Whereas a domain wall can act as a spin-wave polarizer, here we demonstrate the inverse effect: polarization-selective domain-wall motion driven by spin waves. The wall velocity can reach the order of km/s, enabling fast memory or computing operations.

Using an analytical model based on the Landau–Lifshitz–Gilbert equation, including relativistic effects, the Doppler effect, and wave-amplitude decay, we obtain results in good agreement with micromagnetic simulations. Together with the polarizing effect, this gives a complete scheme for exchanging information between dynamical spin waves and static magnetic textures, pointing toward logic-in-memory architectures based purely on magnetic systems.

**Publication:** Yu, W., Lan, J. & Xiao, J. Polarization-selective spin wave driven domain-wall motion in antiferromagnets. *Phys. Rev. B* **98**, 144422 (2018). [DOI](https://doi.org/10.1103/PhysRevB.98.144422)`,
      zh: `余伟超与兰金关于用偏振自旋波操控反铁磁畴壁的第四篇合作论文发表于 *Physical Review B*。

我们发现，当注入的自旋波沿某一特定线偏振方向偏振时，反铁磁畴壁会被推着向前运动；而正交偏振的自旋波则不会影响它。这就像利用风帆航行，只不过这里的“风”可以是偏振的。畴壁可以作为自旋波偏振器，而这里我们展示了其逆效应：由自旋波驱动的偏振选择性畴壁运动。畴壁速度可达千米每秒量级，有望用于快速存储或计算。

我们基于 Landau–Lifshitz–Gilbert 方程建立了包含相对论效应、多普勒效应和波振幅衰减的解析模型，结果与微磁学模拟吻合。结合畴壁的起偏作用，这一工作给出了动态自旋波与静态磁结构之间交换信息的完整方案，为纯磁性逻辑存内计算架构提供了可能。

**参考文献：** Yu, W., Lan, J. & Xiao, J. Polarization-selective spin wave driven domain-wall motion in antiferromagnets. *Phys. Rev. B* **98**, 144422 (2018). [DOI](https://doi.org/10.1103/PhysRevB.98.144422)`,
    },
  },
];

export const news = items
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((item) => {
    const body = { en: render(item.body.en), zh: render(item.body.zh) };
    const plainText = body.en.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const words = plainText.split(' ').filter(Boolean).length;
    return {
      ...item,
      body,
      readingTime: Math.max(1, Math.round(words / 200)),
    };
  });

export const newsTagsInUse = [...new Set(news.map((n) => n.tag))];

export function getNews(slug: string) {
  const index = news.findIndex((n) => n.slug === slug);
  if (index === -1) return undefined;
  return {
    item: news[index],
    prev: news[index + 1],
    next: news[index - 1],
  };
}
