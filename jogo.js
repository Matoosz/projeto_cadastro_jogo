
// RECUPERA NICKNAME DO LOGIN

const jogador = localStorage.getItem("nickname") || "Jogador";


// ARRAY DE 10 PERGUNTAS

const quiz = [
  { pergunta: "Qual foi o ano da primeira Copa do Mundo?", alternativas: ["1920", "1924", "1930", "1934"], correta: 2 },
  { pergunta: "Quem é o maior goleador do brasileirão?", alternativas: ["Roberto Dinamite", "Zico", "Borges", "Adriano Imperador"], correta: 0 },
  { pergunta: "Qual seleção venceu a Copa do Mundo de 2014?", alternativas: ["França", "Alemanha", "Brasil", "Argentina"], correta: 1 },
  { pergunta: "Quem ganhou a Bola de Ouro em 2021?", alternativas: ["Messi", "Cristiano Ronaldo", "Lewandowski", "Neymar"], correta: 0 },
  { pergunta: "Qual país sediou a Copa de 2002?", alternativas: ["Brasil", "Coreia do Sul", "Alemanha", "África do Sul"], correta: 1 },
  { pergunta: "Qual seleção venceu a Eurocopa de 2020?", alternativas: ["Itália", "Inglaterra", "Espanha", "França"], correta: 0 },
  { pergunta: "Qual jogador marcou o gol da vitória na final da Copa de 2010?", alternativas: ["Iniesta", "Messi", "Xavi", "Ronaldo"], correta: 0 },
  { pergunta: "Qual seleção tem mais títulos mundiais?", alternativas: ["Brasil", "Alemanha", "Itália", "Argentina"], correta: 0 },
  { pergunta: "Quem é o maior artilheiro da história da Champions League?", alternativas: ["Messi", "Cristiano Ronaldo", "Neymar", "Lewandowski"], correta: 1 },
  { pergunta: "Qual time ganhou a Champions League 2021?", alternativas: ["Chelsea", "Manchester City", "Real Madrid", "PSG"], correta: 0 }
];


// VARIÁVEIS DE CONTROLE

let perguntaAtual = 0;
let acertos = 0;
let erros = 0;

const textoPergunta = document.getElementById("texto-pergunta");
const alternativasDiv = document.querySelector(".alternativas");


// CRIA CONTAINER DE CONTADOR

const contadorDiv = document.createElement("div");
contadorDiv.style.marginBottom = "15px";
contadorDiv.style.fontFamily = "'Courier New', monospace";
contadorDiv.style.fontSize = "18px";
contadorDiv.style.color = "#ffffff"; // branco para destacar
alternativasDiv.parentNode.insertBefore(contadorDiv, alternativasDiv);


// FUNÇÃO PARA ATUALIZAR CONTADOR

function atualizarContador() {
  contadorDiv.innerText = `Acertos: ${acertos} | Erros: ${erros}`;
}


// FUNÇÃO PARA MOSTRAR PERGUNTA

function mostrarPergunta() {
  const atual = quiz[perguntaAtual];

  // Atualiza o texto da pergunta
  textoPergunta.innerText = atual.pergunta;

  // Atualiza o contador
  atualizarContador();

  // Limpa alternativas antigas
  alternativasDiv.innerHTML = "";

  // Cria botões das alternativas
  atual.alternativas.forEach((alt, index) => {
    const btn = document.createElement("button");
    btn.innerText = alt;

    // Clique do botão
    btn.addEventListener("click", () => {
      // BLOQUEIA todos os botões após o clique
      Array.from(alternativasDiv.children).forEach((b, i) => {
        b.disabled = true;

        // COR correta = verde, errada = vermelho
        if (i === atual.correta) {
          b.style.background = "#00ff88"; // verde
        } else {
          b.style.background = "#ff4d4d"; // vermelho
        }
      });

      // Atualiza acertos/erros
      if (index === atual.correta) {
        acertos++;
      } else {
        erros++;
      }

      // Atualiza contador
      atualizarContador();

      // Passa para a próxima pergunta após 1 segundo
      setTimeout(() => {
        perguntaAtual++;
        if (perguntaAtual < quiz.length) {
          mostrarPergunta();
        } else {
          mostrarResultado();
        }
      }, 1000);
    });

    alternativasDiv.appendChild(btn);
  });
}


// FUNÇÃO PARA MOSTRAR RESULTADO FINAL

function mostrarResultado() {
  textoPergunta.innerText = `Fim do quiz! ${jogador} marcou ${acertos} acertos e ${erros} erros.`;
  alternativasDiv.innerHTML = "";
  contadorDiv.innerText = "";

  const btnReiniciar = document.createElement("button");
  btnReiniciar.innerText = "Reiniciar Quiz";
  btnReiniciar.addEventListener("click", () => {
    perguntaAtual = 0;
    acertos = 0;
    erros = 0;
    mostrarPergunta();
  });

  alternativasDiv.appendChild(btnReiniciar);
}

// INICIA O QUIZ
mostrarPergunta();