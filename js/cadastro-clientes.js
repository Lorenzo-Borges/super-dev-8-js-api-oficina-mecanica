const API_CADASTRO_CLIENTES_URL = "https://api.franciscosensaulas.com/api/v1/mecanica/clientes";
let formCadastroClientes = document.getElementById("cadastrar-form");

const formCliente = document.getElementById("cadastrar-form");
const inputNome = document.getElementById("nome");
const inputTelefone = document.getElementById("telefone");
const btnSalvar = document.getElementById("btn-salvar");

const urlParams = new URLSearchParams(window.location.search);
const idClienteEdicao = urlParams.get('id');

if (idClienteEdicao) {
    carregarDadosParaEdicao(idClienteEdicao);
}

function salvarCliente(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let payload = {
        nome: nome,
        telefone: telefone
    };

    fetch(API_CADASTRO_CLIENTES_URL, {
        "method": "POST",
        "headers": {
            "Content-type": "application/json"
        },
        "body": JSON.stringify(payload)
    })
        .then(resposta => {
            if (!resposta.ok) {
                return resposta.json().then(err => { throw err; });
            }
            return resposta.json();
        })
        .then(dados => {
            alert("Cliente cadastrado com sucesso!");
            window.location.href = "clientes.html";
        })
        .catch(erro => {
            console.error("Detalhes do erro:", erro);
            alert("Ocorreu um erro ao cadastrar o cliente.");
        });
}

function carregarDadosParaEdicao(id) {
    fetch(API_CADASTRO_CLIENTES_URL + "/" + id)
        .then(resposta => {
            return resposta.json();
        })
        .then(cliente => {
            inputNome.value = cliente.nome;
            inputTelefone.value = cliente.telefone;
            btnSalvar.innerText = "Atualizar Cliente";
        })
        .catch(erro => {
            console.error("Erro ao buscar cliente:", erro);
        });
}

if (formCliente) {
    formCliente.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const dadosCliente = {
            nome: inputNome.value,
            telefone: inputTelefone.value
        };

        let urlFinal = API_CADASTRO_CLIENTES_URL;
        let metodo = "POST"; 

        if (idClienteEdicao) {
            urlFinal = API_CADASTRO_CLIENTES_URL + "/" + idClienteEdicao;
            metodo = "PUT";
        }

        fetch(urlFinal, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosCliente)
        })
        .then(resposta => {
            if (resposta.ok) {
                alert("Dados salvos com sucesso!");
                window.location.href = "index.html"; 
            } else {
                alert("Erro ao salvar os dados no servidor.");
            }
        })
        .catch(erro => {
            console.error("Erro na requisição:", erro);
        });
    });
}