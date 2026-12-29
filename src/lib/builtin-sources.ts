import type { SourceConfig } from './types';

/**
 * Zebang TV 内置默认点播源（Apple CMS 采集接口）。
 *
 * 未配置 DEFAULT_SOURCES 环境变量时自动启用这些源，打开站点即可直接搜索播放。
 * 均为公开的第三方采集接口，若后续失效可在「设置 → 源管理」中自行增删。
 */
export const BUILTIN_SOURCES: { name: string; url: string }[] = [
  { name: '暴风资源', url: 'https://bfzyapi.com/api.php/provide/vod' },
  { name: '量子资源', url: 'https://cj.lziapi.com/api.php/provide/vod' },
  { name: '乐播资源', url: 'https://lbapi9.com/api.php/provide/vod' },
  { name: '红牛资源', url: 'https://www.hongniuzy2.com/api.php/provide/vod' },
  { name: '茅台资源', url: 'https://caiji.maotaizy.cc/api.php/provide/vod' },
  { name: '无尽资源', url: 'https://api.wujinapi.me/api.php/provide/vod' },
  { name: '最大资源', url: 'https://api.zuidapi.com/api.php/provide/vod' },
  { name: '极速资源', url: 'https://jszyapi.com/api.php/provide/vod' },
  { name: '新浪资源', url: 'https://api.xinlangapi.com/xinlangapi.php/provide/vod' },
  { name: '光速资源', url: 'https://api.guangsuapi.com/api.php/provide/vod' },
  ];

/** 把内置源转换为 SourceConfig 列表 */
export function getBuiltinSources(): SourceConfig[] {
  return BUILTIN_SOURCES.map((s, i) => ({
    key: `builtin_${i}`,
    name: s.name,
    url: s.url,
    isAdult: false,
  }));
}
