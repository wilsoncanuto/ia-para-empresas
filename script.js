// =====================
// CONFIGURAÇÃO DE VOZ 
// =====================

let vozesDisponiveis = [];

window.speechSynthesis.onvoiceschanged = () => {
  vozesDisponiveis = speechSynthesis.getVoices();
};

function falar(texto) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(texto);

  utterance.lang = "pt-BR";
  utterance.rate = 1;
  utterance.pitch = 1;

  const vozFeminina = vozesDisponiveis.find(
    voz =>
      voz.lang.includes("pt") &&
      !voz.name.toLowerCase().includes("male")
  );

  if (vozFeminina) {
    utterance.voice = vozFeminina;
  }

  synth.speak(utterance);
}

// ========================
// RECONHECIMENTO DE VOZ
// ========================

function ouvir() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Seu navegador não suporta reconhecimento de voz.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "pt-BR";
  recognition.start();

  recognition.onresult = function (event) {
    const textoFalado = event.results[0][0].transcript.toLowerCase();
    adicionarMensagem("Você", textoFalado);
    responder(textoFalado);
  };
}

// ===========================
// INTELIGÊNCIA DE RESPOSTA
// ===========================

function responder(texto) {
  if (processarFluxo(texto)) return;

  let resposta = "";

  if (texto.includes("oi") || texto.includes("olá")) {
    resposta =
      "Olá! Seja bem-vindo à WCGR Inteligência Artificial. Como posso ajudar você hoje?";
  } 
  else if (texto.includes("serviço")) {
    resposta =
      "Oferecemos gestão de agenda inteligente, automação administrativa, atendimento com inteligência artificial e voz, além de chatbots personalizados para empresas.";
  } 
  else if (texto.includes("endereço") || texto.includes("local")) {
    resposta =
      "Nosso endereço comercial é Rua Pindamonhangaba, número 153, bairro vila prudente, São Paulo, capital.";
  } 
  else if (texto.includes("telefone") || texto.includes("contato")) {
    resposta =
      "Nosso telefone comercial é (11) 92 0 0 7-5 4 4 7";
  } 
  else if (texto.includes("pagamento") || texto.includes("pagar")) {
    resposta =
      "Aceitamos pagamentos via Pix, cartão de crédito e boleto bancário.";
  } 
  else if (texto.includes("atendente") || texto.includes("humano")) {
    resposta =
      "Certo. Vou direcionar você para um atendente humano pelo WhatsApp.";
    window.open("https://wa.me/55920075447", "_blank");
  } 
  else if (texto.includes("obrigado") || texto.includes("tchau")) {
    resposta =
      "Foi um prazer atender você. Se precisar de algo mais, estou à disposição.";
  } 
  else {
    resposta =
      "Posso ajudar com informações sobre serviços, endereço comercial, telefone de contato ou formas de pagamento.";
  }

  adicionarMensagem("Assistente", resposta);
  falar(resposta);
}

// ===================
// CHAT + HISTÓRICO
// ===================

function adicionarMensagem(autor, mensagem) {
  const chat = document.getElementById("chat-mensagens");
  chat.innerHTML += `<p><strong>${autor}:</strong> ${mensagem}</p>`;
  chat.scrollTop = chat.scrollHeight;
  salvarHistorico(autor, mensagem);
}

function salvarHistorico(autor, mensagem) {
  let historico = JSON.parse(localStorage.getItem("historicoChat")) || [];

  historico.push({
    autor: autor,
    mensagem: mensagem,
    data: new Date().toLocaleString()
  });

  localStorage.setItem("historicoChat", JSON.stringify(historico));
}

// =====================
// SAUDAÇÃO AUTOMÁTICA
// =====================

window.onload = function () {
  iniciarAtendimento();

    "Olá! Eu sou a Ana, sua assistente virtual inteligente. Como posso ajudar você hoje?";
  adicionarMensagem("Assistente", mensagemInicial);
  falar(mensagemInicial);
};

// ====================
// LOGIN (SIMULAÇÃO)
// ====================

function login() {
  const email = document.getElementById("login-email").value;
  const senha = document.getElementById("login-senha").value;

  if (email && senha) {
    document.getElementByd("login-msg").innerText =
      "Login realizado com sucesso.";
  } else {
    document.getElementById("login-msg").innerText =
      "Preencha todos os campos.";
  }
}

