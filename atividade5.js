let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tarefa.texto;

    if (tarefa.concluida) {
      span.classList.add("concluido");
    }

    span.onclick = () => {
      tarefas[index].concluida = !tarefas[index].concluida;
      salvar();
      renderizar();
    };

    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.onclick = () => {
      tarefas.splice(index, 1);
      salvar();
      renderizar();
    };

    li.appendChild(span);
    li.appendChild(botao);
    lista.appendChild(li);
  });
}

function adicionarItem() {
  const input = document.getElementById("entrada");
  const texto = input.value.trim();

  if (texto === "") return;

  tarefas.push({
    texto: texto,
    concluida: false
  });

  input.value = "";

  salvar();
  renderizar();
}

renderizar();