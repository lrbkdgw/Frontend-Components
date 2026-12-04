'use strict';

function startTheme(select) {
  const media = matchMedia('(prefers-color-scheme: dark)');
  const key = 'frontend-components-theme';
  let choice = 'system';
  try { choice = localStorage.getItem(key) || choice; } catch {}
  if (!['system', 'light', 'dark'].includes(choice)) choice = 'system';
  if (select) select.value = choice;
  const apply = () => {
    document.documentElement.dataset.theme = choice === 'system' ? (media.matches ? 'dark' : 'light') : choice;
  };
  select?.addEventListener('change', () => {
    choice = select.value;
    try { localStorage.setItem(key, choice); } catch {}
    apply();
  });
  media.addEventListener('change', apply);
  apply();
}

const icons = {
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  check: '<path d="m20 6-11 11-5-5"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
};
const icon = (name) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
const button = (text, action, attrs = '') => '<button type="button" data-do="' + action + '" ' + attrs + '>' + text + '</button>';
const output = (text = '') => '<output data-output aria-live="polite">' + text + '</output>';
const stack = (html) => '<div class="stack">' + html + '</div>';
const row = (html) => '<div class="row">' + html + '</div>';
const art = '<svg class="art" role="img" aria-label="蓝色波纹与桃色天空的色板" xmlns="http://www.w3.org/2000/svg" width="320" height="132" viewBox="0 0 320 132"><path fill="#fcb7a3" d="M0 0h320v132H0z"/><path fill="#f9d5a5" d="M0 0h320v30Q190 47 0 17z"/><path fill="#5265c8" d="M0 65Q104 28 214 74q60 20 106-19v77H0z"/><path fill="#829df2" d="M0 92q75-48 160-9t160 4v45H0z"/><path fill="#a5d6e7" d="M0 103q62-22 150 1t170-2v30H0z"/></svg>';
const navDemo = (type) => '<nav aria-label="' + (type === 'side' ? '侧边导航示例' : '顶部菜单示例') + '" class="demo-nav ' + type + '"><a href="#@-panel" data-view="概览" class="nav-current" aria-current="location">概览</a><a href="#@-panel" data-view="收藏">收藏</a><a href="#@-panel" data-view="最近查看">最近查看</a></nav><p class="readable" id="@-panel" data-output>概览</p>';
const dialog = (type, trigger, title, body) => button(trigger, 'open') + '<dialog class="overlay stack ' + type + '" aria-labelledby="@-title"><div class="row"><strong id="@-title">' + title + '</strong></div>' + body + '<form method="dialog">' + '<button type="submit">关闭</button></form></dialog>';

