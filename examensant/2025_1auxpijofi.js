const TEST_ID = "2025_1auxpijofi"; 
const questions = [
  {
    question: "Què s’ha de fer per a que els usuaris només modifiquin les parts dels formulari que han d’emplenar?",
    number: 1,
    answers: [
      { text: "Aplicar una contrasenya a tot el document.", correct: false },
      { text: "Utilitzar el mode lectura.", correct: false },
      { text: "Restringir l’edició del document amb excepcions.", correct: true },
      { text: "Desar-ho com a imatge.", correct: false }
    ]
  },
  {
    question: "En un document de Word amb números de pàgina, quina acció s’ha de dur a terme per a que la numeració comenci per 1 en la segona pàgina?",
    number: 2,
    answers: [
      { text: "Anar a “Peu” > “Edita el peu” i marcar “Primera pàgina diferent”.", correct: false },
      { text: "Anar a “Número de pàgina” > “Format de números de pàgina…” i desmarcar “Continua des de la secció anterior”.", correct: false },
      { text: "En la primera pàgina del document, anar a “Número de pàgina” > “Suprimeix els números”.", correct: false },
      { text: "Anar a “Número de pàgina” > “Format de números de pàgina…” i establir a “Inicia a” el número 2.", correct: true }
    ]
  },
  {
    question: "Quina extensió tenen les plantilles de Word 97-2003?",
    number: 3,
    answers: [
      { text: ".doc", correct: false },
      { text: ".dot", correct: true },
      { text: ".dop", correct: false },
      { text: ".dpo", correct: false }
    ]
  },
  {
    question: "Si un document té comentaris i marques de revisió, però es vol imprimir sense mostrar-los, què s’ha de fer?",
    number: 4,
    answers: [
      { text: "Desmarcar “Imprimeix l’etiquetatge”, que ve marcada por defecte.", correct: true },
      { text: "Accedir a “Impressió personalitzada” i desmarcar “Tot l’etiquetatge”.", correct: false },
      { text: "Marcar “Imprimeix sense l’etiquetatge”.", correct: false },
      { text: "Marcar “Imprimeix només les pàgines”.", correct: false }
    ]
  },
  {
    question: "Per a què serveix l’opció “Estils” de la pestanya \"Inici\" en Word?",
    number: 5,
    answers: [
      { text: "Permet canviar el color de les pàgines del document.", correct: false },
      { text: "Permet editar les capçaleres i peus de pàgina del document.", correct: false },
      { text: "Permet canviar l’orientació de la presentació de les pàgines del document.", correct: false },
      { text: "Permet aplicar un conjunt d’opcions de format al text del document.", correct: true }
    ]
  },
  {
    question: "Quina de les afirmacions següents respecte a la inserció i edició d’imatges en documents de Word és CORRECTA?",
    number: 6,
    answers: [
      { text: "Es pot retallar una imatge per eliminar les parts no desitjades amb el botó “Efectes de la imatge”.", correct: false },
      { text: "És possible girar o voltejar una imatge del document mitjançant l’opció “Gira”.", correct: true },
      { text: "Amb l’opció “Formes” de la pestanya “Inserció”, és possible inserir una imatge des d’un fitxer local prèviament desat al dispositiu de treball.", correct: false },
      { text: "És possible inserir imatges a les capçaleres del document, però no es poden inserir als peus de pàgina.", correct: false }
    ]
  },
  {
    question: "Per ajustar un nou document al format institucional s'utilitza un tema personalitzat de Word, que inclou un conjunt de diferents elements per a que el document tingui l'aparença desitjada. En cas d’aplicar aquest tema personalitzat, quin dels següents elements del document NO es modificaria?",
    number: 7,
    answers: [
      { text: "Mida de la pàgina.", correct: true },
      { text: "Tipus de lletra.", correct: false },
      { text: "Colors.", correct: false },
      { text: "Efectes de format de gràfics.", correct: false }
    ]
  },
  {
    question: "Per comoditat, es vol crear un element de correcció automàtica perquè cada vegada que s’escrigui “ajuntament”, el programa canviï el text i posi “Ajuntament de Barcelona”. Quina ruta s’hauria de seguir per crear aquest element de correcció automàtica en Word?",
    number: 8,
    answers: [
      { text: "Inici > Edició > Cerca.", correct: false },
      { text: "Revisió > Llengua > Tradueix.", correct: false },
      { text: "Inserció > Text > Parts ràpides.", correct: false },
      { text: "Fitxer > Opcions > Correcció.", correct: true }
    ]
  },
  {
    question: "En quina pestanya es troba el botó de comandament “Insereix nota al peu”?",
    number: 9,
    answers: [
      { text: "Referències.", correct: true },
      { text: "Revisió.", correct: false },
      { text: "Inserció.", correct: false },
      { text: "Inici.", correct: false }
    ]
  },
  {
    question: "Quina opció de format del paràgraf permet canviar l’espai entre línies?",
    number: 10,
    answers: [
      { text: "Interlineat.", correct: true },
      { text: "Sagnat.", correct: false },
      { text: "Alineació.", correct: false },
      { text: "Tabulació.", correct: false }
    ]
  },
  {
    question: "Els salts de secció permeten dividir un document en seccions per aplicar diferents configuracions de format. Quina de les següents opcions és un tipus de salt de secció?",
    number: 11,
    answers: [
      { text: "Pàgina en blanc.", correct: false },
      { text: "Columna.", correct: false },
      { text: "Anterior.", correct: false },
      { text: "Continu.", correct: true }
    ]
  },
  {
    question: "Quina eina mostra una finestra o panell que permet navegar pel document, ja sigui per títols, per pàgines o mitjançant la cerca de text o objectes?",
    number: 12,
    answers: [
      { text: "Lectura a pantalla sencera.", correct: false },
      { text: "Subfinestra de navegació.", correct: true },
      { text: "Capçalera i peu.", correct: false },
      { text: "Disposició de la impressió.", correct: false }
    ]
  },
  {
    question: "Quina és la manera més ràpida de crear un nou llibre en Excel?",
    number: 13,
    answers: [
      { text: "Dades > Nou llibre.", correct: false },
      { text: "Prement Ctrl + U.", correct: true },
      { text: "Prement Ctrl + Y.", correct: false },
      { text: "Seleccionant una cel·la i escrivint \"=NouLlibre()\".", correct: false }
    ]
  },
  {
    question: "Com podeu seleccionar un rang de cel·les contigües en un full de càlcul?",
    number: 14,
    answers: [
      { text: "Fent clic en cada cel·la individualment.", correct: false },
      { text: "Prement Alt i seleccionant cada cel·la una per una.", correct: false },
      { text: "Fent clic a la primera cel·la, mantenint premut Shift i seleccionant l’última cel·la del rang.", correct: true },
      { text: "Introduint el rang a la barra de fórmules i prement Esc.", correct: false }
    ]
  },
  {
    question: "Com es pot restringir l’entrada de dades en una cel·la a un rang específic de valors (per exemple que no es puguin introduir valors amb decimals o negatius)?",
    number: 15,
    answers: [
      { text: "\"Revisió\" > \"Protegeix el full\"", correct: false },
      { text: "\"Dades\" > \"Validació de les dades\"", correct: true },
      { text: "\"Inici\" > \"Format condicional\"", correct: false },
      { text: "Utilitzant la funció VALIDA", correct: false }
    ]
  },
  {
    question: "Com pots canviar el format d'una cel·la perquè el seu contingut mostri automàticament el símbol de l'euro (€)?",
    number: 16,
    answers: [
      { text: "Utilitzant la funció EURO().", correct: false },
      { text: "Utilitzant la Vista personalitzada.", correct: false },
      { text: "Utilitzant la funció PRECIO().", correct: false },
      { text: "Utilitzant el format de les cel·les Comptabilitat.", correct: true }
    ]
  },
  {
    question: "Quina funció retorna la data actual en Excel si s’escriu tal com apareix a les opcions de resposta?",
    number: 17,
    answers: [
      { text: "AVUI()", correct: true },
      { text: "DATA()", correct: false },
      { text: "ARA()", correct: false },
      { text: "DIA()", correct: false }
    ]
  },
  {
    question: "A principis d’any s’ha de crear un nou full d’Excel que mantingui les característiques dels fulls dels altres anys. Quina opció permet duplicar un full dins d’un llibre sense perdre la informació?",
    number: 18,
    answers: [
      { text: "Fer clic sobre la tecla Ctrl mentre s’arrossega la pestanya del full.", correct: true },
      { text: "Dades > Eines de dades > Duplicar full.", correct: false },
      { text: "Fer clic amb el botó dret sobre la pestanya del full i seleccionar “Duplicar full”.", correct: false },
      { text: "Amb la pestanya seleccionada, fer clic Ctrl + N.", correct: false }
    ]
  },
  {
    question: "Quina funció permet trobar la mitjana del nombre d’assistents a les activitats celebrades al llarg de tot l’any, si el rang C2:C100 conté els nombres d’assistents?",
    number: 19,
    answers: [
      { text: "=MITJANA.SI (C2:C100)", correct: false },
      { text: "=MITJANA(C2:C100)", correct: true },
      { text: "=SUMA(C2:C100/100)", correct: false },
      { text: "=MEDIANA(C2:C100)", correct: false }
    ]
  },
  {
    question: "Per a què serveix el format condicional en Excel?",
    number: 20,
    answers: [
      { text: "Permet aplicar formats segons criteris específics.", correct: true },
      { text: "Canvia els colors de totes les cel·les automàticament.", correct: false },
      { text: "Esborra les dades de cel·les seleccionades.", correct: false },
      { text: "Calcula valors segons una condició.", correct: false }
    ]
  },
  {
    question: "Què passa si se suprimeix un camp d’una taula dinàmica a Excel?",
    number: 21,
    answers: [
      { text: "Les dades originals també s’eliminen definitivament del full de càlcul.", correct: false },
      { text: "La taula dinàmica es reinicia i cal tornar a inserir tots els camps manualment.", correct: false },
      { text: "Els valors associats al camp eliminat es substitueixen per zeros en la taula dinàmica.", correct: false },
      { text: "Només desapareix de la vista de la taula dinàmica, però les dades originals es mantenen.", correct: true }
    ]
  },
  {
    question: "Quina de les següents afirmacions sobre taules dinàmiques és certa?",
    number: 22,
    answers: [
      { text: "Per modificar les dades d’una taula dinàmica cal editar-les directament dins de la taula.", correct: false },
      { text: "Les taules dinàmiques no poden gestionar columnes amb format Data, per la qual cosa és necessari convertir-les en format Text abans de crear la taula.", correct: false },
      { text: "Els gràfics generats a partir d’una taula dinàmica també són dinàmics i permeten afegir o treure variables automàticament.", correct: true },
      { text: "S’ha d’especificar que la primera línia de les dades és el nom del camp.", correct: false }
    ]
  },
  {
    question: "En Excel, quina de les següents opcions permet crear un gràfic a partir d'un interval de dades seleccionat?",
    number: 23,
    answers: [
      { text: "Fitxer > Nou gràfic.", correct: false },
      { text: "Utilitzar la funció SUMA per convertir les dades en un gràfic.", correct: false },
      { text: "Seleccionar les dades, fent clic a Inserció > Gràfic.", correct: true },
      { text: "Fer clic amb el botó dret del ratolí sobre una cel·la i seleccionar \"Insereix gràfic\" al menú contextual.", correct: false }
    ]
  },
  {
    question: "En Excel, com es pot protegir un full de càlcul perquè només es pugui modificar amb una contrasenya?",
    number: 24,
    answers: [
      { text: "Revisió > Protegeix el full.", correct: true },
      { text: "Amagant el full de càlcul perquè no sigui visible.", correct: false },
      { text: "Bloquejant el full des del gestor de tasques.", correct: false },
      { text: "Convertint-lo en un PDF.", correct: false }
    ]
  },
  {
    question: "Si només es vol imprimir un conjunt de cel·les de tot el conjunt de dades sense que afecti la resta del document, com es pot fer?",
    number: 25,
    answers: [
      { text: "Ajustar els marges automàticament.", correct: false },
      { text: "Definir una àrea d'impressió.", correct: true },
      { text: "Canviar la mida del paper a \"Personalitzat\" perquè només imprimeixi una part del full.", correct: false },
      { text: "Reduir el zoom de la vista prèvia fins que només es vegin les cel·les desitjades.", correct: false }
    ]
  },
  {
    question: "Quines de les següents opcions NO és un tipus de disseny disponible de SmartArt?",
    number: 26,
    answers: [
      { text: "Relació.", correct: false },
      { text: "Llista.", correct: false },
      { text: "Matriu.", correct: false },
      { text: "Cadena.", correct: true }
    ]
  },
  {
    question: "Quina opció de las següents permet inserir una taula de manera immediata utilitzant dissenys predefinits en Word?",
    number: 27,
    answers: [
      { text: "Inserció > Taula > Dibuixa una taula.", correct: false },
      { text: "Inserció > Taula > Insereix una taula.", correct: false },
      { text: "Inserció > Taula > Taules ràpides.", correct: true },
      { text: "Inserció > Taula > Converteix el text en una taula.", correct: false }
    ]
  },
  {
    question: "Què passa quan es justifica un paràgraf en Word?",
    number: 28,
    answers: [
      { text: "Alinea el text a l’esquerra.", correct: false },
      { text: "Centra el text.", correct: false },
      { text: "Alinea el text als marges esquerre i dret.", correct: true },
      { text: "Alinea el text a la dreta.", correct: false }
    ]
  },
  {
    question: "En Excel, quan s’apliquen autofiltres a una taula, què es pot fer?",
    number: 29,
    answers: [
      { text: "Aplicar fórmules automàticament a les files filtrades.", correct: false },
      { text: "Amagar files que no compleixin un criteri específic.", correct: true },
      { text: "Modificar el format de les cel·les segons el contingut.", correct: false },
      { text: "Fusionar cel·les automàticament.", correct: false }
    ]
  },
  {
    question: "En Excel, quina funció lògica retorna automàticament CERT només si totes les condicions especificades són certes?",
    number: 30,
    answers: [
      { text: "SI", correct: false },
      { text: "O", correct: false },
      { text: "NO", correct: false },
      { text: "I", correct: true }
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

  let correctCount = 0;
  let incorrectCount = 0;

  selectedInputs.forEach(input => {
    if (input.dataset.correct === "true") {
      correctCount++;
    } else {
      incorrectCount++;
    }
  });

  document.getElementById("response-counter").textContent = `📄 Respostes: ${selectedCount}/${total}`;
  document.getElementById("correct-counter").textContent = `✅ Encerts: ${correctCount}`;
  document.getElementById("incorrect-counter").textContent = `❌ Errors: ${incorrectCount}`;
  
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