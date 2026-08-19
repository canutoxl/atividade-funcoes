let turma = [];

// Média
function calcularMedia(n1, n2) {
    return (n1 + n2) / 2;
}

// Situação
function definirSituacao(media) {

    if (media >= 7) {
        return "Aprovado";

    } else if (media >= 5) {
        return "Recuperação";

    } else {
        return "Reprovado";
    }
}

// Cadastro
function cadastrarAluno() {

    let nome = document.getElementById("iptNome").value;
    let nota1 = Number(document.getElementById("iptNota1").value);
    let nota2 = Number(document.getElementById("iptNota2").value);

    if (nome === "") {
        alert("Digite o nome do aluno.");
        return;
    }

    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        alert("As notas devem estar entre 0 e 10.");
        return;
    }

    let media = calcularMedia(nota1, nota2);
    let situacao = definirSituacao(media);

    let aluno = {
        nome: nome,
        nota1: nota1,
        nota2: nota2,
        media: media,
        situacao: situacao
    };

    turma.push(aluno);

    document.getElementById("iptNome").value = "";
    document.getElementById("iptNota1").value = "";
    document.getElementById("iptNota2").value = "";
}

document.getElementById("btnCadastrar").addEventListener("click", function () {
    cadastrarAluno();
    renderizarTabela("todos");
    atualizarEstatisticas();
});

// Filtro da tabela
function renderizarTabela(filtro) {
    let tabela = document.getElementById("tblAlunos");
    tabela.innerHTML = "";
    for (let aluno of turma) {
        if (filtro !== "todos" && aluno.situacao !== filtro) {
            continue;
        }
        let linha = document.createElement("tr");
        let colunaNome = document.createElement("td");
        colunaNome.textContent = aluno.nome;
        let colunaNota1 = document.createElement("td");
        colunaNota1.textContent = aluno.nota1;
        let colunaNota2 = document.createElement("td");
        colunaNota2.textContent = aluno.nota2;
        let colunaMedia = document.createElement("td");
        colunaMedia.textContent = aluno.media.toFixed(1);
        let colunaSituacao = document.createElement("td");
        colunaSituacao.textContent = aluno.situacao;
        linha.appendChild(colunaNome);
        linha.appendChild(colunaNota1);
        linha.appendChild(colunaNota2);
        linha.appendChild(colunaMedia);
        linha.appendChild(colunaSituacao);
        tabela.appendChild(linha);
    }
}

document.getElementById("sltFiltro").addEventListener("change", function () {
    renderizarTabela(this.value);
});

// Estatisticas
function atualizarEstatisticas() {
    let total = turma.length;
    let somaMedias = 0;
    for (let aluno of turma) {
        somaMedias += aluno.media;
    }
    let mediaGeral = 0;
    if (total > 0) {
        mediaGeral = somaMedias / total;
    }
    let melhorAluno = null;
    for (let aluno of turma) {
        if (melhorAluno === null || aluno.media > melhorAluno.media) {
            melhorAluno = aluno;
        }
    }
    document.getElementById("txtTotalAlunos").textContent =
        "Total de Alunos: " + total;
    document.getElementById("txtMediaGeral").textContent =
        "Média Geral da Turma: " + mediaGeral.toFixed(1);
    if (melhorAluno !== null) {
        document.getElementById("txtMaiorMedia").textContent =
            "Melhor Desempenho: " + melhorAluno.nome +
            " (" + melhorAluno.media.toFixed(1) + ")";
    } else {
        document.getElementById("txtMaiorMedia").textContent =
            "Melhor Desempenho: -";
    }
}