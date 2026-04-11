const API_CLIENTES = "https://api.franciscosensaulas.com/api/v1/mecanica/clientes";
const API_AGENDAMENTOS = "https://api.franciscosensaulas.com/api/v1/mecanica/agendamentos";

const formAgendamento = document.getElementById("form-agendamento");
const selectClientes = document.getElementById("clienteId");
const inputData = document.getElementById("dataAgendamento");
const inputDescricao = document.getElementById("descricao");
const btnSalvar = document.getElementById("btn-salvar");

const urlParams = new URLSearchParams(window.location.search);
const idAgendamentoEdicao = urlParams.get("id");

function inicializarPagina() {
    fetch(API_CLIENTES)
        .then(res => res.json())
        .then(clientes => {
            clientes.forEach(cliente => {
                const opt = document.createElement("option");
                opt.value = cliente.id;
                opt.text = cliente.nome;
                selectClientes.add(opt);
            });

            if (idAgendamentoEdicao) {
                preencherDadosEdicao(idAgendamentoEdicao);
            }
        });
}

function preencherDadosEdicao(id) {
    fetch(API_AGENDAMENTOS + "/" + id)
        .then(res => res.json())
        .then(agendamento => {
           
            if (agendamento.dataAgendamento) {
                inputData.value = agendamento.dataAgendamento.substring(0, 16);
            }
            inputDescricao.value = agendamento.descricao;
            selectClientes.value = agendamento.clienteId;

            btnSalvar.innerText = "Atualizar Agendamento";
            document.querySelector("h2").innerText = "Editar Agendamento";
        });
}

formAgendamento.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = {
        dataAgendamento: inputData.value,
        descricao: inputDescricao.value,
        clienteId: parseInt(selectClientes.value)
    };

    let urlFinal = API_AGENDAMENTOS;
    let metodo = "POST";

    if (idAgendamentoEdicao) {
        urlFinal = API_AGENDAMENTOS + "/" + idAgendamentoEdicao;
        metodo = "PUT";
    }

    fetch(urlFinal, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })
    .then(res => {
        if (res.ok) {
            alert("Agendamento salvo com sucesso!");
            window.location.href = "lista-agendamentos.html";
        } else {
            alert("Erro ao salvar agendamento.");
        }
    })
    .catch(erro => console.error("Erro:", erro));
});

inicializarPagina();