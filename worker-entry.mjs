// Cloudflare Workers 入口包装：延迟加载 OpenNext 处理器，并捕获初始化/运行异常返回错误详情，便于线上排障
export default {
  async fetch(request, env, ctx) {
    try {
      const mod = await import('./.open-next/worker.js');
      return await mod.default.fetch(request, env, ctx);
    } catch (err) {
      const detail = (err && (err.stack || err.message)) || String(err);
      return new Response(`Zebang TV Worker Error:\n${detail}`, {
        status: 500,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
  },
  async scheduled(controller, env, ctx) {
    const mod = await import('./.open-next/worker.js');
    if (mod.default.scheduled) return mod.default.scheduled(controller, env, ctx);
  },
};