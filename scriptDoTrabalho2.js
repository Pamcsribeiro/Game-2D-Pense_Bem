// Variáveis do jogo
let jogoLigado = false;
let livroSelecionado = null;
let perguntaAtual = 1;
let tentativas = 1;
let maxTentativas = 3;
let pontos = 0;
let gabarito = {
  "081": ["D", "A", "A", "D", "C", "B", "B", "C", "D", "D", "B", "A", "A", "D", "D", "B", "A", "B", "D", "A", "C", "A", "C", "C", "B", "D", "A", "D", "A", "B"],
  "082": ["D", "A", "C", "A", "C", "C", "B", "D", "D", "D", "C", "D", "A", "B", "A", "D", "A", "C", "A", "A", "B", "C", "A", "A", "B", "A", "D", "B", "B", "B"],
  "083": ["C", "D", "C", "D", "D", "D", "A", "C", "A", "A", "B", "C", "A", "A", "B", "B", "B", "D", "D", "C", "C", "B", "A", "D", "B", "A", "D", "B", "B", "D"],
  "084": ["C", "C", "C", "B", "A", "D", "B", "A", "D", "B", "B", "D", "C", "A", "A", "A", "B", "D", "A", "B", "C", "B", "D", "D", "C", "C", "D", "D", "A", "A"],
  "085": ["C", "D", "B", "B", "D", "D", "B", "B", "D", "A", "B", "D", "A", "B", "C", "A", "B", "D", "D", "D", "C", "D", "C", "B", "B", "B", "A", "C", "A", "D"]
};

// Bloqueia números, Enter e Delete do teclado físico
document.querySelector("#texto").addEventListener("keydown", function(event) {
  let key = event.key;
  if (!isNaN(key) || key === "Enter" || key === "Delete" || key === "Backspace") {
    event.preventDefault();
  }
});

// Função para iniciar o jogo
function ligarJogo() {
  jogoLigado = true;
  livroSelecionado = null;
  perguntaAtual = 1;
  tentativas = 1;
  pontos = 0;
  document.querySelector("#texto").value = ""; 
  document.body.style.backgroundColor = "#b9c5c6";
  alert("Jogo iniciado! Aperte livro para começar!");
}

// Função para apagar numeração do livro
function apagarDigitado() {
  if (!jogoLigado) {
    alert("Ligue o jogo primeiro!");
    return;
  }
  
  document.querySelector("#texto").value = "";
}

// Função para digitar o livro
function digitarLivro() {
  let livroBotao = document.querySelector(".livro");

  livroBotao.style.backgroundColor = "#d1e7ff";
  setTimeout(() => {
    livroBotao.style.backgroundColor = "white";
  }, 200);

  document.querySelector("#texto").focus();

  if (!jogoLigado) {
    alert("Ligue o jogo primeiro!");
    return;
  }
  else {
    alert("Digite o número do livro desejado.");
  }
}

// Função para selecionar os números no teclado
function selecionarNumero(numero) {
  if (!jogoLigado) {
    alert("Ligue o jogo primeiro!");
    return;
  }
  else if (jogoLigado && livroSelecionado === null) {
    let inputTexto = document.querySelector("#texto");
    if (inputTexto.value.length < 3) {
      inputTexto.value += numero;
    }
  }
}

// Função para confirmar o livro e iniciar as perguntas
function confirmarJogo() {
  let inputTexto = document.querySelector("#texto").value;

  if (!jogoLigado) {
    alert("Ligue o jogo primeiro!");
    return;
  }

  if (livroSelecionado === null) {
    if (gabarito.hasOwnProperty(inputTexto)) {
      livroSelecionado = inputTexto; 
      perguntaAtual = 1;
      alert(`Livro ${livroSelecionado} selecionado!`);
      atualizarPergunta();
    } 
    else {
      alert("Código de livro inválido! Digite um número entre 081 e 085.");
    }
  }
}

// Função para verificar a resposta escolhida
function verificarResposta(letra) {
  if (!jogoLigado) {
    alert("Ligue o jogo primeiro!");
    return;
  }

  if (livroSelecionado === null) {
    alert("Selecione um livro primeiro!");
    return;
  }

  let indicePergunta = perguntaAtual - 1;
  let respostaCorreta = gabarito[livroSelecionado][indicePergunta];

  if (letra === respostaCorreta) {
    let pontosGanhos = tentativas === 1 ? 3 : tentativas === 2 ? 2 : 1;
    pontos += pontosGanhos;
    alert(`Resposta correta! Você ganhou ${pontosGanhos} pontos.`);
    proximaPergunta();
  } 
  else {
    alert(`Resposta errada! Tentativa ${tentativas} de ${maxTentativas}.`);
    tentativas++;

    if (tentativas > maxTentativas) {
      alert(`GAME OVER! Número máximo de tentativas atingido. Você fez ${pontos} pontos.`);
      resetarJogo();
    }
  }
  atualizarTentativas();
}

