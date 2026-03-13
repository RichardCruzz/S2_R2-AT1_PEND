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
        exibirMensagem("Tarefa vazia!", "danger");
    } else {

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const spanTarefa = document.createElement("span");
        spanTarefa.textContent = tarefa;

     
        const btnRemover = document.createElement("button");
        btnRemover.className = "btn btn-danger btn-sm";
        btnRemover.textContent = "Remover";

        btnRemover.addEventListener("click", function() {
            listaTarefas.removeChild(li);
            exibirMensagem("Tarefa removida!", "success");
        });

        li.appendChild(spanTarefa);
        li.appendChild(btnRemover);

        listaTarefas.appendChild(li);

        inputTarefa.value = "";

        exibirMensagem("Tarefa adicionada com sucesso!", "success");
    }
});