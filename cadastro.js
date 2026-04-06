function entrar() {
  const nick = document.getElementById("nickname").value;

  if (nick === "") {
    alert("Digite seu nickname!");
    return;
  }

  // salva o nick
  localStorage.setItem("nickname", nick);

  // continua indo pro jogo
  window.location.href = "jogo.html";
}


