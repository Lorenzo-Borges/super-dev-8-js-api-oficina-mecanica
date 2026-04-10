const API_CADASTRO_CLIENTES_URL = "https://api.franciscosensaulas.com/api/v1/mecanica/clientes";
let formCadastroClientes = document.getElementById("cadastrar-form");

formCadastroClientes.addEventListener("submit", salvarCliente);

const urlParams = new URLSearchParams(window.location.search);
const clienteId = urlParams.get('id');

if (clienteId) {
    console.log("Modo Edição para o ID:", clienteId);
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