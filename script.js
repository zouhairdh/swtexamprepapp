// Flashcards data
let flashcards = [
  // 1. Basic Definition
  {
    frontDe: "Was sind Anforderungen?",
    backDe: "Eigenschaften oder Fähigkeiten eines Softwaresystems, die erfüllt werden müssen, um ein Problem zu lösen.",
    frontEn: "What are requirements?",
    backEn: "Properties or capabilities of a software system that must be fulfilled to solve a problem."
  },
  // 2. Categories List
  {
    frontDe: "Nenne 7 Arten von Anforderungen.",
    backDe: "1. Nutzendenanforderungen\n2. Geschäftliche\n3. Regulatorische\n4. Funktionale\n5. Architektur\n6. Dienstqualität\n7. Umsetzung",
    frontEn: "Name 7 types of requirements.",
    backEn: "1. User\n2. Business\n3. Regulatory\n4. Functional\n5. Architecture\n6. Quality of Service\n7. Implementation"
  },
  // 3. User Requirements
  {
    frontDe: "Nutzendenanforderungen – Definition + Merkhilfe",
    backDe: "Zweck für NutzerInnen (Bsp.: LSF-Anmeldung). Merkhilfe: 'Nutzer = Zweck'.",
    frontEn: "User requirements - definition + mnemonic",
    backEn: "Purpose for users (e.g., course registration). Mnemonic: 'User = Purpose'."
  },
  // 4. Business Requirements
  {
    frontDe: "Geschäftliche Anforderungen – Definition + Merkhilfe",
    backDe: "Ziel des Unternehmens (Bsp.: Netflix-Umsatz). Merkhilfe: 'Business = €'.",
    frontEn: "Business requirements - definition + mnemonic",
    backEn: "Company goal (e.g., Netflix revenue). Mnemonic: 'Business = €'."
  },
  // 5. Regulatory Requirements
  {
    frontDe: "Regulatorische Anforderungen – Definition + Merkhilfe",
    backDe: "Gesetzliche Vorgaben (Bsp.: FDA-Regeln). Merkhilfe: 'Recht = Regel'.",
    frontEn: "Regulatory requirements - definition + mnemonic",
    backEn: "Legal requirements (e.g., FDA rules). Mnemonic: 'Law = Rule'."
  },
  // 6. Functional Requirements
  {
    frontDe: "Funktionale Anforderungen – Definition + Merkhilfe",
    backDe: "Was das System tun soll (Bsp.: Sudoku-Eingaben). Merkhilfe: 'Funktion = Tun'.",
    frontEn: "Functional requirements - definition + mnemonic",
    backEn: "What the system should do (e.g., Sudoku inputs). Mnemonic: 'Function = Do'."
  },
  // 7. Architecture Requirements
  {
    frontDe: "Architekturanforderungen – Definition + Merkhilfe",
    backDe: "Struktur des Systems (Bsp.: 1.000 Nutzer gleichzeitig). Merkhilfe: 'Architektur = Haus'.",
    frontEn: "Architecture requirements - definition + mnemonic",
    backEn: "System structure (e.g., 1,000 concurrent users). Mnemonic: 'Architecture = House'."
  },
  // 8. Quality Requirements
  {
    frontDe: "Dienstqualitätsanforderungen – Definition + Merkhilfe",
    backDe: "Bedingungen für Systemleistung (Bsp.: Wartbarkeit). Merkhilfe: 'Qualität = wie gut'.",
    frontEn: "Quality of service requirements - definition + mnemonic",
    backEn: "Conditions for system performance (e.g., maintainability). Mnemonic: 'Quality = how good'."
  },
  // 9. Implementation Requirements
  {
    frontDe: "Umsetzungsanforderungen – Definition + Merkhilfe",
    backDe: "Wie wird implementiert? (Bsp.: Netflix-Premium). Merkhilfe: 'Umsetzung = Wie'.",
    frontEn: "Implementation requirements - definition + mnemonic",
    backEn: "How to implement? (e.g., Netflix Premium). Mnemonic: 'Implementation = How'."
  },
  // 10. Elicitation Methods
  {
    frontDe: "Nenne 6 Methoden zur Anforderungserhebung.",
    backDe: "1. Interviews\n2. Fragebögen\n3. Beobachtung\n4. Workshops\n5. Use Cases\n6. Prototypen",
    frontEn: "Name 6 requirements elicitation methods.",
    backEn: "1. Interviews\n2. Questionnaires\n3. Observation\n4. Workshops\n5. Use Cases\n6. Prototypes"
  },
  // 11. Interview Example
  {
    frontDe: "Beispiel für 'Interviews' als Erhebungsmethode",
    backDe: "Mit Domain-Experten sprechen (z.B. Ärzte befragen für Medizinsoftware)",
    frontEn: "Example of 'Interviews' as elicitation method",
    backEn: "Talking to domain experts (e.g., interviewing doctors for medical software)"
  },
  // 12. Observation Example
  {
    frontDe: "Beispiel für 'Beobachtung' als Erhebungsmethode",
    backDe: "NutzerInnen beim Bedienen einer Software filmen und analysieren",
    frontEn: "Example of 'Observation' as elicitation method",
    backEn: "Filming and analyzing users while they operate software"
  },
  // 13. Workshop Benefit
  {
    frontDe: "Was ist der Vorteil von Workshops?",
    backDe: "Gemeinsame Ideenentwicklung mit Stakeholdern",
    frontEn: "What's the advantage of workshops?",
    backEn: "Collaborative idea development with stakeholders"
  },
  {
    frontDe: "Was sind empirische Methoden in der Softwaretechnik?",
    backDe: "Methoden, die reale Erfahrungen durch Datensammlung (z.B. Experimente, Interviews) untersuchen. Ziele: Zuverlässigkeit, Nachvollziehbarkeit, Objektivität, Validität.",
    frontEn: "What are empirical methods in software engineering?",
    backEn: "Methods that study real-world experiences through data collection (e.g., experiments, interviews). Goals: Reliability, reproducibility, objectivity, validity."
  },
  {
    frontDe: "Wie funktioniert ein Experiment in der Softwaretechnik?",
    backDe: "Testen unter kontrollierten Bedingungen (z.B. Usability-Test für ein Feature). Merkhilfe: 'Experiment = Test'.",
    frontEn: "How does an experiment work in software engineering?",
    backEn: "Testing under controlled conditions (e.g., usability test for a feature). Mnemonic: 'Experiment = test'."
  },
  {
    frontDe: "Wann nutzt man ein Interview in der Softwaretechnik?",
    backDe: "Für vertiefte Gespräche mit Expert*innen (z.B. Entwickler zu Systemproblemen befragen). Merkhilfe: 'Interview = sprechen'.",
    frontEn: "When is an interview used in software engineering?",
    backEn: "For in-depth conversations with experts (e.g., interviewing developers about system issues). Mnemonic: 'Interview = talk'."
  },
  {
    frontDe: "Was ist ein Vorteil von Fragebögen?",
    backDe: "Schnelle Datensammlung von vielen Personen (z.B. App-Zufriedenheitsumfrage). Merkhilfe: 'Fragebogen = viele'.",
    frontEn: "What is an advantage of questionnaires?",
    backEn: "Rapid data collection from many people (e.g., app satisfaction survey). Mnemonic: 'Questionnaire = many'."
  },
  {
    frontDe: "Wie läuft eine Beobachtungsstudie ab?",
    backDe: "Nutzer werden beim Interagieren mit Software beobachtet (z.B. Prototyp-Test). Merkhilfe: 'Beobachten = zusehen'.",
    frontEn: "How does an observational study work?",
    backEn: "Users are observed while interacting with software (e.g., prototype testing). Mnemonic: 'Observation = watching'."
  },
  {
    frontDe: "Welche Schritte umfasst das empirische Vorgehen?",
    backDe: "1. Zieldefinition, 2. Design/Planung, 3. Teilnehmendenauswahl, 4. Durchführung, 5. Auswertung, 6. Schlussfolgerung.",
    frontEn: "What steps are included in the empirical process?",
    backEn: "1. Goal definition, 2. Design/planning, 3. Participant selection, 4. Execution, 5. Analysis, 6. Conclusion."
  },
  {
    frontDe: "Warum ist die Zieldefinition kritisch?",
    backDe: "Sie bestimmt die Methode und Fokus der Studie (z.B. Usability vs. Performance).",
    frontEn: "Why is goal definition critical?",
    backEn: "It determines the method and focus of the study (e.g., usability vs. performance)."
  },
  {
    frontDe: "Was gehört zur Auswertung empirischer Daten?",
    backDe: "Kodierung, statistische Analyse, Interpretation der Ergebnisse.",
    frontEn: "What is included in empirical data analysis?",
    backEn: "Coding, statistical analysis, interpretation of results."
  }

];

