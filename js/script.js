document.addEventListener('DOMContentLoaded', function () {
    const inicio = document.getElementById('inicio');
    const perguntasContainer = document.getElementById('perguntas');
    const fim = document.getElementById('fim');
    const comecarBtn = document.getElementById('comecar');
    const voltarInicioBtn = document.getElementById('voltar-inicio');
    const perguntas = document.querySelectorAll('.pergunta');
    let atual = 0;
    let respostasSim = 0; // contador de "Sim"

    comecarBtn.addEventListener('click', function () {
        inicio.style.display = 'none';
        perguntasContainer.style.display = 'flex';
        respostasSim = 0; // zera o contador ao começar
        mostrarPergunta(0);
    });

    voltarInicioBtn.addEventListener('click', function () {
        fim.style.display = 'none';
        inicio.style.display = 'flex';
        atual = 0;
        respostasSim = 0;
    });

    function mostrarPergunta(index) {
        perguntas.forEach(p => p.classList.remove('ativa'));
        if (index < perguntas.length) {
            perguntas[index].classList.add('ativa');
            atual = index;
        } else {
            // Chegou no final → mostra a mensagem baseada nos "Sim"
            perguntasContainer.style.display = 'none';
            mostrarResultado();
            fim.style.display = 'flex';
        }
    }

    // Botões Sim / Não
    document.querySelectorAll('.resposta').forEach(botao => {
        botao.addEventListener('click', function () {
            // Conta se for "Sim"
            if (this.textContent.trim() === 'Sim') {
                respostasSim++;
            }
            mostrarPergunta(atual + 1);
        });
    });

    // Botões Voltar
    document.querySelectorAll('.btn-voltar').forEach(botao => {
        botao.addEventListener('click', function () {
            if (atual > 0) {
                mostrarPergunta(atual - 1);
            }
        });
    });

    // ===== ESTRUTURA DO RESULTADO =====
    function mostrarResultado() {
        const mensagem = document.getElementById('mensagem-resultado');
        let texto = '';

        // Aqui você define as condições (exemplo):
        if (respostasSim < 5) {
            texto = 'Você é Inocente. As evidências apresentadas não indicam envolvimento significativo na ocorrência. Respostas sim: ' + respostasSim;
        } else if (respostasSim == 5) {
            texto = 'Você é Suspeito(a). Foram encontrados indícios que justificam investigação adicional. Respostas sim: ' + respostasSim;
        } else if (respostasSim >= 6 && respostasSim <= 8) {
            texto = 'Você é Cúmplice. A quantidade de evidências sugere possível participação indireta no crime. Respostas sim: ' + respostasSim;
        } else if (respostasSim >= 9 && respostasSim <= 10) {
            texto = 'Você é o(a) Culpado(a). O nível de envolvimento indicado pelas respostas é extremamente alto. Respostas sim: ' + respostasSim;
        }
        mensagem.textContent = texto;
    }
});