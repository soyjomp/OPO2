const TEST_ID = "tema4"; 
const questions = [
  {
    "question": "Quina és la norma suprema de l'ordenament jurídic espanyol?",
    "number": 1,
    "answers": [
      { "text": "La Llei d'Administració local.", "correct": false },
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
    "question": "Quin dels següents valors superiors de l'ordenament jurídic és recollit a la Constitució?",
    "number": 7,
    "answers": [
      { "text": "Llibertat.", "correct": true },
      { "text": "Eficiència.", "correct": false },
      { "text": "Propietat.", "correct": false },
      { "text": "Sostenibilitat.", "correct": false }
    ]
  },
  {
    "question": "L'Estatut d'Autonomia és formalment una llei de tipus:",
    "number": 8,
    "answers": [
      { "text": "Ordinari.", "correct": false },
      { "text": "Orgànic.", "correct": true },
      { "text": "Decret Llei.", "correct": false },
      { "text": "Decret Legislatiu.", "correct": false }
    ]
  },
  {
    "question": "Quants articles comprèn el Títol I de la Constitució Espanyola?",
    "number": 9,
    "answers": [
      { "text": "De l'1 al 9.", "correct": false },
      { "text": "Del 10 al 55.", "correct": true },
      { "text": "Del 56 al 100.", "correct": false },
      { "text": "De l'11 al 30.", "correct": false }
    ]
  },
  {
    "question": "El Títol I de la Constitució s'anomena:",
    "number": 10,
    "answers": [
      { "text": "Dels drets i deures fonamentals.", "correct": true },
      { "text": "De la Corona.", "correct": false },
      { "text": "De les Corts Generals.", "correct": false },
      { "text": "De l'organització territorial.", "correct": false }
    ]
  },
  {
    "question": "La majoria d'edat a Espanya s'estableix als:",
    "number": 11,
    "answers": [
      { "text": "16 anys.", "correct": false },
      { "text": "18 anys.", "correct": true },
      { "text": "21 anys.", "correct": false },
      { "text": "25 anys.", "correct": false }
    ]
  },
  {
    "question": "Els drets fonamentals de la secció primera només poden ser regulats per:",
    "number": 12,
    "answers": [
      { "text": "Llei ordinària.", "correct": false },
      { "text": "Reial decret.", "correct": false },
      { "text": "Llei orgànica.", "correct": true },
      { "text": "Ordre ministerial.", "correct": false }
    ]
  },
  {
    "question": "Quin tipus de recurs protegeix de manera preferent els drets de la Secció primera?",
    "number": 13,
    "answers": [
      { "text": "El recurs d'empara davant el Tribunal Constitucional.", "correct": true },
      { "text": "El recurs contenciós administratiu.", "correct": false },
      { "text": "El recurs de cassació.", "correct": false },
      { "text": "La denúncia per via d'urgència.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 14 de la Constitució, es prohibeix qualsevol discriminació per raó de:",
    "number": 14,
    "answers": [
      { "text": "Naixença, raça, sexe, religió o opinió.", "correct": true },
      { "text": "L'estat de salut de la persona.", "correct": false },
      { "text": "El nivell d'estudis assolits.", "correct": false },
      { "text": "El fet de tenir antecedents penals.", "correct": false }
    ]
  },
  {
    "question": "L'article 15 de la Constitució estableix de forma expressa la prohibició de:",
    "number": 15,
    "answers": [
      { "text": "La llibertat de circulació.", "correct": false },
      { "text": "La pena de mort.", "correct": true },
      { "text": "La llibertat de culte.", "correct": false },
      { "text": "L'associació sindical.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 16, ningú pot ser obligat a declarar sobre la seva:",
    "number": 16,
    "answers": [
      { "text": "Capacitat econòmica.", "correct": false },
      { "text": "Ideologia, religió o creences.", "correct": true },
      { "text": "Professió o ocupació.", "correct": false },
      { "text": "Lloc de naixement.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 17, ningú podrà ser privat de llibertat excepte per:",
    "number": 17,
    "answers": [
      { "text": "Ordre d'un jutge.", "correct": true },
      { "text": "Decisió de la policia.", "correct": false },
      { "text": "Acord de l'ajuntament.", "correct": false },
      { "text": "Petició d'un ciutadà.", "correct": false }
    ]
  },
  {
    "question": "Tota persona detinguda ha de ser informada dels seus drets i no podrà ser:",
    "number": 18,
    "answers": [
      { "text": "Detinguda més de 12 hores.", "correct": false },
      { "text": "Obligada a declarar.", "correct": true },
      { "text": "Privada d'assistència sanitària.", "correct": false },
      { "text": "Cap de les anteriors és correcta.", "correct": false }
    ]
  },
  {
    "question": "Quin dret de l'article 18 protegeix el domicili contra entrades no autoritzades?",
    "number": 19,
    "answers": [
      { "text": "El dret a la intimitat personal.", "correct": false },
      { "text": "El dret a la inviolabilitat del domicili.", "correct": true },
      { "text": "El dret a la pròpia imatge.", "correct": false },
      { "text": "El dret a la seguretat personal.", "correct": false }
    ]
  },
  {
    "question": "L'article 19 garanteix el dret a:",
    "number": 20,
    "answers": [
      { "text": "Participar en els afers públics.", "correct": false },
      { "text": "Residència i circulació lliure.", "correct": true },
      { "text": "Exercir el dret de vaga.", "correct": false },
      { "text": "La propietat privada.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 20, sobre la llibertat d'expressió, existeix la censura prèvia?",
    "number": 21,
    "answers": [
      { "text": "Sí, per motius de seguretat de l'Estat.", "correct": false },
      { "text": "Sí, en casos d'emergència nacional.", "correct": false },
      { "text": "No existeix la censura prèvia.", "correct": true },
      { "text": "Només a la televisió pública.", "correct": false }
    ]
  },
  {
    "question": "L'article 21 de la Constitució reconeix el dret de:",
    "number": 22,
    "answers": [
      { "text": "Reunió pacífica.", "correct": true },
      { "text": "Propietat privada.", "correct": false },
      { "text": "Treballar.", "correct": false },
      { "text": "Petició als poders públics.", "correct": false }
    ]
  },
  {
    "question": "El dret d'associació té com a límit que no es poden crear associacions per:",
    "number": 23,
    "answers": [
      { "text": "Assolir objectius polítics.", "correct": false },
      { "text": "Cometre delictes.", "correct": true },
      { "text": "Defensar els drets dels treballadors.", "correct": false },
      { "text": "Organitzar activitats culturals.", "correct": false }
    ]
  },
  {
    "question": "El dret a la tutela judicial efectiva (article 24) té com a objectiu evitar:",
    "number": 24,
    "answers": [
      { "text": "La indefensió.", "correct": true },
      { "text": "El pagament d'impostos elevats.", "correct": false },
      { "text": "La vulneració del medi ambient.", "correct": false },
      { "text": "L'ús de l'assistència lletrada.", "correct": false }
    ]
  },
  {
    "question": "L'article 27 assenyala que l'ensenyament bàsic és:",
    "number": 25,
    "answers": [
      { "text": "Obligatori i gratuït.", "correct": true },
      { "text": "Voluntari i de pagament.", "correct": false },
      { "text": "Obligatori només per als nens fins als 14 anys.", "correct": false },
      { "text": "Exclusivament privat i laic.", "correct": false }
    ]
  },
  {
    "question": "L'article 28 reconeix el dret a:",
    "number": 26,
    "answers": [
      { "text": "Estar sindicat i fer vaga.", "correct": true },
      { "text": "La inviolabilitat del domicili.", "correct": false },
      { "text": "La propietat privada.", "correct": false },
      { "text": "L'honor i a la intimitat.", "correct": false }
    ]
  },
  {
    "question": "L'Administració Pública a l'ordenament espanyol actua d'acord amb una sèrie de principis. Un d'ells és:",
    "number": 27,
    "answers": [
      { "text": "La submissió absoluta al Govern sense control judicial.", "correct": false },
      { "text": "La plena subjecció a la Llei i al Dret.", "correct": true },
      { "text": "La discrecionalitat sense límits en la despesa.", "correct": false },
      { "text": "La centralització de tots els serveis a Madrid.", "correct": false }
    ]
  },
  {
    "question": "D'entre les tipologies de les administracions públiques, podem destacar l'Administració de l'Estat, l'Autonòmica i l'Administració:",
    "number": 28,
    "answers": [
      { "text": "Privada.", "correct": false },
      { "text": "Local.", "correct": true },
      { "text": "Europea unificada.", "correct": false },
      { "text": "Especial de defensa.", "correct": false }
    ]
  },
  {
    "question": "L'objecte de la Llei del Procediment Administratiu Comú de les Administracions Públiques és regular:",
    "number": 29,
    "answers": [
      { "text": "Les normes de contractació internacional.", "correct": false },
      { "text": "El procediment administratiu comú de les Administracions Públiques.", "correct": true },
      { "text": "La construcció i el manteniment de parcs i jardins.", "correct": false },
      { "text": "El funcionament intern del Tribunal Suprem.", "correct": false }
    ]
  },
  {
    "question": "Segons la Llei del procediment administratiu comú, el seu àmbit d'aplicació s'estén a:",
    "number": 30,
    "answers": [
      { "text": "Només al Sector Públic Institucional.", "correct": false },
      { "text": "Totes les Administracions Públiques.", "correct": true },
      { "text": "Exclusivament al poder legislatiu.", "correct": false },
      { "text": "Totes les empreses privades de l'Estat.", "correct": false }
    ]
  },
  {
    "question": "Els principis constitucionals d'actuació de l'Administració Pública inclouen l'eficàcia, la jerarquia i:",
    "number": 31,
    "answers": [
      { "text": "La descentralització i la desconcentració.", "correct": true },
      { "text": "El monopoli polític.", "correct": false },
      { "text": "L'absolutisme normatiu.", "correct": false },
      { "text": "La participació popular directa en la presa de decisions.", "correct": false }
    ]
  },
  {
    "question": "L'article 45 de la Constitució Espanyola reconeix el dret a:",
    "number": 32,
    "answers": [
      { "text": "La seguretat ciutadana.", "correct": false },
      { "text": "Gaudir d'un medi ambient adequat.", "correct": true },
      { "text": "Vot universal.", "correct": false },
      { "text": "L'educació infantil gratuïta.", "correct": false }
    ]
  },
  {
    "question": "La funció de governar i dirigir l'Administració correspon a:",
    "number": 33,
    "answers": [
      { "text": "El Poder Judicial.", "correct": false },
      { "text": "Les Corts Generals.", "correct": false },
      { "text": "El Govern i l'Administració.", "correct": true },
      { "text": "El Tribunal de Comptes.", "correct": false }
    ]
  },
  {
    "question": "El principi d'independència del poder judicial implica que els jutges estan sotmesos únicament a:",
    "number": 34,
    "answers": [
      { "text": "La Llei.", "correct": true },
      { "text": "Les ordres del Govern.", "correct": false },
      { "text": "Les directrius del Congrés.", "correct": false },
      { "text": "La voluntat popular.", "correct": false }
    ]
  },
  {
    "question": "El Congrés dels Diputats i el Senat formen conjuntament:",
    "number": 35,
    "answers": [
      { "text": "El Govern de l'Estat.", "correct": false },
      { "text": "Les Corts Generals.", "correct": true },
      { "text": "El Consell General del Poder Judicial.", "correct": false },
      { "text": "El Tribunal Suprem.", "correct": false }
    ]
  },
  {
    "question": "L'article 4 de la Constitució estableix que la bandera de les Comunitats Autònomes serà:",
    "number": 36,
    "answers": [
      { "text": "La mateixa que l'estatal però amb un escut propi.", "correct": false },
      { "text": "No en poden tenir de pròpia.", "correct": false },
      { "text": "La que reconeguin els seus Estatuts.", "correct": true },
      { "text": "La que decideixi el Senat.", "correct": false }
    ]
  },
  {
    "question": "El Títol I s'estructura en capítols. El Capítol Primer s'ocupa de:",
    "number": 37,
    "answers": [
      { "text": "Dels espanyols i els estrangers.", "correct": true },
      { "text": "Dels drets i deures dels ciutadans.", "correct": false },
      { "text": "Dels principis rectors de la política social i econòmica.", "correct": false },
      { "text": "De la Corona i el Govern.", "correct": false }
    ]
  },
  {
    "question": "La Constitució Espanyola va ser sancionada pel Rei el dia:",
    "number": 38,
    "answers": [
      { "text": "6 de desembre de 1978.", "correct": false },
      { "text": "27 de desembre de 1978.", "correct": true },
      { "text": "29 de desembre de 1978.", "correct": false },
      { "text": "1 de gener de 1979.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 31 de la Constitució, el sosteniment de les despeses públiques es fa mitjançant:",
    "number": 39,
    "answers": [
      { "text": "Impostos d'acord amb la capacitat econòmica.", "correct": true },
      { "text": "Treball obligatori per a l'Estat.", "correct": false },
      { "text": "Donacions voluntàries als ajuntaments.", "correct": false },
      { "text": "Impostos indirectes només.", "correct": false }
    ]
  },
  {
    "question": "L'Estatut d'Autonomia de Catalunya és la norma institucional bàsica de la:",
    "number": 40,
    "answers": [
      { "text": "Comunitat Autònoma.", "correct": true },
      { "text": "Diputació Provincial.", "correct": false },
      { "text": "Unió Europea.", "correct": false },
      { "text": "Administració Local de Barcelona.", "correct": false }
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