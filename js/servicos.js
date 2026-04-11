const API = "https://api.franciscosensaulas.com/api/v1/mecanica/servicos";

async function listarServicos() {

    try {

        const resposta = await fetch(API);
        const dados = await resposta.json();

        console.log(dados);
        alert("Veja os serviços no console");

    } catch (erro) {

        console.error(erro);
        alert("Erro ao buscar serviços");

    }

}

async function criarServico() {

    const descricao = document.getElementById("descricao").value;
    const dataServico = document.getElementById("dataServico").value;
    const veiculoId = document.getElementById("veiculoId").value;

    try {

        await fetch(API, {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                descricao: descricao,
                dataServico: dataServico,
                veiculoId: Number(veiculoId)
            })

        });

        alert("Serviço cadastrado!");

    } catch (erro) {

        console.error(erro);
        alert("Erro ao cadastrar serviço");

    }

}