function proximaPergunta() {
  if (perguntaAtual < 30) {
    perguntaAtual++;
    tentativas = 1;
    atualizarPergunta();
  } 
  else {
    alert(`Parabéns! Você fez ${pontos} pontos.`);
    resetarJogo();
  }
}

// Função para atualizar a tela com a pergunta atual
function atualizarPergunta() {
  document.querySelector(".tentativas").textContent = `Pergunta ${perguntaAtual} | Tentativa ${tentativas} | Pontos: ${pontos}`;
}

// Função para resetar o jogo
function resetarJogo() {
  livroSelecionado = null;
  tentativas = 1;
  perguntaAtual = 1;
  pontos = 0;
  document.querySelector("#texto").value = "";
  document.querySelector(".tentativas").textContent = "Pergunta | Tentativa | Pontos: ";
}

// Animação ao clicar nos botões coloridos
function verificarRespostaAnimada(letra) {
  let botao = document.querySelector(`.${letra}`);
  botao.style.transform = "scale(0.9)";
  setTimeout(() => {
    botao.style.transform = "scale(1)";
  }, 200);
}

// Animação ao pressionar um número
function selecionarNumeroAnimado(numero) {
  let botoes = document.querySelectorAll(".num");
  botoes.forEach(botao => botao.classList.remove("selecionado"));

  let botaoSelecionado = document.querySelector(`.num[title='${numero}']`);
  botaoSelecionado.classList.add("selecionado");

  document.querySelector("#texto").value += numero;
}

// Efeito para os botões numéricos
document.querySelectorAll(".num").forEach(botao => {
  botao.addEventListener("mouseenter", () => {
    botao.style.backgroundColor = "#a0c4ff";
    botao.style.transform = "scale(1.1)";
  });

  botao.addEventListener("mouseleave", () => {
    botao.style.backgroundColor = "white";
    botao.style.transform = "scale(1)";
  });

});

// Efeito para os botões coloridos
document.querySelectorAll(".botoes-cores button").forEach(botao => {
  botao.addEventListener("mouseenter", () => {
    botao.style.opacity = "0.7";
    botao.style.transform = "scale(1.1)";
  });

  botao.addEventListener("mouseleave", () => {
    botao.style.opacity = "1";
    botao.style.transform = "scale(1)";
  });

});

// Efeito para os botões ligar e desligar
document.querySelectorAll(".ligar", ".desligar").forEach(botao => {
  botao.addEventListener("mouseenter", () => {
    botao.style.transform = "scale(1.1)";
  });

  botao.addEventListener("mouseleave", () => {
    botao.style.transform = "scale(1)";
  });

});
document.querySelectorAll(".desligar").forEach(botao => {
  botao.addEventListener("mouseenter", () => {
    botao.style.transform = "scale(1.1)";
  });

  botao.addEventListener("mouseleave", () => {
    botao.style.transform = "scale(1)";
  });

});

// Mudança de aparência dos botão "Livro" 
document.querySelector(".livro").addEventListener("mouseenter", function() {
  this.style.backgroundColor = "#a0c4ff";
  this.style.color = "white";
  this.style.transform = "scale(1.1)";
});
  
document.querySelector(".livro").addEventListener("mouseleave", function() {
  this.style.backgroundColor = "white";
  this.style.color = "#489ced";
  this.style.transform = "scale(1)";
});

//Mudança de aparência dos botões "Delete" e "Enter" ao passar o mouse
const botoesEspeciais = [".confirmar", ".apagar"];
botoesEspeciais.forEach(selector => {
  let botao = document.querySelector(selector);

  if (botao) {
    botao.addEventListener("mouseenter", function() {
      this.style.backgroundColor = "#a0c4ff";
      this.style.color = "white";
      this.style.transform = "scale(1.02)";
    });

    botao.addEventListener("mouseleave", function() {
      this.style.backgroundColor = "white";
      this.style.color = "#489ced";
      this.style.transform = "scale(1)";
    });

  }
  
});