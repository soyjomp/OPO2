const TEST_ID = "tema3"; 
const questions = [
  {
    "question": "Quina és la norma institucional bàsica de cada Comunitat Autònoma?",
    "number": 1,
    "answers": [
      { "text": "La Constitució Espanyola.", "correct": false },
      { "text": "L'Estatut d'Autonomia.", "correct": true },
      { "text": "El Decret Llei.", "correct": false },
      { "text": "La Llei d'Ajudes Locals.", "correct": false }
    ]
  },
  {
    "question": "L'Estatut d'Autonomia és formalment:",
    "number": 2,
    "answers": [
      { "text": "Una llei ordinària.", "correct": false },
      { "text": "Un reglament administratiu.", "correct": false },
      { "text": "Una llei orgànica.", "correct": true },
      { "text": "Un reial decret.", "correct": false }
    ]
  },
  {
    "question": "El dret a l'autonomia de les nacionalitats i regions es reconeix a:",
    "number": 3,
    "answers": [
      { "text": "L'article 1 de la Constitució.", "correct": false },
      { "text": "L'article 2 de la Constitució.", "correct": true },
      { "text": "L'article 14 de la Constitució.", "correct": false },
      { "text": "L'article 55 de la Constitució.", "correct": false }
    ]
  },
  {
    "question": "Quina és la forma política de l'Estat espanyol?",
    "number": 4,
    "answers": [
      { "text": "La República federal.", "correct": false },
      { "text": "La Monarquia parlamentària.", "correct": true },
      { "text": "La República presidencialista.", "correct": false },
      { "text": "L'Estat unitari centralitzat.", "correct": false }
    ]
  },
  {
    "question": "Els valors superiors de l'ordenament jurídic espanyol són:",
    "number": 5,
    "answers": [
      { "text": "Llibertat, justícia, igualtat i pluralisme polític.", "correct": true },
      { "text": "Llibertat, seguretat i benestar social.", "correct": false },
      { "text": "Independència, unitat i solidaritat.", "correct": false },
      { "text": "Cap de les anteriors és correcta.", "correct": false }
    ]
  },
  {
    "question": "L'Estat espanyol es constitueix en un Estat:",
    "number": 6,
    "answers": [
      { "text": "Liberal i centralitzat.", "correct": false },
      { "text": "Social i democràtic de dret.", "correct": true },
      { "text": "Autonòmic i absolutista.", "correct": false },
      { "text": "Independent i republicà.", "correct": false }
    ]
  },
  {
    "question": "Segons la Constitució, s'ha de considerar el 'poble' com a:",
    "number": 7,
    "answers": [
      { "text": "Un conjunt d'institucions públiques.", "correct": false },
      { "text": "Un conjunt d'individus.", "correct": true },
      { "text": "Exclusivament els representants al Parlament.", "correct": false },
      { "text": "Els partits polítics legalment constituïts.", "correct": false }
    ]
  },
  {
    "question": "Quants articles comprèn el Títol I de la Constitució Espanyola?",
    "number": 8,
    "answers": [
      { "text": "De l'1 al 9.", "correct": false },
      { "text": "Del 10 al 55.", "correct": true },
      { "text": "Del 56 al 169.", "correct": false },
      { "text": "De l'11 al 30.", "correct": false }
    ]
  },
  {
    "question": "El Títol I de la Constitució s'anomena:",
    "number": 9,
    "answers": [
      { "text": "De la Corona.", "correct": false },
      { "text": "Dels drets i deures fonamentals.", "correct": true },
      { "text": "De les Corts Generals.", "correct": false },
      { "text": "De l'organització territorial de l'Estat.", "correct": false }
    ]
  },
  {
    "question": "La majoria d'edat a Espanya s'estableix als:",
    "number": 10,
    "answers": [
      { "text": "16 anys.", "correct": false },
      { "text": "18 anys.", "correct": true },
      { "text": "21 anys.", "correct": false },
      { "text": "25 anys.", "correct": false }
    ]
  },
  {
    "question": "El Capítol Segon del Títol I es divideix en:",
    "number": 11,
    "answers": [
      { "text": "Dues seccions.", "correct": true },
      { "text": "Tres seccions.", "correct": false },
      { "text": "Quatre seccions.", "correct": false },
      { "text": "No té seccions.", "correct": false }
    ]
  },
  {
    "question": "Els drets fonamentals de la Secció primera només poden ser regulats per:",
    "number": 12,
    "answers": [
      { "text": "Llei ordinària.", "correct": false },
      { "text": "Reial decret llei.", "correct": false },
      { "text": "Llei orgànica.", "correct": true },
      { "text": "Reglament municipal.", "correct": false }
    ]
  },
  {
    "question": "La Secció primera del Capítol segon del Títol I inclou el dret a:",
    "number": 13,
    "answers": [
      { "text": "La propietat privada.", "correct": false },
      { "text": "La llibertat i a la seguretat (Article 17).", "correct": true },
      { "text": "Defensar Espanya.", "correct": false },
      { "text": "L'herència.", "correct": false }
    ]
  },
  {
    "question": "L'article 14 estableix la igualtat davant la llei prohibint la discriminació per raó de:",
    "number": 14,
    "answers": [
      { "text": "L'estat de salut de la persona.", "correct": false },
      { "text": "Naixença, raça, sexe, religió o opinió.", "correct": true },
      { "text": "El fet de tenir antecedents penals.", "correct": false },
      { "text": "El nivell d'estudis assolits.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 15 de la Constitució, està expressament prohibida:",
    "number": 15,
    "answers": [
      { "text": "La llibertat de culte.", "correct": false },
      { "text": "La pena de mort.", "correct": true },
      { "text": "L'associació sindical.", "correct": false },
      { "text": "La circulació entre comunitats.", "correct": false }
    ]
  },
  {
    "question": "L'article 16 garanteix la llibertat ideològica i religiosa, establint que ningú pot ser obligat a:",
    "number": 16,
    "answers": [
      { "text": "Declarar sobre la seva ideologia o creences.", "correct": true },
      { "text": "Pagar impostos d'acord amb la seva capacitat.", "correct": false },
      { "text": "Participar en les eleccions.", "correct": false },
      { "text": "Tenir un domicili.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 17, ningú podrà ser privat de la seva llibertat excepte:",
    "number": 17,
    "answers": [
      { "text": "Per ordre d'un agent de la policia.", "correct": false },
      { "text": "Per ordre d'un jutge.", "correct": true },
      { "text": "Per petició d'un ciutadà qualsevol.", "correct": false },
      { "text": "Per decisió d'un Alcalde.", "correct": false }
    ]
  },
  {
    "question": "Tota persona detinguda ha de ser informada immediatament dels seus drets i no podrà ser:",
    "number": 18,
    "answers": [
      { "text": "Obligada a declarar.", "correct": true },
      { "text": "Detinguda més de 12 hores.", "correct": false },
      { "text": "Privada d'assistència sanitària.", "correct": false },
      { "text": "Cap de les anteriors és certa.", "correct": false }
    ]
  },
  {
    "question": "El dret a la intimitat personal i familiar i a la pròpia imatge es regula a:",
    "number": 19,
    "answers": [
      { "text": "L'article 15.", "correct": false },
      { "text": "L'article 18.", "correct": true },
      { "text": "L'article 21.", "correct": false },
      { "text": "L'article 23.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb l'article 18, es pot entrar al domicili d'una persona sense el seu consentiment si:",
    "number": 20,
    "answers": [
      { "text": "Hi ha una sospita informal de robatori.", "correct": false },
      { "text": "Existeix resolució judicial o en cas de flagrant delicte.", "correct": true },
      { "text": "Qualsevol funcionari públic ho demana.", "correct": false },
      { "text": "Un veí ho sol·licita.", "correct": false }
    ]
  },
  {
    "question": "El dret de residència i circulació permet moure's lliurement per:",
    "number": 21,
    "answers": [
      { "text": "Només dins de la pròpia província.", "correct": false },
      { "text": "El territori nacional.", "correct": true },
      { "text": "Exclusivament dins de la Unió Europea.", "correct": false },
      { "text": "Només al municipi de residència.", "correct": false }
    ]
  },
  {
    "question": "L'article 20 estableix la llibertat d'expressió. Sobre la censura prèvia, la Constitució determina que:",
    "number": 22,
    "answers": [
      { "text": "Existeix per a casos de seguretat nacional.", "correct": false },
      { "text": "No existeix la censura prèvia.", "correct": true },
      { "text": "Està permesa només a les televisions públiques.", "correct": false },
      { "text": "És obligatòria en publicacions impreses.", "correct": false }
    ]
  },
  {
    "question": "El dret de reunió reconegut en l'article 21 exigeix que sigui de caràcter:",
    "number": 23,
    "answers": [
      { "text": "Pacífic i sense armes.", "correct": true },
      { "text": "Armat i violent.", "correct": false },
      { "text": "Religiós exclusivament.", "correct": false },
      { "text": "Financer i empresarial.", "correct": false }
    ]
  },
  {
    "question": "El dret d'associació té el límit que no es poden crear associacions per:",
    "number": 24,
    "answers": [
      { "text": "Assolir objectius polítics.", "correct": false },
      { "text": "Cometre delictes.", "correct": true },
      { "text": "Defensar els drets dels treballadors.", "correct": false },
      { "text": "Organitzar activitats d'oci.", "correct": false }
    ]
  },
  {
    "question": "El dret a participar en els afers públics permet als ciutadans:",
    "number": 25,
    "answers": [
      { "text": "Votar i ser candidats en les eleccions.", "correct": true },
      { "text": "Modificar la Constitució directament.", "correct": false },
      { "text": "Exercir com a jutges del Tribunal Constitucional automàticament.", "correct": false },
      { "text": "Treballar a l'Administració sense cap requisit.", "correct": false }
    ]
  },
  {
    "question": "El dret a la tutela judicial efectiva sense que pugui haver indefensió es troba a:",
    "number": 26,
    "answers": [
      { "text": "L'article 20.", "correct": false },
      { "text": "L'article 24.", "correct": true },
      { "text": "L'article 28.", "correct": false },
      { "text": "L'article 17.", "correct": false }
    ]
  },
  {
    "question": "L'article 27 assenyala que l'ensenyament bàsic és:",
    "number": 27,
    "answers": [
      { "text": "Obligatori i gratuït.", "correct": true },
      { "text": "Lliure i de pagament.", "correct": false },
      { "text": "Obligatori només fins als 12 anys.", "correct": false },
      { "text": "Exclusivament privat.", "correct": false }
    ]
  },
  {
    "question": "L'article 28 reconeix el dret a:",
    "number": 28,
    "answers": [
      { "text": "Estar sindicat i fer vaga.", "correct": true },
      { "text": "La inviolabilitat del domicili.", "correct": false },
      { "text": "La propietat privada.", "correct": false },
      { "text": "L'honor i a la intimitat.", "correct": false }
    ]
  },
  {
    "question": "L'article 29 garanteix el dret de petició, que permet als ciutadans:",
    "number": 29,
    "answers": [
      { "text": "Rebre subsidis econòmics directament.", "correct": false },
      { "text": "Dirigir-se als poders públics per fer conèixer un fet o queixa.", "correct": true },
      { "text": "Elegir directament els membres del Poder Judicial.", "correct": false },
      { "text": "Modificar les lleis del Parlament.", "correct": false }
    ]
  },
  {
    "question": "Els drets de la secció segona del Títol I es regulen mitjançant:",
    "number": 30,
    "answers": [
      { "text": "Llei orgànica.", "correct": false },
      { "text": "Llei ordinària.", "correct": true },
      { "text": "Decret legislatiu.", "correct": false },
      { "text": "Reglament de la Unió Europea.", "correct": false }
    ]
  },
  {
    "question": "Segons la secció segona, és un deure dels ciutadans sostenir les despeses públiques mitjançant:",
    "number": 31,
    "answers": [
      { "text": "El pagament d'impostos segons la seva capacitat econòmica.", "correct": true },
      { "text": "Treballar per a l'Estat obligatòriament.", "correct": false },
      { "text": "Donacions voluntàries als ajuntaments.", "correct": false },
      { "text": "El servei militar permanent.", "correct": false }
    ]
  },
  {
    "question": "Si una persona és privada dels seus béns per causa d'utilitat pública o interès social, té dret a:",
    "number": 32,
    "answers": [
      { "text": "Cap compensació.", "correct": false },
      { "text": "Una indemnització.", "correct": true },
      { "text": "Un nou pis de titularitat pública.", "correct": false },
      { "text": "L'exempció d'impostos de per vida.", "correct": false }
    ]
  },
  {
    "question": "El dret a contraure matrimoni segons la secció segona s'estableix amb:",
    "number": 33,
    "answers": [
      { "text": "Plena igualtat jurídica entre l'home i la dona.", "correct": true },
      { "text": "Diferència de drets segons el sexe.", "correct": false },
      { "text": "Un límit d'edat de 25 anys.", "correct": false },
      { "text": "L'autorització del Ministeri de Justícia.", "correct": false }
    ]
  },
  {
    "question": "Tothom té el deure de treballar i el dret al treball, que garanteix la llibertat de:",
    "number": 34,
    "answers": [
      { "text": "L'empresari per acomiadar lliurement.", "correct": false },
      { "text": "L'Estat per assignar un lloc de treball.", "correct": false },
      { "text": "L'exercici de la llibertat d'empresa.", "correct": true },
      { "text": "Els sindicats per fixar els preus de mercat.", "correct": false }
    ]
  },
  {
    "question": "Els drets del Títol I es consideren de caràcter:",
    "number": 35,
    "answers": [
      { "text": "Col·lectiu i institucional.", "correct": false },
      { "text": "Individual per als capítols 1 i 2.", "correct": true },
      { "text": "Corporatiu exclusivament.", "correct": false },
      { "text": "Estatals.", "correct": false }
    ]
  },
  {
    "question": "Quin article de la Constitució reconeix el dret a gaudir d'un medi ambient adequat per al desenvolupament de la persona?",
    "number": 36,
    "answers": [
      { "text": "L'article 14.", "correct": false },
      { "text": "L'article 25.", "correct": false },
      { "text": "L'article 33.", "correct": false },
      { "text": "L'article 45.", "correct": true }
    ]
  },
  {
    "question": "El Títol I s'estructura en capítols. El Capítol Primer tracta sobre:",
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
    "question": "Segons l'article 4 de la Constitució, quina és la bandera de les Comunitats Autònomes?",
    "number": 39,
    "answers": [
      { "text": "La mateixa que l'estatal però amb un escut propi.", "correct": false },
      { "text": "No en poden tenir de pròpia.", "correct": false },
      { "text": "La que reconeguin els seus Estatuts.", "correct": true },
      { "text": "La que decideixi el Senat.", "correct": false }
    ]
  },
  {
    "question": "L'Estatut d'Autonomia de Catalunya regula les normes essencials de convivència en l'àmbit territorial de:",
    "number": 40,
    "answers": [
      { "text": "Tota la Unió Europea.", "correct": false },
      { "text": "La Comunitat Autònoma.", "correct": true },
      { "text": "Exclusivament l'Àrea Metropolitana de Barcelona.", "correct": false },
      { "text": "L'Estat en la seva totalitat.", "correct": false }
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