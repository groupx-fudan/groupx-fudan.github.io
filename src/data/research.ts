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
    id: 'spin-caloritronics',
    index: '04',
    title: { en: 'Spin caloritronics', zh: '自旋热电子学' },
    short: {
      en: 'Heat and spin are deeply coupled. We study how temperature gradients generate, steer, and dissipate spin currents.',
      zh: '热与自旋深度耦合。我们研究温度梯度如何产生、引导与耗散自旋流。',
    },
    long: {
      en: 'The spin Seebeck effect showed that a temperature gradient across a magnetic insulator can drive a spin current into an adjacent metal—an idea that opened a new interface between magnetism and thermodynamics. We develop the theory of magnon-driven spin transport, magnon-phonon coupling, thermal spin pumping, and the noise that accompanies these processes. The goal is a consistent picture of how heat, spin, and charge exchange energy at interfaces.',
      zh: '自旋塞贝克效应表明，磁性绝缘体中的温度梯度可以把自旋流驱动到相邻金属中——这一想法打开了磁学与热力学之间的新界面。我们发展磁振子驱动的自旋输运、磁振子-声子耦合、热自旋泵浦及其伴随噪声的理论，目标是在界面处建立热、自旋与电荷能量交换的自洽图像。',
    },
    keywords: {
      en: ['Spin Seebeck effect', 'Magnon-phonon coupling', 'Thermal spin pumping', 'Spin noise'],
      zh: ['自旋塞贝克效应', '磁振子-声子耦合', '热自旋泵浦', '自旋噪声'],
    },
    papers: [
      'Theory of magnon-driven spin Seebeck effect',
      'Spin Seebeck insulator',
      'Magnon, phonon, and electron temperature profiles and the spin Seebeck effect in magnetic insulator/normal metal hybrid structures',
    ],
  },
  {
    id: 'spin-cavitronics',
    index: '05',
    title: { en: 'Spin cavitronics', zh: '自旋腔电子学' },
    short: {
      en: 'When spins meet photons, hybrid states appear. We study dissipative coupling, level attraction, and the input-output physics of cavities.',
      zh: '当自旋遇见光子，混合态便会出现。我们研究耗散耦合、能级吸引以及腔的输入-输出物理。',
    },
    long: {
      en: 'A ferromagnetic insulator placed in a microwave cavity couples its collective spin mode to the cavity field. The resulting hybrid system is a laboratory for non-Hermitian physics: level repulsion and attraction, dissipative coupling, exceptional points, and directional amplification. We build minimal models and graphical input-output theories that make these effects transparent—and that can be compared directly with experiment.',
      zh: '把铁磁绝缘体放入微波腔中，其集体自旋模式会与腔场耦合。这样的混合系统是非厄米物理的实验室：能级排斥与吸引、耗散耦合、奇异点以及定向放大。我们构建最小模型与图形化输入-输出理论，让这些效应变得透明，并能直接与实验比较。',
    },
    keywords: {
      en: ['Cavity magnonics', 'Dissipative coupling', 'Level attraction', 'Non-Hermitian physics'],
      zh: ['腔磁振子学', '耗散耦合', '能级吸引', '非厄米物理'],
    },
    papers: [
      'Prediction of Attractive Level Crossing via a Dissipative Mode',
      'Loop theory for input-output problems in cavities',
      'Interpreting S-parameter spectra in coupled resonant systems: the role of probing configurations',
    ],
  },
  {
    id: 'spin-dynamics',
    index: '06',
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
    id: 'spin-mechanics',
    index: '07',
    title: { en: 'Spin mechanics', zh: '自旋力学' },
    short: {
      en: 'Spin and mechanical motion exchange angular momentum. We explore the coupling between magnetization and mechanical resonators.',
      zh: '自旋与机械运动交换角动量。我们探索磁化与机械振子之间的耦合。',
    },
    long: {
      en: 'Magnetization carries angular momentum, and so does a mechanical oscillator. When the two are coupled, a drive on one can appear in the other. We are interested in the theory of spin-mechanical coupling: magnetostriction, torque-induced motion, hybrid resonators, and the quantum limits of transferring angular momentum between spin order and mechanical displacement.',
      zh: '磁化携带角动量，机械振子也携带角动量。当二者耦合时，对其中一个的驱动可以出现在另一个上。我们关注自旋-机械耦合的理论：磁致伸缩、力矩诱导运动、混合振子，以及在自旋序与机械位移之间传递角动量的量子极限。',
    },
    keywords: {
      en: ['Magnetostriction', 'Hybrid resonators', 'Angular momentum', 'Quantum limits'],
      zh: ['磁致伸缩', '混合振子', '角动量', '量子极限'],
    },
    papers: [
      'Spin-Wave Excitation in Magnetic Insulators by Spin-Transfer Torque',
      'Bidirectional spin-wave-driven domain wall motion in ferrimagnets',
    ],
  },
  {
    id: 'spin-transport',
    index: '08',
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
