'use strict';
const CHAVE = 'dupla-salsicha-v1';
const MAX_CAES = 3;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dataBR = s => s.split('-').reverse().slice(0, 2).join('/');
const novoCao = (nome, nasc = '', rua = false) => ({ nome, nasc, rua, peso: '', obs: '', feitos: [], sessoes: {}, ultimo: '', log: [], xixi: [] });
// Completa dados e cópias de versões antigas do app.
const normalizar = e => e && Array.isArray(e.caes) ? { ativo: 0, ...e, fones: e.fones || {}, caes: e.caes.map(c => c && typeof c === 'object' ? { ...novoCao(''), ...c } : c) } : e;

function valido(e) {
  return !!e && Array.isArray(e.caes) && e.caes.length >= 2 && e.caes.length <= MAX_CAES && e.caes.every(c =>
    c && typeof c.nome === 'string' && c.nome && Array.isArray(c.feitos) && c.feitos.every(Number.isInteger) &&
    Array.isArray(c.log) && c.log.every(l => l && typeof l.d === 'string' && typeof l.t === 'string') &&
    c.sessoes && typeof c.sessoes === 'object' && Object.values(c.sessoes).every(Array.isArray) && typeof c.ultimo === 'string' &&
    typeof c.nasc === 'string' && Array.isArray(c.xixi) && c.xixi.every(x => x && Number.isFinite(x.h) && typeof x.ok === 'boolean' && ['xixi', 'coco'].includes(x.k)));
}
function carregar() {
  try { const e = normalizar(JSON.parse(localStorage.getItem(CHAVE))); if (valido(e)) return e; } catch {}
  return null;
}
let E = carregar();
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch { aviso('Não consegui salvar. O navegador está em modo privado?'); }
}
const cao = () => E.caes[E.ativo] || E.caes[0];
// Idade em meses, ou null sem data de nascimento.
const meses = c => { const t = Date.parse(c.nasc + 'T12:00'); return Number.isNaN(t) ? null : Math.max(0, (Date.now() - t) / 2629800000); };
const filhote = c => { const m = meses(c); return m !== null && m < 5; };
const idoso = c => meses(c) >= 96;
const idade = c => { const m = meses(c); if (m === null) return ''; if (m < 4) return `${Math.floor(m * 30.4375)} dias`; const a = Math.floor(m / 12), r = Math.floor(m % 12), p = (n, s, l) => n ? `${n} ${n > 1 ? l : s}` : ''; return [p(a, 'ano', 'anos'), p(r, 'mês', 'meses')].filter(Boolean).join(' e '); };
const intervalo = c => { const m = meses(c); return m === null || m >= 12 ? 240 : m < 3 ? 60 : m < 4 ? 90 : m < 6 ? 120 : 180; };
const duracao = min => min < 60 || min % 60 ? `${min} min` : `${min / 60} h`;
const hora = h => new Date(h).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const inicioDia = (atras = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - atras); return d.getTime(); };
const diaAtual = c => { for (let i = 1; i <= DIAS.length; i++) if (!c.feitos.includes(i)) return i; return null; };

let tAviso, relogio;
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), 2800); }

