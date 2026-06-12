document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. EFEITO DIGITANDO (TYPING EFFECT) ---
    const textTarget = document.getElementById("typing-text");
    const phrases = ["Preservar o Solo.", "Fortalecer a Colheita.", "Garantir o Futuro."];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Removendo caracteres
            textTarget.textContent = currentPhrase.substring(0, characterIndex - 1);
            characterIndex--;
        } else {
            // Adicionando caracteres
            textTarget.textContent = currentPhrase.substring(0, characterIndex + 1);
            characterIndex++;
        }

        // Configuração de velocidade de digitação
        let typingSpeed = isDeleting ? 50 : 100;

        // Gerenciamento das trocas de palavras
        if (!isDeleting && characterIndex === currentPhrase.length) {
            typingSpeed = 2000; // Tempo parado na frase completa
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pequena pausa antes de iniciar nova frase
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Inicia o loop do efeito se o elemento existir na página
    if(textTarget) typeEffect();


    // --- 2. MENU RESPONSIVO (SIDEBAR LATERAL) ---
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    // Abre e fecha ao clicar no ícone de barras
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");
        // Altera visualmente o ícone entre Barras e Xis
        const icon = menuToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    // Fecha o menu lateral automaticamente quando o usuário clica em algum link
    sidebarLinks.forEach(link => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("active");
            const icon = menuToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });


    // --- 3. SIMULADOR DE IMPACTO DINÂMICO ---
    const inputAgua = document.getElementById("range-agua");
    const inputSolo = document.getElementById("range-solo");
    const barProdutividade = document.getElementById("bar-produtividade");
    const barSustentabilidade = document.getElementById("bar-sustentabilidade");
    const simFeedback = document.getElementById("sim-feedback");

    function atualizarSimulador() {
        const valorAgua = parseInt(inputAgua.value);
        const valorSolo = parseInt(inputSolo.value);

        // Lógica de cálculo fictícia simulando métricas agronômicas sérias
        // Práticas sustentáveis aumentam a sustentabilidade a longo prazo
        let calculoSustentavel = Math.round((valorAgua * 0.6) + (valorSolo * 0.4));
        // O excesso de restrições brutas iniciais pode equilibrar a produtividade imediata
        let calculoProdutivo = Math.round(100 - (valorAgua * 0.2) + (valorSolo * 0.3));

        // Limitando o teto máximo em 100%
        if(calculoProdutivo > 100) calculoProdutivo = 100;

        // Atualização visual das barras gráficas (Estilo CSS inline dinâmico)
        barProdutividade.style.width = `${calculoProdutivo}%`;
        barProdutividade.querySelector(".bar-label").textContent = `Produtividade Aparente: ${calculoProdutivo}%`;

        barSustentabilidade.style.width = `${calculoSustentavel}%`;
        barSustentabilidade.querySelector(".bar-label").textContent = `Índice de Preservação: ${calculoSustentavel}%`;

        // Alteração de mensagens com base nos resultados atingidos
        if(calculoSustentavel > 70 && calculoProdutivo > 75) {
            simFeedback.innerHTML = "<strong>Cenário Excelente:</strong> Produtividade e meio ambiente em simbiose perfeita. Solo protegido para as próximas gerações.";
            simFeedback.style.borderColor = "var(--primary)";
        } else if (calculoSustentavel < 40) {
            simFeedback.innerHTML = "<strong>Alerta Crítico:</strong> Baixo índice de preservação. Risco iminente de escassez hídrica local e empobrecimento severo do solo.";
            simFeedback.style.borderColor = "#ff4444";
        } else {
            simFeedback.innerHTML = "<strong>Cenário Moderado:</strong> Balanceamento aceitável, mas ainda há espaço para implementação de novos bioinsumos agrícolas.";
            simFeedback.style.borderColor = "var(--secondary)";
        }
    }

    // Ouvintes para recalcular sempre que arrastar os controles
    if(inputAgua && inputSolo) {
        inputAgua.addEventListener("input", atualizarSimulador);
        inputSolo.addEventListener("input", atualizarSimulador);
        // Executa uma vez no início para carregar os valores padrão do HTML
        atualizarSimulador();
    }


    // --- 4. SISTEMA DE QUIZ DE CONSCIENTIZAÇÃO ---
    const optionButtons = document.querySelectorAll(".option-btn");
    const quizFeedback = document.getElementById("quizFeedback");
    let quizRespondido = false;

    optionButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Evita múltiplas respostas na mesma tentativa
            if (quizRespondido) return;
            
            quizRespondido = true;
            const ehCorreto = button.getAttribute("data-correct") === "true";

            if (ehCorreto) {
                button.classList.add("correct");
                quizFeedback.textContent = "Excelente escolha! O Plantio Direto mantém a cobertura orgânica, reduz drasticamente a evaporação e evita erosões fluviais.";
                quizFeedback.className = "quiz-feedback success";
            } else {
                button.classList.add("wrong");
                quizFeedback.textContent = "Ação incorreta. Métodos excessivamente químicos ou agressivos prejudicam os microrganismos benéficos do solo.";
                quizFeedback.className = "quiz-feedback error";
                
                // Destaca visualmente a resposta correta para aprendizado
                optionButtons.forEach(btn => {
                    if(btn.getAttribute("data-correct") === "true") {
                        btn.classList.add("correct");
                    }
                });
            }
            
            quizFeedback.classList.remove("hidden");
        });
    });

});
