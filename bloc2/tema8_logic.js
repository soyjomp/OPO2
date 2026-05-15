const TEST_ID = "tema8"; 
const questions = [
  {
    question: "S'entén per espai verd urbà qualsevol àrea d'un municipi que es caracteritza per:",
    number: 1,
    answers: [
      { text: "La presència exclusiva d'edificis d'oficines.", correct: false },
      { text: "La presència significativa de vegetació.", correct: true },
      { text: "L'absència total d'intervenció humana.", correct: false },
      { text: "Ser exclusivament un aparcament de vehicles elèctrics.", correct: false }
    ]
  },
  {
    question: "Quina és una funció ecològica i ambiental dels espais verds urbans?",
    number: 2,
    answers: [
      { text: "Augmentar les illes de calor.", correct: false },
      { text: "Incrementar la temperatura global dels edificis.", correct: false },
      { text: "Disminuir les illes de calor i regular el microclima.", correct: true },
      { text: "Multiplicar el soroll del trànsit rodat.", correct: false }
    ]
  },
  {
    question: "Quin d'aquests parcs és considerat un gran parc urbà de gran extensió a Barcelona?",
    number: 3,
    answers: [
      { text: "El Parc del Laberint d'Horta.", correct: false },
      { text: "El Parc de la Ciutadella.", correct: true },
      { text: "Els Jardins de Laribal.", correct: false },
      { text: "El Parc del Guinardó.", correct: false }
    ]
  },
  {
    question: "Quina és la funció dels parcs de proximitat segons la classificació municipal?",
    number: 4,
    answers: [
      { text: "Donar serveis de lleure a tota la regió metropolitana.", correct: false },
      { text: "Estar destinats exclusivament als turistes de la ciutat.", correct: false },
      { text: "Ser d'ús quotidià destinats al veïnat i a la ciutadania del barri.", correct: true },
      { text: "Ser espais de conservació sense accés del públic.", correct: false }
    ]
  },
  {
    question: "Quin tipus d'espai verd destaca pel seu alt valor patrimonial i disseny d'època?",
    number: 5,
    answers: [
      { text: "Els espais de biodiversitat.", correct: false },
      { text: "Els parcs de proximitat.", correct: false },
      { text: "Els jardins històrics i singulars.", correct: true },
      { text: "Els grans parcs urbans.", correct: false }
    ]
  },
  {
    question: "Quina característica defineix els espais de biodiversitat a Barcelona?",
    number: 6,
    answers: [
      { text: "La instal·lació intensiva de parcs infantils.", correct: false },
      { text: "La minimització de la intervenció humana intensiva per afavorir un ecosistema ric.", correct: true },
      { text: "La construcció de grans esdeveniments i concerts.", correct: false },
      { text: "Ser zones pavimentades per a esdeveniments públics.", correct: false }
    ]
  },
  {
    question: "Quins organismes participen en la gestió integral del patrimoni verd de Barcelona?",
    number: 7,
    answers: [
      { text: "Només els districtes, sense cap coordinació central.", correct: false },
      { text: "L'Institut Municipal de Parcs i Jardins i els districtes.", correct: true },
      { text: "El departament d'hisenda exclusivament.", correct: false },
      { text: "Les empreses privades d'infraestructures de transport.", correct: false }
    ]
  },
  {
    question: "Quins són els elements que es protegeixen mitjançant els plans estratègics de conservació?",
    number: 8,
    answers: [
      { text: "Els vehicles de serveis urbans i els camions de neteja.", correct: false },
      { text: "La flora, la fauna i els seus hàbitats.", correct: true },
      { text: "Els edificis modernistes sense vegetació.", correct: false },
      { text: "Les instal·lacions elèctriques de la ciutat.", correct: false }
    ]
  },
  {
    question: "On es localitzen generalment els jardins històrics i singulars de la ciutat?",
    number: 9,
    answers: [
      { text: "Exclusivament a la zona del litoral marítim.", correct: false },
      { text: "En zones amb una forta arrel històrica o paisatgística, com Horta-Guinardó o Sarrià-Sant Gervasi.", correct: true },
      { text: "A l'interior de les estacions de metro de Barcelona.", correct: false },
      { text: "A les zones industrials de la Zona Franca.", correct: false }
    ]
  },
  {
    question: "La infraestructura verda de Barcelona és clau per a:",
    number: 10,
    answers: [
      { text: "Garantir la qualitat de vida de la ciutadania.", correct: true },
      { text: "Augmentar el trànsit de vehicles privats al centre.", correct: false },
      { text: "Facilitar l'expansió de les superfícies asfaltades.", correct: false },
      { text: "Reduir el nombre de zones de vianants.", correct: false }
    ]
  },
  {
    question: "Quin parc és un exemple de jardí històric i singular ubicat a Barcelona?",
    number: 11,
    answers: [
      { text: "El Parc del Laberint d'Horta.", correct: true },
      { text: "El Parc de la Trinitat.", correct: false },
      { text: "El Parc del Fòrum.", correct: false },
      { text: "El Parc de l'Espanya Industrial.", correct: false }
    ]
  },
  {
    question: "Quina de les següents NO és una funció dels espais verds urbans?",
    number: 12,
    answers: [
      { text: "Esmorteir el soroll.", correct: false },
      { text: "Reduir els contaminants atmosfèrics.", correct: false },
      { text: "Incrementar la contaminació per vehicles.", correct: true },
      { text: "Regular el microclima.", correct: false }
    ]
  },
  {
    question: "D'on prové principalment la gestió dels parcs de proximitat?",
    number: 13,
    answers: [
      { text: "Del govern de l'Estat.", correct: false },
      { text: "Dels diferents districtes integrats a la trama urbana.", correct: true },
      { text: "De la Unió Europea exclusivament.", correct: false },
      { text: "De grans entitats financeres internacionals.", correct: false }
    ]
  },
  {
    question: "Com es classifiquen els espais verds segons el seu nivell i funcionalitat?",
    number: 14,
    answers: [
      { text: "Per pes i color de les fulles.", correct: false },
      { text: "Grans parcs urbans, parcs de proximitat, jardins històrics i singulars, i espais de biodiversitat.", correct: true },
      { text: "Per l'amplada de les voreres que els envolten.", correct: false },
      { text: "Parcs aquàtics i parcs d'atraccions.", correct: false }
    ]
  },
  {
    question: "El Parc de Collserola, per les seves característiques, es pot considerar dins la gestió com un espai de:",
    number: 15,
    answers: [
      { text: "Jardí històric.", correct: false },
      { text: "Gran parc urbà o àrea metropolitana natural.", correct: true },
      { text: "Espai de biodiversitat tancat.", correct: false },
      { text: "Parc de proximitat de barri.", correct: false }
    ]
  },
  {
    question: "Quina mesura ecològica s'aplica en els espais de biodiversitat de la ciutat?",
    number: 16,
    answers: [
      { text: "La plantació massiva de gespa artificial.", correct: false },
      { text: "La potenciació de la flora i la fauna autòctones.", correct: true },
      { text: "La neteja diària amb productes químics agressius.", correct: false },
      { text: "La poda intensiva setmanal de tots els arbres.", correct: false }
    ]
  },
  {
    question: "Què s'entén principalment per gestió integral en el context dels parcs de Barcelona?",
    number: 17,
    answers: [
      { text: "La gestió econòmica de les entrades als recintes.", correct: false },
      { text: "La coordinació entre l'Institut Municipal de Parcs i Jardins i els districtes.", correct: true },
      { text: "La construcció d'habitatges dins dels parcs.", correct: false },
      { text: "L'eliminació del personal de manteniment.", correct: false }
    ]
  },
  {
    question: "Quin paper juga la vegetació en la reducció de l'efecte illa de calor?",
    number: 18,
    answers: [
      { text: "Augmenta la calor absorbida per l'asfalt.", correct: false },
      { text: "Absorbeix l'energia i proporciona ombra, regulant la temperatura.", correct: true },
      { text: "Impedeix la ventilació dels carrers adjacents.", correct: false },
      { text: "Genera gasos d'efecte hivernacle.", correct: false }
    ]
  },
  {
    question: "Quina és la localització típica dels parcs de proximitat?",
    number: 19,
    answers: [
      { text: "Integrats directament dins la trama urbana dels diferents districtes.", correct: true },
      { text: "A les muntanyes de Collserola exclusivament.", correct: false },
      { text: "A les zones aeroportuàries.", correct: false },
      { text: "Al bell mig de la plaça de Catalunya.", correct: false }
    ]
  },
  {
    question: "Quin d'aquests jardins és conegut pel seu valor patrimonial i d'època a Barcelona?",
    number: 20,
    answers: [
      { text: "Els Jardins de Laribal.", correct: true },
      { text: "El Parc del Fòrum.", correct: false },
      { text: "El Parc de l'Estació del Nord.", correct: false },
      { text: "El Parc de la Barceloneta.", correct: false }
    ]
  },
  {
    question: "L'Institut Municipal de Parcs i Jardins és l'organisme encarregat de:",
    number: 21,
    answers: [
      { text: "La regulació del trànsit marítim.", correct: false },
      { text: "La gestió i conservació del patrimoni verd de la ciutat.", correct: true },
      { text: "La gestió dels residus industrials.", correct: false },
      { text: "L'administració dels teatres municipals.", correct: false }
    ]
  },
  {
    question: "El canvi climàtic afecta els espais verds urbans i, per tant, requereix:",
    number: 22,
    answers: [
      { text: "Eliminar la vegetació per estalviar aigua.", correct: false },
      { text: "Programes i plans estratègics de conservació i protecció.", correct: true },
      { text: "Cobrir els parcs amb sostres de formigó.", correct: false },
      { text: "Augmentar els productes fitosanitaris convencionals.", correct: false }
    ]
  },
  {
    question: "Quina funció social aporten els espais verds a la ciutadania?",
    number: 23,
    answers: [
      { text: "Són llocs d'aïllament social i reclusió.", correct: false },
      { text: "Són llocs de relació social, lleure i contacte amb la natura.", correct: true },
      { text: "Serveixen exclusivament per aparcar vehicles oficials.", correct: false },
      { text: "Fomenten la segregació del veïnat.", correct: false }
    ]
  },
  {
    question: "Dins de quina àrea del consistori es coordinen les actuacions de manteniment?",
    number: 24,
    answers: [
      { text: "Institut Municipal de Parcs i Jardins i els Districtes.", correct: true },
      { text: "Transports Metropolitans de Barcelona.", correct: false },
      { text: "L'Agència Tributària de Catalunya.", correct: false },
      { text: "El departament de cultura exclusivament.", correct: false }
    ]
  },
  {
    question: "Quina característica bàsica esmenta el text sobre el Parc de la Ciutadella?",
    number: 25,
    answers: [
      { text: "Està ubicat al districte de Nou Barris i és de barri.", correct: false },
      { text: "Es troba al districte de Ciutat Vella i és un gran parc urbà.", correct: true },
      { text: "És un espai de biodiversitat protegit sense accés humà.", correct: false },
      { text: "És un jardí medieval privat.", correct: false }
    ]
  },
  {
    question: "Què constitueix la infraestructura verda en relació amb la qualitat de vida?",
    number: 26,
    answers: [
      { text: "Un element prioritari en la gestió municipal i clau per al benestar.", correct: true },
      { text: "Una despesa innecessària per a l'ajuntament.", correct: false },
      { text: "Un lloc on viuen exclusivament els animals urbans.", correct: false },
      { text: "Un obstacle per al desenvolupament del transport públic.", correct: false }
    ]
  },
  {
    question: "Els espais verds urbans poden estar formats per vegetació que és:",
    number: 27,
    answers: [
      { text: "Únicament natural i de bosc salvatge.", correct: false },
      { text: "Natural, seminatural o artificial.", correct: true },
      { text: "Exclusivament de cultiu en hivernacles.", correct: false },
      { text: "Totalment artificial i de plàstic.", correct: false }
    ]
  },
  {
    question: "Quin és l'objectiu de minimitzar la intervenció humana en els espais de biodiversitat?",
    number: 28,
    answers: [
      { text: "Deteriorar l'espai per construir un edifici.", correct: false },
      { text: "Afavorir un ecosistema ric en flora i fauna autòctones.", correct: true },
      { text: "Estalviar en el cost de la plantilla.", correct: false },
      { text: "Augmentar el soroll del trànsit proper.", correct: false }
    ]
  },
  {
    question: "Quina és la relació dels espais verds amb els contaminants atmosfèrics?",
    number: 29,
    answers: [
      { text: "Generen contaminants atmosfèrics addicionals.", correct: false },
      { text: "Redueixen els contaminants atmosfèrics a la ciutat.", correct: true },
      { text: "No tenen cap efecte sobre els contaminants.", correct: false },
      { text: "Incrementen la pols en suspensió.", correct: false }
    ]
  },
  {
    question: "Quin valor té el disseny d'època i el valor patrimonial en determinats espais?",
    number: 30,
    answers: [
      { text: "S'han d'eliminar per modernitzar l'espai.", correct: false },
      { text: "Són el tret principal dels jardins històrics i singulars.", correct: true },
      { text: "Indiquen que l'espai està en ruïnes.", correct: false },
      { text: "No tenen cap tipus de protecció municipal.", correct: false }
    ]
  },
  {
    question: "La presència significativa de vegetació és la característica fonamental de:",
    number: 31,
    answers: [
      { text: "Un espai verd urbà.", correct: true },
      { text: "Una xarxa de clavegueram.", correct: false },
      { text: "Un polígon industrial.", correct: false },
      { text: "Un aparcament subterrani.", correct: false }
    ]
  },
  {
    question: "Quin àmbit de gestió es coordina entre l'Institut Municipal i els Districtes?",
    number: 32,
    answers: [
      { text: "La gestió integral del manteniment de les instal·lacions.", correct: true },
      { text: "El transport marítim del port.", correct: false },
      { text: "La neteja interior dels domicilis particulars.", correct: false },
      { text: "El sistema de salut pública general.", correct: false }
    ]
  },
  {
    question: "Com actuen els parcs de proximitat davant l'ús quotidià?",
    number: 33,
    answers: [
      { text: "Són utilitzats ocasionalment només durant l'estiu.", correct: false },
      { text: "Són d'ús quotidià destinats al veïnat i ciutadania del barri.", correct: true },
      { text: "Estan tancats a l'ús públic durant l'any.", correct: false },
      { text: "S'utilitzen exclusivament per a fires comercials.", correct: false }
    ]
  },
  {
    question: "Quins tipus de recursos es poden veure afectats per l'activitat humana i el canvi climàtic dins dels parcs?",
    number: 34,
    answers: [
      { text: "Només els edificis administratius i les oficines.", correct: false },
      { text: "La flora, la fauna i els seus hàbitats.", correct: true },
      { text: "L'asfalt i les voreres de les avingudes.", correct: false },
      { text: "La xarxa de subministrament elèctric.", correct: false }
    ]
  },
  {
    question: "Quin és el cor bategant on la natura i la vida urbana es troben a Barcelona?",
    number: 35,
    answers: [
      { text: "Els espais verds urbans.", correct: true },
      { text: "Els grans centres comercials.", correct: false },
      { text: "Les estacions de ferrocarril.", correct: false },
      { text: "Les autopistes d'accés.", correct: false }
    ]
  },
  {
    question: "Quin efecte tenen els espais verds sobre la temperatura urbana?",
    number: 36,
    answers: [
      { text: "Augmenten l'efecte illa de calor.", correct: false },
      { text: "Regulen el microclima disminuint les illes de calor.", correct: true },
      { text: "Multipliquen l'escalfament dels edificis de vidre.", correct: false },
      { text: "No influeixen en la temperatura de la ciutat.", correct: false }
    ]
  },
  {
    question: "Quin àmbit s'inclou com a clau en la qualitat de vida a la ciutadania?",
    number: 37,
    answers: [
      { text: "La infraestructura verda.", correct: true },
      { text: "La xarxa de voreres i aparcaments.", correct: false },
      { text: "L'estructura de les clavegueres.", correct: false },
      { text: "El cost de l'energia elèctrica.", correct: false }
    ]
  },
  {
    question: "Quina de les següents afirmacions és correcta sobre els jardins singulars de Barcelona?",
    number: 38,
    answers: [
      { text: "Tenen poc valor patrimonial i cap disseny d'època.", correct: false },
      { text: "Destaquen pel seu alt valor patrimonial i disseny d'època.", correct: true },
      { text: "Són edificis de nova construcció sense vegetació.", correct: false },
      { text: "Són zones exclusivament industrials de la ciutat.", correct: false }
    ]
  },
  {
    question: "Els plans estratègics de l'Institut Municipal de Parcs i Jardins serveixen per:",
    number: 39,
    answers: [
      { text: "Augmentar la contaminació atmosfèrica.", correct: false },
      { text: "Protegir la flora, la fauna i els seus hàbitats davant de l'activitat humana i el canvi climàtic.", correct: true },
      { text: "Fomentar l'asfaltat dels espais lliures.", correct: false },
      { text: "Donar suport a la construcció d'aparcaments.", correct: false }
    ]
  },
  {
    question: "Segons el tipus d'espai, quin és l'espai que ofereix serveis a nivell de ciutat?",
    number: 40,
    answers: [
      { text: "Els parcs de proximitat.", correct: false },
      { text: "Els grans parcs urbans.", correct: true },
      { text: "Els espais de biodiversitat tancats.", correct: false },
      { text: "Els jardins privats.", correct: false }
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