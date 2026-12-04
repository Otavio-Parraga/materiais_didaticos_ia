/* Barra lateral do site.
   Para criar uma seção nova, faça a página (ex.: links.html) e acrescente uma linha em SECOES.
   Para um arquivo que deve ser baixado, use baixar: 'nome com que o arquivo é salvo'.
   Os subitens de cada página saem sozinhos dos <section id="..."> que têm um <h2>;
   o texto curto do subitem vem do atributo data-curto do <h2>, se existir. */
(function () {
  var SITE = 'Materiais didáticos com IA';
  var SECOES = [
    { titulo: 'Início', href: 'index.html' },
    { titulo: 'Apresentação (PDF)', href: 'apresentacao/ia-na-construcao-de-materiais-de-aula.pdf', baixar: 'IA na construção de materiais de aula.pdf' },
    { titulo: 'Atividades interativas', href: 'atividades.html', nota: '28' },
    { titulo: 'Recursos para o Moodle', href: 'moodle.html', nota: '9' },
    { titulo: 'O que é uma skill', href: 'skills.html' },
    { titulo: 'Notebook', href: 'notebook.html' },
    { titulo: 'Materiais de aula de computação', href: 'https://otavio-parraga.github.io/course_materials/' },
    // { titulo: 'Links úteis', href: 'links.html' },
    // { titulo: 'Materiais em PDF', href: 'pdfs.html' },
  ];

  var lateral = document.getElementById('lateral');
  if (!lateral) return;
  var atual = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';

  function el(tag, attrs, texto) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (texto) e.textContent = texto;
    return e;
  }

  // Monta a barra lateral
  var topo = el('div', { class: 'lateral-topo' });
  topo.appendChild(el('a', { class: 'marca', href: 'index.html' }, SITE));
  var fechar = el('button', { type: 'button', class: 'fechar-menu' }, 'Fechar');
  topo.appendChild(fechar);
  var nav = el('nav', { 'aria-label': 'Seções do site' });
  var lista = el('ul', { class: 'secoes' });
  var itemAtual = null;
  SECOES.forEach(function (s) {
    var li = el('li');
    var a = el('a', { href: s.href });
    a.appendChild(document.createTextNode(s.titulo));
    if (s.nota) a.appendChild(el('span', { class: 'nota' }, s.nota));
    if (s.baixar) a.setAttribute('download', s.baixar);
    if (s.href === atual) { a.setAttribute('aria-current', 'page'); itemAtual = li; }
    li.appendChild(a);
    lista.appendChild(li);
  });
  nav.appendChild(lista);
  lateral.appendChild(topo);
  lateral.appendChild(nav);

  // Botão de tema: o claro é o padrão; a escolha fica guardada no navegador
  var botoesTema = [];
  function temaAtual() { return document.documentElement.getAttribute('data-tema') === 'escuro' ? 'escuro' : 'claro'; }
  function rotularTema() {
    var escuro = temaAtual() === 'escuro';
    botoesTema.forEach(function (b) {
      b.textContent = escuro ? 'Modo claro' : 'Modo escuro';
      b.setAttribute('aria-pressed', String(escuro));
    });
  }
  function trocarTema() {
    var novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
    if (novo === 'escuro') document.documentElement.setAttribute('data-tema', 'escuro');
    else document.documentElement.removeAttribute('data-tema');
    try { localStorage.setItem('tema', novo); } catch (e) { /* sem armazenamento, vale só nesta página */ }
    rotularTema();
  }
  function botaoTema() {
    var b = el('button', { type: 'button', class: 'alternar-tema' });
    b.addEventListener('click', trocarTema);
    botoesTema.push(b);
    return b;
  }
  lateral.appendChild(botaoTema());

  // Barra do topo com o botão Menu (só aparece no celular)
  var barra = el('div', { class: 'barra-topo' });
  var abrir = el('button', { type: 'button', class: 'abrir-menu', 'aria-controls': 'lateral', 'aria-expanded': 'false' }, 'Menu');
  barra.appendChild(abrir);
  barra.appendChild(el('a', { class: 'marca', href: 'index.html' }, SITE));
  barra.appendChild(botaoTema());
  rotularTema();
  var script = document.currentScript;
  if (script && script.parentNode) script.parentNode.insertBefore(barra, script.nextSibling);

  var veu = null;
  function estreita() { return window.matchMedia('(max-width: 959px)').matches; }
  function abrirMenu() {
    lateral.classList.add('aberta');
    abrir.setAttribute('aria-expanded', 'true');
    veu = el('div', { class: 'veu' });
    veu.addEventListener('click', fecharMenu);
    document.body.appendChild(veu);
    var primeiro = lateral.querySelector('a');
    if (primeiro) primeiro.focus();
  }
  function fecharMenu() {
    if (!lateral.classList.contains('aberta')) return;
    lateral.classList.remove('aberta');
    abrir.setAttribute('aria-expanded', 'false');
    if (veu) { veu.remove(); veu = null; }
    abrir.focus();
  }
  abrir.addEventListener('click', abrirMenu);
  fechar.addEventListener('click', fecharMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  // Subitens da página atual, a partir das seções com <h2>
  document.addEventListener('DOMContentLoaded', function () {
    if (!itemAtual) return;
    var secoes = Array.prototype.filter.call(document.querySelectorAll('main section[id]'), function (s) {
      return s.querySelector('h2');
    });
    if (!secoes.length) return;
    var subs = el('ul', { class: 'subs' });
    var links = {};
    secoes.forEach(function (s) {
      var h2 = s.querySelector('h2');
      var li = el('li');
      var a = el('a', { href: '#' + s.id }, h2.getAttribute('data-curto') || h2.textContent);
      a.addEventListener('click', function () { if (estreita()) fecharMenu(); });
      li.appendChild(a);
      subs.appendChild(li);
      links[s.id] = { li: li, a: a };
    });
    itemAtual.appendChild(subs);

    // Esconde o subitem quando a seção some (ex.: filtro do índice)
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function () {
        secoes.forEach(function (s) { links[s.id].li.hidden = s.hidden; });
      });
      secoes.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ['hidden'] }); });
    }

    // Marca a seção que está na tela
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (id) { links[id].a.removeAttribute('aria-current'); });
          links[en.target.id].a.setAttribute('aria-current', 'location');
        });
      }, { rootMargin: '-15% 0px -70% 0px' });
      secoes.forEach(function (s) { io.observe(s); });
    }
  });
})();
