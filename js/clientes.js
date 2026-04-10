const API_CADASTRO_CLIENTES_URL = "https://api.franciscosensaulas.com/api/v1/mecanica/clientes";
let tbodyClientes = document.getElementById("clientes-table");

function carregarClientes() {
    fetch(API_CADASTRO_CLIENTES_URL)
        .then(dados => {
            return dados.json();
        })
        .then(clientes => {
            for (let i = 0; i < clientes.length; i++) {
                const cliente = clientes[i];
                criarTabelaClientes(cliente);
            }
        })
}

function criarTabelaClientes(cliente) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${cliente.id}</td>
        <td>${cliente.nome}</td>
        <td>${cliente.telefone}</td>
        <td class="actions-cell">
            <button class="btn-edit" onclick="editarCliente(${cliente.id})">
                Editar
            </button>
            <button class="btn-delete" onclick="deletarCliente(${cliente.id})">
                Excluir
            </button>
        </td>
    `;

    tbodyClientes.appendChild(tr);
}

function editarCliente(id) {
    window.location.href = `cadastro-clientes.html?id=${id}`;
}

function deletarCliente(id) {
    const confirmar = confirm(`Tem certeza que deseja excluir o cliente #${id}?`);

    if (confirmar) {
        try {
            const resposta = fetch(`${API_CADASTRO_CLIENTES_URL}/${id}`, {
                method: 'DELETE'
            });

            if (resposta.ok) {
                alert("Cliente removido com sucesso!");
                tbodyClientes.innerHTML = "";
                carregarClientes();
            } else {
                throw Error("Não foi possível excluir o cliente no servidor.");
            }
        } catch (erro) {
            console.error("Erro ao deletar:", erro);
            alert("Erro ao tentar excluir o cliente.");
        }
    }
}

carregarClientes();