const inputTarefa = document.getElementById("inputTarefa");
const botaoAdicionar = document.getElementById("btnAdicionar");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

function exibirMensagem(texto, tipo) {
    mensagem.innerHTML = `<div class="alert alert-${tipo} mt-2" role="alert">${texto}</div>`;

    setTimeout(() => {
        mensagem.innerHTML = "";
    }, 3000);
}


botaoAdicionar.addEventListener("click", function() {
    const tarefa = inputTarefa.value.trim(); 

    if (tarefa === "") {
        exibirMensagem("Nenhuma tarefa adicionada!", "danger");
    } else {
        
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = tarefa;


        listaTarefas.appendChild(li);

        inputTarefa.value = "";


        exibirMensagem("Sua tarefa foi adicionada com sucesso!", "success");
    }
});