// DOM elements
const flashcardElement = document.getElementById('current-flashcard');
const frontContent = document.querySelector('.flashcard-front .flashcard-content');
const backContent = document.querySelector('.flashcard-back .flashcard-content');
const frontLangTag = document.querySelector('.flashcard-front .language-tag');
const backLangTag = document.querySelector('.flashcard-back .language-tag');
const cardCounter = document.getElementById('card-counter');
const prevButton = document.getElementById('prev-card');
const nextButton = document.getElementById('next-card');
const addCardButton = document.getElementById('add-card');
const cancelAddButton = document.getElementById('cancel-add');
const showDeButton = document.getElementById('show-de');
const showEnButton = document.getElementById('show-en');
const showAllButton = document.getElementById('show-all');
const flashcardForm = document.getElementById('flashcard-form');
const toggleFormBtn = document.getElementById('toggle-form-btn');

// Current state
let currentLanguage = 'de';
let currentCardIndex = 0;

// Initialize the app
function init() {
  updateCard();
  setupEventListeners();
  updateCounter();
}

// Update the displayed card
function updateCard() {
  const card = flashcards[currentCardIndex];

  if (currentLanguage === 'de') {
    frontContent.textContent = card.frontDe;
    backContent.textContent = card.backDe;
    frontLangTag.textContent = 'DE';
    backLangTag.textContent = 'DE';
  } else if (currentLanguage === 'en') {
    frontContent.textContent = card.frontEn;
    backContent.textContent = card.backEn;
    frontLangTag.textContent = 'EN';
    backLangTag.textContent = 'EN';
  } else {
    frontContent.innerHTML = `<strong>DE:</strong> ${card.frontDe}<br><br><strong>EN:</strong> ${card.frontEn}`;
    backContent.innerHTML = `<strong>DE:</strong> ${card.backDe}<br><br><strong>EN:</strong> ${card.backEn}`;
    frontLangTag.textContent = 'DE/EN';
    backLangTag.textContent = 'DE/EN';
  }

  // Reset flip state
  flashcardElement.classList.remove('flipped');
}

