import type { SourceConfig } from './types';

/**
 * Zebang TV 内置默认点播源（Apple CMS 采集接口）。
 *
 * 未配置 DEFAULT_SOURCES 环境变量时自动启用这些源，打开站点即可直接搜索播放。
 * 均为公开的第三方采集接口，每个源都已验证可搜索并返回可播放的 m3u8 地址；
 * 若后续失效可在「设置 → 源管理」中自行增删。
 */
export const BUILTIN_SOURCES: { name: string; url: string }[] = [
  { name: '暴风资源', url: 'https://bfzyapi.com/api.php/provide/vod' },
  { name: '量子资源', url: 'https://cj.lziapi.com/api.php/provide/vod' },
  { name: '乐播资源', url: 'https://lbapi9.com/api.php/provide/vod' },
  { name: '红牛资源', url: 'https://www.hongniuzy2.com/api.php/provide/vod' },
  { name: '新浪资源', url: 'https://api.xinlangapi.com/xinlangapi.php/provide/vod' },
  { name: '光速资源', url: 'https://api.guangsuapi.com/api.php/provide/vod' },
  { name: '非凡资源', url: 'https://cj.ffzyapi.com/api.php/provide/vod' },
  { name: '豪华资源', url: 'https://hhzyapi.com/api.php/provide/vod' },
  { name: '虎牙资源', url: 'https://www.huyaapi.com/api.php/provide/vod' },
  { name: '金鹰资源', url: 'https://jyzyapi.com/provide/vod' },
  { name: '金鹰点播', url: 'https://jinyingzy.com/api.php/provide/vod' },
  { name: '速播资源', url: 'https://subocj.com/api.php/provide/vod' },
  { name: '速博资源', url: 'https://subocaiji.com/api.php/provide/vod' },
  { name: '电影天堂', url: 'https://caiji.dyttzyapi.com/api.php/provide/vod' },
  { name: '西瓜资源', url: 'https://caiji.xgzyapi.com/api.php/provide/vod' },
  { name: '1080资源库', url: 'https://api.1080zyku.com/inc/apijson.php' },
  { name: '玉兔资源', url: 'https://apiyutu.com/api.php/provide/vod' },
  { name: '优质资源', url: 'https://api.yzzy-api.com/inc/apijson.php' },
  { name: '360资源', url: 'https://360zy.com/api.php/provide/vod' },
  { name: '爱坤资源', url: 'https://ikunzyapi.com/api.php/provide/vod' },
  { name: '魔都资源', url: 'https://www.mdzyapi.com/api.php/provide/vod' },
  { name: '如意资源', url: 'https://cj.rycjapi.com/api.php/provide/vod' },
  { name: 'U酷资源', url: 'https://api.ukuapi88.com/api.php/provide/vod' },
  { name: 'U酷影视', url: 'https://api.ukuapi.com/api.php/provide/vod' },
  { name: '百度资源', url: 'https://api.apibdzy.com/api.php/provide/vod' },
  { name: '爱奇艺资源', url: 'https://iqiyizyapi.com/api.php/provide/vod' },
  { name: '黑料资源', url: 'https://www.heiliaozyapi.com/api.php/provide/vod' },
  { name: '森林资源', url: 'https://slapibf.com/api.php/provide/vod' },
  { name: '短剧资源', url: 'https://thzy1.me/api.php/provide/vod' },
  { name: '森林备用', url: 'https://beiyong.slapibf.com/api.php/provide/vod' },
];

/** 内置源的域名集合（SSRF 校验时跳过重复 DoH 查询，降低 Workers 子请求消耗） */
const BUILTIN_HOSTS = new Set(
  BUILTIN_SOURCES.map((s) => {
    try {
      return new URL(s.url).hostname.toLowerCase();
    } catch {
      return '';
    }
  }).filter(Boolean)
);

/** 是否为内置源域名（配置固定、可信的公网采集站） */
export function isBuiltinSourceHost(urlString: string): boolean {
  try {
    return BUILTIN_HOSTS.has(new URL(urlString).hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** 把内置源转换为 SourceConfig 列表 */
export function getBuiltinSources(): SourceConfig[] {
  return BUILTIN_SOURCES.map((s, i) => ({
    key: `builtin_${i}`,
    name: s.name,
    url: s.url,
    isAdult: false,
  }));
}
