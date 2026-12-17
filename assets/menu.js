/* Navegação do site, no visual dos slides.
   - Barra do topo (nome do site, slides em PDF e botão de tema): preenche <div id="barra">.
   - Linha de etapas com as páginas do site: preenche <nav id="linha">. A página atual fica em vermelho,
     e as que você já abriu neste navegador ficam em roxo, como na agenda da palestra.
     O início (index.html) traz a sua própria linha, maior, marcada com data-paradas; este arquivo só pinta os estados.
   - Barra fixa com a mesma linha em miniatura: criada aqui, aparece quando a linha grande sai da tela
     (no alto no computador, embaixo no celular).
   - Chips das seções da página: preenche <nav id="secoes"> a partir dos <section id> que têm <h2>.
     O texto do chip vem de data-curto do <h2>; a segunda linha, opcional, de data-destino.
   Para criar uma página nova, faça o arquivo (ex.: links.html, a partir de skills.html) e acrescente uma linha em PARADAS. */
(function () {
  var SITE = 'Materiais didáticos com IA';
  var PARADAS = [
    { titulo: 'Atividades interativas', curto: 'Atividades', href: 'atividades.html', nota: '28 em HTML, uma por disciplina' },
    { titulo: 'Recursos para o Moodle', curto: 'Moodle', href: 'moodle.html', nota: '9 exemplos para baixar' },
    { titulo: 'O que é uma skill', curto: 'Skill', href: 'skills.html', nota: 'a estante e o montador' },
    { titulo: 'Notebook', curto: 'Notebook', href: 'notebook.html', nota: 'abre no Google' },
    // { titulo: 'Links úteis', curto: 'Links', href: 'links.html', nota: 'uma frase curta' },
  ];
  var SLIDES = { href: 'apresentacao/ia-na-construcao-de-materiais-de-aula.pdf', baixar: 'IA na construção de materiais de aula.pdf', tamanho: '3,1 MB' };
  var CHAVE = 'visitadas';

  var atual = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  var naInicio = atual === 'index.html';
  var SVG = 'http://www.w3.org/2000/svg';
  var botoesTema = [];

  function el(tag, attrs, texto) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (texto) e.textContent = texto;
    return e;
  }
  function icone(d) {
    var s = document.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    var p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', d);
    s.appendChild(p);
    return s;
  }

  // Páginas já abertas neste navegador (só para pintar de roxo; nada sai do navegador)
  function lerVisitadas() {
    try { var v = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function marcarVisitada(href) {
    var v = lerVisitadas();
    if (v.indexOf(href) >= 0) return;
    v.push(href);
    try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch (e) { /* sem armazenamento, não pinta */ }
  }
  var visitadas = lerVisitadas();
  if (!naInicio) marcarVisitada(atual);

  // Pinta uma linha de etapas: vermelho na atual, roxo nas visitadas, e roxo no trecho entre duas delas.
  // O início nunca fica roxo: é por ele que todo mundo chega.
  function pintar(lista) {
    var itens = Array.prototype.filter.call(lista.children, function (li) { return li.querySelector('a'); });
    var estados = itens.map(function (li) {
      var a = li.querySelector('a'), href = a.getAttribute('href');
      if (href === atual) return 'atual';
      if (href === 'index.html') return '';
      return visitadas.indexOf(href) >= 0 ? 'visitada' : '';
    });
    itens.forEach(function (li, i) {
      var a = li.querySelector('a'), est = estados[i];
      li.classList.remove('atual', 'visitada', 'seg-ant', 'seg-prox');
      if (est) li.classList.add(est);
      if (est && i > 0 && estados[i - 1]) li.classList.add('seg-ant');
      if (est && i < itens.length - 1 && estados[i + 1]) li.classList.add('seg-prox');
      if (est === 'atual') a.setAttribute('aria-current', 'page');
      var aviso = a.querySelector('.estado');
      if (est === 'visitada' && !aviso) a.appendChild(el('span', { class: 'vh estado' }, ', já aberta'));
      a.addEventListener('click', function () { marcarVisitada(a.getAttribute('href')); });
    });
  }

  // Barra do topo
  var barra = document.getElementById('barra');
  if (barra) {
    if (!naInicio) barra.appendChild(el('a', { class: 'marca', href: 'index.html' }, SITE));
    else barra.appendChild(el('span', { class: 'marca', 'aria-hidden': 'true' }));
    if (!naInicio) {
      var pdf = el('a', { class: 'btn-faixa', href: SLIDES.href, download: SLIDES.baixar });
      pdf.appendChild(icone('M12 4v11M7 10l5 5 5-5M5 20h14'));
      var rotulo = el('span', {}, 'Slides');
      rotulo.appendChild(el('span', { class: 'vh-estreito' }, ' em PDF'));
      rotulo.appendChild(el('span', { class: 'vh' }, ', ' + SLIDES.tamanho));
      pdf.appendChild(rotulo);
      barra.appendChild(pdf);
    }
    barra.appendChild(botaoTema(true));
  }

  // Botão de tema (há um na faixa e outro na barra fixa; os dois andam juntos)
  function botaoTema(comTexto) {
    var b = el('button', { type: 'button', class: 'btn-faixa tema', 'aria-pressed': String(escuro()) });
    b.appendChild(icone('M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'));
    b.appendChild(el('span', { class: comTexto ? 'vh-estreito' : 'vh' }, 'Modo escuro'));
    b.appendChild(el('span', { class: 'trilho', 'aria-hidden': 'true' }));
    b.addEventListener('click', trocarTema);
    botoesTema.push(b);
    return b;
  }
  function escuro() { return document.documentElement.getAttribute('data-tema') === 'escuro'; }
  function trocarTema() {
    var novo = escuro() ? 'claro' : 'escuro';
    if (novo === 'escuro') document.documentElement.setAttribute('data-tema', 'escuro');
    else document.documentElement.removeAttribute('data-tema');
    try { localStorage.setItem('tema', novo); } catch (e) { /* sem armazenamento, vale só nesta página */ }
    botoesTema.forEach(function (b) { b.setAttribute('aria-pressed', String(novo === 'escuro')); });
  }

  // Linha de etapas das páginas internas
  var nav = document.getElementById('linha');
  if (nav) {
    var ol = el('ol', { class: 'linha', 'data-paradas': '' });
    PARADAS.forEach(function (p, i) {
      var li = el('li', { class: 'parada' });
      var a = el('a', { href: p.href });
      a.appendChild(el('span', { class: 'circ', 'aria-hidden': 'true' }, String(i + 1)));
      var rot = el('span', { class: 'rot' });
      rot.appendChild(el('span', { class: 'longo' }, p.titulo));
      rot.appendChild(el('span', { class: 'curto' }, p.curto));
      if (p.nota) rot.appendChild(el('span', { class: 'nota' }, p.nota));
      a.appendChild(rot);
      li.appendChild(a);
      ol.appendChild(li);
    });
    nav.appendChild(ol);
  }

  // Barra fixa: a linha de etapas em miniatura, para trocar de página sem voltar ao topo.
  // Aparece quando a linha grande sai da tela: no alto no computador, embaixo no celular.
  var fixa = el('div', { class: 'barra-fixa' });
  var dentro = el('div', { class: 'largura' });
  dentro.appendChild(el('a', { class: 'marca', href: 'index.html' }, SITE));
  var mini = el('nav', { class: 'mini', 'aria-label': 'Navegação rápida' });
  var miniOl = el('ol', { class: 'mini-linha', 'data-paradas': '' });
  var casa = el('li', { class: 'mini-inicio' });
  var aCasa = el('a', { href: 'index.html' });
  var circCasa = el('span', { class: 'circ', 'aria-hidden': 'true' });
  circCasa.appendChild(icone('M4 11l8-7 8 7M6.5 9.5V20h11V9.5'));
  aCasa.appendChild(circCasa);
  aCasa.appendChild(el('span', { class: 'rot' }, 'Início'));
  casa.appendChild(aCasa);
  miniOl.appendChild(casa);
  PARADAS.forEach(function (p, i) {
    var li = el('li');
    var a = el('a', { href: p.href });
    a.appendChild(el('span', { class: 'circ', 'aria-hidden': 'true' }, String(i + 1)));
    a.appendChild(el('span', { class: 'rot' }, p.curto));
    li.appendChild(a);
    miniOl.appendChild(li);
  });
  mini.appendChild(miniOl);
  dentro.appendChild(mini);
  var pdfFixa = el('a', { class: 'btn-faixa', href: SLIDES.href, download: SLIDES.baixar });
  pdfFixa.appendChild(icone('M12 4v11M7 10l5 5 5-5M5 20h14'));
  var rotPdf = el('span', {}, 'Slides');
  rotPdf.appendChild(el('span', { class: 'vh' }, ' em PDF, ' + SLIDES.tamanho));
  pdfFixa.appendChild(rotPdf);
  dentro.appendChild(pdfFixa);
  dentro.appendChild(botaoTema(false));
  fixa.appendChild(dentro);
  var pular = document.querySelector('.pular');
  document.body.insertBefore(fixa, pular ? pular.nextSibling : document.body.firstChild);

  // Mostra a barra quando a linha grande (ou o roteiro do início) já passou para cima da tela
  var marco = document.getElementById('linha') || document.querySelector('main [data-paradas]');
  if (marco && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entradas) {
      var e = entradas[0];
      fixa.classList.toggle('visivel', !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(marco);
  } else {
    fixa.classList.add('visivel');
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-paradas]'), pintar);

  // Chips das seções da página, com a seção na tela em vermelho
  function montarSecoes() {
    var caixa = document.getElementById('secoes');
    if (!caixa) return;
    var secoes = Array.prototype.filter.call(document.querySelectorAll('main section[id]'), function (s) { return s.querySelector('h2'); });
    if (!secoes.length) { caixa.hidden = true; return; }
    var lista = el('ol');
    var links = {};
    secoes.forEach(function (s) {
      var h2 = s.querySelector('h2');
      var li = el('li');
      var a = el('a', { href: '#' + s.id });
      var n = h2.getAttribute('data-n');
      if (n) a.appendChild(el('span', { class: 'n', 'aria-hidden': 'true' }, n));
      var t = el('span', { class: 't' }, h2.getAttribute('data-curto') || h2.textContent);
      var d = h2.getAttribute('data-destino');
      if (d) t.appendChild(el('span', { class: 'd' }, d));
      a.appendChild(t);
      li.appendChild(a);
      lista.appendChild(li);
      links[s.id] = { li: li, a: a };
    });
    caixa.appendChild(lista);

    // Esconde o chip quando a seção some (ex.: filtro das atividades)
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function () {
        secoes.forEach(function (s) { links[s.id].li.hidden = s.hidden; });
        pedir();
      });
      secoes.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ['hidden'] }); });
    }

    // Marca a seção que passa pela linha a 30% da altura da tela (no topo da página, nenhuma);
    // no celular, rola a fila de chips até ela
    var suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var marcada = null, pendente = false;
    function marcar() {
      pendente = false;
      var linha = Math.min(window.innerHeight * 0.3, 240), id = null;
      if (window.pageYOffset > 4) {
        secoes.forEach(function (s) { if (!s.hidden && s.getBoundingClientRect().top <= linha) id = s.id; });
      }
      if (id === marcada) return;
      if (marcada) links[marcada].a.removeAttribute('aria-current');
      marcada = id;
      if (!id) return;
      var a = links[id].a;
      a.setAttribute('aria-current', 'location');
      if (caixa.scrollWidth > caixa.clientWidth + 4) {
        var x = a.parentNode.offsetLeft - 16;
        if (caixa.scrollTo) caixa.scrollTo({ left: x, behavior: suave ? 'smooth' : 'auto' }); else caixa.scrollLeft = x;
      }
    }
    function pedir() { if (!pendente) { pendente = true; setTimeout(marcar, 60); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    marcar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarSecoes);
  else montarSecoes();
})();
