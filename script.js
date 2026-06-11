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
}

function loadScores() {
    document.querySelectorAll('.score-input').forEach(input => {
        const savedValue = localStorage.getItem(input.id);
        if (savedValue !== null) {
            input.value = savedValue;
        }
    });
}

// Escuta nativa para carregar os estados dos inputs assim que a janela estiver pronta
window.onload = loadScores;