/**
 * Footer Configuration
 */
import { SITE_REPO_URL } from './site';

export default {
  branding: {
    nameZh: '地月空间入门指南',
    tagline: '探索地月空间知识',
    nameEn: 'Cislunar Space Guide',
    taglineEn: 'Explore cislunar space',
  },
  sections: [
    {
      title: '导航',
      links: [
        { label: '首页', labelEn: 'Home', href: '/' },
        { label: '关于本站', labelEn: 'About', href: '/about' },
        { label: '术语表', labelEn: 'Glossary', href: '/glossary/' },
      ],
    },
    {
      title: '内容',
      links: [
        { label: '地月轨道', labelEn: 'Cislunar Orbits', href: '/cislunar-orbits/' },
        { label: '研究前沿', labelEn: 'Research Frontiers', href: '/research-frontiers/' },
        { label: '资源工具', labelEn: 'Resources & Tools', href: '/resources-tools/' },
      ],
    },
  ],
  contribute: {
    workflow: {
      label: 'CONTRIBUTING.md',
      href: `${SITE_REPO_URL}/blob/master/CONTRIBUTING.md`,
    },
    aiLabel: {
      label: 'AGENTS.md',
      href: `${SITE_REPO_URL}/blob/master/AGENTS.md`,
    },
  },
  social: [{ label: 'GitHub', href: SITE_REPO_URL, icon: 'github' }],
  friendLinks: [
    {
      label: '智慧学习助手 UStudy',
      labelEn: 'UStudy Smart Learning Assistant',
      href: 'https://ustudy.top/',
    },
    {
      label: '航天任务工具箱 ATK',
      labelEn: 'ATK Mission Toolkit',
      href: 'https://www.osredm.com/atknudt/atk/about',
    },
  ],
  copyright: {
    href: 'https://beian.miit.gov.cn/',
    name: '湘ICP备2026006405号-1',
  },
};