const groups = [
  ['text', '排版与文本', [
    ['typography', '排版文本', 'Typography', '<div class="text-example readable"><strong>静水之上</strong><p>光从水面掠过，波纹沿岸展开。</p><small>观察笔记 · 07:30</small></div>'],
    ['quote', '引用块', 'Blockquote', '<blockquote class="quote readable"><p>水面越平静，光的变化越清楚。</p><cite>观察笔记</cite></blockquote>'],
    ['code', '代码展示', 'Code', stack('<p class="readable">使用 <code>blur()</code> 为承载面添加背景模糊。</p><pre tabindex="0"><code>.glass {\n  backdrop-filter: blur(16px);\n}</code></pre>')],
    ['copy-text', '可复制文本', 'Copyable text', stack(row('<code class="readable" data-copy-value>#4338CA</code>' + button(icon('copy'), 'copy-value', 'class="icon-button" aria-label="复制色值" title="复制色值"')) + output())],
    ['link', '文本链接', 'Link', '<p class="readable">查阅<a href="https://developer.mozilla.org/zh-CN/docs/Web/CSS/backdrop-filter">背景滤镜文档</a>。</p>'],
  ]],
  ['elements', '图标与分隔', [
    ['icon', '图标', 'Icon', row(icon('layers') + '<span>图层</span>' + icon('check') + '<span>已完成</span>')],
    ['divider', '分割线', 'Divider', stack('<p>样本一</p><div class="divider" role="separator" aria-label="样本分隔"><span aria-hidden="true">分隔</span></div><p>样本二</p>')],
  ]],
  ['layout', '布局与容器', [
    ['frame', '页面框架', 'Layout', '<div class="layout-sample"><span>页首</span><span>侧栏</span><span>正文</span></div>'],
    ['flex', '弹性布局', 'Flex', '<div class="tiles flex"><span>燕麦</span><span>蓝莓</span><span>柚子</span><span>薄荷</span></div>'],
    ['grid', '网格布局', 'Grid', '<div class="tiles"><span>A1</span><span>A2</span><span>A3</span><span>B1</span><span>B2</span><span>B3</span></div>'],
    ['container', '响应式容器', 'Container', '<div class="frame-sample"><div>定宽内容</div></div>'],
    ['card', '卡片', 'Card', '<article class="card-sample readable"><strong>海岸观察</strong><p>北岸步道</p><small>6 张照片 · 早晨</small></article>'],
  ]],
  ['buttons', '按钮', [
    ['button', '按钮', 'Button', stack(row(button('保存样本', 'message', 'class="primary" data-message="样本已保存"') + button('重置', 'message', 'data-message="已重置"') + '<button type="button" disabled>不可用</button>') + output())],
    ['icon-button', '图标按钮', 'Icon button', stack(button(icon('plus'), 'message', 'class="icon-button" aria-label="添加样本" title="添加样本" data-message="已添加样本"') + output())],
    ['toggle-button', '切换按钮', 'Toggle button', row(button(icon('layers') + ' 图层', 'toggle', 'aria-pressed="false"') + button('参考线', 'toggle', 'aria-pressed="true"'))],
  ]],
  ['inputs', '表单与输入', [
    ['form', '表单', 'Form', '<form class="stack" data-form><label>样本名称<input required name="name" maxlength="60" placeholder="例如：北岸"></label><button class="primary" type="submit">保存</button>' + output() + '</form>'],
    ['text-input', '单行输入框', 'Text input', stack('<label>样本名称<input type="text" maxlength="40" placeholder="输入名称"></label>')],
    ['password', '密码输入框', 'Password', stack('<label>密码<input type="password" data-password autocomplete="new-password" value="GlassSample"></label>' + button('显示密码', 'password', 'aria-pressed="false"'))],
    ['textarea', '多行文本域', 'Textarea', stack('<label>观察记录<textarea rows="2" maxlength="120" data-field="count" placeholder="记录光线与天气"></textarea></label>' + output('0 / 120'))],
    ['search-input', '搜索框', 'Search', stack('<label>搜索样本<input type="search" data-field="search" placeholder="例如：北岸"></label>' + output('北岸、南湾、石桥'))],
    ['autocomplete', '自动联想', 'Autocomplete', stack('<label>地点<input list="@-places" placeholder="输入地名"></label><datalist id="@-places"><option value="北岸"><option value="南湾"><option value="石桥"><option value="东港"></datalist>')],
    ['number', '数字输入框', 'Number input', stack('<label>样本数量<input type="number" min="0" max="12" value="4"></label>')],
  ]],
  ['choices', '选择与上传', [
    ['radio', '单选框', 'Radio', '<div class="row" role="group" aria-label="光照方向"><label class="choice"><input type="radio" name="@-direction" checked> 左侧光</label><label class="choice"><input type="radio" name="@-direction"> 右侧光</label></div>'],
    ['checkbox', '复选框', 'Checkbox', row('<label class="choice"><input type="checkbox" checked> 描边</label><label class="choice"><input type="checkbox"> 阴影</label>')],
    ['switch', '开关', 'Switch', '<label class="switch"><input type="checkbox" role="switch" checked> 折光</label>'],
    ['range', '滑块', 'Slider', stack('<label for="@-range">不透明度</label>' + row('<input class="range" id="@-range" type="range" min="0" max="100" value="62" data-field="range">' + output('62%')))],
    ['select', '下拉选择框', 'Select', stack('<label>材质<select><option>清透</option><option>磨砂</option><option>丝雾</option></select></label>')],
    ['date', '日期选择器', 'Date picker', stack('<label>观察日期<input type="date" value="2026-12-04"></label>')],
    ['time', '时间选择器', 'Time picker', stack('<label>观察时间<input type="time" value="07:30"></label>')],
    ['file', '文件上传', 'File upload', '<div class="drop stack" data-drop><label>选择文件或拖到此处<input type="file" multiple data-field="files"></label>' + output('尚未选择文件') + '</div>'],
  ]],
  ['navigation', '导航', [
    ['top-navigation', '顶部菜单', 'Top navigation', stack(navDemo('top'))],
    ['side-navigation', '侧边导航', 'Side navigation', stack(navDemo('side'))],
    ['menu', '操作菜单', 'Menu', '<div class="anchor">' + button('操作', 'pop', 'aria-expanded="false" aria-controls="@-pop"') + '<div class="popover stack" id="@-pop" hidden>' + button('存入收藏', 'pick', 'data-message="已存入收藏"') + button('移出列表', 'pick', 'data-message="已移出列表"') + '</div></div>' + output()],
    ['tabs', '标签页', 'Tabs', stack('<div class="row" role="tablist" aria-label="观察记录">' + button('概览', 'tab', 'id="@-one" role="tab" aria-selected="true" aria-controls="@-overview"') + button('细节', 'tab', 'id="@-two" role="tab" aria-selected="false" aria-controls="@-detail" tabindex="-1"') + '</div><div class="readable" role="tabpanel" id="@-overview" aria-labelledby="@-one" tabindex="0">北岸步道 · 6 张照片</div><div class="readable" role="tabpanel" id="@-detail" aria-labelledby="@-two" tabindex="0" hidden>记录于早晨，天气晴。</div>')],
    ['breadcrumb', '面包屑', 'Breadcrumb', stack('<nav aria-label="样本路径"><ol class="breadcrumb"><li><a href="#@-panel" data-view="目录">目录</a></li><li aria-hidden="true">/</li><li><a href="#@-panel" data-view="材质">材质</a></li><li aria-hidden="true">/</li><li aria-current="page">玻璃</li></ol></nav><p class="readable" id="@-panel" data-output>玻璃</p>')],
    ['pagination', '分页器', 'Pagination', stack('<nav class="row" aria-label="样本页码">' + button('1', 'page', 'aria-current="page"') + button('2', 'page') + button('3', 'page') + '</nav>' + output('第 1 页 · 北岸'))],
    ['steps', '步骤条', 'Steps', stack('<ol class="steps"><li aria-current="step">1 选择材质</li><li>2 填写名称</li><li>3 完成</li></ol>' + row(button('上一步', 'step', 'data-delta="-1" disabled') + button('下一步', 'step', 'data-delta="1"')))],
  ]],
  ['data', '数据展示', [
    ['avatar', '头像', 'Avatar', row('<span class="avatar" role="img" aria-label="林溪的头像">林</span><span>林溪</span>')],
    ['badge', '徽标与状态点', 'Badge', row('<span class="badge">样本 <strong>6</strong></span><span><i class="dot" aria-hidden="true"></i> 已同步</span>')],
    ['tag', '标签', 'Tag', row('<span class="tag">北岸</span><span class="tag" data-tag>已收藏 ' + button(icon('close'), 'remove-tag', 'class="tag-remove" aria-label="移除已收藏标签" title="移除标签"') + '</span>') + output()],
    ['table', '表格', 'Table', '<div class="table-wrap" tabindex="0"><table aria-label="观察记录"><thead><tr><th scope="col">地点</th><th scope="col" aria-sort="none">' + button('照片数', 'sort') + '</th></tr></thead><tbody><tr><td>北岸</td><td>6</td></tr><tr><td>南湾</td><td>2</td></tr><tr><td>石桥</td><td>9</td></tr></tbody></table></div>'],
    ['list', '列表', 'List', '<ul class="demo-list readable"><li>北岸步道</li><li>南湾旧港</li><li>石桥水面</li></ul>'],
    ['accordion', '折叠面板', 'Accordion', stack('<details name="@-group"><summary>采样位置</summary><p>北岸步道，靠近第二处观景台。</p></details><details name="@-group"><summary>采样时间</summary><p>早晨 07:30。</p></details>')],
    ['image', '图片预览', 'Image preview', dialog('', art, '海岸色板', art)],
    ['empty', '空状态', 'Empty state', stack('<p data-output class="readable">还没有收藏。</p>' + button('收藏北岸', 'empty', 'class="primary"'))],
  ]],
  ['feedback', '反馈与浮层', [
    ['dialog', '对话框', 'Dialog', dialog('', '查看样本', '样本详情', '<p>北岸步道 · 6 张照片</p>')],
    ['drawer', '抽屉', 'Drawer', dialog('drawer', '打开抽屉', '样本详情', '<p>位置：北岸步道</p><p>时间：07:30</p>')],
    ['tooltip', '文字提示', 'Tooltip', '<div class="anchor" data-tooltip>' + button(icon('info'), 'tip', 'class="icon-button" aria-label="采样时间说明" aria-describedby="@-tip"') + '<span id="@-tip" class="tooltip" role="tooltip" hidden>时间为当地时间。</span></div>'],
    ['popover', '气泡卡片', 'Popover', '<div class="anchor">' + button('查看位置', 'pop', 'aria-expanded="false" aria-controls="@-pop"') + '<div class="popover stack" id="@-pop" hidden><strong>北岸步道</strong><span>第二处观景台</span>' + button('关闭', 'pick') + '</div></div>'],
    ['alert', '警告提示条', 'Alert', '<div class="status-line readable" role="status"><strong>存储空间不足</strong><p>移除旧样本后再上传。</p></div>'],
    ['toast', '轻量消息提示', 'Toast', button('保存样本', 'toast', 'class="primary"') + '<div class="toast row" hidden><span data-output role="status"></span>' + button(icon('close'), 'dismiss', 'class="icon-button" aria-label="关闭消息" title="关闭消息"') + '</div>'],
    ['progress', '进度条', 'Progress', stack('<label for="@-progress">处理进度</label><progress id="@-progress" max="100" value="40">40%</progress>' + output('40%') + button('推进 20%', 'advance'))],
    ['loader', '加载指示器', 'Spinner', stack(button('重新加载', 'load') + '<div class="row" data-busy hidden><span class="spinner" aria-hidden="true"></span><span>加载中</span></div>' + output('准备就绪'))],
    ['skeleton', '骨架屏', 'Skeleton', stack(button('重新加载', 'load') + '<div class="skeleton" data-busy aria-hidden="true" hidden><i></i><i></i><i></i></div>' + output('北岸步道 · 6 张照片'))],
  ]],
];

