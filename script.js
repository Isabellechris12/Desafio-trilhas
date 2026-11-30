// ===================== Funções de validação =====================

// Telefone: DDD + número, com 10 ou 11 dígitos no total e sem letras
function validarTelefone(valor) {
  if (/[a-zA-Z]/.test(valor)) return false;
  const numeros = valor.replace(/\D/g, "");
  return numeros.length === 10 || numeros.length === 11;
}

// E-mail: algo antes do @, um domínio e uma extensão (ex.: nome@email.com)
function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

// CPF: 11 números e dígitos verificadores corretos
function validarCPF(valor) {
  const cpf = valor.replace(/\D/g, "");

  if (cpf.length !== 11) return false;

  // CPFs com todos os números iguais (111.111.111-11) passam no cálculo, mas são inválidos
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  // Primeiro dígito verificador: multiplica os 9 primeiros números por 10, 9, 8... 2
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 === 10) digito1 = 0;
  if (digito1 !== Number(cpf[9])) return false;

  // Segundo dígito verificador: multiplica os 10 primeiros números por 11, 10, 9... 2
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 === 10) digito2 = 0;
  return digito2 === Number(cpf[10]);
}

// Data de nascimento: formato DD/MM/AAAA, data que existe e não está no futuro
function validarNascimento(valor) {
  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) return "Use o formato DD/MM/AAAA";

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  // Cria a data e confere se o JavaScript não "pulou" para outro dia
  // (ex.: 31/02 viraria 03/03, então a data não existe)
  const data = new Date(ano, mes - 1, dia);
  const existe =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;
  if (!existe || ano < 1900) return "Insira uma data que exista";

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (data > hoje) return "A data de nascimento não pode ser no futuro";

  return ""; // sem erro
}

// ===================== Máscaras (formatação enquanto digita) =====================

function mascaraCPF(valor) {
  return valor
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function mascaraData(valor) {
  return valor
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");
}

function mascaraTelefone(valor) {
  const n = valor.replace(/\D/g, "").slice(0, 11);
  if (n.length <= 2) return n.length ? "(" + n : "";
  if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
}

// ===================== Mostrar / esconder erros =====================

function mostrarErro(input, mensagem) {
  const campo = input.closest(".campo");
  const spanErro = document.getElementById("erro-" + input.id);
  spanErro.textContent = mensagem;
  campo.classList.toggle("invalido", mensagem !== "");
}

// Cada campo, com a regra e a mensagem de erro
const regras = {
  telefone: (v) => (validarTelefone(v) ? "" : "Insira um número de telefone válido"),
  email: (v) => (validarEmail(v) ? "" : "Insira um e-mail válido (ex.: nome@email.com)"),
  cpf: (v) => (validarCPF(v) ? "" : "Insira um CPF válido"),
  nascimento: (v) => validarNascimento(v),
};

function validarCampo(id) {
  const input = document.getElementById(id);
  const valor = input.value.trim();
  const mensagem = valor === "" ? "Este campo é obrigatório" : regras[id](valor);
  mostrarErro(input, mensagem);
  return mensagem === "";
}

// ===================== Eventos =====================

const form = document.getElementById("form");
const sucesso = document.getElementById("sucesso");

const mascaras = {
  cpf: mascaraCPF,
  nascimento: mascaraData,
  telefone: mascaraTelefone,
};

Object.keys(regras).forEach((id) => {
  const input = document.getElementById(id);

  input.addEventListener("input", () => {
    if (mascaras[id]) input.value = mascaras[id](input.value);
    // Se já estava com erro, revalida enquanto a pessoa corrige
    if (input.closest(".campo").classList.contains("invalido")) validarCampo(id);
    sucesso.hidden = true;
  });

  // Valida quando a pessoa sai do campo
  input.addEventListener("blur", () => {
    if (input.value.trim() !== "") validarCampo(id);
  });
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede o envio enquanto confere os dados

  const resultados = Object.keys(regras).map(validarCampo);
  const tudoCerto = resultados.every(Boolean);

  if (tudoCerto) {
    sucesso.hidden = false;
  } else {
    sucesso.hidden = true;
    // Leva o foco para o primeiro campo com erro
    document.querySelector(".campo.invalido input").focus();
  }
});
