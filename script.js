let inputItem = document.getElementById("item");
let botao = document.getElementById("btnAdicionar");
let lista = document.getElementById("lista");

botao.addEventListener("click", function(){

    let textoItem = inputItem.value;

    let novoItem = document.createElement("li");

    novoItem.innerHTML = textoItem;

    lista.appendChild(novoItem);

    inputItem.value = "";

});