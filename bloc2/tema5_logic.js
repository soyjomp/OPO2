const TEST_ID = "tema5"; 
const questions = [
  {
    "question": "Segons la Constitució espanyola, l'Estat s'organitza territorialment en:",
    "number": 1,
    "answers": [
      { "text": "Districtes, províncies i Comunitats autònomes.", "correct": false },
      { "text": "Municipis, províncies i Comunitats autònomes.", "correct": true },
      { "text": "Illes, comarques i províncies.", "correct": false },
      { "text": "Àrees metropolitanes i municipis exclusivament.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb la Llei reguladora de les bases del règim local, quina de les següents és una entitat local territorial?",
    "number": 2,
    "answers": [
      { "text": "La Mancomunitat.", "correct": false },
      { "text": "El Consell Comarcal.", "correct": false },
      { "text": "La província.", "correct": true },
      { "text": "L'empresa pública municipal.", "correct": false }
    ]
  },
  {
    "question": "Com es defineix el municipi en l'àmbit de l'organització territorial?",
    "number": 3,
    "answers": [
      { "text": "L'entitat bàsica de l'organització territorial de l'Estat.", "correct": true },
      { "text": "Una agrupació de províncies.", "correct": false },
      { "text": "Un ens autònom de caràcter privat.", "correct": false },
      { "text": "Un òrgan de gestió exclusivament estatal.", "correct": false }
    ]
  },
  {
    "question": "Quines són les entitats locals integrades pels municipis de grans aglomeracions urbanes que requereixen planificació conjunta?",
    "number": 4,
    "answers": [
      { "text": "Les mancomunitats de municipis.", "correct": false },
      { "text": "Les comarques.", "correct": false },
      { "text": "Les àrees metropolitanes.", "correct": true },
      { "text": "Els instituts municipals.", "correct": false }
    ]
  },
  {
    "question": "L'estatut d'una illa amb potestats administratives pròpies en els arxipèlags s'exerceix a través de:",
    "number": 5,
    "answers": [
      { "text": "Consells insulars.", "correct": true },
      { "text": "Mancomunitats de província.", "correct": false },
      { "text": "Consorcis de salut.", "correct": false },
      { "text": "Empreses municipals.", "correct": false }
    ]
  },
  {
    "question": "Segons la Llei municipal i de règim local de Catalunya, quins són els tres elements necessaris del municipi?",
    "number": 6,
    "answers": [
      { "text": "Territori, població i pressupost.", "correct": false },
      { "text": "Territori, població i organització.", "correct": true },
      { "text": "Alcalde, regidors i funcionaris.", "correct": false },
      { "text": "Terme municipal, comarca i província.", "correct": false }
    ]
  },
  {
    "question": "Si es planteja un conflicte de delimitació o alteració d'un terme municipal, quina institució el resol?",
    "number": 7,
    "answers": [
      { "text": "El Govern de l'Estat.", "correct": false },
      { "text": "El Ple de l'Ajuntament.", "correct": false },
      { "text": "La Generalitat.", "correct": true },
      { "text": "El Síndic de Greuges.", "correct": false }
    ]
  },
  {
    "question": "A través de quin document s'adquireix la condició de veí o veïna d'un municipi?",
    "number": 8,
    "answers": [
      { "text": "L'expedient de contractació.", "correct": false },
      { "text": "El registre d'associacions.", "correct": false },
      { "text": "L'empadronament.", "correct": true },
      { "text": "El cens electoral general.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 140 de la Constitució, els regidors seran elegits pel veïnat mitjançant sufragi:",
    "number": 9,
    "answers": [
      { "text": "Lliure, igual, directe i secret.", "correct": true },
      { "text": "Indirecte i restringit.", "correct": false },
      { "text": "Designat directament per l'alcalde.", "correct": false },
      { "text": "Indirecte i per sorteig.", "correct": false }
    ]
  },
  {
    "question": "Quin òrgan de l'Ajuntament té com a funció principal controlar i fiscalitzar els òrgans de govern?",
    "number": 10,
    "answers": [
      { "text": "La Comissió de Govern.", "correct": false },
      { "text": "El Síndic de Greuges.", "correct": false },
      { "text": "El Ple.", "correct": true },
      { "text": "La Gerència d'Ecologia Urbana.", "correct": false }
    ]
  },
  {
    "question": "Qui nomena i revoca els tinents d'alcalde?",
    "number": 11,
    "answers": [
      { "text": "El Ple de l'Ajuntament per majoria absoluta.", "correct": false },
      { "text": "L'alcalde o alcaldessa.", "correct": true },
      { "text": "La Comissió Especial de Comptes.", "correct": false },
      { "text": "Els regidors de l'oposició.", "correct": false }
    ]
  },
  {
    "question": "Quina és la composició màxima de la Comissió de Govern respecte al nombre legal de regidors?",
    "number": 12,
    "answers": [
      { "text": "No pot superar un terç.", "correct": true },
      { "text": "La meitat.", "correct": false },
      { "text": "El 75%.", "correct": false },
      { "text": "La totalitat del ple.", "correct": false }
    ]
  },
  {
    "question": "La Comissió Especial de Comptes és integrada per:",
    "number": 13,
    "answers": [
      { "text": "Només pels membres de l'equip de govern.", "correct": false },
      { "text": "Membres de tots els grups polítics de forma proporcional.", "correct": true },
      { "text": "Exclusivament per funcionaris d'intervenció.", "correct": false },
      { "text": "Per representants de la Generalitat.", "correct": false }
    ]
  },
  {
    "question": "Quants districtes té actualment la ciutat de Barcelona?",
    "number": 14,
    "answers": [
      { "text": "5.", "correct": false },
      { "text": "8.", "correct": false },
      { "text": "10.", "correct": true },
      { "text": "12.", "correct": false }
    ]
  },
  {
    "question": "Quin òrgan crea i regula els districtes dins el municipi?",
    "number": 15,
    "answers": [
      { "text": "El Ple de la Corporació.", "correct": true },
      { "text": "L'alcalde de forma unipersonal.", "correct": false },
      { "text": "La Comissió de Govern.", "correct": false },
      { "text": "El Síndic de Greuges.", "correct": false }
    ]
  },
  {
    "question": "La presidència del districte a Barcelona està a càrrec d'un:",
    "number": 16,
    "answers": [
      { "text": "Ciutadà escollit per sorteig.", "correct": false },
      { "text": "Regidor.", "correct": true },
      { "text": "Director d'Ecologia Urbana.", "correct": false },
      { "text": "Funcionari del cos d'administració general.", "correct": false }
    ]
  },
  {
    "question": "Dins de les competències municipals, la gestió directa es pot dur a terme a través de:",
    "number": 17,
    "answers": [
      { "text": "Una empresa privada externa sense vinculació pública.", "correct": false },
      { "text": "Un organisme autònom local.", "correct": true },
      { "text": "Un contracte de serveis privat i obert.", "correct": false },
      { "text": "Una concessió administrativa sense control de l'ajuntament.", "correct": false }
    ]
  },
  {
    "question": "Els instituts municipals es defineixen jurídicament com a:",
    "number": 18,
    "answers": [
      { "text": "Societats anònimes amb capital 100% privat.", "correct": false },
      { "text": "Entitats públiques empresarials.", "correct": true },
      { "text": "Fundacions privades sense ànim de lucre.", "correct": false },
      { "text": "Òrgans de naturalesa estatal.", "correct": false }
    ]
  },
  {
    "question": "Un exemple d'empresa municipal amb capital íntegrament de l'Ajuntament és:",
    "number": 19,
    "answers": [
      { "text": "Barcelona Activa.", "correct": true },
      { "text": "Ecoparc del Besòs, S.A.", "correct": false },
      { "text": "Cementiris de Barcelona.", "correct": false },
      { "text": "L'Institut Municipal de Parcs i Jardins.", "correct": false }
    ]
  },
  {
    "question": "L'Institut Municipal de Parcs i Jardins de Barcelona és una:",
    "number": 20,
    "answers": [
      { "text": "Societat mercantil mixta privada.", "correct": false },
      { "text": "Entitat pública empresarial local.", "correct": true },
      { "text": "Associació ciutadana voluntària.", "correct": false },
      { "text": "Empresa de capital 100% privat.", "correct": false }
    ]
  },
  {
    "question": "A quina gerència està adscrit l'Institut Municipal de Parcs i Jardins de Barcelona?",
    "number": 21,
    "answers": [
      { "text": "La Gerència adjunta de Medi Ambient i Serveis Urbans.", "correct": true },
      { "text": "La Gerència de Cultura i Educació.", "correct": false },
      { "text": "La Gerència d'Hisenda i Economia.", "correct": false },
      { "text": "El Departament de Selecció de personal.", "correct": false }
    ]
  },
  {
    "question": "De quants membres està format el Consell d'Administració de l'Institut Municipal de Parcs i Jardins?",
    "number": 22,
    "answers": [
      { "text": "4 membres.", "correct": false },
      { "text": "10 membres.", "correct": false },
      { "text": "12 membres.", "correct": true },
      { "text": "16 membres.", "correct": false }
    ]
  },
  {
    "question": "Quantes direccions formen l'organització actual de l'Institut Municipal de Parcs i Jardins?",
    "number": 23,
    "answers": [
      { "text": "2 direccions.", "correct": false },
      { "text": "3 direccions.", "correct": false },
      { "text": "4 direccions.", "correct": true },
      { "text": "5 direccions.", "correct": false }
    ]
  },
  {
    "question": "Quina direcció de l'Institut s'encarrega de dirigir i gestionar els espais verds i l'arbrat de la ciutat?",
    "number": 24,
    "answers": [
      { "text": "La Direcció de Serveis de Conservació.", "correct": true },
      { "text": "La Direcció de Serveis Tècnics i Planificació.", "correct": false },
      { "text": "La Direcció de Serveis Generals.", "correct": false },
      { "text": "La Direcció de Serveis Transversals.", "correct": false }
    ]
  },
  {
    "question": "Quina direcció estableix els paràmetres tècnics i els plans estratègics de l'Institut?",
    "number": 25,
    "answers": [
      { "text": "La Direcció de Serveis de Conservació.", "correct": false },
      { "text": "La Direcció de Serveis Tècnics i Planificació.", "correct": true },
      { "text": "La Direcció de Serveis Generals.", "correct": false },
      { "text": "La Direcció de Serveis Transversals.", "correct": false }
    ]
  },
  {
    "question": "On es publiquen habitualment els processos de selecció de personal de l'Institut Municipal de Parcs i Jardins?",
    "number": 26,
    "answers": [
      { "text": "Al DOGC exclusivament.", "correct": false },
      { "text": "A la pàgina d'Oferta Pública d'Ocupació de l'Ajuntament de Barcelona.", "correct": true },
      { "text": "Al BOE de l'Estat.", "correct": false },
      { "text": "Al portal web del Síndic de Greuges.", "correct": false }
    ]
  },
  {
    "question": "Segons l'índex del material, a quina pàgina comença l'estudi sobre l'Institut Municipal de Parcs i Jardins?",
    "number": 27,
    "answers": [
      { "text": "A la pàgina 1.", "correct": false },
      { "text": "A la pàgina 12.", "correct": false },
      { "text": "A la pàgina 14.", "correct": false },
      { "text": "A la pàgina 16.", "correct": true }
    ]
  },
  {
    "question": "L'entitat pública empresarial de l'Institut Municipal de Parcs i Jardins es regeix pel dret privat, excepte en:",
    "number": 28,
    "answers": [
      { "text": "L'organització dels seus esdeveniments esportius.", "correct": false },
      { "text": "El funcionament dels seus òrgans de govern i l'exercici de potestats administratives.", "correct": true },
      { "text": "La gestió dels recursos humans en general.", "correct": false },
      { "text": "El control financer realitzat pel director de l'Institut.", "correct": false }
    ]
  },
  {
    "question": "Quina de les següents funcions pertany a l'Institut Municipal de Parcs i Jardins?",
    "number": 29,
    "answers": [
      { "text": "La gestió integral de l'arbrat viari i les jardineres.", "correct": true },
      { "text": "El transport públic de viatgers de llarga distància.", "correct": false },
      { "text": "La gestió i manteniment dels cementiris comarcals.", "correct": false },
      { "text": "La defensa dels consumidors en fires i mercats.", "correct": false }
    ]
  },
  {
    "question": "Quina àrea funcional garanteix la cobertura dels serveis transversals de l'Ajuntament en relació amb l'Institut?",
    "number": 30,
    "answers": [
      { "text": "La Direcció de Serveis Transversals.", "correct": true },
      { "text": "La Direcció de Serveis de Conservació.", "correct": false },
      { "text": "La Direcció de Serveis Generals.", "correct": false },
      { "text": "El Consell de Districte.", "correct": false }
    ]
  },
  {
    "question": "A quina llicència estan subjectes els continguts del material d'estudi de Parcs i Jardins de l'Ajuntament?",
    "number": 31,
    "answers": [
      { "text": "Creative Commons Reconeixement (by).", "correct": true },
      { "text": "Copyright absolut sense cita prèvia.", "correct": false },
      { "text": "Domini públic sense drets d'autor.", "correct": false },
      { "text": "Llicència comercial restringida.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb la Llei reguladora de les bases del règim local, les Illes són entitats locals de tipus:",
    "number": 32,
    "answers": [
      { "text": "Institucional especial.", "correct": false },
      { "text": "Territorial.", "correct": true },
      { "text": "Privat i autònom.", "correct": false },
      { "text": "Supramunicipal només.", "correct": false }
    ]
  },
  {
    "question": "Quin és el primer nivell de participació ciutadana en els assumptes públics?",
    "number": 33,
    "answers": [
      { "text": "L'Estat.", "correct": false },
      { "text": "La Comunitat Autònoma.", "correct": false },
      { "text": "La Província.", "correct": false },
      { "text": "El municipi.", "correct": true }
    ]
  },
  {
    "question": "L'Institut Cartogràfic de Catalunya dona suport a la Generalitat en l'elaboració de:",
    "number": 34,
    "answers": [
      { "text": "El mapa municipal i comarcal.", "correct": true },
      { "text": "El cens de comerç i fires.", "correct": false },
      { "text": "El pressupost dels districtes.", "correct": false },
      { "text": "El conveni col·lectiu dels parcs.", "correct": false }
    ]
  },
  {
    "question": "Quin tipus de sufragi s'utilitza per a l'elecció dels regidors d'un ajuntament?",
    "number": 35,
    "answers": [
      { "text": "Sufragi universal, indirecte i censatari.", "correct": false },
      { "text": "Sufragi lliure, igual, directe i secret.", "correct": true },
      { "text": "Sufragi de caràcter corporatiu.", "correct": false },
      { "text": "Designació per elecció del Govern central.", "correct": false }
    ]
  },
  {
    "question": "El Ple de l'Ajuntament pot delegar l'exercici de les seves atribucions a l'alcalde i a la Comissió de Govern, llevat de:",
    "number": 36,
    "answers": [
      { "text": "Les que no siguin permeses per la llei.", "correct": true },
      { "text": "Les de caràcter econòmic o tributari.", "correct": false },
      { "text": "Les relacionades amb la policia local.", "correct": false },
      { "text": "Totes les atribucions sense excepció.", "correct": false }
    ]
  },
  {
    "question": "Quina funció correspon a la Direcció de Serveis Generals de l'Institut de Parcs i Jardins?",
    "number": 37,
    "answers": [
      { "text": "Administrar els recursos, recursos humans, i la gestió econòmica i administrativa.", "correct": true },
      { "text": "Dissenyar i planificar els parcs nous.", "correct": false },
      { "text": "Donar assessorament sobre tècniques de jardineria a la ciutadania.", "correct": false },
      { "text": "Coordinar els districtes de la ciutat.", "correct": false }
    ]
  },
  {
    "question": "Quina és la forma política de l'Estat espanyol?",
    "number": 38,
    "answers": [
      { "text": "La República Federal.", "correct": false },
      { "text": "La Monarquia parlamentària.", "correct": true },
      { "text": "L'Estat unitari centralitzat.", "correct": false },
      { "text": "El règim presidencialista.", "correct": false }
    ]
  },
  {
    "question": "Els valors superiors de l'ordenament jurídic espanyol són:",
    "number": 39,
    "answers": [
      { "text": "Llibertat, justícia, igualtat i pluralisme polític.", "correct": true },
      { "text": "Llibertat, seguretat i benestar.", "correct": false },
      { "text": "Solidaritat, unitat i independència.", "correct": false },
      { "text": "Cap de les anteriors és correcta.", "correct": false }
    ]
  },
  {
    "question": "L'Estatut d'Autonomia és formalment:",
    "number": 40,
    "answers": [
      { "text": "Un reglament administratiu.", "correct": false },
      { "text": "Una llei orgànica.", "correct": true },
      { "text": "Una llei ordinària.", "correct": false },
      { "text": "Un Reial Decret llei.", "correct": false }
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