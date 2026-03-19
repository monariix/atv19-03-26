const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirmacaoSenha = document.getElementById("confirmacaoSenha");
const idade = document.getElementById("idade");
const cpf = document.getElementById("cpf");
const msgErro = document.getElementById("msgErro");
const botao = document.getElementsByClassName("btn")[0];
const form = document.getElementById("form");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

nome.addEventListener("input", (event) => {
  const regex = /^[a-zA-ZÀ-ÿ\s]+$/;

  console.log(regex.test(event.target.value));

  if (event.target.value.length < 3) {
    console.log("O nome precisa ser maior que 3 caracteres!");
  }

  if (!regex.test(event.target.value)) {
    console.log("Nome inválido!");
  }
});

email.addEventListener("input", (event) => {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  console.log(regexEmail.test(event.target.value));

  if (!regexEmail.test(event.target.value)) {
    console.log("E-mail inválido!");
  }
});

idade.addEventListener("input", (event) => {
  let vlrIdade = event.target.value.replace(/\D/g, "");
  console.log(vlrIdade);

  if (vlrIdade < 18) {
    console.log("Você é menor de idade, não pode entrar neste site!");
  } else {
    console.log("Você é maior de idade!");
  }
});

cpf.addEventListener("input", (event) => {
  let valorCPF = event.target.value;

  valorCPF = valorCPF.replace(/\D/g, "");

  valorCPF = valorCPF.substring(0, 11);

  valorCPF = valorCPF.replace(/\D/g, "");
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

  event.target.value = valorCPF;
});

senha.addEventListener("input", (event) => {
  let senha = "";
  senha = event.target.value;

  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/;

  if (regex.test(senha)) {
    console.log("Senha válida");
  } else {
    console.log("Senha inválida. Precisa ter:");
    console.log("- mínimo de 10 caracteres");
    console.log("- 1 letra maiúscula");
    console.log("- 1 número");
    console.log("- 1 caractere especial");
  }
});

const createDisplayMsgError = (mensagem) => {
  msgErro.style.color = "red"
  msgErro.textContent = mensagem;

  setTimeout(() => {
    msgErro.textContent = "";
  }, 5000);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nomeregex = /^[a-zA-ZÀ-ÿ\s]+$/;


  if (!nomeregex.test(nome.value) || nome.value.length < 3) {
    createDisplayMsgError("Nome inválido");

    return;
  }

  console.log("2")

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email.value)) {
    createDisplayMsgError("Email inválido");

    return;
  }
  console.log("3")

  let vlrIdade = idade.value.replace(/\D/g, "");
  if (vlrIdade < 18) {
    createDisplayMsgError("Você é menor de idade!");
    return;
  }
  console.log("4")

  let msgErrorSenha = checkPassword(senha.value);
  if (msgErrorSenha) {
    createDisplayMsgError(msgErrorSenha);
    return;
  }
  console.log("5")

  if (!verificarSenhas()) {
    createDisplayMsgError("As senhas não estão iguais!");
    return;
  }
  console.log("6")

  if (!checkCpf()) {
    createDisplayMsgError("O tamanho do CPF esta inválido");
    return;
  }

  console.log("TUDO CORRETO!")
});

function checkCpf() {
  let valorCPF = cpf.value.replace(/\D/g, "");
  return valorCPF.length === 11;
}

function verificarSenhas() {
  return senha.value === confirmacaoSenha.value ? true : false;
}

function checkPassword(senha) {
  if (!/[A-Z]/.test(senha)) {
    return `A senha está inválida!`;
  }

  return null;
}
