let currentPage = null;

function resolvePagePath(path, fromPage) {
  if (path.startsWith('/') || !fromPage) return path;
  const parts = fromPage.split('/').slice(0, -1).concat(path.split('/'));
  const resolved = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') resolved.pop();
    else resolved.push(part);
  }
  return resolved.join('/');
}

function scrollToSection(section) {
  if (!section) {
    window.scrollTo(0, 0);
    return;
  }
  const targetEl = document.getElementById(section);
  if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
}

function routeFromHash() {
  const hash = location.hash ? location.hash.slice(1) : '';
  const separator = hash.indexOf('#');
  return {
    page: separator === -1 ? hash : hash.slice(0, separator),
    section: separator === -1 ? '' : hash.slice(separator + 1)
  };
}

function parseMarkdown(md, pagePath = '') {
  // Preserve raw <details> blocks so HTML galleries are not escaped.
  const rawBlocks = [];
  const source = md.replace(/^<details>[\s\S]*?<\/details>/gm, (block) => {
    rawBlocks.push(block);
    return `\n\n@@RAWHTML${rawBlocks.length - 1}@@\n\n`;
  });
  // Escape HTML
  let html = source.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fragmentHref = (fragment) => pagePath ? `#${pagePath}#${fragment}` : `#${fragment}`;

  // Code blocks
  html = html.replace(/```(\w*)\n([\s\(\S\)]*?)```/g, (_, lang, code) => `<pre><code>${code.trim()}</code></pre>`);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Tables
  // Cells may contain a whitelist of inline HTML tags: <br>, <li>, <ul>
  const inlineTags = (cell) => cell.replace(/&lt;(\/?)(br|li|ul)(\s*\/?)&gt;/gi, '<$1$2$3>');
  html = html.replace(/((?:\|.*\|\n)+)/g, (table) => {
    const rows = table.trim().split('\n').filter(r => !/^\|[\s:-]+\|$/.test(r.trim()));
    return '<table>' + rows.map((r, i) => {
      const cells = r.split('|').slice(1, -1).map(c => inlineTags(c.trim()));
      const tag = i === 0 ? 'th' : 'td';
      return '<tr>' + cells.map(c => `<${tag}>${c}</${tag}>`).join('') + '</tr>';
    }).join('') + '</table>';
  });

  // Headings
  const headingCounts = new Map();
  html = html.replace(/^(#{1,4}) (.*)$/gm, (_, hashes, text) => {
    const plainText = text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/[*_`~]/g, '');
    const baseId = plainText
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s+/g, '-');
    const count = headingCounts.get(baseId) || 0;
    headingCounts.set(baseId, count + 1);
    const id = count ? `${baseId}-${count}` : baseId;
    return `<h${hashes.length} id="${id}">${text}</h${hashes.length}>`;
  });

  // Blockquotes & HR
  html = html.replace(/^&gt; (.*$)/gm, '<blockquote>$1</blockquote>')
             .replace(/^---$/gm, '<hr>');

  // Images & Links
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
             .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
               if (href.startsWith('#')) {
                 return `<a href="${fragmentHref(href.slice(1))}">${text}</a>`;
               }
               const match = href.match(/^([^#]*\.md)(?:#(.*))?$/);
               if (match && !/^[a-z][a-z0-9+.-]*:/i.test(match[1]) && !match[1].startsWith('//')) {
                 const page = resolvePagePath(match[1], pagePath);
                 const section = match[2] ? `#${match[2]}` : '';
                 return `<a href="#${page}${section}" data-md="${page}">${text}</a>`;
               }
               return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
             });

  // Bold & Italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
             .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

  // Lists
  html = html.replace(/((?:^[ \t]*[-*] .*(?:\n|$))+)/gm, (block) => {
    const lines = block.trim().split('\n');
    let out = '';
    let prevIndent = -1;
    for (const line of lines) {
      const match = line.match(/^([ \t]*)[-*] (.*)/);
      if (!match) continue;
      const indent = match[1].replace(/\t/g, '  ').length;
      const text = match[2];
      if (indent > prevIndent) {
        out += '<ul>';
      } else if (indent < prevIndent) {
        out += '</li></ul></li>';
      } else {
        out += '</li>';
      }
      out += `<li>${text}`;
      prevIndent = indent;
    }
    while (prevIndent >= 0) {
      out += '</li></ul>';
      prevIndent -= 2;
    }
    return out + '\n';
  });

  const validFootnotes = new Set();
  html.replace(/^\[\^([^\]]+)\]:/gm, (_, id) => {
    validFootnotes.add(id);
    return '';
  });

  html = html.replace(/^\[\^([^\]]+)\]:\s*(.*)$/gm, (_, id, text) => {
    return `<div id="fn-${id}" class="footnote-def"><span class="footnote-id">[${id}]</span> ${text} <a href="${fragmentHref('fnref-' + id)}" class="footnote-backref" title="Jump back">↩</a></div>`;
  });

  html = html.replace(/\[\^([^\]]+)\]/g, (_, id) => {
    if (!validFootnotes.has(id)) return `[^${id}]`;
    return `<sup id="fnref-${id}"><a href="${fragmentHref('fn-' + id)}" class="footnote-ref">[${id}]</a></sup>`;
  });

  html = html.split('\n\n').map(block => {
    block = block.trim();
    if (!block || /^<(h[1-4]|ul|table|pre|blockquote|hr|div)/.test(block)) return block;
    return `<p>${block.replace(/\n/g, '<br>')}</p>`;
  }).join('\n');

  html = html.replace(/<p>@@RAWHTML(\d+)@@<\/p>/g, (_, index) => rawBlocks[Number(index)]);
  html = html.replace(/@@RAWHTML(\d+)@@/g, (_, index) => rawBlocks[Number(index)]);
  return html;
}

function setupSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.querySelectorAll('li > strong').forEach((label) => {
    const item = label.parentElement;
    const hasNestedList = Array.from(item.children).some((child) => child.tagName === 'UL');
    if (!hasNestedList) return;

    const details = document.createElement('details');
    details.className = 'sidebar-group';
    details.open = false;

    const summary = document.createElement('summary');
    summary.textContent = label.textContent;
    details.appendChild(summary);

    let node = label.nextSibling;
    while (node) {
      const next = node.nextSibling;
      details.appendChild(node);
      node = next;
    }
    item.replaceChild(details, label);
  });
}

function updatePageNavigation() {
  const navigation = document.getElementById('page-navigation');
  if (!navigation) return;
  const pageHeight = document.documentElement ? document.documentElement.scrollHeight : 0;
  navigation.hidden = pageHeight <= window.innerHeight + 1;
}

function setupPageNavigation() {
  const topButton = document.getElementById('scroll-top');
  const bottomButton = document.getElementById('scroll-bottom');
  if (!topButton || !bottomButton) return;

  [topButton, bottomButton].forEach((button) => {
    const img = document.createElement('img');
    img.src = 'assets/img/up_arrow_dark.png';
    img.alt = '';
    button.textContent = '';
    button.appendChild(img);
  });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  bottomButton.addEventListener('click', () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  });
  window.addEventListener('resize', updatePageNavigation);
  window.addEventListener('load', updatePageNavigation);
  document.querySelectorAll('#sidebar details').forEach((group) => {
    group.addEventListener('toggle', updatePageNavigation);
  });
  updatePageNavigation();
}

function updateSidebarActivePage(path) {
  document.querySelectorAll('#sidebar a').forEach((link) => {
    const isActive = link.getAttribute('data-md') === path;
    link.classList.toggle('active', isActive);
    if (!isActive) return;
    const group = link.closest('details.sidebar-group');
    if (group) group.open = true;
  });
}

function closeMobileNav() {
  const sidebar = document.getElementById('sidebar');
  const navToggle = document.getElementById('nav-toggle');
  if (!sidebar || !navToggle) return;
  if (!window.matchMedia('(max-width: 768px)').matches) return;
  sidebar.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.textContent = 'Menu';
}

async function loadPage(path, section = '') {
  closeMobileNav();
  const target = path || 'home.md';
  if (target === currentPage) {
    updateSidebarActivePage(target);
    scrollToSection(section);
    updatePageNavigation();
    return;
  }
  try {
    const res = await fetch(target);
    if (!res.ok) throw new Error('Not found');
    const text = await res.text();
    currentPage = target;
    document.getElementById('content').innerHTML = parseMarkdown(text, target);
    updateSidebarActivePage(target);
    scrollToSection(section);
  } catch (e) {
    document.getElementById('content').innerHTML = `<h1>404</h1><p>Could not load <code>${target}</code>.</p>`;
  } finally {
    updatePageNavigation();
  }
}

function handleRoute() {
  const { page, section } = routeFromHash();
  if (page.endsWith('.md')) return loadPage(page, section);

  const anchor = section || page;
  if (!anchor) return loadPage('home.md');
  if (!currentPage) return loadPage('home.md', anchor);

  updateSidebarActivePage(currentPage);
  const route = `#${currentPage}#${anchor}`;
  if (location.hash !== route) history.replaceState(null, '', route);
  scrollToSection(anchor);
}

async function init() {
  const sideRes = await fetch('_sidebar.md');
  const sideText = await sideRes.text();
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = '<div id="site-logo"><img src="assets/logo/WSG_dark.png" alt="Windblown Speedrun Guides"></div><button id="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="sidebar-menu">Menu</button>' + parseMarkdown(sideText);
  const sidebarMenu = sidebar.querySelector('ul');
  if (sidebarMenu) sidebarMenu.id = 'sidebar-menu';
  setupSidebar();
  setupPageNavigation();

  const navToggle = document.getElementById('nav-toggle');
  navToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.textContent = open ? 'Close' : 'Menu';
  });

  handleRoute();
  window.addEventListener('hashchange', handleRoute);

  const toggleBtn = document.getElementById('theme-toggle');
  const toggleImg = toggleBtn.querySelector('img');
  const toggleText = toggleBtn.querySelector('span');

  const ICONS = {
    light: {
      src: 'assets/img/Clear_Sky_Icon.png',
      label: 'Light Mode'
    },
    dark: {
      src: 'assets/img/Cataclysmic_Icon.png',
      label: 'Dark Mode'
    }
  };

  function applyTheme(isLight) {
    document.body.classList.toggle('light-theme', isLight);
    const nextMode = isLight ? ICONS.dark : ICONS.light;
    toggleImg.src = nextMode.src;
    toggleImg.alt = nextMode.label;

    const arrowSrc = isLight ? 'assets/img/up_arrow_light.png' : 'assets/img/up_arrow_dark.png';
    document.querySelectorAll('#page-navigation img').forEach((img) => {
      img.src = arrowSrc;
    });

    const logoImg = document.querySelector('#site-logo img');
    if (logoImg) logoImg.src = isLight ? 'assets/logo/WSG_light.png' : 'assets/logo/WSG_dark.png';
  }

  // Initialize from saved preference
  applyTheme(localStorage.getItem('theme') === 'light');

  toggleBtn.addEventListener('click', () => {
    const isLight = !document.body.classList.contains('light-theme');
    applyTheme(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

init();

