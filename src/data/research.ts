export interface ResearchArea {
  id: string;
  index: string;
  title: { en: string; zh: string };
  short: { en: string; zh: string };
  long: { en: string; zh: string };
  keywords: { en: string[]; zh: string[] };
  papers: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'spin-computing',
    index: '01',
    title: { en: 'Unconventional computing', zh: '非常规计算' },
    short: {
      en: 'Logic, memory, and learning with spins—from Boolean magnonic circuits to neuromorphic and probabilistic computing.',
      zh: '用自旋实现逻辑、记忆与学习——从布尔磁振子电路到神经形态与概率计算。',
    },
    long: {
      en: 'Can a magnetic texture compute? We study computing models in which spins carry and process information: spin-wave logic, in-memory architectures, Hopfield networks in magnetic films, probabilistic bits, and the quantum limits of magnonic information. The aim is not merely to replace a transistor, but to find computations that magnetic dynamics does naturally.',
      zh: '磁结构能计算吗？我们研究以自旋承载与处理信息的计算模型：自旋波逻辑、存内计算架构、磁薄膜中的 Hopfield 网络、概率比特，以及磁振子信息的量子极限。我们的目标不是简单替代晶体管，而是寻找磁动力学天然擅长的计算。',
    },
    keywords: {
      en: ['Magnonic logic', 'Neuromorphic computing', 'Probabilistic computing', 'Quantum magnonics'],
      zh: ['磁振子逻辑', '神经形态计算', '概率计算', '量子磁振子学'],
    },
    papers: [
      'Magnetic Logic Gate Based on Polarized Spin Waves',
      'A self-learning magnetic Hopfield neural network with intrinsic gradient descent adaption',
      'Application of probabilistic bits in measurement and sensing',
    ],
  },
  {
    id: 'antiferromagnetic-spintronics',
    index: '02',
    title: { en: 'Antiferromagnetic spintronics', zh: '反铁磁自旋电子学' },
    short: {
      en: 'Antiferromagnets are fast, robust, and invisible to stray fields. We develop the theory of their transport, resonance, and spin-wave dynamics.',
      zh: '反铁磁体速度快、抗干扰，且不产生杂散场。我们发展其输运、共振与自旋波动力学的理论。',
    },
    long: {
      en: 'Antiferromagnets have no net magnetization, yet their sublattice dynamics are rich and unusually fast. We study spin transport in antiferromagnetic heterostructures, spin pumping and spin-transfer torques, antiferromagnetic resonance, and the way domain walls and textures manipulate spin waves. A recurring theme is how a seemingly dissipationless exchange torque acquires a damping-like component when the eigenstates are modified by Gilbert damping.',
      zh: '反铁磁体没有净磁化，但其亚晶格动力学丰富而极快。我们研究反铁磁异质结中的自旋输运、自旋泵浦与自旋转移力矩、反铁磁共振，以及畴壁与磁结构对自旋波的操控。一个反复出现的主题是：当本征态被 Gilbert 阻尼修正时，看似无耗散的交换力矩如何获得类阻尼分量。',
    },
    keywords: {
      en: ['Antiferromagnetic resonance', 'Spin pumping', 'Domain walls', 'THz dynamics'],
      zh: ['反铁磁共振', '自旋泵浦', '畴壁', '太赫兹动力学'],
    },
    papers: [
      'Spin Pumping and Spin-Transfer Torques in Antiferromagnets',
      'Mechanism for broadened linewidth in antiferromagnetic resonance',
      'Antiferromagnetic domain wall as spin wave polarizer and retarder',
    ],
  },
  {
    id: 'magnonics',
    index: '03',
    title: { en: 'Magnonics & spin waves', zh: '磁振子学与自旋波' },
    short: {
      en: 'Spin waves carry information without moving charge. We study their polarization, scattering, and control by magnetic textures.',
      zh: '自旋波不输运电荷却能携带信息。我们研究其偏振、散射以及磁结构对它的控制。',
    },
    long: {
      en: 'A spin wave is a collective excitation of magnetic moments—a ripple in the spin order that can carry energy and information with very little dissipation. We work on the ingredients of a magnonic technology: waveguides, diodes, polarizers, retarders, lenses, and logic gates. Magnetic textures such as domain walls and skyrmions act on spin waves much as optical elements act on light, and we use this analogy to design reconfigurable magnonic devices.',
      zh: '自旋波是磁矩的集体激发——自旋序中的涟漪，能以极低耗散携带能量与信息。我们研究磁振子技术的各个构件：波导、二极管、偏振器、延迟器、透镜与逻辑门。畴壁、斯格明子等磁结构对自旋波的作用，很像光学元件对光的作用；我们借助这一类比设计可重构的磁振子器件。',
    },
    keywords: {
      en: ['Spin-wave polarization', 'Magnonic devices', 'Skyrmions', 'Magnetic textures'],
      zh: ['自旋波偏振', '磁振子器件', '斯格明子', '磁结构'],
    },
    papers: [
      'Magnetic texture based magnonics',
      'Spin-Wave Diode',
      'Skew scattering and side jump of spin wave across magnetic texture',
    ],
  },
  {
    id: 'spin-plus-x',
    index: '04',
    title: { en: 'Spin + X', zh: '自旋 + X' },
    short: {
      en: 'When spins couple to other degrees of freedom—heat, photons, and mechanical motion—new hybrid phenomena appear. We study these cross-domain couplings.',
      zh: '当自旋与热、光子、机械运动等其他自由度耦合时，会出现新的混合现象。我们研究这些跨领域耦合。',
    },
    long: {
      en: 'Spin does not live alone. Coupled to heat, it produces the spin Seebeck effect and thermal spin pumping; coupled to photons in a microwave cavity, it hosts dissipative coupling, level attraction, exceptional points, and directional amplification; coupled to mechanical motion, it exchanges angular momentum through magnetostriction and hybrid resonators. We develop the theory of these Spin + X systems: magnon-driven transport, magnon-phonon coupling, non-Hermitian coupled-mode models, input-output physics, and the quantum limits of hybrid resonators. The common goal is a consistent picture of how spin exchanges energy and angular momentum with other degrees of freedom at interfaces and in hybrid structures.',
      zh: '自旋并不孤立存在。与热耦合，它产生自旋塞贝克效应与热自旋泵浦；与微波腔中的光子耦合，它呈现出耗散耦合、能级吸引、奇异点与定向放大；与机械运动耦合，它通过磁致伸缩与混合振子交换角动量。我们发展这些“自旋 + X”系统的理论：磁振子驱动的输运、磁振子-声子耦合、非厄米耦合模式模型、输入-输出物理，以及混合振子的量子极限。共同目标是在界面与混合结构中，建立自旋如何与其他自由度交换能量与角动量的自洽图像。',
    },
    keywords: {
      en: ['Spin Seebeck effect', 'Cavity magnonics', 'Dissipative coupling', 'Magnetoelastic coupling'],
      zh: ['自旋塞贝克效应', '腔磁振子学', '耗散耦合', '磁弹耦合'],
    },
    papers: [
      'Prediction of Attractive Level Crossing via a Dissipative Mode',
      'Theory of magnon-driven spin Seebeck effect',
      'Spin-Wave Excitation in Magnetic Insulators by Spin-Transfer Torque',
    ],
  },
  {
    id: 'spin-dynamics',
    index: '05',
    title: { en: 'Spin dynamics', zh: '自旋动力学' },
    short: {
      en: 'From macrospin models to micromagnetic spectra, we describe how magnetization moves, relaxes, and responds.',
      zh: '从宏自旋模型到微磁学谱，我们描述磁化如何运动、弛豫与响应。',
    },
    long: {
      en: 'Spin dynamics is the grammar of everything else we do. We study the Landau-Lifshitz-Gilbert equation and its limits, current-induced switching and precession, spin-wave eigenmodes, and the response of magnetic textures to external drives. We also build simulation tools—including a frequency-domain micromagnetic module on COMSOL—so that the group and its collaborators can compute spectra and dispersions efficiently.',
      zh: '自旋动力学是我们所有工作的语法。我们研究 Landau-Lifshitz-Gilbert 方程及其极限、电流诱导的翻转与进动、自旋波本征模，以及磁结构对外部驱动的响应。我们也构建模拟工具——包括基于 COMSOL 的频域微磁学模块——让课题组与合作者能够高效计算谱与色散。',
    },
    keywords: {
      en: ['LLG dynamics', 'Micromagnetics', 'Spin-transfer torque', 'Eigenmode spectra'],
      zh: ['LLG 动力学', '微磁学', '自旋转移力矩', '本征模谱'],
    },
    papers: [
      'Macrospin models of spin transfer dynamics',
      'A frequency-domain micromagnetic simulation module based on COMSOL Multiphysics',
      'Dynamic control of coupling regimes in oscillator systems via tunable open channels',
    ],
  },
  {
    id: 'spin-transport',
    index: '06',
    title: { en: 'Spin transport', zh: '自旋输运' },
    short: {
      en: 'How does spin flow through metals, insulators, and interfaces? We study spin Hall effects, spin pumping, and magnetoresistance.',
      zh: '自旋如何穿过金属、绝缘体与界面？我们研究自旋霍尔效应、自旋泵浦与磁电阻。',
    },
    long: {
      en: 'Spin transport is where theory meets materials. We study how spin currents are generated, converted, and lost at interfaces: the spin Hall effect and its inverse, spin pumping, spin-orbit magnetoresistance, and the role of surface roughness and disorder. Much of our work asks which microscopic mechanism is responsible for a measured signal—and what experiment would distinguish it from its competitors.',
      zh: '自旋输运是理论遇见材料的地方。我们研究自旋流如何在界面处产生、转换与损失：自旋霍尔效应及其逆效应、自旋泵浦、自旋轨道磁电阻，以及表面粗糙度与无序的作用。我们的许多工作都在追问：一个测量信号究竟来自哪种微观机制？又该用怎样的实验来区分竞争解释？',
    },
    keywords: {
      en: ['Spin Hall effect', 'Spin-orbit magnetoresistance', 'Interfaces', 'Disorder'],
      zh: ['自旋霍尔效应', '自旋轨道磁电阻', '界面', '无序'],
    },
    papers: [
      'Spin Hall effect by surface roughness',
      'Observation of spin-orbit magnetoresistance in metallic thin films on magnetic insulators',
      'Intrinsic magnetoresistance in metal films on ferromagnetic insulators',
    ],
  },
];