function wire(root) {
  const find = (selector) => root.querySelector(selector);
  const all = (selector) => [...root.querySelectorAll(selector)];
  const announce = (text) => { const out = find('[data-output]'); if (out) out.textContent = text; };
  const tab = (control) => {
    for (const item of all('[role=tab]')) {
      const current = item === control;
      item.setAttribute('aria-selected', current);
      item.tabIndex = current ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !current;
    }
  };
  const popup = (control, open, focus = false) => {
    document.getElementById(control.getAttribute('aria-controls')).hidden = !open;
    control.setAttribute('aria-expanded', open);
    if (focus) control.focus();
  };
  const fileList = (files) => announce(files.length ? [...files].map((f) => f.name).join('、') : '尚未选择文件');
  let timer;
  root.addEventListener('input', ({target}) => {
    if (target.dataset.field === 'count') announce(target.value.length + ' / ' + target.maxLength);
    if (target.dataset.field === 'range') announce(target.value + '%');
    if (target.dataset.field === 'search') {
      const hits = ['北岸', '南湾', '石桥'].filter((name) => name.includes(target.value.trim()));
      announce(hits.length ? hits.join('、') : '没有匹配的样本');
    }
  });
  root.addEventListener('change', ({target}) => {
    if (target.dataset.field === 'files') fileList(target.files);
  });
  root.addEventListener('submit', (event) => {
    if (!event.target.matches('[data-form]')) return;
    event.preventDefault();
    const input = event.target.elements.name;
    if (input.value.trim()) announce('已保存：' + input.value.trim());
    else { announce('请输入样本名称'); input.focus(); }
  });
  root.addEventListener('click', async (event) => {
    const link = event.target.closest('[data-view]');
    if (link) {
      for (const item of all('[data-view]')) {
        item.classList.toggle('nav-current', item === link);
        if (item === link) item.setAttribute('aria-current', 'location');
        else item.removeAttribute('aria-current');
      }
      announce(link.dataset.view);
      return;
    }
    const control = event.target.closest('button[data-do]');
    if (!control) return;
    const action = control.dataset.do;
    if (action === 'message') announce(control.dataset.message);
    if (action === 'toggle') control.setAttribute('aria-pressed', control.getAttribute('aria-pressed') !== 'true');
    if (action === 'password') {
      const input = find('[data-password]');
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      control.textContent = reveal ? '隐藏密码' : '显示密码';
      control.setAttribute('aria-pressed', reveal);
    }
    if (action === 'copy-value') {
      const value = find('[data-copy-value]');
      try { await navigator.clipboard.writeText(value.textContent); announce('已复制'); }
      catch {
        const range = document.createRange();
        range.selectNodeContents(value);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        announce('已选中色值，可以手动复制');
      }
    }
    if (action === 'open') find('dialog').showModal();
    if (action === 'pop') popup(control, control.getAttribute('aria-expanded') === 'false');
    if (action === 'pick') {
      popup(find('[data-do=pop]'), false, true);
      if (control.dataset.message) announce(control.dataset.message);
    }
    if (action === 'tab') tab(control);
    if (action === 'page') {
      find('[aria-current=page]').removeAttribute('aria-current');
      control.setAttribute('aria-current', 'page');
      const page = Number(control.textContent);
      announce('第 ' + page + ' 页 · ' + ['北岸', '南湾', '石桥'][page - 1]);
    }
    if (action === 'step') {
      const steps = all('.steps li');
      const current = find('[aria-current=step]');
      const next = steps.indexOf(current) + Number(control.dataset.delta);
      current.removeAttribute('aria-current');
      steps[next].setAttribute('aria-current', 'step');
      const [prev, forward] = all('[data-do=step]');
      prev.disabled = next === 0;
      forward.disabled = next === steps.length - 1;
      if (control.disabled) (prev.disabled ? forward : prev).focus();
    }
    if (action === 'sort') {
      const heading = control.closest('th');
      const ascending = heading.getAttribute('aria-sort') !== 'ascending';
      const body = find('tbody');
      const rows = [...body.rows].sort((a, b) => (Number(a.cells[1].textContent) - Number(b.cells[1].textContent)) * (ascending ? 1 : -1));
      heading.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
      control.textContent = ascending ? '照片数 ↑' : '照片数 ↓';
      body.append(...rows);
    }
    if (action === 'remove-tag') { control.closest('[data-tag]').remove(); announce('已移除标签'); }
    if (action === 'empty') {
      announce('已收藏：北岸步道');
      control.disabled = true;
    }
    if (action === 'tip') find('[role=tooltip]').hidden = false;
    if (action === 'toast') { find('.toast').hidden = false; announce('样本已保存'); }
    if (action === 'dismiss') {
      find('.toast').hidden = true;
      find('[data-do=toast]').focus();
    }
    if (action === 'advance') {
      const progress = find('progress');
      progress.value = progress.value === 100 ? 0 : Math.min(100, progress.value + 20);
      progress.textContent = progress.value + '%';
      announce(progress.textContent);
      control.textContent = progress.value === 100 ? '重置进度' : '推进 20%';
    }
    if (action === 'load') {
      clearTimeout(timer);
      const busy = find('[data-busy]');
      busy.hidden = false;
      announce('正在加载');
      timer = setTimeout(() => {
        busy.hidden = true;
        announce(busy.classList.contains('skeleton') ? '北岸步道 · 6 张照片' : '加载完成');
      }, 1100);
    }
  });
  root.addEventListener('keydown', (event) => {
    const control = event.target.closest('[role=tab]');
    if (control && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const items = all('[role=tab]');
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 :
        (items.indexOf(control) + (event.key === 'ArrowLeft' ? -1 : 1) + items.length) % items.length;
      tab(items[index]);
      items[index].focus();
    }
    if (event.key === 'Escape') {
      const trigger = find('[data-do=pop][aria-expanded=true]');
      if (trigger) popup(trigger, false, true);
      const tip = find('[role=tooltip]');
      if (tip) tip.hidden = true;
    }
  });
  const trigger = find('[data-do=pop]');
  if (trigger) {
    document.addEventListener('click', (event) => { if (!root.contains(event.target) && trigger.getAttribute('aria-expanded') === 'true') popup(trigger, false); });
    root.addEventListener('focusout', (event) => { if (event.relatedTarget && !root.contains(event.relatedTarget) && trigger.getAttribute('aria-expanded') === 'true') popup(trigger, false); });
  }
  const hover = find('[data-tooltip]');
  if (hover) {
    const tip = find('[role=tooltip]');
    hover.addEventListener('pointerenter', () => { tip.hidden = false; });
    hover.addEventListener('pointerleave', () => { if (!hover.contains(document.activeElement)) tip.hidden = true; });
    hover.addEventListener('focusin', () => { tip.hidden = false; });
    hover.addEventListener('focusout', () => { tip.hidden = true; });
  }
  const drop = find('[data-drop]');
  if (drop) {
    drop.addEventListener('dragover', (event) => { event.preventDefault(); drop.classList.add('dragging'); });
    drop.addEventListener('dragleave', (event) => { if (!drop.contains(event.relatedTarget)) drop.classList.remove('dragging'); });
    drop.addEventListener('drop', (event) => { event.preventDefault(); drop.classList.remove('dragging'); fileList(event.dataTransfer.files); });
  }
}

