import { hpJbtQuestions } from './hp_jbt_500_questions.js';

const questions = hpJbtQuestions.map(q => ({
    question: q.question,
    options: q.options,
    answer: q.options.indexOf(q.answer),
    hint: `${q.subject} — ${q.topic}`,
    subject: q.subject,
}));

// DOM refs
const hintToggle       = document.getElementById('hintToggle');
const hintPanel        = document.getElementById('hintPanel');
const resultMessage    = document.getElementById('resultMessage');
const resetBtn         = document.getElementById('resetBtn');
const optionEls        = [0,1,2,3].map(i => document.getElementById(`opt${i}`));
const nextBtn          = document.getElementById('nextBtn');
const backBtn          = document.getElementById('backBtn');
const questionNumberEl = document.getElementById('questionNumber');
const questionTextEl   = document.getElementById('questionText');
const subjectTagEl     = document.getElementById('subjectTag');
const progressTextEl   = document.getElementById('progressText');
const progressFillEl   = document.getElementById('progressFill');
const subjectFiltersEl = document.getElementById('subjectFilters');
const correctCountEl   = document.getElementById('correctCount');
const wrongCountEl     = document.getElementById('wrongCount');
const scorePercentEl   = document.getElementById('scorePercent');
const questionCard     = document.getElementById('questionCard');

let currentIndex = 0;
const totalQuestions = questions.length;
const selectedAnswers = new Array(totalQuestions).fill(null);
let resultTimeout = null;

const subjects = [];
const subjectStartIndices = {};
questions.forEach((q, i) => {
    if (!subjectStartIndices.hasOwnProperty(q.subject)) {
        subjects.push(q.subject);
        subjectStartIndices[q.subject] = i;
    }
});

function renderSubjectFilters() {
    if (!subjectFiltersEl) return;
    subjectFiltersEl.innerHTML = subjects.map(subj => 
        `<button class="subject-filter-btn" data-subject="${subj}">${subj}</button>`
    ).join('');
    
    subjectFiltersEl.querySelectorAll('.subject-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subj = btn.getAttribute('data-subject');
            if (currentIndex !== subjectStartIndices[subj]) {
                currentIndex = subjectStartIndices[subj];
                animateCard();
                renderQuestion();
            }
        });
    });
}

function getScoreCounts() {
    let correct = 0, wrong = 0;
    selectedAnswers.forEach((sel, i) => {
        if (sel === null) return;
        (sel === questions[i].answer) ? correct++ : wrong++;
    });
    return { correct, wrong };
}

function updateScoreCounters() {
    const { correct, wrong } = getScoreCounts();
    const percent = totalQuestions === 0 ? 0 : Math.round((correct / totalQuestions) * 100);
    correctCountEl.textContent = correct;
    wrongCountEl.textContent   = wrong;
    scorePercentEl.textContent = `${percent}%`;
}

function animateCard() {
    questionCard.style.animation = 'none';
    void questionCard.offsetHeight;
    questionCard.style.animation = 'card-in 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
}

function renderQuestion() {
    const qData = questions[currentIndex];
    const selectedIndex = selectedAnswers[currentIndex];

    questionNumberEl.textContent = `${currentIndex + 1}`;
    questionTextEl.textContent   = qData.question;
    subjectTagEl.textContent     = qData.subject;
    hintPanel.innerHTML          = `<p>${qData.hint}</p>`;
    hintPanel.style.display      = 'none';
    hintToggle.innerHTML         = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg> Show hint';

    optionEls.forEach((btn, i) => {
        const letter = btn.querySelector('.option-letter');
        const text   = btn.querySelector('.option-text');
        letter.textContent = String.fromCharCode(65 + i);
        text.textContent   = qData.options[i];
        btn.classList.remove('selected', 'correct', 'wrong');
        btn.disabled = false;
        btn.onclick  = () => selectAnswer(btn, i);

        if (selectedIndex !== null) {
            btn.disabled = true;
            if (i === selectedIndex) btn.classList.add('selected');
            if (i === qData.answer)  btn.classList.add('correct');
            if (selectedIndex !== qData.answer && i === selectedIndex) btn.classList.add('wrong');
        }
    });

    if (selectedIndex !== null) {
        if (selectedIndex === qData.answer) showResultMessage('✅ Correct!', 'correct');
        else showResultMessage('❌ Wrong answer', 'wrong');
    } else {
        hideResultMessage();
    }

    if (subjectFiltersEl) {
        subjectFiltersEl.querySelectorAll('.subject-filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-subject') === qData.subject);
        });
        const activeBtn = subjectFiltersEl.querySelector('.subject-filter-btn.active');
        if (activeBtn) {
            activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }

    updateProgress();
    updateScoreCounters();
}

function showResultMessage(text, type) {
    clearTimeout(resultTimeout);
    resultMessage.textContent   = text;
    resultMessage.className     = `result-message ${type}`;
    resultMessage.style.display = 'flex';
    resultTimeout = setTimeout(() => { resultMessage.style.display = 'none'; }, 2200);
}

function hideResultMessage() {
    clearTimeout(resultTimeout);
    resultMessage.style.display = 'none';
}

function selectAnswer(button, index) {
    const qData = questions[currentIndex];
    selectedAnswers[currentIndex] = index;

    optionEls.forEach(btn => {
        btn.classList.remove('selected', 'correct', 'wrong');
        btn.disabled = true;
    });

    button.classList.add('selected');
    if (index === qData.answer) {
        showResultMessage('✅ Correct!', 'correct');
        button.classList.add('correct');
    } else {
        showResultMessage('❌ Wrong answer', 'wrong');
        button.classList.add('wrong');
        optionEls[qData.answer].classList.add('correct');
    }
    updateScoreCounters();
}

function updateProgress() {
    progressTextEl.textContent = `${currentIndex + 1} / ${totalQuestions}`;
    progressFillEl.style.width = `${Math.max(0.1, ((currentIndex + 1) / totalQuestions) * 100)}%`;
}

function resetAll() {
    currentIndex = 0;
    selectedAnswers.fill(null);
    animateCard();
    renderQuestion();
}

// Events
hintToggle.addEventListener('click', () => {
    const visible = hintPanel.style.display === 'block';
    hintPanel.style.display = visible ? 'none' : 'block';
    hintToggle.innerHTML = visible
        ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg> Show hint'
        : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg> Hide hint';
});

resetBtn.addEventListener('click', resetAll);

nextBtn.addEventListener('click', () => {
    if (currentIndex < totalQuestions - 1) { currentIndex++; animateCard(); renderQuestion(); }
});

backBtn.addEventListener('click', () => {
    if (currentIndex > 0) { currentIndex--; animateCard(); renderQuestion(); }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') nextBtn.click();
    if (e.key === 'ArrowLeft')  backBtn.click();
    if (e.key === '1') optionEls[0]?.click();
    if (e.key === '2') optionEls[1]?.click();
    if (e.key === '3') optionEls[2]?.click();
    if (e.key === '4') optionEls[3]?.click();
});

// Init
renderSubjectFilters();
renderQuestion();
