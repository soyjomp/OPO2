const TEST_ID = "tema2"; 
const questions = [
  {
    "question": "Quina és la norma suprema de l'ordenament jurídic espanyol?",
    "number": 1,
    "answers": [
      { "text": "La Llei Orgànica.", "correct": false },
      { "text": "La Constitució.", "correct": true },
      { "text": "L'Estatut d'Autonomia.", "correct": false },
      { "text": "El Reglament General.", "correct": false }
    ]
  },
  {
    "question": "Quan es va aprovar en referèndum la Constitució Espanyola?",
    "number": 2,
    "answers": [
      { "text": "El 6 de desembre de 1978.", "correct": true },
      { "text": "El 29 de desembre de 1978.", "correct": false },
      { "text": "El 6 de desembre de 1979.", "correct": false },
      { "text": "El 29 de desembre de 1979.", "correct": false }
    ]
  },
  {
    "question": "En quina data va entrar en vigor la Constitució Espanyola de 1978?",
    "number": 3,
    "answers": [
      { "text": "El 6 de desembre de 1978.", "correct": false },
      { "text": "El 29 de desembre de 1978.", "correct": true },
      { "text": "El 1 de gener de 1979.", "correct": false },
      { "text": "El 6 de gener de 1979.", "correct": false }
    ]
  },
  {
    "question": "A quin títol de la Constitució es contenen els principis generals d'estructuració de l'Estat?",
    "number": 4,
    "answers": [
      { "text": "Al Títol I.", "correct": false },
      { "text": "Al Títol II.", "correct": false },
      { "text": "Al Títol preliminar.", "correct": true },
      { "text": "Al Títol III.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 1 de la Constitució, Espanya es constitueix en un:",
    "number": 5,
    "answers": [
      { "text": "Estat absolutista.", "correct": false },
      { "text": "Estat social i democràtic de dret.", "correct": true },
      { "text": "Estat federal i republicà.", "correct": false },
      { "text": "Estat independent i unitari.", "correct": false }
    ]
  },
  {
    "question": "La forma política de l'Estat espanyol segons la Constitució és:",
    "number": 6,
    "answers": [
      { "text": "La República federal.", "correct": false },
      { "text": "La Monarquia parlamentària.", "correct": true },
      { "text": "La República presidencialista.", "correct": false },
      { "text": "La Dictadura constitucional.", "correct": false }
    ]
  },
  {
    "question": "Quin dels següents NO és un valor superior de l'ordenament jurídic espanyol?",
    "number": 7,
    "answers": [
      { "text": "Llibertat.", "correct": false },
      { "text": "Justícia.", "correct": false },
      { "text": "Igualtat.", "correct": false },
      { "text": "Seguretat ciutadana.", "correct": true }
    ]
  },
  {
    "question": "A l'article 2 de la Constitució es reconeix el dret a l'autonomia de:",
    "number": 8,
    "answers": [
      { "text": "Les províncies i els municipis.", "correct": false },
      { "text": "Les nacionalitats i regions que la integren.", "correct": true },
      { "text": "Els estats federats.", "correct": false },
      { "text": "Les illes i les ciutats autònomes.", "correct": false }
    ]
  },
  {
    "question": "Quina mena de llei és formalment l'Estatut d'Autonomia?",
    "number": 9,
    "answers": [
      { "text": "Una llei ordinària.", "correct": false },
      { "text": "Una llei orgànica.", "correct": true },
      { "text": "Un reial decret llei.", "correct": false },
      { "text": "Una ordre ministerial.", "correct": false }
    ]
  },
  {
    "question": "Quants articles comprèn el Títol I de la Constitució Espanyola?",
    "number": 10,
    "answers": [
      { "text": "Del 1 al 9.", "correct": false },
      { "text": "Del 10 al 55.", "correct": true },
      { "text": "Del 56 al 100.", "correct": false },
      { "text": "Del 11 al 30.", "correct": false }
    ]
  },
  {
    "question": "Com s'anomena el Títol I de la Constitució?",
    "number": 11,
    "answers": [
      { "text": "Dels drets i deures fonamentals.", "correct": true },
      { "text": "De la Corona i el Govern.", "correct": false },
      { "text": "De l'organització territorial de l'Estat.", "correct": false },
      { "text": "Del poder judicial.", "correct": false }
    ]
  },
  {
    "question": "Segons el Títol I, la nacionalitat espanyola:",
    "number": 12,
    "answers": [
      { "text": "S'adquireix per residència obligatòria.", "correct": false },
      { "text": "S'adquireix per naixement i es conserva tota la vida, llevat de renúncia.", "correct": true },
      { "text": "Es perd en complir els 18 anys automàticament.", "correct": false },
      { "text": "Només es pot adquirir per naturalització.", "correct": false }
    ]
  },
  {
    "question": "A quina edat s'estableix la majoria d'edat segons el Títol I de la Constitució?",
    "number": 13,
    "answers": [
      { "text": "Als 16 anys.", "correct": false },
      { "text": "Als 18 anys.", "correct": true },
      { "text": "Als 21 anys.", "correct": false },
      { "text": "Als 25 anys.", "correct": false }
    ]
  },
  {
    "question": "El Capítol segon del Títol I es divideix en:",
    "number": 14,
    "answers": [
      { "text": "Tres seccions.", "correct": false },
      { "text": "Quatre seccions.", "correct": false },
      { "text": "Dues seccions.", "correct": true },
      { "text": "No es divideix en seccions.", "correct": false }
    ]
  },
  {
    "question": "Els drets fonamentals de la Secció primera només poden ser regulats per:",
    "number": 15,
    "answers": [
      { "text": "Llei ordinària.", "correct": false },
      { "text": "Reial decret.", "correct": false },
      { "text": "Llei Orgànica.", "correct": true },
      { "text": "Ordre ministerial.", "correct": false }
    ]
  },
  {
    "question": "Quin procediment de protecció especial tenen els drets de la Secció primera?",
    "number": 16,
    "answers": [
      { "text": "El recurs d'empara davant el Tribunal Constitucional.", "correct": true },
      { "text": "El recurs contenciós administratiu.", "correct": false },
      { "text": "El recurs de cassació.", "correct": false },
      { "text": "La denúncia policial.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 14 de la Constitució, es prohibeix qualsevol discriminació per:",
    "number": 17,
    "answers": [
      { "text": "Raó de naixença, raça, sexe, religió o opinió.", "correct": true },
      { "text": "L'estat de salut de la persona.", "correct": false },
      { "text": "El nivell d'estudis assolits.", "correct": false },
      { "text": "El fet de tenir antecedents penals.", "correct": false }
    ]
  },
  {
    "question": "L'article 15 de la Constitució estableix que està prohibida:",
    "number": 18,
    "answers": [
      { "text": "La llibertat de circulació.", "correct": false },
      { "text": "La pena de mort.", "correct": true },
      { "text": "La llibertat de culte.", "correct": false },
      { "text": "L'associació sindical.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 16, sobre la llibertat de pensament i religiosa:",
    "number": 19,
    "answers": [
      { "text": "Es pot obligar a declarar sobre la pròpia ideologia.", "correct": false },
      { "text": "Ningú pot ser obligat a declarar sobre la seva ideologia, religió o creences.", "correct": true },
      { "text": "L'Estat només reconeix una religió oficial.", "correct": false },
      { "text": "Cal registrar la ideologia a un organisme públic.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 17, ningú podrà ser privat de llibertat excepte per:",
    "number": 20,
    "answers": [
      { "text": "Ordre d'un jutge.", "correct": true },
      { "text": "Decisió de la policia.", "correct": false },
      { "text": "Acord de l'ajuntament.", "correct": false },
      { "text": "Petició d'un ciutadà.", "correct": false }
    ]
  },
  {
    "question": "Tota persona detinguda té dret a:",
    "number": 21,
    "answers": [
      { "text": "Ser informada dels seus drets i raons de la detenció immediatament.", "correct": true },
      { "text": "Declarar obligatòriament davant el jutge en 24 hores.", "correct": false },
      { "text": "Renunciar a l'assistència lletrada en tots els casos.", "correct": false },
      { "text": "Pagar una fiança abans de saber els motius.", "correct": false }
    ]
  },
  {
    "question": "Quin dret de l'article 18 protegeix el domicili contra entrades no autoritzades?",
    "number": 22,
    "answers": [
      { "text": "El dret a la intimitat personal.", "correct": false },
      { "text": "El dret a la inviolabilitat del domicili.", "correct": true },
      { "text": "El dret a la pròpia imatge.", "correct": false },
      { "text": "El dret a la seguretat personal.", "correct": false }
    ]
  },
  {
    "question": "El secret de les comunicacions (article 18) garanteix que ningú pot:",
    "number": 23,
    "answers": [
      { "text": "Llegir les nostres cartes o correus sense permís.", "correct": true },
      { "text": "Fer fotos al carrer.", "correct": false },
      { "text": "Viatjar entre diferents comunitats autònomes.", "correct": false },
      { "text": "Exposar el nostre nom en un acte públic.", "correct": false }
    ]
  },
  {
    "question": "L'article 19 garanteix el dret a:",
    "number": 24,
    "answers": [
      { "text": "Participar en els afers públics.", "correct": false },
      { "text": "Residència i circulació lliure.", "correct": true },
      { "text": "Exercir el dret de vaga.", "correct": false },
      { "text": "A la propietat privada.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 20, sobre la llibertat d'expressió, existeix la censura prèvia?",
    "number": 25,
    "answers": [
      { "text": "Sí, per motius de seguretat de l'Estat.", "correct": false },
      { "text": "Sí, en casos d'emergència nacional.", "correct": false },
      { "text": "No existeix la censura.", "correct": true },
      { "text": "Només a la televisió pública.", "correct": false }
    ]
  },
  {
    "question": "L'article 21 de la Constitució reconeix el dret de:",
    "number": 26,
    "answers": [
      { "text": "Reunió pacífica.", "correct": true },
      { "text": "Propietat privada.", "correct": false },
      { "text": "Treballar.", "correct": false },
      { "text": "Petició als poders públics.", "correct": false }
    ]
  },
  {
    "question": "El dret d'associació (article 22) té com a límit que no es poden crear associacions per:",
    "number": 27,
    "answers": [
      { "text": "Assolir objectius polítics.", "correct": false },
      { "text": "Cometre delictes.", "correct": true },
      { "text": "Defensar els drets dels treballadors.", "correct": false },
      { "text": "Organitzar activitats culturals.", "correct": false }
    ]
  },
  {
    "question": "El dret a participar en els afers públics (article 23) inclou el dret a:",
    "number": 28,
    "answers": [
      { "text": "Votar i ser candidat.", "correct": true },
      { "text": "Exercir la docència privada.", "correct": false },
      { "text": "Ser funcionari sense oposició.", "correct": false },
      { "text": "Recórrer qualsevol sentència penal.", "correct": false }
    ]
  },
  {
    "question": "El poder Legislatiu a Espanya recau principalment en:",
    "number": 29,
    "answers": [
      { "text": "Les Corts Generals.", "correct": true },
      { "text": "El Govern.", "correct": false },
      { "text": "El Tribunal Suprem.", "correct": false },
      { "text": "El Rei.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 27, l'ensenyament bàsic és:",
    "number": 30,
    "answers": [
      { "text": "Obligatori i gratuït.", "correct": true },
      { "text": "Voluntari i de pagament.", "correct": false },
      { "text": "Obligatori només per als nens fins als 14 anys.", "correct": false },
      { "text": "Exclusivament privat i laic.", "correct": false }
    ]
  },
  {
    "question": "El poder Executiu està encarregat de:",
    "number": 31,
    "answers": [
      { "text": "Aprovar les lleis.", "correct": false },
      { "text": "Dirigir la política interior i exterior, i l'administració civil i militar.", "correct": true },
      { "text": "Jutjar i fer executar el jutjat.", "correct": false },
      { "text": "Controlar el Tribunal Constitucional.", "correct": false }
    ]
  },
  {
    "question": "El poder Judicial està integrat per:",
    "number": 32,
    "answers": [
      { "text": "Els jutges i tribunals.", "correct": true },
      { "text": "El Congrés i el Senat.", "correct": false },
      { "text": "Els ministres i el president del Govern.", "correct": false },
      { "text": "El Defensor del Poble.", "correct": false }
    ]
  },
  {
    "question": "Quina és la funció principal de les Corts Generals?",
    "number": 33,
    "answers": [
      { "text": "Exercir la potestat legislativa de l'Estat i controlar l'acció del Govern.", "correct": true },
      { "text": "Gestionar els parcs i jardins de les comunitats.", "correct": false },
      { "text": "Aplicar les penes als delinqüents.", "correct": false },
      { "text": "Representar l'Estat en l'àmbit judicial.", "correct": false }
    ]
  },
  {
    "question": "La funció de governar i dirigir l'Administració correspon a:",
    "number": 34,
    "answers": [
      { "text": "El Poder Judicial.", "correct": false },
      { "text": "Les Corts Generals.", "correct": false },
      { "text": "El Govern i l'Administració.", "correct": true },
      { "text": "El Tribunal de Comptes.", "correct": false }
    ]
  },
  {
    "question": "El principi d'independència del poder judicial implica que els jutges estan sotmesos únicament a:",
    "number": 35,
    "answers": [
      { "text": "La Llei.", "correct": true },
      { "text": "Les ordres del Govern.", "correct": false },
      { "text": "Les directrius del Congrés.", "correct": false },
      { "text": "La voluntat del poble.", "correct": false }
    ]
  },
  {
    "question": "El Congrés dels Diputats i el Senat formen conjuntament:",
    "number": 36,
    "answers": [
      { "text": "El Govern de l'Estat.", "correct": false },
      { "text": "Les Corts Generals.", "correct": true },
      { "text": "El Consell General del Poder Judicial.", "correct": false },
      { "text": "El Tribunal Suprem.", "correct": false }
    ]
  },
  {
    "question": "Quin article de la Constitució reconeix el dret a gaudir d'un medi ambient adequat per al desenvolupament de la persona?",
    "number": 37,
    "answers": [
      { "text": "L'article 45.", "correct": true },
      { "text": "L'article 14.", "correct": false },
      { "text": "L'article 25.", "correct": false },
      { "text": "L'article 33.", "correct": false }
    ]
  },
  {
    "question": "Els drets del Títol I s'estructuren en capítols. El Capítol Primer s'ocupa de:",
    "number": 38,
    "answers": [
      { "text": "Dels espanyols i els estrangers.", "correct": true },
      { "text": "Dels drets i deures fonamentals.", "correct": false },
      { "text": "De la Corona.", "correct": false },
      { "text": "Dels principis rectors de la política social i econòmica.", "correct": false }
    ]
  },
  {
    "question": "La Constitució Espanyola va ser sancionada pel Rei el dia:",
    "number": 39,
    "answers": [
      { "text": "27 de desembre de 1978.", "correct": true },
      { "text": "6 de desembre de 1978.", "correct": false },
      { "text": "29 de desembre de 1978.", "correct": false },
      { "text": "1 de gener de 1979.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 4, quina és la bandera de les Comunitats Autònomes?",
    "number": 40,
    "answers": [
      { "text": "La que reconeguin els seus Estatuts.", "correct": true },
      { "text": "No en poden tenir de pròpia.", "correct": false },
      { "text": "La mateixa que l'estatal però amb un escut propi.", "correct": false },
      { "text": "La que decideixi el Senat.", "correct": false }
    ]
  },
];

// Lògica del Test (Funcions iguals a les teves però adaptades)
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderTest() {
  const form = document.getElementById("test-form");
  form.innerHTML = "";
  let currentQuestions;
  const savedOrder = localStorage.getItem(`questions-${TEST_ID}`);
  
  if (savedOrder) {
    currentQuestions = JSON.parse(savedOrder);
  } else {
    currentQuestions = questions.map(q => ({
      ...q,
      answers: shuffleArray([...q.answers])
    }));
    currentQuestions = shuffleArray(currentQuestions);
    localStorage.setItem(`questions-${TEST_ID}`, JSON.stringify(currentQuestions));
  }

  const savedProgress = JSON.parse(localStorage.getItem(`progress-${TEST_ID}`)) || { respuestas: {} };

  currentQuestions.forEach((q, index) => {
    const questionWrapper = document.createElement("div");
    questionWrapper.className = "question";
    questionWrapper.id = `q-container-${index}`;

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${q.question}`;
    questionWrapper.appendChild(title);

    const answersWrapper = document.createElement("div");
    answersWrapper.className = "answers";

    q.answers.forEach((a) => {
      const label = document.createElement("label");
      label.className = "answer";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${index}`;
      input.value = a.text;
      input.dataset.correct = a.correct;
      
      if (savedProgress.respuestas[`q${index}`] === a.text) {
        input.checked = true;
      }

      label.appendChild(input);
      label.appendChild(document.createTextNode(a.text));
      answersWrapper.appendChild(label);
    });

    questionWrapper.appendChild(answersWrapper);
    form.appendChild(questionWrapper);

    if (savedProgress.respuestas[`q${index}`]) {
        autoCheckAnswer(questionWrapper);
    }
  });

  updateResponseCounter();
}

function autoCheckAnswer(questionEl) {
  const labels = questionEl.querySelectorAll("label");
  labels.forEach(label => {
    const input = label.querySelector("input");
    if (input.checked) {
      label.classList.add(input.dataset.correct === "true" ? "correct" : "incorrect");
    } else {
      label.classList.remove("correct", "incorrect");
    }
  });
}

function updateResponseCounter() {
  const currentQuestions = JSON.parse(localStorage.getItem(`questions-${TEST_ID}`));
  if (!currentQuestions) return;
  const total = currentQuestions.length;
  const selectedInputs = document.querySelectorAll("input[type=radio]:checked");
  const selectedCount = selectedInputs.length;
  
  document.getElementById("response-counter").textContent = `Respostes: ${selectedCount}/${total}`;
  document.getElementById("progress").style.width = `${(selectedCount / total) * 100}%`;

  const respuestas = {};
  selectedInputs.forEach(input => { respuestas[input.name] = input.value; });
  localStorage.setItem(`progress-${TEST_ID}`, JSON.stringify({ total: total, respuestas: respuestas }));
}

function evaluateTest() {
  const questionsDOM = document.querySelectorAll(".question");
  let correctCount = 0;
  let total = questionsDOM.length;

  questionsDOM.forEach((questionEl) => {
    const inputCorrecto = questionEl.querySelector('input[data-correct="true"]');
    const inputMarcado = questionEl.querySelector('input:checked');
    questionEl.querySelectorAll("label").forEach(l => l.classList.remove("correct", "incorrect"));
    inputCorrecto.parentElement.classList.add("correct");

    if (inputMarcado) {
      if (inputMarcado.dataset.correct === "true") correctCount++;
      else inputMarcado.parentElement.classList.add("incorrect");
    }
  });

  const fallos = total - correctCount;
  const nota = ((correctCount / total) * 10).toFixed(2);
  const aprobado = fallos <= 5;

  const scoreDiv = document.getElementById("score");
  scoreDiv.style.display = "block";
  if (aprobado) {
    scoreDiv.innerHTML = `<h2>✅ MISSIÓ COMPLERTA</h2> Nota: ${nota}/10 <br> Errors: ${fallos}`;
    scoreDiv.style.background = "#dcfce7";
    scoreDiv.style.color = "#166534";
  } else {
    scoreDiv.innerHTML = `<h2>❌ GAME OVER</h2> Nota: ${nota}/10 <br> Errors: ${fallos} <br> (Màxim permès: 5)`;
    scoreDiv.style.background = "#fee2e2";
    scoreDiv.style.color = "#991b1b";
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function reiniciarTest() {
    if (confirm("Vols reiniciar la missió? L'ordre de les preguntes canviarà.")) {
        localStorage.removeItem(`questions-${TEST_ID}`);
        localStorage.removeItem(`progress-${TEST_ID}`);
        location.reload();
    }
}

document.addEventListener("change", (e) => {
  if (e.target.matches("input[type=radio]")) {
    updateResponseCounter();
    autoCheckAnswer(e.target.closest(".question"));
  }
});

document.getElementById("submit").addEventListener("click", evaluateTest);
window.addEventListener("DOMContentLoaded", renderTest);