const catalog = document.querySelector('#catalog');
const navigation = document.querySelector('#categories');
const search = document.querySelector('#find');
const status = document.querySelector('#site-status');
let statusTimer;
const total = groups.reduce((count, group) => count + group[2].length, 0);
startTheme(document.querySelector('#theme'));

function makeSnippet(label, markup) {
  const sheet = [...document.styleSheets].find((s) => s.href?.endsWith('/glass.css'));
  const css = [...sheet.cssRules].map((rule) => rule.cssText).join('\n');
  return '<!doctype html>\n<html lang="zh-CN" class="theme-glassmorphism">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
    label + '</title><style>\n' + css + '\n</style></head>\n<body><main class="standalone glass"><h1>' + label +
    '</h1><label class="theme-picker">主题 <select id="theme"><option value="system">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label>' +
    '<div class="stage"><div class="demo">' + markup + '</div></div></main><script>\n' + startTheme.toString() + '\n' + wire.toString() +
    '\nstartTheme(document.querySelector("#theme")); wire(document.querySelector(".demo"));\n</' + 'script></body></html>';
}

async function copySource(label, markup) {
  let snippet;
  try { snippet = makeSnippet(label, markup); }
  catch { status.hidden = false; status.textContent = '无法读取样式，请通过本地服务器打开目录。'; return; }
  try {
    await navigator.clipboard.writeText(snippet);
    status.hidden = false;
    status.textContent = '已复制：' + label;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.hidden = true; }, 2500);
  } catch {
    const dialog = document.createElement('dialog');
    dialog.className = 'overlay stack';
    dialog.setAttribute('aria-label', label + '源码');
    dialog.innerHTML = '<strong>组件源码</strong><textarea class="copy-text" aria-label="组件源码" readonly></textarea><form method="dialog"><button type="submit">关闭</button></form>';
    dialog.querySelector('textarea').value = snippet;
    document.body.append(dialog);
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    dialog.showModal();
    dialog.querySelector('textarea').select();
  }
}