const troca = () => `<div class="troca" role="group" aria-label="Escolher cachorro">${E.caes.map((c, i) => `<button data-a="ativo" data-v="${i}" class="c${i}" aria-pressed="${i === E.ativo}">${esc(c.nome)}</button>`).join('')}</div>`;
const barra = n => `<div class="barra" role="img" aria-label="${n} de 21 dias concluídos"><i style="width:${n / 21 * 100}%"></i></div>`;
const lista = itens => `<ul>${itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
const cartoes = g => `<div class="lista">${LICOES.filter(l => l.g === g).map(l => `<a href="#/licao/${l.id}"><b>${esc(l.t)}</b><span>${esc(l.r)}</span></a>`).join('')}</div>`;

const TELAS = {
  inicio() {
    return `<h1>Treino de hoje</h1><p class="sub">Um de cada vez, em sessões curtas.</p>
    <a class="dica" href="#/xixi"><b>Xixi no lugar certo</b><br>${E.caes.map(c => { const u = c.xixi[0]; return `${esc(c.nome)}: ${u ? `última às ${hora(u.h)}${u.h < inicioDia() ? ', outro dia' : ''}` : 'nada anotado'}`; }).join('<br>')}</a>
    ${E.caes.map((c, i) => {
      const n = diaAtual(c), d = n && DIAS[n - 1], fez = c.ultimo === hoje();
      return `<section class="cao c${i}"><div class="linha"><h2>${esc(c.nome)}</h2><span>${c.feitos.length}/21</span></div>${barra(c.feitos.length)}
      ${!n ? '<p><b>Plano concluído!</b> Mantenha 5 minutos, 3 vezes por semana.</p>' : `<p class="etq">${fez ? 'Hoje já treinou. Próximo:' : `Dia ${n}`}</p><h3>${fez ? `Dia ${n}: ` : ''}${esc(d.t)}</h3><p>${esc(d.o)}</p>
      <button class="btn" data-a="abrirDia" data-v="${i}" data-d="${n}">${fez ? 'Ver o próximo dia' : 'Começar'}</button>`}</section>`;
    }).join('')}
    <a class="dica" href="#/licao/mel-motivo"><b>A Mel se irrita com os filhotes?</b> Veja os treinos de convivência.</a>
    <a class="dica" href="#/licao/dupla"><b>Mais de um cão em casa?</b> Veja como organizar o treino.</a>`;
  },
  xixi() {
    const c = cao(), u = c.xixi[0], hj = c.xixi.filter(x => x.h >= inicioDia()), bons = hj.filter(x => x.ok).length;
    const prox = u && u.h + intervalo(c) * 60000, sem = Array.from({ length: 7 }, (_, i) => 6 - i).map(n => { const l = c.xixi.filter(x => x.h >= inicioDia(n) && x.h < inicioDia(n - 1)); return { d: new Date(inicioDia(n)).toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3), t: l.length, b: l.filter(x => x.ok).length }; });
    const b = (k, ok, t) => `<button class="btn ${ok ? '' : 'leve'}" data-a="xixi" data-k="${k}" data-ok="${ok ? 1 : 0}">${t}</button>`;
    return `<h1>Xixi no lugar certo</h1>${troca()}
    <section class="meta"><h2>${!u ? 'Leve ao banheiro agora' : prox <= Date.now() ? 'Hora de levar ao banheiro' : `Próxima ida: até ${hora(prox)}`}</h2><p>${esc(c.nome)}${idade(c) ? `, ${idade(c)}` : ''}: a cada ${duracao(intervalo(c))} acordado, e sempre depois de dormir, comer e brincar.</p>
    <div class="par">${b('xixi', 1, 'Xixi certo')}${b('coco', 1, 'Cocô certo')}${b('xixi', 0, 'Xixi fora')}${b('coco', 0, 'Cocô fora')}</div></section>
    <section><h2>Hoje: ${bons} de ${hj.length} no lugar certo</h2>${hj.length ? `<ul class="log">${hj.slice(0, 12).map(x => `<li><b>${hora(x.h)}</b> ${x.k === 'coco' ? 'Cocô' : 'Xixi'} ${x.ok ? 'no lugar certo' : 'fora do lugar'}</li>`).join('')}</ul><button class="btn leve" data-a="xixiDesfazer">Apagar o último</button>` : '<p>Anote cada vez. O horário mostra o ritmo dele.</p>'}
    <h2>Últimos 7 dias</h2><div class="semana">${sem.map(s => `<div><b>${s.t ? `${s.b}/${s.t}` : '–'}</b><span>${s.d}</span></div>`).join('')}</div></section>
    <h2>Palavras que você vai usar</h2><section>${lista(XIXI.vozes)}</section>
    ${(filhote(c) ? XIXI.filhote : XIXI.adulto).map(s => `<section><h2>${esc(s[0])}</h2>${lista(s[1])}</section>`).join('')}
    ${(idoso(c) ? [...XIXI.idoso, ...XIXI.todos] : XIXI.todos).map(s => `<section><h2>${esc(s[0])}</h2>${lista(s[1])}</section>`).join('')}`;
  },
  plano() {
    const c = cao(), a = diaAtual(c);
    return `<h1>Plano de 21 dias</h1>${troca()}<p class="sub">Não atingiu a meta do dia? Repita amanhã. Isso faz parte.</p>
    ${SEMANAS.map(s => `<section><h2>Semana ${s.n}: ${s.t}</h2><p>${s.d}</p><div class="dias">${DIAS.slice((s.n - 1) * 7, s.n * 7).map((d, i) => {
      const n = (s.n - 1) * 7 + i + 1, ok = c.feitos.includes(n);
      return `<a href="#/dia/${n}" class="${ok ? 'ok' : ''} ${n === a ? 'atual' : ''}"><b>${ok ? '✓' : n}</b><span>${esc(d.t)}${d.r ? ' <small>revisão</small>' : ''}${n === a ? ' <small>agora</small>' : ''}</span></a>`;
    }).join('')}</div></section>`).join('')}`;
  },
  dia(v) {
    const n = +v, d = DIAS[n - 1]; if (!d) return TELAS.plano();
    const c = cao(), m = c.sessoes[n] || [], ok = c.feitos.includes(n), casa = !c.rua && EM_CASA[n], min = x => filhote(c) ? Math.min(x, 2) : idoso(c) ? Math.min(x, 3) : x;
    return `<a class="volta" href="#/plano">← Plano</a>${troca()}<p class="etq">Dia ${n}</p><h1>${esc(d.t)}</h1><p class="sub">${esc(d.o)}</p>
    ${filhote(c) ? `<section class="nota"><b>${esc(c.nome)} é filhote.</b> Faça só 1 ou 2 minutos por vez e pare antes de cansar. Leve ao banheiro antes de começar.</section>` : ''}
    ${idoso(c) ? `<section class="nota"><b>${esc(c.nome)} já tem idade.</b> Sessões curtas, em piso macio. Se não quiser sentar, deitar ou andar, não insista: pode ser dor. Passeios mais curtos, no ritmo do faro.</section>` : ''}
    ${n >= 19 && E.caes.some(idoso) ? '<section class="nota"><b>Antes de juntar os cães:</b> só aproxime o mais velho dos filhotes se ele ficar relaxado. <a href="#/licao/mel-perto">Ver o treino</a>.</section>' : ''}
    ${casa ? `<section class="nota"><b>Sem rua por enquanto.</b> ${esc(casa)}</section>` : ''}
    ${d.s.map((s, i) => `<section class="sessao ${m[i] ? 'ok' : ''}"><h2>${esc(s[0])}</h2><ol>${s[2].map(p => `<li>${esc(p)}</li>`).join('')}</ol>
      <div class="acoes"><button class="btn leve" data-a="tempo" data-v="${min(s[1])}">Iniciar ${min(s[1])} min</button>
      <button class="btn leve" data-a="sessao" data-v="${i}" data-d="${n}" aria-pressed="${!!m[i]}">${m[i] ? '✓ Feita' : 'Marcar feita'}</button></div></section>`).join('')}
    <section><h2>Gastar energia</h2><p>${esc(casa && /passeio|guia longa/i.test(d.e) ? 'Jogo de faro em casa: esconda 5 petiscos em um cômodo.' : d.e)}</p></section>
    <section class="meta"><h2>${esc(c.nome)} conseguiu?</h2><p>${esc(d.c)}</p>
    ${ok ? `<p><b>✓ Dia concluído.</b></p><button class="btn leve" data-a="desfazer" data-d="${n}">Desmarcar este dia</button>`
      : `<div class="acoes"><button class="btn" data-a="concluir" data-d="${n}">Sim, concluir</button><button class="btn leve" data-a="repetir" data-d="${n}">Ainda não, repetir</button></div>`}</section>`;
  },
  guia() { return `<h1>Guia</h1><p class="sub">“Boa!” marca o acerto. “Pronto!” avisa que acabou.</p><h2>Convivência com a Mel</h2>${cartoes('convivencia')}<h2>Mordidas</h2>${cartoes('mordida')}<h2>Comandos</h2>${cartoes('comando')}<h2>Problemas</h2>${cartoes('problema')}<h2>Cuidados</h2>${cartoes('cuidado')}`; },
  licao(id) {
    const l = LICOES.find(x => x.id === id); if (!l) return TELAS.guia();
    return `<a class="volta" href="#/guia">← Guia</a><h1>${esc(l.t)}</h1><p class="sub">${esc(l.r)}</p>${l.b.map(b => `<section><h2>${esc(b[0])}</h2>${lista(b[1])}</section>`).join('')}`;
  },
  sos() {
    const f = (k, r) => { const v = E.fones[k] || ''; return `<div class="fone"><label for="f-${k}">${r}</label><input id="f-${k}" data-fone="${k}" type="tel" inputmode="tel" placeholder="Telefone" value="${esc(v)}"><a class="btn" data-liga="${k}" href="tel:${esc(v.replace(/[^\d+]/g, ''))}" ${v ? '' : 'hidden'}>Ligar</a></div>`; };
    return `<h1>SOS</h1><p class="sub">Na dúvida, ligue. Esta lista não substitui o veterinário.</p>${f('vet', 'Veterinário')}${f('urg', 'Emergência 24 h')}
    ${SOS.map(s => `<section class="sos ${s.n}"><h2>${s.t}</h2>${lista(s.i)}</section>`).join('')}
    <section><h2>Suspeita de coluna: no caminho</h2>${lista(SOS_COLUNA)}</section>`;
  },
  caes() {
    const c = cao();
    return `<h1>Meus cães</h1>${troca()}
    <form id="perfil"><label>Nome<input name="nome" required maxlength="20" value="${esc(c.nome)}"></label><label>Nascimento${idade(c) ? ` (${idade(c)})` : ''}<input name="nasc" type="date" max="${hoje()}" value="${esc(c.nasc)}"></label><label class="chk"><input type="checkbox" name="rua" ${c.rua ? 'checked' : ''}> Veterinário já liberou a rua</label><label>Peso (kg)<input name="peso" inputmode="decimal" maxlength="6" value="${esc(c.peso)}"></label><label>Observações<textarea name="obs" rows="3" maxlength="600" placeholder="Petisco favorito, medos, remédios">${esc(c.obs)}</textarea></label><button class="btn">Salvar</button></form>
    ${E.caes.length < MAX_CAES ? `<h2>Adicionar cachorro</h2><form id="novo"><label>Nome<input name="nome" required maxlength="20" value="Mel"></label><label>Nascimento<input name="nasc" type="date" max="${hoje()}" value="2015-09-18"></label><label class="chk"><input type="checkbox" name="rua"> Veterinário já liberou a rua</label><button class="btn leve">Adicionar</button></form>` : ''}
    <h2>Anotar treino</h2><form id="nota"><label>Como foi?<input name="t" required maxlength="200"></label><button class="btn leve">Adicionar</button></form>
    <h2>Histórico</h2>${c.log.length ? `<ul class="log">${c.log.slice(0, 40).map(l => `<li><b>${esc(dataBR(l.d))}</b> ${esc(l.t)}</li>`).join('')}</ul>` : '<p>Os treinos concluídos aparecem aqui.</p>'}
    <h2>Cópia de segurança</h2><p>Os dados ficam só neste aparelho. Guarde uma cópia de vez em quando.</p>
    <div class="acoes"><button class="btn leve" data-a="exportar">Baixar cópia</button><label class="btn leve arq">Restaurar<input type="file" id="arquivo" accept=".json,application/json"></label></div>`;
  },
};

function boasVindas() {
  $('#menu').hidden = $('#topo').hidden = true;
  $('#tela').innerHTML = `<div class="bv"><img src="icone.svg" alt="" width="112" height="112"><h1>Quem vai treinar?</h1><p class="sub">Cada um terá o próprio plano e progresso.</p>
  <form id="inicio">${[['a', 'Primeiro', 'Snoopy', '2025-06-22'], ['b', 'Segundo', 'Zoe', '2026-10-13'], ['c', 'Terceiro', 'Mel', '2015-09-18']].map(([k, r, n, d]) => `<label>${r} cachorro<input name="${k}" ${k === 'c' ? '' : 'required'} maxlength="20" autocomplete="off" value="${n}"></label><label>Nascimento aproximado<input name="${k}n" type="date" max="${hoje()}" value="${d}"></label><label class="chk"><input type="checkbox" name="${k}r"> Veterinário já liberou a rua</label>`).join('')}<button class="btn">Começar</button></form>
  <label class="btn leve arq">Já tenho uma cópia<input type="file" id="arquivo" accept=".json,application/json"></label></div>`;
}
function render(topo) {
  if (!E) return boasVindas();
  const [, r = 'inicio', v] = location.hash.split('/');
  const nome = Object.hasOwn(TELAS, r) ? r : 'inicio';
  $('#menu').hidden = $('#topo').hidden = false;
  document.body.dataset.cao = E.ativo;
  $('#tela').innerHTML = TELAS[nome](v);
  const aba = { dia: 'plano', licao: 'guia' }[nome] || nome;
  document.querySelectorAll('#menu a').forEach(a => a.dataset.r === aba ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (topo) scrollTo(0, 0);
}
function pararTempo() { clearInterval(relogio); relogio = null; $('#tempo').hidden = true; }
function iniciarTempo(min) {
  pararTempo();
  const fim = Date.now() + min * 60000;
  const passo = () => {
    const s = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
    $('#tempo b').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (!s) { pararTempo(); navigator.vibrate?.([200, 100, 200]); aviso('Tempo! Termine com um acerto fácil.'); }
  };
  $('#tempo').hidden = false; passo(); relogio = setInterval(passo, 250);
}
const registrar = (c, t) => { c.log.unshift({ d: hoje(), t }); c.log.length = Math.min(c.log.length, 300); };

const ACOES = {
  xixi(b) { const c = cao(), ok = b.dataset.ok === '1'; c.xixi.unshift({ h: Date.now(), k: b.dataset.k, ok }); c.xixi.length = Math.min(c.xixi.length, 1000); aviso(ok ? 'Boa! Petisco agora, ainda no lugar.' : 'Sem bronca. Limpe bem e leve mais cedo na próxima.'); },
  xixiDesfazer() { cao().xixi.shift(); },
  ativo(b) { E.ativo = +b.dataset.v; pararTempo(); },
  abrirDia(b) { E.ativo = +b.dataset.v; location.hash = `#/dia/${b.dataset.d}`; },
  sessao(b) { const s = cao().sessoes[b.dataset.d] ||= []; s[+b.dataset.v] = !s[+b.dataset.v]; },
  concluir(b) { const c = cao(), n = +b.dataset.d; if (!c.feitos.includes(n)) c.feitos.push(n); c.ultimo = hoje(); registrar(c, `Dia ${n} concluído: ${DIAS[n - 1].t}`); pararTempo(); aviso(`Boa, ${c.nome}! Dia ${n} concluído.`); },
  repetir(b) { const c = cao(), n = +b.dataset.d; delete c.sessoes[n]; c.ultimo = hoje(); registrar(c, `Dia ${n} para repetir: ${DIAS[n - 1].t}`); pararTempo(); aviso('Combinado, amanhã de novo.'); },
  desfazer(b) { const c = cao(), n = +b.dataset.d; c.feitos = c.feitos.filter(x => x !== n); },
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a;
  if (a === 'tempo') return iniciarTempo(+b.dataset.v);
  if (a === 'pararTempo') return pararTempo();
  if (a === 'exportar') {
    const u = URL.createObjectURL(new Blob([JSON.stringify(E, null, 2)], { type: 'application/json' }));
    const l = Object.assign(document.createElement('a'), { href: u, download: `dupla-salsicha-${hoje()}.json` });
    l.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); return;
  }
  ACOES[a](b); salvar(); render();
});
document.addEventListener('submit', ev => {
  ev.preventDefault();
  const d = Object.fromEntries(new FormData(ev.target)), limpo = s => s.trim();
  if (ev.target.id === 'inicio') { if (!limpo(d.a) || !limpo(d.b)) return aviso('Escreva os dois primeiros nomes.'); E = { ativo: 0, fones: {}, caes: [novoCao(limpo(d.a), d.an, !!d.ar), novoCao(limpo(d.b), d.bn, !!d.br)] }; if (limpo(d.c)) E.caes.push(novoCao(limpo(d.c), d.cn, !!d.cr)); navigator.storage?.persist?.(); }
  if (ev.target.id === 'perfil') { if (!limpo(d.nome)) return aviso('Escreva o nome.'); Object.assign(cao(), { nome: limpo(d.nome), nasc: d.nasc, rua: !!d.rua, peso: d.peso, obs: d.obs }); aviso('Salvo.'); }
  if (ev.target.id === 'novo') { if (!limpo(d.nome)) return aviso('Escreva o nome.'); if (E.caes.length >= MAX_CAES) return; E.ativo = E.caes.push(novoCao(limpo(d.nome), d.nasc, !!d.rua)) - 1; aviso('Cachorro adicionado.'); }
  if (ev.target.id === 'nota') { if (!limpo(d.t)) return; registrar(cao(), limpo(d.t)); }
  salvar(); render();
});
document.addEventListener('input', ev => {
  const k = ev.target.dataset?.fone; if (!k) return;
  E.fones[k] = ev.target.value; salvar();
  const l = $(`[data-liga="${k}"]`), n = ev.target.value.replace(/[^\d+]/g, ''); l.href = `tel:${n}`; l.hidden = !n;
});
document.addEventListener('change', async ev => {
  if (ev.target.id !== 'arquivo' || !ev.target.files[0]) return;
  try {
    const n = normalizar(JSON.parse(await ev.target.files[0].text()));
    if (!valido(n)) throw 0;
    if (E && !confirm('Substituir os dados atuais pela cópia?')) return;
    E = { ...n, ativo: n.caes[n.ativo] ? n.ativo : 0, fones: Object.fromEntries(['vet', 'urg'].map(k => [k, String(n.fones?.[k] ?? '')])) };
    salvar(); render(true); aviso('Cópia restaurada.');
  } catch { aviso('Este arquivo não é uma cópia válida.'); }
});
addEventListener('hashchange', () => { pararTempo(); render(true); });
render();
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
