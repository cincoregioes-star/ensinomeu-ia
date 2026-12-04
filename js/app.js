/* EnsinoMeu IA: funções comuns a todas as páginas. */
'use strict';
(function () {
  const C = window.EMIA;
  const sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const param = (k) => new URLSearchParams(location.search).get(k);

  function whatsappLink(texto) {
    if (!C.whatsapp) return '';
    return 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(texto || 'Olá! Vim pelo site da EnsinoMeu IA.');
  }

  async function usuario() {
    const { data } = await sb.auth.getSession();
    return data.session ? data.session.user : null;
  }

  async function perfil() {
    const u = await usuario();
    if (!u) return null;
    const { data } = await sb.from('perfis').select('*').eq('id', u.id).maybeSingle();
    return data;
  }

  async function eAdmin() {
    const u = await usuario();
    if (!u) return false;
    const { data, error } = await sb.rpc('is_admin');
    return !error && data === true;
  }

  const cacheCursos = {};
  async function curso(slug) {
    if (!/^[a-z0-9-]+$/.test(slug || '')) throw new Error('Curso inválido');
    if (!cacheCursos[slug]) {
      const r = await fetch('dados/' + slug + '.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error('Curso não encontrado');
      cacheCursos[slug] = await r.json();
    }
    return cacheCursos[slug];
  }

  async function progresso(slug) {
    const u = await usuario();
    if (!u) return { licoes: new Set(), quizzes: {} };
    const [p, q] = await Promise.all([
      sb.from('progresso').select('licao').eq('user_id', u.id).eq('curso', slug),
      sb.from('quiz_resultados').select('modulo,acertos,total').eq('user_id', u.id).eq('curso', slug)
    ]);
    const quizzes = {};
    (q.data || []).forEach((r) => { quizzes[r.modulo] = r; });
    return { licoes: new Set((p.data || []).map((r) => r.licao)), quizzes };
  }

  function topo() {
    const el = $('#topo');
    if (!el) return;
    el.className = 'topo';
    el.innerHTML = `
      <div class="container">
        <a class="marca" href="index.html" aria-label="EnsinoMeu IA, página inicial">
          <img src="assets/marca/logo_simbolo.svg" alt="" width="40" height="40">
          <span>EnsinoMeu <span class="selo-ia">IA</span></span>
        </a>
        <nav class="menu" aria-label="Menu principal">
          <a href="index.html#trilhas">Trilhas</a>
          <a href="index.html#turmas">Turmas presenciais</a>
          <a href="index.html#pais">Para pais</a>
          <a href="index.html#planos">Planos</a>
          <a href="certificado.html">Validar certificado</a>
        </nav>
        <div class="acoes" id="acoes-topo">
          <a class="btn btn-sec" href="entrar.html">Entrar</a>
          <a class="btn btn-prim" href="entrar.html?modo=cadastro">Começar grátis</a>
        </div>
      </div>`;
    usuario().then(async (u) => {
      if (!u) return;
      const admin = await eAdmin();
      $('#acoes-topo').innerHTML =
        (admin ? '<a class="btn btn-sec" href="admin.html">Admin</a>' : '') +
        '<a class="btn btn-prim" href="painel.html">Meu painel</a>' +
        '<button class="btn btn-sec" type="button" id="sair">Sair</button>';
      $('#sair').addEventListener('click', async () => { await sb.auth.signOut(); location.href = 'index.html'; });
    });
  }

  function rodape() {
    const el = $('#rodape');
    if (!el) return;
    el.className = 'rodape';
    const wa = whatsappLink();
    el.innerHTML = `
      <div class="container">
        <div>
          <p class="titulo" style="font-size:20px;font-weight:800;margin:0">EnsinoMeu IA</p>
          <p style="margin:4px 0 0">Um projeto do Instituto EnsinoMeu · ${esc(C.cidade)}</p>
          <p class="pequeno" style="margin:8px 0 0">Curso livre. Não substitui a escola regular nem formação técnica regulamentada.</p>
        </div>
        <div>
          <p style="margin:0">Responsável pedagógico: Prof. Carlos Tavares</p>
          <p style="margin:0">Aulas presenciais: Victor</p>
        </div>
        <div>
          ${wa ? `<p style="margin:0"><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a></p>` : ''}
          <p style="margin:0"><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p>
          <p style="margin:0"><a href="privacidade.html">Privacidade e LGPD</a></p>
        </div>
      </div>`;
  }

  function aviso(el, texto, tipo) {
    el.className = 'aviso' + (tipo ? ' ' + tipo : '');
    el.textContent = texto;
    el.classList.remove('oculto');
  }

  function traduzErro(e) {
    const m = (e && (e.message || e.error_description)) || String(e || '');
    if (/Invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
    if (/Email not confirmed/i.test(m)) return 'Confirme seu e-mail: abra a mensagem que enviamos e clique no link.';
    if (/User already registered/i.test(m)) return 'Este e-mail já tem cadastro. Use "Entrar".';
    if (/Password should be at least/i.test(m)) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (/rate limit/i.test(m)) return 'Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.';
    return m;
  }

  window.App = { sb, C, esc, $, param, usuario, perfil, eAdmin, curso, progresso, whatsappLink, aviso, traduzErro };
  document.addEventListener('DOMContentLoaded', () => { topo(); rodape(); });
})();
