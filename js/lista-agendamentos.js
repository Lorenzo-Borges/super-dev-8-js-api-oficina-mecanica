const API_AGENDAMENTOS = "https://api.franciscosensaulas.com/api/v1/mecanica/agendamentos";
const tbody = document.getElementById("tbody-agendamentos");

function carregarAgendamentos() {
    fetch(API_AGENDAMENTOS)
        .then(res => res.json())
        .then(agendamentos => {
            tbody.innerHTML = "";
            
            agendamentos.forEach(item => {
                criarLinhaAgendamento(item);
            });
        })
        .catch(erro => console.error("Erro ao carregar:", erro));
}

function criarLinhaAgendamento(agendamento) {
    const tr = document.createElement("tr");

    const dataObj = new Date(agendamento.dataAgendamento);
    const dataFormatada = dataObj.toLocaleString('pt-BR', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    });

    const nomeCliente = agendamento.cliente ? agendamento.cliente.nome : "Sem cliente";

    tr.innerHTML = `
        <td>${agendamento.id}</td>
        <td>${dataFormatada}</td>
        <td>${nomeCliente}</td>
        <td>${agendamento.descricao}</td>
        <td class="actions-cell">
            <button class="btn-editar" onclick="editarAgendamento(${agendamento.id})">Editar</button>
            <button class="btn-remover" onclick="deletarAgendamento(${agendamento.id})">Excluir</button>
        </td>
    `;

    tbody.appendChild(tr);
}

function deletarAgendamento(id) {
    if (confirm("Deseja cancelar este agendamento?")) {
        fetch(API_AGENDAMENTOS + "/" + id, { method: 'DELETE' })
            .then(res => {
                if (res.ok) {
                    alert("Agendamento removido!");
                    carregarAgendamentos();
                }
            });
    }
}

function editarAgendamento(id) {
    window.location.href = `agendamentos.html?id=${id}`;
}

carregarAgendamentos();