// Update the card counter
function updateCounter() {
  cardCounter.textContent = `${currentCardIndex + 1}/${flashcards.length}`;
}

// Navigate to next card
function nextCard() {
  if (currentCardIndex < flashcards.length - 1) {
    currentCardIndex++;
    updateCard();
    updateCounter();
  }
}

// Navigate to previous card
function prevCard() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    updateCard();
    updateCounter();
  }
}

// Toggle form visibility
function toggleForm() {
  flashcardForm.style.display = flashcardForm.style.display === 'block' ? 'none' : 'block';
  toggleFormBtn.textContent = flashcardForm.style.display === 'block' ? 'Hide Form' : 'Add Flashcards';
}

// Add a new flashcard
function addNewFlashcard() {
  const frontDe = document.getElementById('front-de').value;
  const backDe = document.getElementById('back-de').value;
  const frontEn = document.getElementById('front-en').value;
  const backEn = document.getElementById('back-en').value;

  if (frontDe.trim() === '' || backDe.trim() === '') {
    alert('Please fill at least the German fields');
    return;
  }

  flashcards.push({
    frontDe,
    backDe,
    frontEn: frontEn.trim() === '' ? frontDe : frontEn,
    backEn: backEn.trim() === '' ? backDe : backEn
  });

  // Clear form
  document.getElementById('front-de').value = '';
  document.getElementById('back-de').value = '';
  document.getElementById('front-en').value = '';
  document.getElementById('back-en').value = '';

  toggleForm();
  updateCounter();
}

// Set up event listeners
function setupEventListeners() {
  // Card navigation
  prevButton.addEventListener('click', prevCard);
  nextButton.addEventListener('click', nextCard);

  // Card flip
  flashcardElement.addEventListener('click', function () {
    this.classList.toggle('flipped');
  });

  // Language toggle
  showDeButton.addEventListener('click', () => {
    currentLanguage = 'de';
    updateCard();
  });
  showEnButton.addEventListener('click', () => {
    currentLanguage = 'en';
    updateCard();
  });
  showAllButton.addEventListener('click', () => {
    currentLanguage = 'all';
    updateCard();
  });

  // Form controls
  addCardButton.addEventListener('click', addNewFlashcard);
  cancelAddButton.addEventListener('click', toggleForm);
  toggleFormBtn.addEventListener('click', toggleForm);
}

// Initialize the app
init();