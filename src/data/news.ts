import { marked } from 'marked';

export type NewsTag =
  | 'magnonics'
  | 'transport'
  | 'cavitronics'
  | 'neuromorphic'
  | 'probabilistic'
  | 'afm'
  | 'simulation'
  | 'milestones'
  | 'workshop';

export const newsTags: Record<NewsTag, { en: string; zh: string }> = {
  magnonics: { en: 'Magnonics', zh: '磁振子学' },
  transport: { en: 'Spin transport', zh: '自旋输运' },
  cavitronics: { en: 'Spin cavitronics', zh: '自旋腔电子学' },
  neuromorphic: { en: 'Neuromorphic computing', zh: '神经形态计算' },
  probabilistic: { en: 'Probabilistic computing', zh: '概率计算' },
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
