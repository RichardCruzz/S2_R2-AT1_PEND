let nomeUsuario = document.getElementById("nome");
let btn = document.getElementById("btnMostrar");
let msg = document.getElementById("mensagem");

btn.addEventListener("click", function(){

    let nomeDigitado = nomeUsuario.value;

    msg.innerHTML = "Saudações, " + nomeDigitado + ". Tenha um bom dia!";

});