const TEST_ID = "tema1"; 
const questions = [
  {
    "question": "La Constitució Espanyola de 1978 consta de:",
    "number": 1,
    "answers": [
      { "text": "169 articles, 10 títols, un títol preliminar i diverses disposicions.", "correct": true },
      { "text": "165 articles, 11 títols i 4 disposicions addicionals.", "correct": false },
      { "text": "172 articles i 10 títols incloent el preliminar.", "correct": false },
      { "text": "150 articles i 9 títols.", "correct": false }
    ]
  },
  {
    "question": "Quantes Disposicions Transitòries té la CE?",
    "number": 2,
    "answers": [
      { "text": "4", "correct": false },
      { "text": "9", "correct": true },
      { "text": "1", "correct": false },
      { "text": "2", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 1, Espanya es constitueix en un Estat:",
    "number": 3,
    "answers": [
      { "text": "Social i democràtic de Dret.", "correct": true },
      { "text": "Liberal i democràtic.", "correct": false },
      { "text": "Centralitzat i social.", "correct": false },
      { "text": "Autonòmic i de Dret.", "correct": false }
    ]
  },
  {
    "question": "Quin article estableix que la capital de l'Estat és la vila de Madrid?",
    "number": 4,
    "answers": [
      { "text": "Article 4", "correct": false },
      { "text": "Article 5", "correct": true },
      { "text": "Article 6", "correct": false },
      { "text": "Article 2", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 9.2, a qui correspon promoure les condicions perquè la llibertat i la igualtat de l'individu siguin reals i efectives?",
    "number": 5,
    "answers": [
      { "text": "Als poders públics.", "correct": true },
      { "text": "Al Rei.", "correct": false },
      { "text": "A les Corts Generals.", "correct": false },
      { "text": "A la Justícia.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 6 de la CE estableix que els partits polítics:",
    "number": 6,
    "answers": [
      { "text": "Són expressió del pluralisme polític i concorren a la formació de la voluntat popular.", "correct": true },
      { "text": "Són òrgans de l'Estat per a la gestió administrativa.", "correct": false },
      { "text": "Poden tenir una estructura interna no democràtica.", "correct": false },
      { "text": "Són creats directament pel Rei.", "correct": false }
    ]
  },
  {
    "question": "Quin article serveix de 'clau' o introducció al Títol I, parlant de la dignitat de la persona?",
    "number": 7,
    "answers": [
      { "text": "Article 1", "correct": false },
      { "text": "Article 10", "correct": true },
      { "text": "Article 14", "correct": false },
      { "text": "Article 11", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 11, cap espanyol d'origen:",
    "number": 8,
    "answers": [
      { "text": "Podrà ser privat de la seva nacionalitat.", "correct": true },
      { "text": "Podrà renunciar a la seva nacionalitat.", "correct": false },
      { "text": "Podrà tenir doble nacionalitat.", "correct": false },
      { "text": "Podrà viure fora d'Espanya.", "correct": false }
    ]
  },
  {
    "question": "L'Article 14 (Igualtat davant la llei) es troba:",
    "number": 9,
    "answers": [
      { "text": "Dins del Capítol Primer del Títol I.", "correct": false },
      { "text": "Com a article previ a la Secció 1a del Capítol Segon.", "correct": true },
      { "text": "Al Títol Preliminar.", "correct": false },
      { "text": "Al Capítol Tercer.", "correct": false }
    ]
  },
  {
    "question": "Quin d'aquests drets NO és un dret fonamental de la Secció 1a (Art. 15-29)?",
    "number": 10,
    "answers": [
      { "text": "Dret a la vida (Art. 15).", "correct": false },
      { "text": "Dret a la llibertat sindical (Art. 28).", "correct": false },
      { "text": "Dret a la propietat privada (Art. 33).", "correct": true },
      { "text": "Dret a l'educació (Art. 27).", "correct": false }
    ]
  },
  {
    "question": "L'Art. 18.2 declara que el domicili és inviolable. En quin cas es pot entrar sense consentiment?",
    "number": 11,
    "answers": [
      { "text": "Amb resolució judicial o en cas de flagrant delicte.", "correct": true },
      { "text": "Sempre que hi hagi sospita de robatori.", "correct": false },
      { "text": "Per ordre de qualsevol funcionari públic.", "correct": false },
      { "text": "Només amb el permís del propietari.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 20 protegeix el dret a:",
    "number": 12,
    "answers": [
      { "text": "Expressar i difondre lliurement els pensaments, idees i opinions.", "correct": true },
      { "text": "Reunir-se pacíficament.", "correct": false },
      { "text": "Circular pel territori nacional.", "correct": false },
      { "text": "Triar residència.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 27, l'ensenyament bàsic és:",
    "number": 13,
    "answers": [
      { "text": "Obligatori i gratuït.", "correct": true },
      { "text": "Lliure i voluntari.", "correct": false },
      { "text": "Només obligatori fins als 12 anys.", "correct": false },
      { "text": "De pagament a les universitats.", "correct": false }
    ]
  },
  {
    "question": "Quin article reconeix el dret a la protecció de la salut (Principi Rector)?",
    "number": 14,
    "answers": [
      { "text": "Article 43", "correct": true },
      { "text": "Article 15", "correct": false },
      { "text": "Article 18", "correct": false },
      { "text": "Article 45", "correct": false }
    ]
  },
  {
    "question": "L'Art. 30 estableix que els espanyols tenen el dret i el deure de:",
    "number": 15,
    "answers": [
      { "text": "Defensar Espanya.", "correct": true },
      { "text": "Treballar.", "correct": false },
      { "text": "Votar.", "correct": false },
      { "text": "Pagar impostos.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 32 regula que l'home i la dona tenen dret a contraure matrimoni amb:",
    "number": 16,
    "answers": [
      { "text": "Plena igualtat jurídica.", "correct": true },
      { "text": "Permís patern.", "correct": false },
      { "text": "Consentiment del Rei.", "correct": false },
      { "text": "Edat mínima de 21 anys.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 33 (Propietat privada) estableix que la funció social d'aquests drets:",
    "number": 17,
    "answers": [
      { "text": "Delimitarà el seu contingut, d'acord amb les lleis.", "correct": true },
      { "text": "Permet l'expropiació sense indemnització.", "correct": false },
      { "text": "És absoluta i no té límits.", "correct": false },
      { "text": "Només s'aplica a les empreses públiques.", "correct": false }
    ]
  },
  {
    "question": "Quin article estableix el dret a gaudir d'un medi ambient adequat (clau per a Parcs i Jardins)?",
    "number": 18,
    "answers": [
      { "text": "Article 45", "correct": true },
      { "text": "Article 43", "correct": false },
      { "text": "Article 47", "correct": false },
      { "text": "Article 50", "correct": false }
    ]
  },
  {
    "question": "Quins drets estan protegits pel procediment basat en els principis de preferència i sumarietat (Art. 53.2)?",
    "number": 19,
    "answers": [
      { "text": "L'Art. 14 i la Secció 1a del Capítol Segon.", "correct": true },
      { "text": "Tot el Títol I.", "correct": false },
      { "text": "Només l'Art. 15 (Dret a la vida).", "correct": false },
      { "text": "Els articles 30 al 38.", "correct": false }
    ]
  },
  {
    "question": "El Defensor del Poble (Art. 54) és l'alt comissionat de:",
    "number": 20,
    "answers": [
      { "text": "Les Corts Generals.", "correct": true },
      { "text": "El Govern.", "correct": false },
      { "text": "El Rei.", "correct": false },
      { "text": "El Tribunal Constitucional.", "correct": false }
    ]
  },
  {
    "question": "El desenvolupament dels drets fonamentals i llibertats públiques (Art. 15-29) s'ha de fer per:",
    "number": 21,
    "answers": [
      { "text": "Llei Orgànica.", "correct": true },
      { "text": "Llei Ordinària.", "correct": false },
      { "text": "Decret Llei.", "correct": false },
      { "text": "Reglament Municipal.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 53.3 diu que el reconeixement, el respecte i la protecció dels Principis Rectors (Cap. III) informaran:",
    "number": 22,
    "answers": [
      { "text": "La legislació positiva, la pràctica judicial i l'actuació dels poders públics.", "correct": true },
      { "text": "Només les ordenances municipals.", "correct": false },
      { "text": "Exclusivament al Tribunal Supremo.", "correct": false },
      { "text": "La Constitució en la seva totalitat.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 55 preveu la suspensió de drets quan es declari l'estat d':",
    "number": 23,
    "answers": [
      { "text": "Excepció o Setge.", "correct": true },
      { "text": "Alarma.", "correct": false },
      { "text": "Guerra civil.", "correct": false },
      { "text": "Emergència nacional.", "correct": false }
    ]
  },
  {
    "question": "Quin d'aquests drets NO es pot suspendre mai, ni en estat de setge?",
    "number": 24,
    "answers": [
      { "text": "Dret a la tutela judicial efectiva (Art. 24).", "correct": true },
      { "text": "Dret a la inviolabilitat del domicili.", "correct": false },
      { "text": "Llibertat de circulació.", "correct": false },
      { "text": "Secret de les comunicacions.", "correct": false }
    ]
  },
  {
    "question": "La suspensió individual de drets (Art. 55.2) s'aplica a persones relacionades amb:",
    "number": 25,
    "answers": [
      { "text": "Bandas armades o elements terroristes.", "correct": true },
      { "text": "Delictes comuns de robatori.", "correct": false },
      { "text": "Impagament d'impostos.", "correct": false },
      { "text": "Vagues il·legals.", "correct": false }
    ]
  },
  {
    "question": "En la suspensió individual de drets, és necessari:",
    "number": 26,
    "answers": [
      { "text": "Intervenció judicial i control parlamentari.", "correct": true },
      { "text": "Només permís de la policia.", "correct": false },
      { "text": "Ordre directa de l'Alcalde.", "correct": false },
      { "text": "No cal cap control.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 22 regula el dret d'associació. Les associacions secretes i les de caràcter paramilitar estan:",
    "number": 27,
    "answers": [
      { "text": "Prohibides.", "correct": true },
      { "text": "Permeses amb registre.", "correct": false },
      { "text": "Sotmeses a vigilància especial.", "correct": false },
      { "text": "Permeses només per a l'exèrcit.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 25 estableix que les penes privatives de llibertat estaran orientades a:",
    "number": 28,
    "answers": [
      { "text": "La reeducació i la reinserció social.", "correct": true },
      { "text": "El càstig i el treball forçat.", "correct": false },
      { "text": "L'aïllament del delinqüent.", "correct": false },
      { "text": "La vigilància perpètua.", "correct": false }
    ]
  },
  {
    "question": "El dret de petició (Art. 29) es pot exercir de forma:",
    "number": 29,
    "answers": [
      { "text": "Individual o col·lectiva, per escrit.", "correct": true },
      { "text": "Només individual i oralment.", "correct": false },
      { "text": "Només a través de partits polítics.", "correct": false },
      { "text": "A través del Rei.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 31 estableix que el sistema tributari es basarà en els principis de:",
    "number": 30,
    "answers": [
      { "text": "Igualtat i progressivitat, sense caràcter confiscatori.", "correct": true },
      { "text": "Llibertat de pagament.", "correct": false },
      { "text": "Quota fixa per a tots els ciutadans.", "correct": false },
      { "text": "Impostos indirectes només.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 37.2, es reconeix el dret dels treballadors i empresaris a adoptar mesures de:",
    "number": 31,
    "answers": [
      { "text": "Conflicte col·lectiu.", "correct": true },
      { "text": "Acomiadament lliure.", "correct": false },
      { "text": "Tancament permanent.", "correct": false },
      { "text": "Vaga només per als empresaris.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 39 assegura la protecció social, econòmica i jurídica de:",
    "number": 32,
    "answers": [
      { "text": "La família.", "correct": true },
      { "text": "Les empreses.", "correct": false },
      { "text": "Els sindicats.", "correct": false },
      { "text": "L'Administració.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 41 diu que els poders públics mantindran un règim públic de:",
    "number": 33,
    "answers": [
      { "text": "Seguretat Social per a tots els ciutadans.", "correct": true },
      { "text": "Assegurances privades obligatòries.", "correct": false },
      { "text": "Treball garantit.", "correct": false },
      { "text": "Ajudes només per a l'habitatge.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Art. 47, els poders públics promouran les condicions per fer efectiu el dret a:",
    "number": 34,
    "answers": [
      { "text": "Un habitatge digne i adequat.", "correct": true },
      { "text": "Un cotxe oficial.", "correct": false },
      { "text": "Treballar a l'Ajuntament.", "correct": false },
      { "text": "Viatjar gratis.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 49 tracta sobre la previsió, tractament i integració dels:",
    "number": 35,
    "answers": [
      { "text": "Disminuïts físics, sensorials i psíquics (Persones amb discapacitat).", "correct": true },
      { "text": "Joves.", "correct": false },
      { "text": "Consumidors.", "correct": false },
      { "text": "Esportistes.", "correct": false }
    ]
  },
  {
    "question": "L'Art. 51 estableix que els poders públics garantiran la defensa dels:",
    "number": 36,
    "answers": [
      { "text": "Consumidors i usuaris.", "correct": true },
      { "text": "Funcionaris.", "correct": false },
      { "text": "Polítics.", "correct": false },
      { "text": "Bancs.", "correct": false }
    ]
  },
  {
    "question": "Quin d'aquests articles NO es pot suspendre durant l'estat d'excepció (Art. 55.1)?",
    "number": 37,
    "answers": [
      { "text": "Article 14 (Igualtat).", "correct": true },
      { "text": "Article 17 (Llibertat i seguretat).", "correct": false },
      { "text": "Article 18.2 (Domicili).", "correct": false },
      { "text": "Article 19 (Circulació).", "correct": false }
    ]
  },
  {
    "question": "El títol I s'estructura en:",
    "number": 38,
    "answers": [
      { "text": "5 capítols precedits de l'article 10.", "correct": true },
      { "text": "4 capítols i una secció.", "correct": false },
      { "text": "10 seccions.", "correct": false },
      { "text": "Articles de l'1 al 169.", "correct": false }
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