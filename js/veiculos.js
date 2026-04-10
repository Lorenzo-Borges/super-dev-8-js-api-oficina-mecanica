const API = "https://api.franciscosensaulas.com/api/v1/mecanica/veiculos";

async function listarVeiculos() {

    try {

        const resposta = await fetch(API);
        const dados = await resposta.json();

        console.log(dados);
        alert("Veja os veículos no console");

    } catch (erro) {

        console.error(erro);
        alert("Erro ao buscar veículos");

    }

}

async function criarVeiculo() {

    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value;

    try {

        await fetch(API, {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                marca: marca,
                modelo: modelo
            })

        });

        alert("Veículo cadastrado!");

    } catch (erro) {

        console.error(erro);
        alert("Erro ao cadastrar veículo");

    }

}