import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {themes as prismThemes} from 'prism-react-renderer';
export default {
  title: 'LLM Inference Engineering',
  tagline: 'An illustrated engineering handbook',
  url: 'https://arun-lal.github.io',
  baseUrl: '/llm-inference-engineering/',
  organizationName: 'arun-lal',
  projectName: 'llm-inference-engineering',
  onBrokenLinks: 'throw',
  markdown: {mermaid: true},
  themes: ['@docusaurus/theme-mermaid'],
  presets: [['classic', {docs: {routeBasePath: '/', sidebarPath: './sidebars.mjs', remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex]}, blog: false, theme: {customCss: './src/css/custom.css'}}]],
  themeConfig: {
    navbar: {title: 'Inference Engineering', items: [{type: 'docSidebar', sidebarId: 'handbook', position: 'left', label: 'Handbook'}, {href: 'https://github.com/arun-lal/llm-inference-engineering', label: 'Repository', position: 'right'}]},
    colorMode: {respectPrefersColorScheme: true},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ['python']},
    footer: {style: 'light', copyright: 'Personal engineering handbook · Learning by building and measuring.'}
  }
};