document.addEventListener('DOMContentLoaded', function () {

  /* ========================================================
     1. TOGGLE DE TEMA CLARO / ESCURO
     - Aplica/remove a classe "dark" no <body>
     ======================================================== */

  const btnTema = document.getElementById('btn-tema');
  const iconeTema = document.getElementById('icone-tema');

  /* Alterna entre claro e escuro ao clicar no botão */
  btnTema.addEventListener('click', function () {
    const estaEscuro = document.body.classList.toggle('dark');

    if (estaEscuro) {
      iconeTema.textContent = '☀️';
    } else {
      iconeTema.textContent = '🌙';
    }
  });


  /* ========================================================
     2. MENU HAMBÚRGUER (responsivo — mobile)
     - Exibe/esconde a lista de links no mobile
     - Fecha o menu ao clicar em um link de âncora
     ======================================================== */

  const btnMenu   = document.getElementById('btn-menu');
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-links a');

  /* Abre ou fecha o menu mobile */
  btnMenu.addEventListener('click', function () {
    navbar.classList.toggle('menu-aberto');
    btnMenu.classList.toggle('aberto');

    /* Acessibilidade: atualiza o atributo aria-expanded */
    const estaAberto = navbar.classList.contains('menu-aberto');
    btnMenu.setAttribute('aria-expanded', estaAberto);
  });

  /* Fecha o menu ao clicar em qualquer link de navegação */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navbar.classList.remove('menu-aberto');
      btnMenu.classList.remove('aberto');
      btnMenu.setAttribute('aria-expanded', 'false');
    });
  });


  /* ========================================================
     3. DESTAQUE DO LINK ATIVO NO MENU (IntersectionObserver)
     - Ao rolar a página, o link do menu correspondente à
       seção visível recebe a classe "ativo"
     ======================================================== */

  const secoes = document.querySelectorAll('section[id]');

  const observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          /* Remove "ativo" de todos os links */
          navLinks.forEach(function (link) {
            link.classList.remove('ativo');
          });

          /* Adiciona "ativo" ao link que corresponde à seção visível */
          const linkAtivo = document.querySelector(
            '.nav-links a[href="#' + entrada.target.id + '"]'
          );
          if (linkAtivo) {
            linkAtivo.classList.add('ativo');
          }
        }
      });
    },
    {
      /* Considera a seção visível quando ocupa 30% da tela */
      threshold: 0.3,
      /* Margem negativa para compensar a altura do nav fixo */
      rootMargin: '-64px 0px 0px 0px'
    }
  );

  /* Inicia a observação em cada seção da página */
  secoes.forEach(function (secao) {
    observador.observe(secao);
  });


  /* ========================================================
     4. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO
     - Verifica campos obrigatórios e formato do e-mail
     - Exibe mensagens de erro inline abaixo de cada campo
     - Simula o envio com um modal de confirmação
     - Limpa o formulário após o envio simulado
     ======================================================== */

  const formContato    = document.getElementById('form-contato');
  const inputNome      = document.getElementById('nome');
  const inputEmail     = document.getElementById('email');
  const inputMensagem  = document.getElementById('mensagem');
  const erroNome       = document.getElementById('erro-nome');
  const erroEmail      = document.getElementById('erro-email');
  const erroMensagem   = document.getElementById('erro-mensagem');
  const modalOverlay   = document.getElementById('modal-overlay');
  const btnFecharModal = document.getElementById('btn-fechar-modal');

  /**
   * Regex para validação básica de formato de e-mail.
   * Exemplo válido: usuario@dominio.com
   */
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Valida um único campo e exibe (ou limpa) a mensagem de erro.
   * @param {HTMLElement} campo   - Input ou textarea a validar
   * @param {HTMLElement} spanErro - Elemento onde exibir o erro
   * @param {string}      msg      - Mensagem a exibir se inválido
   * @returns {boolean} true se o campo é válido, false caso contrário
   */
  function validarCampo(campo, spanErro, msg) {
    if (campo.value.trim() === '') {
      spanErro.textContent = msg;
      campo.style.borderColor = '#dc2626'; /* borda vermelha */
      return false;
    }
    spanErro.textContent = '';
    campo.style.borderColor = ''; /* remove borda de erro */
    return true;
  }

  /**
   * Valida especificamente o campo de e-mail (formato).
   */
  function validarEmail() {
    /* Primeiro verifica se está vazio */
    if (inputEmail.value.trim() === '') {
      erroEmail.textContent = 'O e-mail é obrigatório.';
      inputEmail.style.borderColor = '#dc2626';
      return false;
    }

    /* Depois verifica o formato com regex */
    if (!regexEmail.test(inputEmail.value.trim())) {
      erroEmail.textContent = 'Informe um e-mail válido (ex: usuario@dominio.com).';
      inputEmail.style.borderColor = '#dc2626';
      return false;
    }

    erroEmail.textContent = '';
    inputEmail.style.borderColor = '';
    return true;
  }

  /* Limpa o erro ao começar a digitar em cada campo */
  inputNome.addEventListener('input', function () {
    erroNome.textContent = '';
    inputNome.style.borderColor = '';
  });

  inputEmail.addEventListener('input', function () {
    erroEmail.textContent = '';
    inputEmail.style.borderColor = '';
  });

  inputMensagem.addEventListener('input', function () {
    erroMensagem.textContent = '';
    inputMensagem.style.borderColor = '';
  });

  /* Evento de submit: valida e, se ok, simula o envio */
  formContato.addEventListener('submit', function (evento) {
    /* Impede o comportamento padrão de recarregar a página */
    evento.preventDefault();

    /* Valida todos os campos */
    const nomeValido     = validarCampo(inputNome, erroNome, 'O nome é obrigatório.');
    const emailValido    = validarEmail();
    const mensagemValida = validarCampo(inputMensagem, erroMensagem, 'A mensagem é obrigatória.');

    /* Só prossegue se todos os campos passarem na validação */
    if (nomeValido && emailValido && mensagemValida) {
      /* Simula o envio: exibe o modal de confirmação */
      modalOverlay.classList.add('visivel');

      /* Limpa todos os campos do formulário após o envio */
      formContato.reset();

      /* Remove possíveis bordas de erro residuais */
      inputNome.style.borderColor     = '';
      inputEmail.style.borderColor    = '';
      inputMensagem.style.borderColor = '';
    }
  });

  /* Fecha o modal ao clicar no botão "OK" */
  btnFecharModal.addEventListener('click', function () {
    modalOverlay.classList.remove('visivel');
  });

  /* Fecha o modal ao clicar fora da caixa (no overlay) */
  modalOverlay.addEventListener('click', function (evento) {
    if (evento.target === modalOverlay) {
      modalOverlay.classList.remove('visivel');
    }
  });

  /* Fecha o modal ao pressionar a tecla Esc */
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && modalOverlay.classList.contains('visivel')) {
      modalOverlay.classList.remove('visivel');
    }
  });

})
