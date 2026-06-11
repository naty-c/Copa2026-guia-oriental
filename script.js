function filterTimeline(team, btn) {
    // Atualizar classe ativa dos botões de filtro
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Filtragem dos cards na timeline
    document.querySelectorAll('.card').forEach(card => {
        if (team === 'all') {
            card.classList.remove('hidden');
        } else {
            if (card.getAttribute('data-team') === team) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        }
    });
}

function saveScore(id, value) {
    localStorage.setItem(id, value);
    checkMatchStatus();
}

// Verifica quais jogos já aconteceram e aplica a reordenação visual
function checkMatchStatus() {
    const agora = new Date();
    
    document.querySelectorAll('.card').forEach(card => {
        let fimDaLista = false;

        // Checagem por data
        const dataEventoRaw = card.getAttribute('data-date');
        
        if (dataEventoRaw) {
            const dataInicio = new Date(dataEventoRaw);
            
            const cerimonia = card.querySelector('badge-abertura', '.badge-encerramento') !== null;
            const duracaoMinutos = cerimonia ? 90 : 120;

            const dataFim = new Date(dataInicio.getTime() + duracaoMinutos * 60 * 1000);

            if (agora > dataFim) {
                fimDaLista = true;
            }
        }

        // Checagem por placar
        const inputs = card.querySelectorAll('.score-input');
        
        if (inputs.length > 0) {
            inputs.forEach(input => {
                if (input.value !== '') {
                    fimDaLista = true;
                }
            });
        }

        // Se algum dos inputs foi preenchido, o jogo acabou!
        if (fimDaLista) {
            card.classList.add('concluido');
        } else {
            card.classList.remove('concluido');
        }
    });
}

function loadScores() {
    document.querySelectorAll('.score-input').forEach(input => {
        const savedValue = localStorage.getItem(input.id);
        if (savedValue !== null) {
            input.value = savedValue;
        }
    });

    checkMatchStatus();
}

// Escuta nativa para carregar os estados dos inputs assim que a janela estiver pronta
window.onload = loadScores;