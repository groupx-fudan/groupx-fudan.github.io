export const femm = {
  title: 'Micromagnetics Module (FEMM)',
  version: 'V1.33',
  description: {
    en: 'A finite-element micromagnetic simulation package built on COMSOL Multiphysics. It solves the Landau–Lifshitz–Gilbert equation with exchange, anisotropy, Dzyaloshinskii–Moriya interaction, spin-transfer torque, finite temperature, and multiphysics coupling. The module was started by Dr. Weichao Yu during his PhD and is maintained by the group.',
    zh: '一个基于 COMSOL Multiphysics 的有限元微磁学模拟软件包。它求解 Landau–Lifshitz–Gilbert 方程，支持交换作用、各向异性、Dzyaloshinskii–Moriya 相互作用、自旋转移力矩、有限温度以及多物理场耦合。该模块由余伟超博士在读博期间开始开发，目前由课题组维护。',
  },
  paragraphs: {
    en: [
      'Micromagnetic simulation is an important numerical method for studying magnetization and spin-wave dynamics. Its essential task is to solve the nonlinear semiclassical Landau–Lifshitz–Gilbert (LLG) equation in various geometries and magnetic texture configurations. Several excellent packages, such as OOMMF and MuMax3, use the finite-difference method (FDM), which discretizes the geometry onto a regular cuboid mesh. A more efficient spatial discretization is the finite-element method (FEM).',
      'We developed the Micromagnetics Module, a micromagnetic simulation package based on the COMSOL platform, which provides excellent finite-element analysis and model-design tools. Built on COMSOL, the module integrates straightforwardly with other physical modules such as the Solid Mechanics Module (for magnetoelastic coupling) and the AC/DC or RF Module (for electromagnetics and cavity spintronics).',
      'The Micromagnetics Module is mainly developed and maintained by Dr. Weichao Yu, starting from his PhD study under the supervision of Prof. Jiang Xiao. For more information, see the COMSOL blog.',
    ],
    zh: [
      '微磁学模拟是研究磁化与自旋波动力学的重要数值方法。其核心任务是在不同几何形状与磁结构构型中求解非线性的半经典 Landau–Lifshitz–Gilbert（LLG）方程。OOMMF、MuMax3 等优秀软件包大多采用有限差分法（FDM），将几何结构离散到规则的立方体网格上；而更高效的空间离散方法是有限元法（FEM）。',
      '我们开发了基于 COMSOL 平台的微磁学模拟软件包（Micromagnetics Module），它提供了优秀的有限元分析与模型设计工具。由于构建于 COMSOL 之上，该模块可以直接与 COMSOL 中的其他物理模块结合，例如固体力学模块（用于磁弹耦合）以及 AC/DC 或 RF 模块（用于电磁学与腔自旋电子学）。',
      'Micromagnetics Module 主要由余伟超博士在读博期间开始开发并持续维护，导师为肖江教授。更多信息请参阅 COMSOL 博客。',
    ],
  },
  features: {
    en: [
      'Basic Landau–Lifshitz–Gilbert formalism, including exchange interactions and uniaxial anisotropy',
      'Dzyaloshinskii–Moriya interaction (both bulk and interfacial types) with appropriate boundary conditions',
      'Spin-transfer torque with both damping-like and field-like terms',
      'Arbitrary field and torque input (time- and space-dependent)',
      'Finite-temperature effects (with arbitrary random seed)',
      'Pinning and periodic boundary conditions',
      'Capability to solve multiple independent LLG equations in one region (for example, synthetic antiferromagnets with multiple sublattices)',
      'Multiphysics coupling, including magneto-dipolar, magnetoelastic, magnetoelectric, and magnetothermal coupling',
      'Frequency-domain micromagnetic simulation: compute spin-wave eigenmodes and dispersions across many frequencies simultaneously, avoiding the time-step and duration constraints of time-domain methods',
    ],
    zh: [
      '基本的 Landau–Lifshitz–Gilbert 形式，包括交换作用与单轴各向异性',
      'Dzyaloshinskii–Moriya 相互作用（体相与界面类型）及相应的边界条件',
      '同时包含类阻尼项与类场项的自旋转移力矩',
      '任意磁场与力矩输入（可随时间和空间变化）',
      '有限温度效应（支持任意随机种子）',
      '钉扎边界条件与周期性边界条件',
      '可在同一区域内求解多个独立的 LLG 方程（例如具有多个子晶格的合成反铁磁体）',
      '多物理场耦合，包括磁偶极、磁弹、磁电与磁热耦合',
      '频域微磁学模拟：可同时计算多个频率下的自旋波本征模与色散，避免时域方法在时间步长与模拟时长上的限制',
    ],
  },
  requirements: {
    en: [
      'A basic installation of COMSOL Multiphysics is required to install the Micromagnetics Module.',
      'For multiphysics micromagnetic simulations, additional modules are needed—for example, the Solid Mechanics Module for magnetoelastic simulations and the AC/DC Module for magneto-dipolar simulations.',
    ],
    zh: [
      '安装 Micromagnetics Module 需要一份基础版的 COMSOL Multiphysics 软件。',
      '如需进行多物理场微磁学模拟，还需要额外的附加模块，例如用于磁弹模拟的固体力学模块，以及用于磁偶极模拟的 AC/DC 模块。',
    ],
  },
  resources: [
    {
      label: { en: 'Module & User’s Guide (JianGuoYun)', zh: '模块与用户指南（坚果云）' },
      description: { en: 'Download the module file together with the User’s Guide. Access password: fudan.', zh: '下载模块文件及用户指南。访问密码：fudan。' },
      url: 'https://www.jianguoyun.com/p/Dbm-n-QQqfTwCRjHpZAE',
    },
    {
      label: { en: 'User’s Guide (PDF)', zh: '用户指南（PDF）' },
      description: { en: 'Direct PDF of the Micromagnetics Module User’s Guide.', zh: 'Micromagnetics Module 用户指南 PDF 直链。' },
      url: 'https://www.physics.fudan.edu.cn/tps/people/jxiao/micromagnetics-module-users.pdf',
    },
    {
      label: { en: 'COMSOL Application Exchange', zh: 'COMSOL 模型交流中心' },
      description: { en: 'Module file and User’s Guide are also available on the COMSOL Application Exchange.', zh: '模块文件与用户指南也可在 COMSOL Application Exchange 网站下载。' },
      url: 'https://cn.comsol.com/community/exchange/883/',
    },
    {
      label: { en: 'ResearchGate project', zh: 'ResearchGate 项目主页' },
      description: { en: 'Files are also updated on Dr. Weichao Yu’s ResearchGate project page. Comments and questions are welcome there.', zh: '文件也会在余伟超博士的 ResearchGate 项目主页更新。欢迎在那里留言与提问，帮助我们改进模块。' },
      url: 'https://www.researchgate.net/project/Micromagnetics-Module',
    },
    {
      label: { en: 'COMSOL blog: Micromagnetic simulation with COMSOL Multiphysics', zh: 'COMSOL 博客：使用 COMSOL Multiphysics 进行微磁学模拟' },
      description: { en: 'Background article on the module and micromagnetic simulation with COMSOL.', zh: '关于该模块与使用 COMSOL 进行微磁学模拟的介绍文章。' },
      url: 'https://www.comsol.com/blogs/micromagnetic-simulation-with-comsol-multiphysics/',
    },
    {
      label: { en: 'COMSOL blog (Chinese)', zh: 'COMSOL 博客（中文版）' },
      description: { en: 'Chinese version of the COMSOL blog article.', zh: 'COMSOL 博客文章中文版。' },
      url: 'https://cn.comsol.com/blogs/micromagnetic-simulation-with-comsol-multiphysics/',
    },
  ],
  references: [
    {
      text: 'Wang, J. & Xiao, J. Micromagnetic study of the dipolar-exchange spin waves in antiferromagnetic thin films. Chinese Phys. B 34, 107505 (2025).',
      url: 'https://doi.org/10.1088/1674-1056/addaa4',
      linkLabel: 'DOI',
    },
    {
      text: 'Zhang, J., Yu, W., Chen, X. & Xiao, J. A frequency-domain micromagnetic simulation module based on COMSOL Multiphysics. AIP Advances 13, 055108 (2023).',
      url: 'https://doi.org/10.1063/5.0143262',
      linkLabel: 'DOI',
    },
    {
      text: 'Yu, W., Xiao, J. & Bauer, G. E. W. A Hopfield neural network in magnetic films with natural learning. arXiv:2101.03016 (2021).',
      url: 'https://arxiv.org/abs/2101.03016',
      linkLabel: 'arXiv',
    },
    {
      text: 'Yu, W., Lan, J. & Xiao, J. Magnetic Logic Gate Based on Polarized Spin Waves. Phys. Rev. Applied 13, 024055 (2020).',
      url: 'https://doi.org/10.1103/PhysRevApplied.13.024055',
      linkLabel: 'DOI',
    },
    {
      text: 'Yu, W., Wang, J., Yuan, H. Y. & Xiao, J. Prediction of Attractive Level Crossing via a Dissipative Mode. Phys. Rev. Lett. 123, 227201 (2019).',
      url: 'https://doi.org/10.1103/PhysRevLett.123.227201',
      linkLabel: 'DOI',
    },
    {
      text: 'Yu, W., Lan, J. & Xiao, J. Polarization-selective spin wave driven domain-wall motion in antiferromagnets. Phys. Rev. B 98, 144422 (2018).',
      url: 'https://doi.org/10.1103/PhysRevB.98.144422',
      linkLabel: 'DOI',
    },
    {
      text: 'Lan, J., Yu, W. & Xiao, J. Antiferromagnetic domain wall as spin wave polarizer and retarder. Nature Communications 8, 178 (2017).',
      url: 'https://www.nature.com/articles/s41467-017-00265-5',
      linkLabel: 'DOI',
    },
    {
      text: 'Yu, W., Lan, J., Wu, R. & Xiao, J. Magnetic Snell’s law and spin-wave fiber with Dzyaloshinskii–Moriya interaction. Phys. Rev. B 94, 140410 (2016).',
      url: 'https://doi.org/10.1103/PhysRevB.94.140410',
      linkLabel: 'DOI',
    },
    {
      text: 'Lan, J., Yu, W., Wu, R. & Xiao, J. Spin-Wave Diode. Phys. Rev. X 5, 041049 (2015).',
      url: 'https://doi.org/10.1103/PhysRevX.5.041049',
      linkLabel: 'DOI',
    },
  ],
  links: [
    { label: 'COMSOL blog', url: 'https://www.comsol.com/blogs/micromagnetic-simulation-with-comsol-multiphysics/' },
    { label: '中文介绍', url: 'https://cn.comsol.com/blogs/micromagnetic-simulation-with-comsol-multiphysics/' },
    { label: 'Application Exchange', url: 'https://cn.comsol.com/community/exchange/883/' },
    { label: 'ResearchGate project', url: 'https://www.researchgate.net/project/Micromagnetics-Module' },
  ],
};
