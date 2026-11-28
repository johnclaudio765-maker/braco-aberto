import { clearFieldErrors, esc, showFieldErrors, state } from '../lib/core.js';
import { setTopbar } from './chrome.js';

/* Atendimento pelo WhatsApp: o formulário não envia nada para o servidor, ele
   só monta a mensagem e abre o wa.me com nome, e-mail e o problema relatado. */

const WHATSAPP_NUMBER = '5581973207240';

export function renderSupport() {
  document.title = 'Atendimento — Braço Aberto';

  document.getElementById('conteudo').innerHTML = `
    <div class="settings">
      <header class="settings__head">
        <p class="kicker">Suporte</p>
        <h1>Fale com o atendimento</h1>
        <p class="settings__lede">
          Conte o que está acontecendo. O formulário monta a mensagem e abre a conversa
          no WhatsApp — você só confirma o envio.
        </p>
      </header>

      <section class="settings__card">
        <form id="support-form" novalidate>
          <div class="support__row">
            <div class="field-group">
              <label for="support-name">Nome</label>
              <input class="input" id="support-name" name="nome" type="text" autocomplete="name"
                value="${esc(state.user?.name ?? '')}" required>
              <span class="field-error" data-error-for="nome"></span>
            </div>

            <div class="field-group">
              <label for="support-email">E-mail</label>
              <input class="input" id="support-email" name="email" type="email" autocomplete="email"
                value="${esc(state.user?.email ?? '')}" required>
              <span class="field-error" data-error-for="email"></span>
            </div>

            <div class="field-group">
              <label for="support-message">Mensagem do problema</label>
              <textarea class="input" id="support-message" name="mensagem" rows="6"
                placeholder="O que aconteceu? Se apareceu um erro na tela, cole a mensagem aqui." required></textarea>
              <span class="field-error" data-error-for="mensagem"></span>
            </div>
          </div>

          <div class="settings__actions">
            <button class="btn" type="submit">Enviar pelo WhatsApp</button>
            <span class="settings__hint">WhatsApp: +55 81 97320-7240</span>
          </div>
          <div id="support-status" role="status"></div>
        </form>
      </section>

      <p class="settings__note">
        O atendimento é feito pelo WhatsApp <strong>+55 81 97320-7240</strong>. Nada do que você
        escreve aqui fica guardado no site: a mensagem só existe na conversa.
      </p>
    </div>`;

  setTopbar('Atendimento');
  bindSupportForm();
}

function bindSupportForm() {
  const form = document.getElementById('support-form');
  const status = document.getElementById('support-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    status.innerHTML = '';

    const data = Object.fromEntries(new FormData(form).entries());
    const nome = String(data.nome ?? '').trim();
    const email = String(data.email ?? '').trim();
    const mensagem = String(data.mensagem ?? '').trim();

    const errors = {};
    if (nome.length < 2) errors.nome = 'Informe seu nome.';
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) errors.email = 'Informe um e-mail válido.';
    if (mensagem.length < 10) errors.mensagem = 'Descreva o problema com pelo menos 10 caracteres.';
    if (Object.keys(errors).length) return showFieldErrors(form, errors);

    const texto = [
      '*Atendimento — Braço Aberto*',
      `Nome: ${nome}`,
      `E-mail: ${email}`,
      '',
      'Problema relatado:',
      mensagem,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener');

    status.innerHTML = `
      <p class="settings__ok">
        Mensagem pronta. Se a conversa não abriu, <a href="${esc(url)}" target="_blank" rel="noopener">abra o WhatsApp por aqui</a>.
      </p>`;
  });
}
