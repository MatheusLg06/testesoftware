// Validação do formulário
const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let valido = true;

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  // Limpar erros
  document.getElementById("erroNome").textContent = "";
  document.getElementById("erroEmail").textContent = "";
  document.getElementById("erroSenha").textContent = "";

  // Nome
  if (nome === "") {
    document.getElementById("erroNome").textContent = "O nome é obrigatório.";
    valido = false;
  } else if (nome.length < 3) {
    document.getElementById("erroNome").textContent = "Mínimo de 3 caracteres.";
    valido = false;
  }

  // Email
  if (email === "") {
    document.getElementById("erroEmail").textContent = "O email é obrigatório.";
    valido = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("erroEmail").textContent = "Email inválido.";
    valido = false;
  }

  // Senha
  if (senha === "") {
    document.getElementById("erroSenha").textContent = "A senha é obrigatória.";
    valido = false;
  } else if (senha.length < 6) {
    document.getElementById("erroSenha").textContent = "Mínimo de 6 caracteres.";
    valido = false;
  }

  if (valido) {
    alert("Formulário enviado com sucesso!");
  }
});


// Função
function multiplicar(a, b) {
  return a * b;
}

// Testes automatizados
function testarMultiplicacao() {
  let todosPassaram = true;

  console.assert(multiplicar(2, 3) === 6, "Erro: 2 * 3 deveria ser 6");
  if (multiplicar(2, 3) !== 6) todosPassaram = false;

  console.assert(multiplicar(5, 0) === 0, "Erro: 5 * 0 deveria ser 0");
  if (multiplicar(5, 0) !== 0) todosPassaram = false;

  console.assert(multiplicar(-2, 4) === -8, "Erro: -2 * 4 deveria ser -8");
  if (multiplicar(-2, 4) !== -8) todosPassaram = false;

  if (todosPassaram) {
    console.log("✅ Todos os testes de soma passaram!");
  } else {
    console.error("❌ Alguns testes falharam.");
  }
}

// Executa ao abrir a página
testarMultiplicacao();