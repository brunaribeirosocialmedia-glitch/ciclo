// Ciclo · movimento (dez/2026)
// Camada só de movimento: não muda cores, textos nem dados. Inspirada em painéis em que as partes
// "conversam": a aba ativa desliza, os números contam, os cartões têm profundidade 3D, a gota de água
// voa até a Lua, o treino feito se abre num círculo e um aviso flutuante confirma o que aconteceu.
// Embrulha funções do index.html (openTab, setPain, setMood, marcarTreinoFeito, definirAgua, saveLog,
// renderChart, buildEverything).
(function () {
  // Roda mesmo com "menos animação" ligado no aparelho: a Bruna pediu o movimento. Para desligar num aparelho:
  // localStorage.setItem('ciclo_movimento', 'desligado')
  if (localStorage.getItem('ciclo_movimento') === 'desligado') return;
  const mola = 'cubic-bezier(.34,1.56,.64,1)';
  const suave = 'cubic-bezier(.2,.8,.2,1)';

  // ── Estilos do movimento ──
  const css = document.createElement('style');
  css.textContent = `
  nav { position: relative; }
  nav button { position: relative; z-index: 1; transition: color .3s; }
  nav button.active { border-bottom-color: transparent; }
  .nav-indicador { position: absolute; left: 0; bottom: 0; height: 2px; width: 10px; border-radius: 2px; background: var(--accent);
    box-shadow: 0 0 12px var(--accent); transition: transform .45s ${mola}, width .45s ${mola}; pointer-events: none; }

  .tab.entrando > * { animation: mov-subir .55s ${suave} both; }
  ${Array.from({ length: 10 }, (_, i) => `.tab.entrando > *:nth-child(${i + 1}) { animation-delay: ${i * 45}ms; }`).join('\n  ')}
  @keyframes mov-subir { from { opacity: 0; transform: translateY(14px) scale(.985); } to { opacity: 1; transform: none; } }

  .card, .phase-banner, .stat, .phase-card { transition: transform .5s ${suave}, box-shadow .5s ${suave}; position: relative; }
  .mov-3d { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0);
    box-shadow: 0 16px 34px rgba(0,0,0,.38); transition-duration: .12s; }
  .mov-3d::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background: radial-gradient(circle at var(--bx, 50%) var(--by, 50%), rgba(255,255,255,.09), transparent 55%); }
  .mov-afundar { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(.975); transition-duration: .15s; }

  .lua-bicho svg { transition: transform .5s ${suave}; transform: perspective(400px) rotateY(var(--ly, 0deg)) rotateX(var(--lx, 0deg)); }
  .lua-bicho.mov-gole { animation: mov-gole .6s ${mola}; }

  /* Lua viva: flutua (com a sombra no chão acompanhando), pisca, acena, pula, gira, ri e abraça */
  .lua-bicho { animation: lua-flutuar 3.4s ease-in-out infinite; touch-action: manipulation; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  .lua-bicho.estado-sono { animation-duration: 6s; }
  .lua-bicho:active { transform: none; }
  .lua-olhos { animation: lua-piscar 5s infinite; }
  .lua-gota { animation: lua-pingar 1.6s ease-in infinite; }
  .lua-bicho svg * { transform-box: view-box; }
  .lua-sombra { transform-origin: 60px 113px; animation: lua-sombra 3.4s ease-in-out infinite; }
  .estado-sono .lua-sombra { animation-duration: 6s; }
  @keyframes lua-sombra { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(.82); opacity: .65; } }
  .lua-olhar { transform: translate(var(--ox, 0px), var(--oy, 0px)); transition: transform .35s ${suave}; }
  .lua-corpo { transform-origin: 60px 106px; }
  .lua-aceno { opacity: 0; transform-origin: 96px 62px; }
  .lua-bicho.acenando .lua-braco-dir { opacity: 0; }
  .lua-bicho.acenando .lua-aceno { opacity: 1; animation: lua-acenar .32s ease-in-out 6 alternate; }
  @keyframes lua-acenar { from { transform: rotate(-14deg); } to { transform: rotate(20deg); } }
  .lua-bicho.acenando .lua-corpo { animation: lua-balanco 1.9s ease-in-out; }
  @keyframes lua-balanco { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(-4deg); } 70% { transform: rotate(3deg); } }
  .lua-bicho.pulando .lua-corpo { animation: lua-pulo .8s ${mola}; }
  @keyframes lua-pulo { 0% { transform: none; } 18% { transform: scale(1.12, .86); } 45% { transform: translateY(-22px) scale(.94, 1.08); }
    72% { transform: translateY(0) scale(1.1, .9); } 100% { transform: none; } }
  .lua-bicho.pulando .lua-sombra { animation: lua-sombra-pulo .8s ease-out; }
  @keyframes lua-sombra-pulo { 45% { transform: scale(.55); opacity: .35; } }
  .lua-bicho.rindo .lua-corpo { animation: lua-rir .9s ease-in-out; }
  @keyframes lua-rir { 0%, 100% { transform: rotate(0); } 15%, 45%, 75% { transform: rotate(-6deg) translateY(-2px); } 30%, 60%, 90% { transform: rotate(6deg); } }
  .lua-bicho.girando svg { animation: lua-giro 1s cubic-bezier(.5,0,.3,1); }
  @keyframes lua-giro { from { transform: perspective(400px) rotateY(0); } to { transform: perspective(400px) rotateY(360deg); } }
  .lua-bicho.girando .lua-corpo { animation: lua-pulo 1s ${mola}; }
  .lua-bicho.segurando .lua-corpo { transform: scale(1.1, .88); transition: transform .5s ${suave}; }
  .lua-bicho.abracando .lua-corpo { animation: lua-abraco 1.1s ${mola}; }
  @keyframes lua-abraco { 0% { transform: scale(1.1, .88); } 40% { transform: scale(.92, 1.1); } 70% { transform: scale(1.04, .97); } 100% { transform: none; } }
  .lua-bicho.olhando .lua-olhar { animation: lua-olhar-volta 2.2s ease-in-out; }
  @keyframes lua-olhar-volta { 0%, 100% { transform: none; } 25%, 40% { transform: translate(-4px, -1px); } 60%, 80% { transform: translate(4px, -1px); } }
  .mov-coracao { position: fixed; z-index: 4000; pointer-events: none; font-size: 18px; }
  @keyframes mov-gole { 0% { transform: scale(1); } 35% { transform: scale(1.14, .9); } 70% { transform: scale(.95, 1.06); } 100% { transform: scale(1); } }

  .btn, .btn-primary, .lua-btn, .ob-next, .ob-finish, .mood-btn, .pain-dot, .lua-copo, .goal-card, .menu-option, .food-chip {
    transition: transform .25s ${mola}, opacity .2s, background .2s, border-color .2s; }
  .btn:active, .btn-primary:active, .lua-btn:active, .ob-next:active, .ob-finish:active, .food-chip:active { transform: scale(.96); }
  .mood-btn:active, .pain-dot:active, .lua-copo:active { transform: scale(.88); }
  .mood-btn.selected, .pain-dot.selected { animation: mov-pulo .5s ${mola}; }
  @keyframes mov-pulo { 0% { transform: scale(.85); } 60% { transform: scale(1.12); } 100% { transform: scale(1.05); } }
  .mood-btn.selected { transform: scale(1.05); }

  .mov-pulsar { animation: mov-pulsar .9s ${mola}; }
  @keyframes mov-pulsar { 0% { transform: scale(1); box-shadow: 0 0 0 0 var(--accent); } 40% { transform: scale(1.12); }
    100% { transform: scale(1); box-shadow: 0 0 0 14px transparent; } }
  .pain-adapt-notice { animation: mov-subir .5s ${suave} both; }

  .mov-voo { position: fixed; z-index: 4000; pointer-events: none; font-size: 22px; line-height: 1; will-change: transform; }
  .mov-revelar { position: fixed; z-index: 50; pointer-events: none; border-radius: 12px; background: var(--accent3); }

  .mov-aviso { position: fixed; left: 50%; bottom: calc(18px + env(safe-area-inset-bottom)); z-index: 3500; display: flex; align-items: center; gap: 12px;
    width: max-content; max-width: calc(100vw - 32px); white-space: nowrap; padding: 10px 10px 10px 16px; border-radius: 99px; background: rgba(34,34,47,.92);
    -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4); border: 1px solid var(--border);
    box-shadow: 0 12px 34px rgba(0,0,0,.45); color: var(--text); font-size: 13px; font-weight: 600;
    transform: translate(-50%, 140%); opacity: 0; transition: transform .5s ${mola}, opacity .3s; }
  .mov-aviso.aberto { transform: translate(-50%, 0); opacity: 1; }
  .mov-aviso-ok { width: 20px; height: 20px; border-radius: 50%; background: var(--accent3); color: #0f0f13; display: grid; place-items: center; font-size: 12px; flex-shrink: 0; }
  .mov-aviso button { background: var(--surface2); color: var(--text); border: 1px solid var(--border); border-radius: 99px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }
  .mov-aviso:not(:has(button)) { padding-right: 16px; }

  #weight-chart.mov-desenhar { animation: mov-desenhar 1.1s ${suave} both; }
  @keyframes mov-desenhar { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
  .day { animation: mov-subir .5s ${suave} both; }
  ${Array.from({ length: 7 }, (_, i) => `.day:nth-child(${i + 1}) { animation-delay: ${i * 35}ms; }`).join('\n  ')}

  ::view-transition-old(root), ::view-transition-new(root) { animation-duration: .25s; }
  ::view-transition-group(fase) { animation-duration: .55s; animation-timing-function: ${suave}; }
  `;
  document.head.appendChild(css);

  // ── Aba ativa que desliza ──
  let indicador = null;
  function moverIndicador(animar = true) {
    const nav = document.querySelector('nav');
    const ativo = nav && nav.querySelector('button.active');
    if (!ativo) return;
    if (!indicador) { indicador = document.createElement('span'); indicador.className = 'nav-indicador'; nav.appendChild(indicador); }
    if (!animar) indicador.style.transition = 'none';
    indicador.style.width = ativo.offsetWidth - 20 + 'px';
    indicador.style.transform = `translateX(${ativo.offsetLeft + 10}px)`;
    if (!animar) { indicador.offsetWidth; indicador.style.transition = ''; }
    nav.scrollTo({ left: ativo.offsetLeft - (nav.clientWidth - ativo.offsetWidth) / 2, behavior: animar ? 'smooth' : 'auto' });
  }
  window.addEventListener('resize', () => moverIndicador(false));

  // ── Números que contam ──
  function contarNumeros(raiz) {
    raiz.querySelectorAll('.stat-value').forEach(el => {
      const no = el.firstChild;
      if (!no || no.nodeType !== 3) return;
      const original = no.textContent.trim();
      const m = original.match(/^(\d+)([.,](\d+))?$/);
      if (!m) return;
      const alvo = parseFloat(original.replace(',', '.'));
      const casas = m[3] ? m[3].length : 0;
      const sep = original.includes(',') ? ',' : '.';
      const inicio = performance.now(), dur = 900;
      function passo(t) {
        const k = Math.min(1, (t - inicio) / dur), e = 1 - Math.pow(1 - k, 4);
        no.textContent = k < 1 ? (alvo * e).toFixed(casas).replace('.', sep) : original;
        if (k < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    });
  }

  // ── Profundidade 3D: o cartão inclina para o ponteiro; no toque ele afunda ──
  const alvos3d = '.card, .phase-banner, .stat, .phase-card';
  function inclinar(el, x, y, forca) {
    const r = el.getBoundingClientRect();
    const px = (x - r.left) / r.width, py = (y - r.top) / r.height;
    el.style.setProperty('--ry', ((px - .5) * forca).toFixed(2) + 'deg');
    el.style.setProperty('--rx', ((.5 - py) * forca).toFixed(2) + 'deg');
    el.style.setProperty('--bx', (px * 100).toFixed(1) + '%');
    el.style.setProperty('--by', (py * 100).toFixed(1) + '%');
  }
  function soltar(el) { el.classList.remove('mov-3d', 'mov-afundar'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); }
  let sobre = null;
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest(alvos3d);
    if (sobre && sobre !== el) soltar(sobre);
    sobre = el;
    if (!el) return;
    const grande = el.offsetHeight > 360; // cartão comprido inclina menos
    inclinar(el, e.clientX, e.clientY, grande ? 2.5 : 7);
    el.classList.add('mov-3d');
    olharLua(e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', () => sobre && soltar(sobre));
  document.addEventListener('pointerdown', e => {
    olharLua(e.clientX, e.clientY);
    if (e.pointerType === 'mouse') return;
    const el = e.target.closest(alvos3d);
    if (!el) return;
    inclinar(el, e.clientX, e.clientY, el.offsetHeight > 360 ? 2 : 5);
    el.classList.add('mov-afundar');
    const fim = () => { soltar(el); window.removeEventListener('pointerup', fim); window.removeEventListener('pointercancel', fim); };
    window.addEventListener('pointerup', fim); window.addEventListener('pointercancel', fim);
  }, { passive: true });

  // A Lua vira o rosto para onde você toca
  function olharLua(x, y) {
    const lua = document.querySelector('.lua-bicho');
    if (!lua) return;
    const r = lua.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (x - r.left - r.width / 2) / 300));
    const dy = Math.max(-1, Math.min(1, (y - r.top - r.height / 2) / 300));
    lua.style.setProperty('--ly', (dx * 22).toFixed(1) + 'deg');
    lua.style.setProperty('--lx', (-dy * 16).toFixed(1) + 'deg');
    lua.style.setProperty('--ox', (dx * 4).toFixed(1) + 'px');
    lua.style.setProperty('--oy', (dy * 3).toFixed(1) + 'px');
    clearTimeout(olharLua.t);
    olharLua.t = setTimeout(() => { ['--ly', '--lx', '--ox', '--oy'].forEach(v => lua.style.removeProperty(v)); }, 2200);
    luaQuieta = Date.now();
  }

  // ── Algo voa de um lugar até outro (a gota até a Lua, o humor até a Lua) ──
  function voar(de, ate, conteudo, aoChegar) {
    if (!de || !ate) return aoChegar && aoChegar();
    const a = de.getBoundingClientRect(), b = ate.getBoundingClientRect();
    if (!a.width || !b.width) return aoChegar && aoChegar();
    const el = document.createElement('div');
    el.className = 'mov-voo'; el.textContent = conteudo;
    el.style.left = a.left + a.width / 2 - 11 + 'px'; el.style.top = a.top + a.height / 2 - 11 + 'px';
    document.body.appendChild(el);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const subida = Math.min(-60, dy / 2 - 70);
    el.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .5}px, ${subida}px) scale(1.35)`, opacity: 1, offset: .5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.4)`, opacity: .2 }
    ], { duration: 720, easing: 'cubic-bezier(.45,0,.35,1)' }).onfinish = () => { el.remove(); aoChegar && aoChegar(); };
  }
  function luaGole() {
    const lua = document.querySelector('.lua-bicho');
    if (!lua) return;
    lua.classList.remove('mov-gole'); lua.offsetWidth; lua.classList.add('mov-gole');
  }

  // ── Aviso flutuante ──
  let aviso = null, avisoTimer = null;
  function avisar(texto, acao, aoClicar) {
    if (!aviso) { aviso = document.createElement('div'); aviso.className = 'mov-aviso'; aviso.setAttribute('role', 'status'); document.body.appendChild(aviso); }
    aviso.innerHTML = '<span class="mov-aviso-ok">✓</span><span></span>';
    aviso.lastChild.textContent = texto;
    if (acao) {
      const b = document.createElement('button'); b.textContent = acao;
      b.onclick = () => { fechar(); aoClicar(); };
      aviso.appendChild(b);
    }
    function fechar() { aviso.classList.remove('aberto'); }
    requestAnimationFrame(() => aviso.classList.add('aberto'));
    clearTimeout(avisoTimer); avisoTimer = setTimeout(fechar, acao ? 4500 : 2600);
  }
  window.cicloAvisar = avisar;

  function pulsar(el) { if (!el) return; el.classList.remove('mov-pulsar'); el.offsetWidth; el.classList.add('mov-pulsar'); }

  // ── Embrulhos das funções do app ──
  function embrulhar(nome, fn) {
    const original = window[nome];
    if (typeof original !== 'function') return;
    window[nome] = function () { return fn.call(this, original, arguments); };
  }

  // Troca de aba: a faixa da fase "viaja" entre Início e Ciclo, a barrinha desliza, o conteúdo entra em cascata
  embrulhar('openTab', function (original, args) {
    const [name] = args;
    const antes = document.querySelector('.tab.active');
    const rodar = () => {
      original.apply(this, args);
      const aba = document.getElementById('tab-' + name);
      if (aba && aba !== antes) {
        aba.classList.remove('entrando'); aba.offsetWidth; aba.classList.add('entrando');
        clearTimeout(aba._t); aba._t = setTimeout(() => aba.classList.remove('entrando'), 1100);
        contarNumeros(aba);
      }
      document.querySelectorAll('.phase-banner').forEach(b => b.style.viewTransitionName = '');
      const banner = aba && aba.querySelector('.phase-banner');
      if (banner) banner.style.viewTransitionName = 'fase';
      moverIndicador();
      if (name === 'dashboard' && aba !== antes) setTimeout(() => luaFazer('acenando'), 350);
    };
    if (document.startViewTransition && antes && antes.id !== 'tab-' + name) {
      const velho = antes.querySelector('.phase-banner');
      if (velho) velho.style.viewTransitionName = 'fase';
      document.startViewTransition(rodar);
    } else rodar();
  });

  // Dor e humor: o escolhido pula, voa até a Lua, o aviso de adaptação entra e um aviso confirma
  embrulhar('setPain', function (original, args) {
    const r = original.apply(this, args);
    const nivel = args[0];
    pulsar(document.querySelector('#header-phase-badge'));
    avisar(nivel >= 3 ? 'Treino ajustado para a dor de hoje' : 'Dor registrada');
    return r;
  });
  embrulhar('setMood', function (original, args) {
    const r = original.apply(this, args);
    const escolhido = document.querySelector('.mood-btn.selected');
    const emoji = escolhido && escolhido.querySelector('.mood-emoji');
    voar(escolhido, document.querySelector('.lua-bicho'), emoji ? emoji.textContent : '💜', luaGole);
    avisar('Humor registrado · treino atualizado');
    return r;
  });

  // Água: a gota sai do copo e voa até a Lua, que dá um gole
  embrulhar('definirAgua', function (original, args) {
    const p = getCurrentProfile();
    const antes = (dadosLua(p).agua || {})[dataLocal()] || 0;
    const copo = document.querySelectorAll('.lua-copo')[Math.max(0, args[0] - 1)];
    const origem = copo ? copo.getBoundingClientRect() : null;
    const r = original.apply(this, args);
    if (args[0] > antes && origem) {
      const fantasma = { getBoundingClientRect: () => origem };
      voar(fantasma, document.querySelector('.lua-bicho'), '💧', luaGole);
    }
    return r;
  });

  // Treino feito: um círculo se abre do botão, o dia da semana pula e o aviso oferece desfazer
  embrulhar('marcarTreinoFeito', function (original, args) {
    const botao = document.querySelector('.feito-box .btn');
    const card = botao && botao.closest('.card');
    const rb = botao && botao.getBoundingClientRect(), rc = card && card.getBoundingClientRect();
    const r = original.apply(this, args);
    if (rb && rc) {
      const v = document.createElement('div');
      v.className = 'mov-revelar';
      Object.assign(v.style, { left: rc.left + 'px', top: rc.top + 'px', width: rc.width + 'px', height: rc.height + 'px' });
      document.body.appendChild(v);
      const cx = rb.left + rb.width / 2 - rc.left, cy = rb.top + rb.height / 2 - rc.top;
      const raio = Math.hypot(Math.max(cx, rc.width - cx), Math.max(cy, rc.height - cy));
      v.animate([
        { clipPath: `circle(0px at ${cx}px ${cy}px)`, opacity: .35 },
        { clipPath: `circle(${raio}px at ${cx}px ${cy}px)`, opacity: .22, offset: .6 },
        { clipPath: `circle(${raio}px at ${cx}px ${cy}px)`, opacity: 0 }
      ], { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => v.remove();
    }
    pulsar(document.querySelector('#week-grid .day.active'));
    if (typeof desfazerTreinoFeito === 'function') avisar('Treino marcado como feito', 'Desfazer', () => desfazerTreinoFeito());
    return r;
  });

  // Peso salvo: o gráfico se redesenha da esquerda para a direita
  embrulhar('saveLog', function (original, args) {
    const qtd = (getCurrentProfile().logs || []).length;
    const r = original.apply(this, args);
    if ((getCurrentProfile().logs || []).length > qtd) avisar('Peso registrado');
    return r;
  });
  embrulhar('renderChart', function (original, args) {
    const r = original.apply(this, args);
    const c = document.getElementById('weight-chart');
    if (c && c.offsetParent) { c.classList.remove('mov-desenhar'); c.offsetWidth; c.classList.add('mov-desenhar'); }
    return r;
  });

  // ── Lua viva ──
  const LUA_ACOES = { acenando: 2000, pulando: 850, rindo: 950, girando: 1050, abracando: 1150, olhando: 2300 };
  let luaQuieta = Date.now();
  function luaFazer(acao) {
    const lua = document.querySelector('.lua-bicho');
    if (!lua) return;
    Object.keys(LUA_ACOES).forEach(a => lua.classList.remove(a));
    lua.offsetWidth;
    lua.classList.add(acao);
    clearTimeout(lua._acao);
    lua._acao = setTimeout(() => lua.classList.remove(acao), LUA_ACOES[acao]);
    luaQuieta = Date.now();
  }
  window.luaFazer = luaFazer;

  function coracoes(lua) {
    const r = lua.getBoundingClientRect();
    ['💜', '💗', '💜', '✨'].forEach((c, i) => {
      const el = document.createElement('div');
      el.className = 'mov-coracao'; el.textContent = c;
      el.style.left = r.left + r.width * (.25 + i * .17) + 'px'; el.style.top = r.top + r.height * .3 + 'px';
      document.body.appendChild(el);
      const lado = (i % 2 ? 1 : -1) * (8 + i * 4);
      el.animate([
        { transform: 'translate(0,0) scale(.4)', opacity: 0 },
        { transform: `translate(${lado * .5}px,-24px) scale(1.1)`, opacity: 1, offset: .25 },
        { transform: `translate(${lado}px,-70px) scale(.8)`, opacity: 0 }
      ], { duration: 1300 + i * 120, delay: i * 110, easing: 'ease-out', fill: 'backwards' }).onfinish = () => el.remove();
    });
  }

  // Toque: carinho (fala da Lua) + um gesto; dois toques: gira; segurar: abraço
  let ultimoToque = 0, segurar = null, abracou = false;
  embrulhar('carinhoNaLua', function (original, args) {
    if (abracou) { abracou = false; return; } // o toque que terminou o abraço não conta como carinho
    const agora = Date.now();
    const duplo = agora - ultimoToque < 380;
    ultimoToque = agora;
    if (duplo) return luaFazer('girando');
    const r = original.apply(this, args);
    luaFazer(['acenando', 'pulando', 'rindo'][Math.floor(Math.random() * 3)]);
    return r;
  });
  document.addEventListener('pointerdown', e => {
    const lua = e.target.closest('.lua-bicho');
    if (!lua) return;
    lua.classList.add('segurando');
    clearTimeout(segurar);
    segurar = setTimeout(() => {
      abracou = true; setTimeout(() => { abracou = false; }, 700);
      if (typeof luaReagir === 'function') luaReagir('feliz', 'Que abraço gostoso! Também gosto de você.');
      const nova = document.querySelector('.lua-bicho');
      if (nova) { luaFazer('abracando'); coracoes(nova); }
      if (navigator.vibrate) navigator.vibrate(20);
    }, 550);
  });
  const largar = () => { clearTimeout(segurar); document.querySelectorAll('.lua-bicho.segurando').forEach(l => l.classList.remove('segurando')); };
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, largar, true));
  document.addEventListener('contextmenu', e => { if (e.target.closest('.lua-bicho')) e.preventDefault(); });

  // Parada um tempo, ela faz alguma coisinha sozinha
  setInterval(() => {
    if (document.hidden || Date.now() - luaQuieta < 22000) return;
    const lua = document.querySelector('.lua-bicho');
    if (!lua || !lua.offsetParent || lua.classList.contains('estado-sono')) return;
    const r = lua.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    luaFazer(['olhando', 'acenando', 'pulando', 'olhando'][Math.floor(Math.random() * 4)]);
  }, 6000);

  // Tchauzinho ao abrir o app
  let jaAcenou = false;
  function acenarAoAbrir() {
    if (jaAcenou) return;
    const lua = document.querySelector('.lua-bicho');
    if (!lua || !lua.offsetParent) return;
    jaAcenou = true;
    setTimeout(() => luaFazer('acenando'), 450);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { jaAcenou = false; setTimeout(acenarAoAbrir, 300); } });

  // Ao abrir o app: a barrinha aparece no lugar e os números da primeira aba contam
  embrulhar('buildEverything', function (original, args) {
    const r = original.apply(this, args);
    requestAnimationFrame(() => {
      acenarAoAbrir();
      moverIndicador(false);
      const aba = document.querySelector('.tab.active');
      if (aba) { contarNumeros(aba); aba.classList.add('entrando'); setTimeout(() => aba.classList.remove('entrando'), 1100); }
    });
    return r;
  });
})();
