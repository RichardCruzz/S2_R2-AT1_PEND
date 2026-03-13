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

        const divTarefa = document.createElement("div");
        divTarefa.className = "form-check";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input me-2";

        const spanTarefa = document.createElement("span");
        spanTarefa.textContent = tarefa;

        checkbox.addEventListener("change", function() {
            if (checkbox.checked) {
                spanTarefa.classList.add("concluida");
            } else {
                spanTarefa.classList.remove("concluida");
            }
        });

        const btnRemover = document.createElement("button");
        btnRemover.className = "btn btn-danger btn-sm";
        btnRemover.textContent = "Remover";

        btnRemover.addEventListener("click", function() {
            listaTarefas.removeChild(li);
            exibirMensagem("Tarefa removida!", "success");
        });

        divTarefa.appendChild(checkbox);
        divTarefa.appendChild(spanTarefa);
        li.appendChild(divTarefa);
        li.appendChild(btnRemover);

        listaTarefas.appendChild(li);

        inputTarefa.value = "";

        exibirMensagem("Sua tarefa foi adicionada com sucesso!", "success");
    }
});