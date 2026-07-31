// Hash 路由
import * as dashboard from './views/dashboard.js';
import * as newPipeline from './views/newPipeline.js';
import * as pipelines from './views/pipelines.js';
import * as pipelineDetail from './views/pipelineDetail.js';
import * as admin from './views/admin.js';
import * as audit from './views/audit.js';

const ROUTES = [
  { re: /^#?\/?$/,                     navKey: 'dashboard',    render: () => dashboard.render() },
  { re: /^#\/new-project$/,           navKey: 'new-pipeline', render: () => newPipeline.render() },
  { re: /^#\/projects\/([^/]+)$/,     navKey: 'pipelines',    render: (m) => pipelineDetail.render(m[1]) },
  { re: /^#\/projects$/,              navKey: 'pipelines',    render: () => pipelines.render() },
  { re: /^#\/admin$/,                 navKey: 'admin',        render: () => admin.render() },
  { re: /^#\/audit$/,                 navKey: 'audit',        render: () => audit.render() },
];

export function currentRoute() {
  const hash = location.hash || '#/';
  for (const r of ROUTES) {
    const m = hash.match(r.re);
    if (m) {
      let view;
      try { view = r.render(m); }
      catch (e) {
        view = { crumbs: [{ label: '錯誤' }], body: `<div class="empty">頁面載入失敗：${e.message}</div>` };
        console.error(e);
      }
      return { navKey: r.navKey, view };
    }
  }
  return { navKey: 'dashboard', view: { crumbs: [{ label: '找不到頁面' }], body: '<div class="empty">找不到頁面（404）</div>' } };
}
