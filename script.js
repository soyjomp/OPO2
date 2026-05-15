const MAX_ERRORS_ALLOWED = 5;

// --- GESTIÓ DE DESPLEGABLES ---
// Tanca els altres blocs quan se n'obre un (acordió)
const blocks = document.querySelectorAll('.block-card');
blocks.forEach(block => {
    block.addEventListener('toggle', () => {
        if (block.open) {
            blocks.forEach(other => { 
                if (other !== block) other.open = false; 
            });
        }
    });
});

// --- LÒGICA DE PROGRÉS I UI ---
function updateUI() {
    let totalPassed = 0;
    const topicCards = document.querySelectorAll('.topic-card');

    topicCards.forEach(card => {
        const topicId = card.getAttribute('data-topic');
        const rawProgress = localStorage.getItem(`progress-${topicId}`);
        const rawQuestions = localStorage.getItem(`questions-${topicId}`);
        
        // Reset de classes d'estat
        card.classList.remove('passed', 'failed');

        if (rawProgress && rawQuestions) {
            const progress = JSON.parse(rawProgress);
            const questions = JSON.parse(rawQuestions);
            
            const respostesFetes = Object.keys(progress.respuestas || {}).length;
            const totalPreguntes = progress.total || 40;

            // CÀLCUL D'ERRORS EN TEMPS REAL
            let errors = 0;
            if (progress.respuestas) {
                Object.keys(progress.respuestas).forEach(key => {
                    const index = parseInt(key.replace('q', ''));
                    const answerText = progress.respuestas[key];
                    
                    // Busquem si la resposta guardada és correcta a l'array de preguntes
                    const question = questions[index];
                    if (question) {
                        const isCorrect = question.answers.find(a => a.text === answerText)?.correct;
                        if (isCorrect === false) errors++;
                    }
                });
            }

            // Actualització visual de la targeta
            const scoreText = card.querySelector('.score-text');
            if (scoreText) scoreText.innerText = `${respostesFetes}/${totalPreguntes}`;
            
            const bar = card.querySelector('.bar-fill');
            if (bar) bar.style.width = (respostesFetes / totalPreguntes * 100) + '%';

            // LÒGICA DE COLORS (SEMÀFOR)
            if (respostesFetes > 0) {
                if (errors > MAX_ERRORS_ALLOWED) {
                    card.classList.add('failed');
                } else if (respostesFetes === totalPreguntes) {
                    // Només és "Missió Complerta" si ha acabat totes i té 5 errors o menys
                    card.classList.add('passed');
                    totalPassed++;
                }
            }
        }
    });

    // Actualitza el comptador global del Hero
    const globalCounter = document.getElementById('pass-count');
    if (globalCounter) globalCounter.innerText = totalPassed;
}

// --- REINICI DE DADES ---
function resetAllProgress() {
    if (confirm("Segur que vols esborrar tot el progrés? Aquesta acció no es pot desfer.")) {
        localStorage.clear();
        window.location.reload();
    }
}

// --- ESDEVENIMENTS DE CÀRREGA ---
// Escolta canvis en altres pestanyes o finestres
window.addEventListener('storage', updateUI);

// Executa la actualització en carregar o tornar a la finestra
window.onload = updateUI;
window.onfocus = updateUI;