// =======================
// CADASTRO (SIMULAÇÃO)
// =======================

function cadastrar() {
  const email = document.getElementById("cad-email").value;
  const senha = document.getElementById("cad-senha").value;

  if (email && senha) {
    document.getElementById("cad-msg").innerText =
      "Cadastro realizado com sucesso.";
  } else {
    document.getElementById("cad-msg").innerText =
      "Preencha todos os campos.";
  }
}

// ========================
// PAGAMENTO (SIMULAÇÃO)
// ========================

function pagar(tipo) {
  alert(`Você selecionou pagamento via ${tipo}.`);
}

// =========================
// ENVIO DE TEXTO DIGITADO
// =========================

const inputChat = document.getElementById("chat-input");

inputChat.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    enviarMensagem();
  }
});

function enviarMensagem() {
  const texto = inputChat.value.trim().toLowerCase();

  if (texto === "") return;

  adicionarMensagem("Você", texto);
  responder(texto);

  inputChat.value = "";
}

// ===============================
// FLUXO DE ATENDIMENTO PROFISSIONAL
// ===============================

let nomeCliente = localStorage.getItem("nomeCliente") || null;
let etapaAtendimento =
  localStorage.getItem("etapaAtendimento") || "inicio";

function iniciarAtendimento() {
  if (!nomeCliente) {
    const msg = "Para começar, por favor me diga seu nome.";
    adicionarMensagem("Assistente", msg);
    falar(msg);
    etapaAtendimento = "aguardando_nome";
    salvarEstado();
  } else {
    mostrarMenu();
  }
}

function processarFluxo(texto) {
  if (etapaAtendimento === "aguardando_nome") {
    nomeCliente = texto;
    localStorage.setItem("nomeCliente", nomeCliente);

    const msg = `Prazer, ${nomeCliente}. Como posso ajudar você hoje?`;
    adicionarMensagem("Assistente", msg);
    falar(msg);

    mostrarMenu();
    return true;
  }

  if (etapaAtendimento === "menu") {
    if (texto.includes("1")) { responder("serviços"); return true; }
    if (texto.includes("2")) { responder("endereço"); return true; }
    if (texto.includes("3")) { responder("telefone"); return true; }
    if (texto.includes("4")) { responder("pagamento"); return true; }
    if (texto.includes("5")) { responder("atendente humano"); return true; }
  }

  return false;
}

function mostrarMenu() {
  const menu =
    "Escolha uma opção:\n" +
    "1️⃣ Serviços\n" +
    "2️⃣ Endereço comercial\n" +
    "3️⃣ Telefone comercial\n" +
    "4️⃣ Formas de pagamento\n" +
    "5️⃣ Falar com atendente humano";

  adicionarMensagem("Assistente", menu);
  falar("Escolha uma das opções do atendimento.");
  etapaAtendimento = "menu";
  salvarEstado();
}

function salvarEstado() {
  localStorage.setItem("etapaAtendimento", etapaAtendimento);
}

// =============
// MENU MOBILE
// =============

function toggleMenu() {
  document.querySelector("nav").classList.toggle("ativo");
}

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("nav").classList.remove("ativo");
  });
});



particlesJS("particles-js", {
  particles: {
    number: {
      value: 100,
      density: {
        enable: true,
        value_area: 900
      }
    },
    color: {
      value: ["#00ffff", "#00ff9c"]
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.6
    },
    size: {
      value: 2.5,
      random: true
    },
    line_linked: {
      enable: true,
      distance: 140,
      color: "#00ffff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.6,
      direction: "none",
      out_mode: "out"
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "grab"
      },
      onclick: {
        enable: true,
        mode: "push"
      }
    },
    modes: {
      grab: {
        distance: 200,
        line_linked: {
          opacity: 0.8
        }
      }
    }
  },
  retina_detect: true
});


function ajustarAlturaTela() {
  document.documentElement.style.setProperty(
    "--vh",
    window.innerHeight * 0.01 + "px"
  );
}

window.addEventListener("resize", ajustarAlturaTela);
ajustarAlturaTela();
