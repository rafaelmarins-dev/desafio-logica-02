function calcularNivel(vitorias, derrotas) {
    const saldoVitorias = vitorias - derrotas;
    let nivel;

    if (saldoVitorias <= 10) nivel = "Ferro";
    else if (saldoVitorias <= 20) nivel = "Bronze";
    else if (saldoVitorias <= 50) nivel = "Prata";
    else if (saldoVitorias <= 80) nivel = "Ouro";
    else if (saldoVitorias <= 90) nivel = "Diamante";
    else if (saldoVitorias <= 100) nivel = "Lendário";
    else nivel = "Imortal";

    return { saldoVitorias, nivel };
}

const jogadores = [
    { nome: "Frodo", vitorias: 25, derrotas: 15 },
    { nome: "Gandalf", vitorias: 40, derrotas: 20 },
    { nome: "Aragorn", vitorias: 70, derrotas: 30 },
    { nome: "Legolas", vitorias: 130, derrotas: 40 },
    { nome: "Gimli", vitorias: 150, derrotas: 50 },
    { nome: "Boromir", vitorias: 200, derrotas: 50 },
        { nome: "Éomer", vitorias: 101, derrotas: 50 },

    { nome: "Gollum", vitorias: 5, derrotas: 12 }
];

function montarMensagem(nome, saldoVitorias, nivel) {
    return `O Herói ${nome} tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}


for (const jogador of jogadores) {
    const resultado = calcularNivel(jogador.vitorias, jogador.derrotas);
    const mensagem = montarMensagem(jogador.nome, resultado.saldoVitorias, resultado.nivel);
    console.log(mensagem);
}