const API_CADASTRO_CLIENTES_URL = "https://api.franciscosensaulas.com/api/v1/mecanica/clientes";
const tbodyClientes = document.getElementById("tbody-clientes");

function carregarClientes() {
    fetch(API_CADASTRO_CLIENTES_URL)
        .then(resposta => {
            return resposta.json();
        })
        .then(clientes => {
            tbodyClientes.innerHTML = "";
            for (let i = 0; i < clientes.length; i++) {
                const cliente = clientes[i];
                const numeroVisual = i + 1;
                criarTabelaClientes(cliente, numeroVisual);
            }
        })
        .catch(erro => {
            console.error("Erro ao carregar clientes:", erro);
        });
}

function criarTabelaClientes(cliente, numeroVisual) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${numeroVisual}</td>
        <td>${cliente.nome}</td>
        <td>${cliente.telefone}</td>
        <td class="actions-cell">
            <button class="btn-editar" onclick="editarCliente(${cliente.id})">
                Editar
            </button>
            <button class="btn-remover" onclick="deletarCliente(${cliente.id})">
                Excluir
            </button>
        </td>
    `;

    tbodyClientes.appendChild(tr);
}

function deletarCliente(id) {
    const confirmar = confirm(`Tem certeza que deseja excluir o cliente ${id}?`);

    if (confirmar) {
        fetch(`${API_CADASTRO_CLIENTES_URL}/${id}`, {
            method: 'DELETE'
        })
        .then(resposta => {
            if (resposta.ok) {
                alert("Cliente removido com sucesso!");
                carregarClientes();
            } else {
                alert("Não foi possível excluir o cliente no servidor.");
            }
        })
        .catch(erro => {
            console.error("Erro ao deletar:", erro);
        });
    }
}

function editarCliente(id) {
    window.location.href = `cadastro-clientes.html?id=${id}`;
}

carregarClientes();