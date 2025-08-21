const itensDisponiveisUl = document.getElementById("itens-disponiveis");
const itensEscolhidosUl = document.getElementById("itens-escolhidos");
const adicionarBtn = document.getElementById("adicionar");
const removerBtn = document.getElementById("remover");
const salvarBtn = document.getElementById("salvar");
const feedbackDiv = document.getElementById("feedback");
const filtroInput = document.getElementById("filtro");

// Dados iniciais
let itensDisponiveis = [
  { id: 1, nome: "Item A" },
  { id: 2, nome: "Item B" },
  { id: 3, nome: "Item C" },
  { id: 4, nome: "Item D" },
  { id: 5, nome: "Item E" },
];
let itensEscolhidos = [];

// Renderiza listas
function renderizarListas(filtro = "") {
  itensDisponiveisUl.innerHTML = "";
  itensEscolhidosUl.innerHTML = "";

  // Filtrar itens disponíveis
  const itensFiltrados = itensDisponiveis.filter((item) =>
    item.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  // Itens disponíveis
  itensFiltrados.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.nome;
    li.dataset.id = item.id;
    li.onclick = () => toggleSelecao(li, "disponiveis");
    itensDisponiveisUl.appendChild(li);
  });

  // Itens escolhidos
  itensEscolhidos.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.nome;
    li.dataset.id = item.id;
    li.onclick = () => toggleSelecao(li, "escolhidos");
    itensEscolhidosUl.appendChild(li);
  });

  // Estados vazios
  if (itensFiltrados.length === 0) {
    itensDisponiveisUl.innerHTML = "<li>Nenhum item disponível</li>";
  }
  if (itensEscolhidos.length === 0) {
    itensEscolhidosUl.innerHTML = "<li>Nenhum item escolhido</li>";
  }

  atualizarBotoes();
}

// Toggle de seleção
function toggleSelecao(li, lista) {
  li.classList.toggle("selected");
  atualizarBotoes();
}

// Atualiza estado dos botões
function atualizarBotoes() {
  const selecionadosDisponiveis = document.querySelectorAll(
    "#itens-disponiveis .selected"
  );
  const selecionadosEscolhidos = document.querySelectorAll(
    "#itens-escolhidos .selected"
  );
  adicionarBtn.disabled = selecionadosDisponiveis.length === 0;
  removerBtn.disabled = selecionadosEscolhidos.length === 0;
}

// Adicionar itens
adicionarBtn.onclick = () => {
  const selecionados = document.querySelectorAll(
    "#itens-disponiveis .selected"
  );
  selecionados.forEach((li) => {
    const id = parseInt(li.dataset.id);
    const item = itensDisponiveis.find((i) => i.id === id);
    itensEscolhidos.push(item);
    itensDisponiveis = itensDisponiveis.filter((i) => i.id !== id);
    li.classList.remove("selected");
  });
  renderizarListas(filtroInput.value);
};

// Remover itens
removerBtn.onclick = () => {
  const selecionados = document.querySelectorAll("#itens-escolhidos .selected");
  selecionados.forEach((li) => {
    const id = parseInt(li.dataset.id);
    const item = itensEscolhidos.find((i) => i.id === id);
    itensDisponiveis.push(item);
    itensEscolhidos = itensEscolhidos.filter((i) => i.id !== id);
    li.classList.remove("selected");
  });
  renderizarListas(filtroInput.value);
};

// Salvar seleção
salvarBtn.onclick = async () => {
  salvarBtn.disabled = true;
  feedbackDiv.textContent = "Salvando...";
  feedbackDiv.className = "feedback";

  const payload = {
    usuarioId: "teste-123",
    itensEscolhidos: itensEscolhidos.map((item) => item.id),
  };

  try {
    const response = await fetch("/api/selecoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (response.ok) {
      feedbackDiv.textContent = `Sucesso! ${
        data.totalItens
      } itens salvos em ${new Date(data.savedAt).toLocaleString()}`;
      feedbackDiv.className = "feedback success";
    } else {
      feedbackDiv.textContent = `Erro: ${data.mensagem}`;
      feedbackDiv.className = "feedback error";
    }
  } catch (error) {
    feedbackDiv.textContent = "Erro: Falha na conexão com o servidor";
    feedbackDiv.className = "feedback error";
  } finally {
    salvarBtn.disabled = false;
  }
};

// Filtro
filtroInput.oninput = () => renderizarListas(filtroInput.value);

// Inicializa
renderizarListas();
