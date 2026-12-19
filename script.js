/* Porquinho Rosa · Landing page */
(function () {
  // Link da Play Store: troque aqui se o endereço mudar. Todos os botões de download usam este valor.
  var LINK_PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.porquinhorosa.app';
  // E-mail de contato e suporte: escreva aqui (ex.: 'nome@dominio.com'). Vazio mostra "a definir".
  var EMAIL_CONTATO = '';

  document.querySelectorAll('.js-loja').forEach(function (a) { a.href = LINK_PLAY_STORE; });
  if (EMAIL_CONTATO) {
    document.querySelectorAll('.a-definir').forEach(function (el) {
      var a = document.createElement('a');
      a.href = 'mailto:' + EMAIL_CONTATO;
      a.textContent = EMAIL_CONTATO;
      el.replaceWith(a);
    });
  }

  // Tema claro/escuro: segue o aparelho até a pessoa escolher; a escolha fica salva.
  var raiz = document.documentElement;
  var midia = window.matchMedia('(prefers-color-scheme: dark)');
  var botoes = document.querySelectorAll('#tema, #tema2');
  function temaAtual() { return raiz.getAttribute('data-theme') || (midia.matches ? 'dark' : 'light'); }
  function atualizarRotulo() {
    var escuro = temaAtual() === 'dark';
    var b = document.getElementById('tema');
    if (b) {
      b.setAttribute('aria-label', escuro ? 'Mudar para o modo claro' : 'Mudar para o modo escuro');
      b.title = escuro ? 'Modo claro' : 'Modo escuro';
    }
    var chave = document.getElementById('tema2');
    if (chave) {
      chave.setAttribute('aria-checked', escuro ? 'false' : 'true');
      chave.setAttribute('aria-label', escuro ? 'Tema escuro (toque para o claro)' : 'Tema claro (toque para o escuro)');
    }
    var cor = escuro ? '#1c0b17' : '#ffdcea';
    document.querySelectorAll('meta[name=theme-color]').forEach(function (m) { m.setAttribute('content', cor); });
  }
  function trocarTema() {
    var novo = temaAtual() === 'dark' ? 'light' : 'dark';
    raiz.setAttribute('data-theme', novo);
    try { localStorage.setItem('pr-tema', novo); } catch (e) {}
    atualizarRotulo();
  }
  botoes.forEach(function (b) { b.addEventListener('click', trocarTema); });
  if (midia.addEventListener) midia.addEventListener('change', atualizarRotulo);
  atualizarRotulo();

  // Borda do cabeçalho ao rolar; botão fixo de download (celular) só depois do topo e longe do selo final.
  var topo = document.getElementById('topo');
  var flutua = document.querySelector('.flutua');
  var final = document.querySelector('.final');
  function aoRolar() {
    if (topo) topo.classList.toggle('rolou', window.scrollY > 8);
    if (flutua) {
      var perto = false;
      if (final) { var r = final.getBoundingClientRect(); perto = r.top < window.innerHeight && r.bottom > 0; }
      flutua.classList.toggle('some', window.scrollY < 520 || perto);
    }
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