for (const [group, title, examples] of groups) {
  const id = 'group-' + group;
  navigation.insertAdjacentHTML('beforeend', '<a href="#' + id + '"><span>' + title + '</span><small>' + examples.length + '</small></a>');
  const section = document.createElement('section');
  section.className = 'group';
  section.id = id;
  section.setAttribute('aria-labelledby', id + '-title');
  section.innerHTML = '<header class="section-title"><h2 id="' + id + '-title">' + title + '</h2></header><div class="shelf"></div>';
  const shelf = section.querySelector('.shelf');
  for (const [slug, label, english, html] of examples) {
    const markup = html.replaceAll('@-', 'demo-' + slug + '-');
    const item = document.createElement('article');
    item.className = 'specimen glass';
    item.dataset.component = slug;
    item.dataset.search = (label + ' ' + english + ' ' + title).toLowerCase();
    item.innerHTML = '<header class="specimen-head"><h3>' + label + '</h3><button type="button" class="icon-button copy-source" aria-label="复制' + label + '源码" title="复制源码">' + icon('copy') + '</button></header><div class="stage"><div class="demo">' + markup + '</div></div>';
    item.querySelector('.copy-source').addEventListener('click', () => copySource(label, markup));
    wire(item.querySelector('.demo'));
    shelf.append(item);
  }
  catalog.append(section);
}

function filterCatalog() {
  const query = search.value.toLowerCase().trim();
  let count = 0;
  for (const section of catalog.children) {
    let visible = 0;
    for (const item of section.querySelectorAll('.specimen')) {
      item.hidden = !item.dataset.search.includes(query);
      visible += Number(!item.hidden);
    }
    section.hidden = !visible;
    const link = navigation.querySelector('[href="#' + section.id + '"]');
    link.hidden = !visible;
    link.querySelector('small').textContent = visible;
    count += visible;
  }
  document.querySelector('#catalog-count').textContent = query ? count + ' / ' + total + ' 个组件' : total + ' 个组件 · ' + groups.length + ' 个分类';
  document.querySelector('.no-results').hidden = !!count;
}

function highlightCategory() {
  for (const link of navigation.querySelectorAll('a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  catalog.addEventListener('pointermove', (event) => {
    const panel = event.target.closest('.specimen');
    if (!panel) return;
    const {left, width} = panel.getBoundingClientRect();
    panel.style.setProperty('--ui-glint', Math.round((event.clientX - left) / width * 100) + '%');
  });
}
search.addEventListener('input', filterCatalog);
window.addEventListener('hashchange', highlightCategory);
filterCatalog();
highlightCategory();
