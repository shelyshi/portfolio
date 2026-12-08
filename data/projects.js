/**
 * 作品集数据配置
 * 新增项目：在 PROJECTS 数组里追加一个对象即可。
 * 分类标签：categories 数组为全局标签，项目里用 tags 引用。
 * 后续拿到用户整理好的分类名称后，替换 categories 即可。
 */
window.PORTFOLIO = {
  profile: {
    name: '师学丽',
    role: 'UI / UX Designer',
    years: 9,
    city: '杭州',
    email: '2482276236@qq.com',
    phone: '135 8568 8764'
  },

  // 全局分类（首页筛选条）
  categories: ['全部', 'B端', 'C端', '移动端', 'Web', 'UX', '海外产品', '设计系统', '动效', 'AI设计工作流探索'],

  projects: [
    {
      id: 'iot-cloud',
      title: '物联网云平台',
      subtitle: '面向场内物流的AGV云端管理系统',
      cover: 'assets/images/cover1.webp',
      coverBreakout: true,
      hero: 'assets/images/iot-cover.webp',
      tags: ['B端', 'Web', 'UX', '设计系统'],
      labels: ['B端', 'Web', 'UX', '设计系统'],
      summary: '基于云-边-端融合技术，实现企业智能云管理数字化。覆盖设备实时监控、数据采集与分析、OTA 远程升级等核心场景。',
      role: '负责 IoT 平台 B 端体验设计：业务调研、信息架构、交互流程与组件规范',
      chapters: [
        {
          id: 'background', title: '业务背景与诉求', image: 'assets/images/iot-01.webp',
          note: '从业务诉求出发，梳理四条核心目标：提高设备接入与数据服务能力、打造低代码配置能力、统一产品体验、构建可复用的设计系统。'
        },
        {
          id: 'research', title: '职责与调研分析', image: 'assets/images/iot-01.webp',
          note: '基于竞品与业务方访谈完成调研分析矩阵，厘清角色、场景与任务，输出业务流程与信息架构。'
        },
        {
          id: 'goals', title: '设计目标', image: 'assets/images/iot-02.webp',
          note: '围绕「高效、一致、品牌」三个关键词展开设计，让平台既好用又统一。'
        },
        {
          id: 'showcase', title: '成果展示', image: 'assets/images/iot-02.webp',
          note: 'AGV 实时监控大屏与运维大盘，实现车辆态势的全局感知与关键指标的快速读取。'
        },
        {
          id: 'features', title: '功能设计细节', image: 'assets/images/iot-03.webp',
          note: '从项目总览、故障统计到新手引导，通过分层信息与清晰的筛选逻辑降低使用门槛。'
        },
        {
          id: 'system', title: '设计系统与规范', image: 'assets/images/iot-06.webp',
          note: '统一功能图标、业务图标、组件库与埋点规范，并输出产品推广培训材料。'
        }
      ],
      gallery: [
        { src: 'assets/images/iot-04.webp', note: '任务统计、仓库管理与创建型号流程' },
        { src: 'assets/images/iot-05.webp', note: '首页聚合、设备管理与更多页面探索' }
      ]
    },

    {
      id: 'gate-app',
      title: '加密货币交易所',
      subtitle: '一站式交易加密货币',
      cover: 'assets/images/cover2.webp',
      coverBreakout: true,
      hero: 'assets/images/frame-01.webp',
      tags: ['C端', '移动端', '海外产品', '设计系统'],
      labels: ['C端', '移动端', '海外产品', '设计系统'],
      summary: '面向全球用户的数字资产交易平台 APP 改版，围绕功能整合、色彩体系与核心交易流程重塑移动端体验。',
      role: 'UI / UX 设计 · 海外产品体验',
      chapters: [
        { id: 'gate-goals', title: '改版目标', image: 'assets/images/frame-02.webp' },
        { id: 'gate-color', title: '色彩规划', image: 'assets/images/frame-03.webp' },
        { id: 'gate-spot', title: '现货交易设计', image: 'assets/images/frame-04.webp' }
      ],
      gallery: [
        { src: 'assets/images/frame-05.webp', note: '全部页面' }
      ]
    },
    {
      id: 'auto-investment',
      title: '极速定投',
      subtitle: '币圈稳健理财方式',
      cover: 'assets/images/cover3.webp',
      coverBreakout: true,
      hero: 'assets/images/frame-06.webp',
      tags: ['C端', '移动端', '海外产品', '设计系统'],
      labels: ['C端', '移动端', '海外产品', '设计系统'],
      summary: '一键跟单、灵活组合的自动化投资理财体验，支持赎回与随时调整，让加密资产定投更简单。',
      role: 'APP UI / UX 改版设计',
      chapters: [
        { id: 'auto-color', title: '颜色体系', image: 'assets/images/frame-07.webp' },
        { id: 'auto-home', title: '首页设计', image: 'assets/images/frame-08.webp' }
      ],
      gallery: [
        { src: 'assets/images/frame-09.webp', note: '其他页面' }
      ]
    },
    {
      id: 'gate-nft',
      title: '数字藏品NFT',
      subtitle: 'NFT 创作存储交易一站式平台',
      cover: 'assets/images/cover4.webp',
      coverBreakout: true,
      hero: 'assets/images/frame-10.webp',
      tags: ['C端', '移动端', '海外产品'],
      labels: ['C端', '移动端', '海外产品'],
      summary: '面向 Web3 用户的数字藏品 H5 体验设计，以鲜明的视觉语言与收藏家形象打造沉浸式的 NFT 浏览与交易体验。',
      role: 'H5 UI / UX 设计',
      chapters: [
        { id: 'nft-home', title: '首页设计', image: 'assets/images/frame-11.webp' }
      ],
      gallery: [
        { src: 'assets/images/frame-12.webp', note: '界面设计合集' }
      ]
    },
    {
      id: 'ota-approval',
      title: '企业 OTA 升级审批流程',
      subtitle: '用告知、反馈与或签机制降低流程变更阻力',
      cover: 'assets/images/cover5.webp',
      coverBreakout: true,
      hero: 'assets/images/cover5.webp',
      hideHero: true,
      hideEndImage: true,
      tags: ['B端', 'Web', 'UX'],
      labels: ['B端', 'Web', 'UX'],
      summary: '围绕 OTA 升级审批中的告知、反馈与或签机制，降低流程变更阻力，提升跨角色审批协作效率。',
      role: 'UX 设计 · 流程梳理与交互设计',
      chapters: [
        {
          id: 'ota-flow', title: '审批流程设计全览',
          image: 'assets/images/ota-01.webp'
        }
      ]
    },
    {
      id: 'agv-calibration',
      title: 'AGV 标定管理系统',
      subtitle: '用三步流程与可折叠引导降低研发人员学习成本',
      cover: 'assets/images/cover6.webp',
      coverBreakout: true,
      hero: 'assets/images/cover6.webp',
      hideHero: true,
      hideEndImage: true,
      tags: ['B端', 'Web', 'UX'],
      labels: ['B端', 'Web', 'UX'],
      summary: '将 AGV 标定流程收敛为清晰的三步操作，配合可折叠引导，降低研发人员的学习与操作成本。',
      role: 'UX 设计 · 流程设计与交互设计',
      chapters: [
        {
          id: 'agv-flow', title: '标定流程设计全览',
          image: 'assets/images/agv-01.webp'
        }
      ]
    },
    {
      id: 'iot-motion',
      title: '物联网云平台',
      subtitle: '面向场内物流的AGV云端管理系统',
      cover: 'assets/images/cover1.webp',
      coverBreakout: true,
      hero: 'assets/images/iot-cover.webp',
      tags: ['B端', 'Web', '动效'],
      labels: ['B端', 'Web', '动效'],
      chapters: [
        { id: 'motion-project', title: '项目管理', image: 'assets/images/motion-01.gif' },
        { id: 'motion-product', title: '产品管理', image: 'assets/images/motion-02.gif' },
        { id: 'motion-device', title: '设备管理', image: 'assets/images/motion-03.gif' },
        { id: 'motion-ops', title: '监控运维', image: 'assets/images/motion-04.gif' }
      ]
    },
    {
      id: 'zaobian-recipes',
      title: '灶边小记',
      subtitle: 'vibe coding 菜谱应用',
      cover: 'assets/images/cover8.webp',
      coverBreakout: true,
      externalUrl: 'https://zaobian-recipes-23705.app.workbuddy.host/?sharecode=W7YKNH2HFQ',
      tags: ['AI设计工作流探索', 'C端', 'Web', '移动端'],
      labels: ['AI设计工作流探索', 'C端', 'Web', '移动端']
    }
  ]
};
