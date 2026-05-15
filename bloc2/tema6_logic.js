const TEST_ID = "tema6"; 
const questions = [
  {
    "question": "Quin és l'àmbit personal del Conveni Col·lectiu de l'Institut Municipal de Parcs i Jardins de Barcelona?",
    "number": 1,
    "answers": [
      { "text": "Afecta únicament el personal administratiu.", "correct": false },
      { "text": "Afecta la totalitat dels treballadors que integren la plantilla.", "correct": true },
      { "text": "Només al personal de la brigada de poda.", "correct": false },
      { "text": "Als càrrecs directius exclusivament.", "correct": false }
    ]
  },
  {
    "question": "Quin és el període de vigència establert per a aquest Conveni?",
    "number": 2,
    "answers": [
      { "text": "De l'1 de gener de 2018 fins al 31 de desembre de 2022.", "correct": true },
      { "text": "De l'1 de gener de 2020 fins al 31 de desembre de 2024.", "correct": false },
      { "text": "Durada indefinida.", "correct": false },
      { "text": "Un màxim de tres anys.", "correct": false }
    ]
  },
  {
    "question": "Quants membres en representació de la plantilla formen la Comissió d'Interpretació del Conveni?",
    "number": 3,
    "answers": [
      { "text": "Dos membres.", "correct": false },
      { "text": "Tres membres.", "correct": false },
      { "text": "Cinc membres.", "correct": true },
      { "text": "Vuit membres.", "correct": false }
    ]
  },
  {
    "question": "Dins de la Comissió de Seguiment d'Activitats, quina de les següents és una subcomissió expressament esmentada?",
    "number": 4,
    "answers": [
      { "text": "Subcomissió de Contractació i Promoció.", "correct": true },
      { "text": "Subcomissió de Seguretat Vial.", "correct": false },
      { "text": "Subcomissió d'Afers Jurídics.", "correct": false },
      { "text": "Subcomissió de Relacions Internacionals.", "correct": false }
    ]
  },
  {
    "question": "En cas de dissolució de l'Institut, què estableix el Conveni pel que fa al personal?",
    "number": 5,
    "answers": [
      { "text": "S'extingeixen tots els contractes de treball immediatament.", "correct": false },
      { "text": "L'Ajuntament subrogarà el personal mitjançant successió d'empresa.", "correct": true },
      { "text": "Els treballadors passaran a l'atur de forma obligatòria.", "correct": false },
      { "text": "S'oferiran indemnitzacions pactades sense possibilitat de subrogació.", "correct": false }
    ]
  },
  {
    "question": "Quin és el termini que tenen les parts per proposar modificacions en el sistema de classificació professional abans de la seva aplicació?",
    "number": 6,
    "answers": [
      { "text": "Un mínim de 15 dies.", "correct": false },
      { "text": "Un mínim de 30 dies.", "correct": true },
      { "text": "Un mínim de 3 mesos.", "correct": false },
      { "text": "Un any natural.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb el Conveni, quina és la limitació genèrica de l'increment de les retribucions?",
    "number": 7,
    "answers": [
      { "text": "El que estableixin les lleis de Pressupostos Generals de l'Estat.", "correct": true },
      { "text": "Un 10% fix anual.", "correct": false },
      { "text": "L'IPC del mes de desembre més dos punts.", "correct": false },
      { "text": "Cap increment està permès.", "correct": false }
    ]
  },
  {
    "question": "Com a criteri orientatiu, la nova estructura salarial intentarà que les diferències entre subgrups no superin el:",
    "number": 8,
    "answers": [
      { "text": "3%.", "correct": false },
      { "text": "5%.", "correct": false },
      { "text": "9%.", "correct": true },
      { "text": "12%.", "correct": false }
    ]
  },
  {
    "question": "Quin és el requisit d'antiguitat per percebre el complement d'experiència professional?",
    "number": 9,
    "answers": [
      { "text": "Un mínim de dos anys.", "correct": false },
      { "text": "Un mínim de quatre anys.", "correct": true },
      { "text": "Un mínim de sis anys.", "correct": false },
      { "text": "Deu anys consolidats.", "correct": false }
    ]
  },
  {
    "question": "A partir de quin mes s'efectua el treball de la brigada de poda vial?",
    "number": 10,
    "answers": [
      { "text": "De desembre a març.", "correct": true },
      { "text": "De juny a setembre.", "correct": false },
      { "text": "Durant tot l'any.", "correct": false },
      { "text": "Només a l'estiu.", "correct": false }
    ]
  },
  {
    "question": "Quin és l'increment aplicable a les hores treballades durant el plus nocturn (entre les 22:00 i les 06:00)?",
    "number": 11,
    "answers": [
      { "text": "Un 10% sobre el salari base.", "correct": false },
      { "text": "Un 15% sobre el salari base.", "correct": false },
      { "text": "Un 20% sobre el salari base.", "correct": false },
      { "text": "Un 25% sobre el salari base i plus de qualificació.", "correct": true }
    ]
  },
  {
    "question": "Si el treballador opta per compensar les hores extraordinàries en lloc de cobrar-les, a quina ràtio es realitza?",
    "number": 12,
    "answers": [
      { "text": "Una hora treballada per una hora de descans.", "correct": false },
      { "text": "Una hora treballada per dues hores de descans.", "correct": true },
      { "text": "Dues hores treballades per una hora de descans.", "correct": false },
      { "text": "Una hora treballada per quatre hores de descans.", "correct": false }
    ]
  },
  {
    "question": "Quin és l'import de les gratificacions extraordinàries que l'Institut abonarà a tot el personal?",
    "number": 13,
    "answers": [
      { "text": "L'equivalent a 15 dies d'havers.", "correct": false },
      { "text": "L'equivalent a 30 dies d'havers.", "correct": true },
      { "text": "L'equivalent a una mensualitat completa i una paga de beneficis.", "correct": false },
      { "text": "Cap quantitat addicional.", "correct": false }
    ]
  },
  {
    "question": "A quin mes s'abona el premi d'assistència?",
    "number": 14,
    "answers": [
      { "text": "Al mes de març.", "correct": false },
      { "text": "Al mes de gener de l'any següent.", "correct": true },
      { "text": "Al mes d'agost.", "correct": false },
      { "text": "Al mes de desembre.", "correct": false }
    ]
  },
  {
    "question": "Durant la vigència del Conveni, quin és el límit de la jornada laboral setmanal fixada com a prestació bàsica?",
    "number": 15,
    "answers": [
      { "text": "35 hores setmanals.", "correct": true },
      { "text": "37,5 hores setmanals.", "correct": false },
      { "text": "40 hores setmanals.", "correct": false },
      { "text": "32 hores setmanals.", "correct": false }
    ]
  },
  {
    "question": "Quina és la durada de les vacances d'estiu per al personal de la plantilla?",
    "number": 16,
    "answers": [
      { "text": "15 dies hàbils.", "correct": false },
      { "text": "20 dies naturals.", "correct": false },
      { "text": "22 dies hàbils.", "correct": true },
      { "text": "30 dies naturals.", "correct": false }
    ]
  },
  {
    "question": "Quin és el percentatge mínim de la plantilla que ha de romandre en actiu durant els mesos d'estiu per garantir la cobertura del servei?",
    "number": 17,
    "answers": [
      { "text": "El 25%.", "correct": false },
      { "text": "El 33%.", "correct": false },
      { "text": "El 40%.", "correct": false },
      { "text": "El 50%.", "correct": true }
    ]
  },
  {
    "question": "Quants dies de llicència retribuïda corresponen per trasllat de domicili?",
    "number": 18,
    "answers": [
      { "text": "1 dia.", "correct": true },
      { "text": "2 dies.", "correct": false },
      { "text": "3 dies.", "correct": false },
      { "text": "4 dies.", "correct": false }
    ]
  },
  {
    "question": "Quants dies es consideren de llicència retribuïda per matrimoni?",
    "number": 19,
    "answers": [
      { "text": "10 dies naturals.", "correct": false },
      { "text": "15 dies naturals.", "correct": true },
      { "text": "20 dies naturals.", "correct": false },
      { "text": "30 dies naturals.", "correct": false }
    ]
  },
  {
    "question": "Quants dies d'indisposició retribuïda es permeten si es justifiquen per trucada telefònica abans de les 10:00 del matí?",
    "number": 20,
    "answers": [
      { "text": "1 dia.", "correct": true },
      { "text": "2 dies.", "correct": false },
      { "text": "3 dies.", "correct": false },
      { "text": "Cap dia.", "correct": false }
    ]
  },
  {
    "question": "En els casos de maternitat, el permís bàsic és de:",
    "number": 21,
    "answers": [
      { "text": "12 setmanes ininterrompudes.", "correct": false },
      { "text": "16 setmanes ininterrompudes.", "correct": true },
      { "text": "18 setmanes ininterrompudes.", "correct": false },
      { "text": "20 setmanes ininterrompudes.", "correct": false }
    ]
  },
  {
    "question": "El personal amb fill menor de 9 mesos té dret a una reducció de la jornada d'una hora diària, que es pot fraccionar en:",
    "number": 22,
    "answers": [
      { "text": "No es pot fraccionar.", "correct": false },
      { "text": "Dues parts.", "correct": true },
      { "text": "Tres parts.", "correct": false },
      { "text": "Quatre parts.", "correct": false }
    ]
  },
  {
    "question": "En cas de reducció de jornada per tenir cura directa d'un infant fins a 1 any, quina és la reducció de la jornada diària amb percepció del 100% de la retribució?",
    "number": 23,
    "answers": [
      { "text": "1/4 de la jornada.", "correct": false },
      { "text": "1/3 de la jornada.", "correct": true },
      { "text": "1/2 de la jornada.", "correct": false },
      { "text": "No hi ha reducció d'un terç amb aquestes condicions.", "correct": false }
    ]
  },
  {
    "question": "Quin és el nombre màxim de dies anuals que es poden sol·licitar per a afers particulars sense dret a remuneració?",
    "number": 24,
    "answers": [
      { "text": "15 dies.", "correct": false },
      { "text": "20 dies.", "correct": false },
      { "text": "30 dies.", "correct": true },
      { "text": "45 dies.", "correct": false }
    ]
  },
  {
    "question": "Quina és la composició de la Comissió Paritària creada per a l'objecte de controlar la qualitat del vestuari?",
    "number": 25,
    "answers": [
      { "text": "És una comissió paritària.", "correct": true },
      { "text": "És exclusivament empresarial.", "correct": false },
      { "text": "La decideix exclusivament el Comitè de Seguretat i Salut.", "correct": false },
      { "text": "Està formada per 12 vocals de l'Ajuntament.", "correct": false }
    ]
  },
  {
    "question": "En cas que a un conductor se li retiri el carnet de conduir per motius relacionats amb la feina, què succeeix amb les seves retribucions?",
    "number": 26,
    "answers": [
      { "text": "Es redueixen al 50%.", "correct": false },
      { "text": "Es redueixen al salari base exclusivament.", "correct": false },
      { "text": "Les conserva íntegrament durant el temps que resti sancionat.", "correct": true },
      { "text": "El contracte s'extingeix immediatament.", "correct": false }
    ]
  },
  {
    "question": "Quin és l'import de la gratificació pel naixement de cada fill per als treballadors integrats després del 31 de desembre de 1979?",
    "number": 27,
    "answers": [
      { "text": "Una mensualitat íntegra.", "correct": false },
      { "text": "Segons els valors especificats a l'Annex 2.", "correct": true },
      { "text": "Un 10% del salari anual.", "correct": false },
      { "text": "No existeix cap gratificació.", "correct": false }
    ]
  },
  {
    "question": "Quin percentatge es cobreix com a ajuda per malaltia o accident laboral?",
    "number": 28,
    "answers": [
      { "text": "El 50%.", "correct": false },
      { "text": "El 75%.", "correct": false },
      { "text": "El 100%.", "correct": true },
      { "text": "Fins a un 80%.", "correct": false }
    ]
  },
  {
    "question": "Fins a quina edat es pot percebre l'ajuda per despeses escolars per als fills dels treballadors?",
    "number": 29,
    "answers": [
      { "text": "16 anys.", "correct": false },
      { "text": "18 anys.", "correct": false },
      { "text": "21 anys.", "correct": true },
      { "text": "25 anys.", "correct": false }
    ]
  },
  {
    "question": "Quin percentatge del cost de pròtesis dentals es cobreix per als treballadors de nivells 10 al 12?",
    "number": 30,
    "answers": [
      { "text": "50%.", "correct": false },
      { "text": "60%.", "correct": false },
      { "text": "75%.", "correct": true },
      { "text": "100%.", "correct": false }
    ]
  },
  {
    "question": "A quina secció de l'Institut correspon l'administració dels recursos humans?",
    "number": 31,
    "answers": [
      { "text": "Direcció de Serveis de Conservació.", "correct": false },
      { "text": "Direcció de Serveis Generals.", "correct": true },
      { "text": "Direcció de Serveis Tècnics i Planificació.", "correct": false },
      { "text": "Direcció de Serveis Transversals.", "correct": false }
    ]
  },
  {
    "question": "Quina és la dotació econòmica global del fons d'ajuda econòmica establert al Conveni?",
    "number": 32,
    "answers": [
      { "text": "12.000,00 EUR.", "correct": false },
      { "text": "35.000,00 EUR.", "correct": false },
      { "text": "79.532,97 EUR.", "correct": true },
      { "text": "100.000,00 EUR.", "correct": false }
    ]
  },
  {
    "question": "El personal de les brigades gaudeix d'un temps previ a la finalització de la jornada per al canvi de roba de:",
    "number": 33,
    "answers": [
      { "text": "10 minuts.", "correct": false },
      { "text": "15 minuts.", "correct": true },
      { "text": "30 minuts.", "correct": false },
      { "text": "No està especificat.", "correct": false }
    ]
  },
  {
    "question": "Com s'estableix l'horari per al personal de la brigada d'ornamentació durant les dates de major activitat?",
    "number": 34,
    "answers": [
      { "text": "Només horari de nit.", "correct": false },
      { "text": "Es formen dos grups en horaris de matí o tarda.", "correct": true },
      { "text": "Horari nocturn permanent de 12 hores.", "correct": false },
      { "text": "Es determinen les hores de forma voluntària sense notificació prèvia.", "correct": false }
    ]
  },
  {
    "question": "Quants destins fixes de vigilància s'han d'establir segons el Conveni?",
    "number": 35,
    "answers": [
      { "text": "10 destins.", "correct": false },
      { "text": "15 destins.", "correct": false },
      { "text": "20 destins.", "correct": true },
      { "text": "25 destins.", "correct": false }
    ]
  },
  {
    "question": "Si coincideix el període de vacances amb una incapacitat temporal, quina és la regulació principal que s'aplica?",
    "number": 36,
    "answers": [
      { "text": "Es perden els dies de vacances.", "correct": false },
      { "text": "S'aplica l'article 38.3 de l'Estatut dels Treballadors.", "correct": true },
      { "text": "Es paga en efectiu de manera automàtica.", "correct": false },
      { "text": "Es canvien per dies d'assumptes propis sense límit.", "correct": false }
    ]
  },
  {
    "question": "A partir de quin dia del succés es comença a comptar el permís per defunció o malaltia greu d'un familiar?",
    "number": 37,
    "answers": [
      { "text": "El dia del succés.", "correct": true },
      { "text": "Dos dies després.", "correct": false },
      { "text": "El dilluns següent.", "correct": false },
      { "text": "L'últim dia de la setmana laboral.", "correct": false }
    ]
  },
  {
    "question": "El personal que realitza funcions de poda a la resta de l'arbrat de la ciutat percebrà la prima de:",
    "number": 38,
    "answers": [
      { "text": "Penositat.", "correct": true },
      { "text": "Toxicidad.", "correct": false },
      { "text": "Nocturnitat.", "correct": false },
      { "text": "Canvi d'horari.", "correct": false }
    ]
  },
  {
    "question": "Quin és l'òrgan competent per tutelar els processos de proveïment de personal de l'Institut?",
    "number": 39,
    "answers": [
      { "text": "L'Oficina de Treball de la Generalitat.", "correct": false },
      { "text": "L'Ajuntament de Barcelona.", "correct": true },
      { "text": "El Comitè d'Empresa.", "correct": false },
      { "text": "El Departament d'Ecologia Urbana.", "correct": false }
    ]
  },
  {
    "question": "A quina data es va aprovar el text del Conveni Col·lectiu 2018-2022?",
    "number": 40,
    "answers": [
      { "text": "17 de maig de 2019.", "correct": true },
      { "text": "27 de gener de 2020.", "correct": false },
      { "text": "1 de gener de 2018.", "correct": false },
      { "text": "21 d'abril de 2016.", "correct": false }
    ]
  },
  {
    "question": "Quin és el límit de peticionaris anuals per a l'avançament d'una mensualitat establert a l'article 50?",
    "number": 41,
    "answers": [
      { "text": "Un 2% del total de treballadors.", "correct": false },
      { "text": "Un 5% del total de treballadors.", "correct": true },
      { "text": "Un 10% del total de treballadors.", "correct": false },
      { "text": "No hi ha límit de percentatge.", "correct": false }
    ]
  },
  {
    "question": "Quin és l'import de l'assegurança d'accidents de treball per al personal que realitza treballs efectius de poda?",
    "number": 42,
    "answers": [
      { "text": "18.030,36 EUR.", "correct": false },
      { "text": "22.000,00 EUR.", "correct": false },
      { "text": "30.050,61 EUR.", "correct": true },
      { "text": "45.000,00 EUR.", "correct": false }
    ]
  },
  {
    "question": "A partir de quina edat s'abona el complement de jubilació esmentat a l'article 52?",
    "number": 43,
    "answers": [
      { "text": "55 anys.", "correct": false },
      { "text": "60 anys.", "correct": true },
      { "text": "65 anys.", "correct": false },
      { "text": "67 anys.", "correct": false }
    ]
  },
  {
    "question": "En cas de defunció d'un treballador abans de la jubilació, el cònjuge supervivent percebrà un complement que, sumat a la pensió de la Seguretat Social, sigui igual al:",
    "number": 44,
    "answers": [
      { "text": "50% de la suma formada pel sou base i plus de qualificació.", "correct": false },
      { "text": "60% de la suma formada pel sou base i plus de qualificació.", "correct": false },
      { "text": "75% de la suma formada pel sou base i plus de qualificació.", "correct": true },
      { "text": "100% de la suma formada pel sou base i plus de qualificació.", "correct": false }
    ]
  },
  {
    "question": "Les treballadores de l'Institut integrades en brigades de conservació i en estat de gestació seran destinades a:",
    "number": 45,
    "answers": [
      { "text": "Tasques administratives exclusivament.", "correct": false },
      { "text": "Tasques adequades dins la respectiva brigada.", "correct": true },
      { "text": "A la llar d'infants de l'Institut.", "correct": false },
      { "text": "La situació de suspensió del contracte automàticament.", "correct": false }
    ]
  },
  {
    "question": "Quants dies naturals anuals de crèdit tenen els delegats sindicals per a l'exercici de les seves funcions, segons l'article 56?",
    "number": 46,
    "answers": [
      { "text": "20 hores mensuals.", "correct": false },
      { "text": "30 hores mensuals.", "correct": false },
      { "text": "40 hores mensuals.", "correct": true },
      { "text": "50 hores mensuals.", "correct": false }
    ]
  },
  {
    "question": "Un sindicat es considera implantat a l'Institut quan el nombre dels seus afiliats és superior al:",
    "number": 47,
    "answers": [
      { "text": "5% de la plantilla fixa.", "correct": false },
      { "text": "10% de la plantilla fixa.", "correct": true },
      { "text": "15% de la plantilla fixa.", "correct": false },
      { "text": "20% de la plantilla fixa.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 58 sobre el règim disciplinari, la reincidència per tres vegades en falta lleu en dos anys es considera una falta:",
    "number": 48,
    "answers": [
      { "text": "Lleu.", "correct": false },
      { "text": "Greu.", "correct": true },
      { "text": "Molt greu.", "correct": false },
      { "text": "No és considerada falta.", "correct": false }
    ]
  },
  {
    "question": "Les faltes molt greus prescriuen al cap de:",
    "number": 49,
    "answers": [
      { "text": "Deu dies hàbils.", "correct": false },
      { "text": "Vint dies hàbils.", "correct": false },
      { "text": "Seixanta dies hàbils des del coneixement de l'empresa.", "correct": true },
      { "text": "Sis mesos naturals des de la seva comissió sense límit d'informació.", "correct": false }
    ]
  },
  {
    "question": "Quina sanció es pot aplicar per faltes molt greus segons l'article 60?",
    "number": 50,
    "answers": [
      { "text": "Amonestació per escrit.", "correct": false },
      { "text": "Suspensió de sou i feina d'1 a 4 dies.", "correct": false },
      { "text": "Suspensió de sou i feina de 5 a 20 dies.", "correct": false },
      { "text": "Acomiadament o suspensió de 21 a 60 dies.", "correct": true }
    ]
  },
  {
    "question": "Quin és el termini d'audiència previ a la imposició de sancions a un treballador segons l'article 61?",
    "number": 51,
    "answers": [
      { "text": "Un dia.", "correct": false },
      { "text": "Tres dies.", "correct": true },
      { "text": "Cinc dies hàbils.", "correct": false },
      { "text": "Deu dies naturals.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb l'article 63, quin percentatge del personal de la Brigada d'Ornamentació i Fitosanitària es pot rotar cada any?",
    "number": 52,
    "answers": [
      { "text": "Un 25%.", "correct": false },
      { "text": "Un 33%.", "correct": false },
      { "text": "Un 50%.", "correct": true },
      { "text": "El 100%.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 67, l'assistència a les activitats formatives és:",
    "number": 53,
    "answers": [
      { "text": "Voluntària en tots els casos.", "correct": false },
      { "text": "Obligatòria per a les persones convocades.", "correct": true },
      { "text": "Opcional i fora de l'horari laboral.", "correct": false },
      { "text": "Només obligatòria pel personal de nova incorporació.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb l'article 70, per poder assistir a la formació reglada a l'Escola de Jardineria Rubió i Tudurí, quin crèdit setmanal de la jornada laboral s'estableix?",
    "number": 54,
    "answers": [
      { "text": "Un crèdit de 5 hores setmanals.", "correct": false },
      { "text": "Un crèdit de 9 hores setmanals.", "correct": true },
      { "text": "Un crèdit de 12 hores setmanals.", "correct": false },
      { "text": "No s'especifica cap crèdit.", "correct": false }
    ]
  },
  {
    "question": "Quin és el termini fixat per al lliurament del vestuari d'estiu segons l'article 75?",
    "number": 55,
    "answers": [
      { "text": "El mes d'abril.", "correct": false },
      { "text": "El mes de maig.", "correct": true },
      { "text": "El mes d'octubre.", "correct": false },
      { "text": "El mes de gener.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 77, quants representants addicionals als establerts a la Llei de Prevenció de Riscos Laborals s'assignen com a persones delegades de prevenció?",
    "number": 56,
    "answers": [
      { "text": "Una persona més.", "correct": true },
      { "text": "Dues persones més.", "correct": false },
      { "text": "Cinc persones més.", "correct": false },
      { "text": "Cap persona addicional.", "correct": false }
    ]
  },
  {
    "question": "Segons l'article 78, l'avaluació i l'aplicació de les mesures del Pla d'Igualtat s'han de tractar a:",
    "number": 57,
    "answers": [
      { "text": "L'Assemblea general de treballadors.", "correct": false },
      { "text": "Els òrgans paritaris competents.", "correct": true },
      { "text": "El Consell de Direcció de l'Institut.", "correct": false },
      { "text": "El Comitè de Seguretat i Salut exclusivament.", "correct": false }
    ]
  },
  {
    "question": "Quina és la consideració de la paga de productivitat establerta a la disposició addicional 5?",
    "number": 58,
    "answers": [
      { "text": "Consolidable i recurrent.", "correct": false },
      { "text": "Única i no recorrent.", "correct": true },
      { "text": "Mensual i variable.", "correct": false },
      { "text": "Es descompta en cas de baixes per malaltia.", "correct": false }
    ]
  },
  {
    "question": "Segons la disposició addicional 8, quina és la previsió pressupostària estimada per a l'any 2020 per aplicar la nova Relació de Llocs de Treball (RLT)?",
    "number": 59,
    "answers": [
      { "text": "79.532,97 EUR.", "correct": false },
      { "text": "500.000,00 EUR.", "correct": false },
      { "text": "1.700.000,00 EUR.", "correct": true },
      { "text": "3.500.000,00 EUR.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb la disposició addicional 9, quin acord quedarà progressivament derogat en la mesura que s'acordin les retribucions en la nova RLT?",
    "number": 60,
    "answers": [
      { "text": "L'acord de Normalització del Sistema Retributiu de 2013.", "correct": true },
      { "text": "L'acord de Prevenció de Riscos Laborals de 1995.", "correct": false },
      { "text": "El protocol per a la prevenció de l'assetjament.", "correct": false },
      { "text": "Cap acord queda derogat.", "correct": false }
    ]
  },
  {
    "question": "Quin és el percentatge de places de la propera convocatòria que es reservarà per a la convocatòria específica del subgrup d'Operaris del Verd?",
    "number": 61,
    "answers": [
      { "text": "Un 10%.", "correct": false },
      { "text": "Un 20%.", "correct": true },
      { "text": "Un 30%.", "correct": false },
      { "text": "Un 50%.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Annex 1, l'experiència professional es percep a partir de:",
    "number": 62,
    "answers": [
      { "text": "El primer any d'antiguitat a l'Institut.", "correct": false },
      { "text": "Els dos anys d'antiguitat a l'Institut.", "correct": false },
      { "text": "Els tres anys d'antiguitat a l'Institut.", "correct": false },
      { "text": "Els quatre anys d'antiguitat a l'Institut.", "correct": true }
    ]
  },
  {
    "question": "A l'Annex 2, quin és l'import màxim indicat per a la Gratificació de Matrimoni el 2019?",
    "number": 63,
    "answers": [
      { "text": "87,71 EUR.", "correct": false },
      { "text": "166,33 EUR.", "correct": false },
      { "text": "280,72 EUR.", "correct": true },
      { "text": "511,64 EUR.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Annex 2, quin és el percentatge del cost de l'ajuda de pròtesis dentals i obturacions per a persones en els nivells de l'1 al 6?",
    "number": 64,
    "answers": [
      { "text": "50% del cost.", "correct": true },
      { "text": "60% del cost.", "correct": false },
      { "text": "75% del cost.", "correct": false },
      { "text": "100% del cost.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Annex 3, amb quina freqüència es lliura una caçadora d'alta visibilitat al personal dels Espais Verds?",
    "number": 65,
    "answers": [
      { "text": "Cada temporada.", "correct": false },
      { "text": "Cada dues temporades.", "correct": false },
      { "text": "Cada tres temporades.", "correct": false },
      { "text": "Cada 4 temporades.", "correct": true }
    ]
  },
  {
    "question": "Segons l'Annex 3, quantes camises o polos d'estiu d'alta visibilitat es lliuren cada temporada per al personal de vigilància?",
    "number": 66,
    "answers": [
      { "text": "Una unitat.", "correct": false },
      { "text": "Dues unitats.", "correct": true },
      { "text": "Tres unitats.", "correct": false },
      { "text": "Quatre unitats.", "correct": false }
    ]
  },
  {
    "question": "Segons la Taula de Pagament de Productivitat de l'Annex 4, quin és l'import de productivitat per a un Cap d'Àrea amb una antiguitat de 5 a 7 anys?",
    "number": 67,
    "answers": [
      { "text": "1.736,65 EUR.", "correct": false },
      { "text": "1.085,41 EUR.", "correct": true },
      { "text": "542,70 EUR.", "correct": false },
      { "text": "241,20 EUR.", "correct": false }
    ]
  },
  {
    "question": "D'acord amb l'Annex 4, quin és el pagament de productivitat per a un Jardiner/a amb una antiguitat de 2 a 5 anys?",
    "number": 68,
    "answers": [
      { "text": "184,01 EUR.", "correct": false },
      { "text": "414,03 EUR.", "correct": true },
      { "text": "828,05 EUR.", "correct": false },
      { "text": "1.324,88 EUR.", "correct": false }
    ]
  },
  {
    "question": "Segons l'Annex 5, quin acord s'incorpora com a referència a l'annex del conveni?",
    "number": 69,
    "answers": [
      { "text": "Acord d'ajudes escolars i colònies d'estiu per eventuals.", "correct": true },
      { "text": "Acord de reducció de jornada per vacances.", "correct": false },
      { "text": "Acord de jubilació anticipada de 1985.", "correct": false },
      { "text": "No hi ha cap acord annexat.", "correct": false }
    ]
  },
  {
    "question": "Quina data consta al final del document com a data de signatura de l'acord?",
    "number": 70,
    "answers": [
      { "text": "27 de gener de 2020.", "correct": false },
      { "text": "25 de novembre de 2019.", "correct": true },
      { "text": "31 de desembre de 2018.", "correct": false },
      { "text": "23 d'octubre de 2012.", "correct": false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, quin és el dret bàsic dels treballadors?",
    number: 1,
    answers: [
      { text: "El dret a la lliure elecció de professió o ofici.", correct: true },
      { text: "El dret a fixar unilateralment el seu salari.", correct: false },
      { text: "El dret a no sotmetre's a cap tipus de control empresarial.", correct: false },
      { text: "El dret a modificar els horaris segons convingui.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'Estatut dels Treballadors, quin dels següents és un deure bàsic del treballador?",
    number: 2,
    answers: [
      { text: "Determinar el calendari laboral de l'empresa.", correct: false },
      { text: "Complir les ordres i instruccions de l'empresari en l'exercici regular de les seves funcions.", correct: true },
      { text: "Subvencionar els sindicats de l'administració.", correct: false },
      { text: "Modificar les condicions del conveni col·lectiu.", correct: false }
    ]
  },
  {
    question: "Com es defineix el personal laboral al servei de les administracions públiques?",
    number: 3,
    answers: [
      { text: "Aquell que està vinculat per un nomenament administratiu i sotmès al dret administratiu.", correct: false },
      { text: "Aquell que presta serveis retribuïts en virtut d'un contracte de treball formalitzat per escrit.", correct: true },
      { text: "Aquell que només pot exercir funcions d'autoritat i potestat pública.", correct: false },
      { text: "Aquell que té caràcter vitalici i no pot ser acomiadat.", correct: false }
    ]
  },
  {
    question: "En l'àmbit de l'Institut Municipal de Parcs i Jardins de Barcelona, quin és l'objecte principal del seu conveni col·lectiu?",
    number: 4,
    answers: [
      { text: "Regular les relacions laborals i les condicions de treball del personal laboral de l'Institut.", correct: true },
      { text: "Establir els tributs municipals relatius a les zones verdes.", correct: false },
      { text: "Modificar la Llei de Contractes del Sector Públic.", correct: false },
      { text: "Determinar les eleccions sindicals de caràcter autonòmic.", correct: false }
    ]
  },
  {
    question: "Segons el règim disciplinari del Conveni Col·lectiu de Parcs i Jardins de Barcelona, quina és la qualificació de les faltes?",
    number: 5,
    answers: [
      { text: "Leus, menys greus i greus.", correct: false },
      { text: "Lleus, greus i molt greus.", correct: true },
      { text: "Administratives i penals.", correct: false },
      { text: "Només greus i molt greus.", correct: false }
    ]
  },
  {
    question: "Quina és la durada màxima ordinària de la jornada de treball segons l'Estatut dels Treballadors, sense perjudici de les especificitats del conveni?",
    number: 6,
    answers: [
      { text: "45 hores setmanals de mitjana en còmput anual.", correct: false },
      { text: "40 hores setmanals de mitjana en còmput anual.", correct: true },
      { text: "35 hores setmanals de mitjana en còmput anual.", correct: false },
      { text: "37,5 hores setmanals de mitjana en còmput anual.", correct: false }
    ]
  },
  {
    question: "Què és la Relació de Llocs de Treball (RLT) d'un organisme com l'Institut Municipal de Parcs i Jardins?",
    number: 7,
    answers: [
      { text: "Un instrument tècnic de gestió per ordenar els efectius d'acord amb les necessitats del servei.", correct: true },
      { text: "Un registre de les plantes i espècies vegetals de la ciutat.", correct: false },
      { text: "Una llista de multes i sancions administratives.", correct: false },
      { text: "Un contracte d'arrendament de maquinària de jardineria.", correct: false }
    ]
  },
  {
    question: "D'acord amb la normativa laboral, el dret a la promoció professional i a la formació en el treball és un...",
    number: 8,
    answers: [
      { text: "Deure imperatiu de l'administració sense implicar el treballador.", correct: false },
      { text: "Dret bàsic dels treballadors reconegut en l'Estatut dels Treballadors.", correct: true },
      { text: "Concepte aplicable només als funcionaris de carrera.", correct: false },
      { text: "Element exclusiu de l'Estatut Bàsic de l'Empleat Públic, aliè al dret laboral.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, la renúncia als drets reconeguts com a indisponibles en les lleis laborals és:",
    number: 9,
    answers: [
      { text: "Possible només mitjançant acord individual escrit.", correct: false },
      { text: "Possible només durant el període de prova.", correct: false },
      { text: "Nul·la i sense efecte.", correct: true },
      { text: "Possible si ho aprova el comitè d'empresa.", correct: false }
    ]
  },
  {
    question: "En relació amb el règim de vacances del Conveni Col·lectiu de Parcs i Jardins de Barcelona, el període de gaudi es fixa preferentment:",
    number: 10,
    answers: [
      { text: "Durant l'hivern, per facilitar la poda.", correct: false },
      { text: "Durant l'estiu o època que es determini per acord entre l'empresa i la representació laboral.", correct: true },
      { text: "Només durant el mes de gener.", correct: false },
      { text: "Sempre durant les festes de la Mercè.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, és una causa d'extinció del contracte de treball:",
    number: 11,
    answers: [
      { text: "El canvi de govern a l'ajuntament.", correct: false },
      { text: "La dimissió del treballador, mitjançant preavís.", correct: true },
      { text: "La modificació de l'horari d'estiu per decisió del treballador.", correct: false },
      { text: "L'augment salarial acordat per la Unió Europea.", correct: false }
    ]
  },
  {
    question: "Quin és l'òrgan o instrument que determina la classificació professional del personal laboral a l'Institut Municipal de Parcs i Jardins?",
    number: 12,
    answers: [
      { text: "La Relació de Llocs de Treball (RLT) i el propi conveni col·lectiu.", correct: true },
      { text: "El Ple del Parlament de Catalunya de forma directa.", correct: false },
      { text: "El Sindicat de Treballadors de manera unilateral.", correct: false },
      { text: "La inspecció de sanitat i consum.", correct: false }
    ]
  },
  {
    question: "Quins tipus d'infraccions laborals poden comportar sanció de suspensió de sou i feina segons el Conveni?",
    number: 13,
    answers: [
      { text: "Únicament les faltes lleus.", correct: false },
      { text: "Faltes greus i molt greus.", correct: true },
      { text: "Cap tipus de falta, ja que els empleats públics tenen protecció total.", correct: false },
      { text: "Només les infraccions de trànsit comeses amb vehicles municipals.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, el període de prova s'ha d'establir de forma obligatòria per:",
    number: 14,
    answers: [
      { text: "Decret llei autonòmic.", correct: false },
      { text: "Acord escrit en el contracte de treball.", correct: true },
      { text: "Decisió del comitè de seguretat i salut.", correct: false },
      { text: "Consens entre el treballador i l'alcalde de la ciutat.", correct: false }
    ]
  },
  {
    question: "Un cop es produeix un incompliment greu per part del treballador, el procediment sancionador comença amb:",
    number: 15,
    answers: [
      { text: "L'acomiadament directe sense comunicació prèvia.", correct: false },
      { text: "La incoació d'un expedient disciplinari amb audiència a l'interessat.", correct: true },
      { text: "El pagament d'una multa a Hisenda.", correct: false },
      { text: "La convocatòria d'eleccions sindicals.", correct: false }
    ]
  },
  {
    question: "Quina característica té el principi de jerarquia normativa en el dret laboral espanyol?",
    number: 16,
    answers: [
      { text: "Les lleis de les comunitats autònomes estan per sobre de la Constitució.", correct: false },
      { text: "El conveni col·lectiu ha de respectar les disposicions mínimes de l'Estatut dels Treballadors.", correct: true },
      { text: "El contracte individual està sempre per sobre del conveni col·lectiu.", correct: false },
      { text: "Els reglaments municipals deroguen les lleis estatals.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, quantes hores com a mínim de marge han d'existir entre la jornada i la següent?",
    number: 17,
    answers: [
      { text: "8 hores.", correct: false },
      { text: "12 hores.", correct: true },
      { text: "24 hores.", correct: false },
      { text: "6 hores.", correct: false }
    ]
  },
  {
    question: "Quin és l'òrgan encarregat de negociar el conveni col·lectiu de l'Institut Municipal de Parcs i Jardins per part dels treballadors?",
    number: 18,
    answers: [
      { text: "La direcció de l'Institut de manera exclusiva.", correct: false },
      { text: "Els sindicats més representatius i els representants dels treballadors.", correct: true },
      { text: "El Defensor del Poble.", correct: false },
      { text: "El Jutjat del Contenciós-Administratiu.", correct: false }
    ]
  },
  {
    question: "Com es coneix el document que recull les condicions econòmiques, laborals i socials del personal de Parcs i Jardins de Barcelona?",
    number: 19,
    answers: [
      { text: "Estatut Bàsic del Treballador Autònom.", correct: false },
      { text: "Conveni Col·lectiu de l'Institut Municipal de Parcs i Jardins de Barcelona.", correct: true },
      { text: "Codi Civil Català.", correct: false },
      { text: "Reial Decret de la Funció Pública.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'Estatut dels Treballadors, el dret a la integritat física i a una adequada política de seguretat i higiene suposa un:",
    number: 20,
    answers: [
      { text: "Dret del treballador i, per tant, un deure de l'empresari.", correct: true },
      { text: "Deure del treballador únicament.", correct: false },
      { text: "Dret supeditat als beneficis de l'empresa.", correct: false },
      { text: "Concepte aplicable només al sector privat.", correct: false }
    ]
  },
  {
    question: "La modificació substancial de les condicions de treball de caràcter col·lectiu requereix:",
    number: 21,
    answers: [
      { text: "L'aprovació del Congrés dels Diputats.", correct: false },
      { text: "Un període de consultes amb els representants dels treballadors.", correct: true },
      { text: "Una decisió unilateral i immediata del cap de jardineria.", correct: false },
      { text: "Modificar la Constitució Espanyola.", correct: false }
    ]
  },
  {
    question: "A quina categoria pertanyen les funcions de suport administratiu i gestió a l'Institut Municipal de Parcs i Jardins?",
    number: 22,
    answers: [
      { text: "Personal operari o de neteja viària.", correct: false },
      { text: "Personal administratiu (generalment enquadrat en el grup de gestió o administratiu).", correct: true },
      { text: "Personal de direcció i alts càrrecs exclusivament.", correct: false },
      { text: "Cap de les anteriors és correcta.", correct: false }
    ]
  },
  {
    question: "L'impagament o el retard continuat en el pagament del salari constitueix per al treballador una causa per:",
    number: 23,
    answers: [
      { text: "Exigir l'acomiadament improcedent amb indemnització màxima.", correct: true },
      { text: "Declarar una vaga general il·limitada de manera indefinida.", correct: false },
      { text: "Deixar d'anar a treballar sense cap mena de justificació.", correct: false },
      { text: "Sol·licitar una excedència voluntària sense reserva de plaça.", correct: false }
    ]
  },
  {
    question: "D'acord amb el conveni, els permisos retribuïts per motius de salut o assistència mèdica del treballador es regulen:",
    number: 24,
    answers: [
      { text: "Només durant el mes d'agost.", correct: false },
      { text: "Segons el que estableix el propi conveni col·lectiu de l'Institut.", correct: true },
      { text: "Per l'Estatut dels Treballadors de manera genèrica i invariable.", correct: false },
      { text: "Sempre mitjançant un certificat de la mútua d'accidents.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, la presumpció de culpa en la comissió de faltes laborals correspon:",
    number: 25,
    answers: [
      { text: "A l'empresari, que ha de provar la falta comesa.", correct: true },
      { text: "Al treballador, que ha de demostrar la seva innocència.", correct: false },
      { text: "Al sindicat que representa el treballador.", correct: false },
      { text: "A l'administració de justícia penal exclusivament.", correct: false }
    ]
  },
  {
    question: "Com s'anomena el dret del treballador a interrompre la prestació de serveis durant un període determinat mantenint el vincle laboral?",
    number: 26,
    answers: [
      { text: "Extinció del contracte.", correct: false },
      { text: "Excedència.", correct: true },
      { text: "Suspensions temporals per acomiadament.", correct: false },
      { text: "Jubilació anticipada.", correct: false }
    ]
  },
  {
    question: "L'Estatut dels Treballadors indica que el principi d'igualtat de tracte i d'oportunitats és aplicable a:",
    number: 27,
    answers: [
      { text: "Només les relacions entre funcionaris.", correct: false },
      { text: "L'accés a l'ocupació, la formació i la promoció professional.", correct: true },
      { text: "L'ús de maquinària pesant exclusivament.", correct: false },
      { text: "La determinació del salari per antiguitat sense mirar el rendiment.", correct: false }
    ]
  },
  {
    question: "D'acord amb el Conveni de Parcs i Jardins, quina és la naturalesa de les sancions per faltes greus?",
    number: 28,
    answers: [
      { text: "Amonestació escrita i, si escau, suspensió de sou i feina.", correct: true },
      { text: "Acomiadament immediat sense preavís.", correct: false },
      { text: "Trasllat forçós a una altra empresa privada.", correct: false },
      { text: "Inhabilitació permanent per a qualsevol funció pública.", correct: false }
    ]
  },
  {
    question: "En el cas del personal laboral de l'administració, la jornada màxima anual ve determinada per:",
    number: 29,
    answers: [
      { text: "La negociació col·lectiva i els pressupostos generals de l'Estat o de l'Ajuntament.", correct: true },
      { text: "Unilateralment pel cap de personal.", correct: false },
      { text: "L'Assemblea General de les Nacions Unides.", correct: false },
      { text: "La llei de caixes d'estalvi.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, si el contracte és superior a un any, el preavís per dimissió del treballador serà el fixat en:",
    number: 30,
    answers: [
      { text: "Els convenis col·lectius.", correct: true },
      { text: "El codi penal.", correct: false },
      { text: "La constitució.", correct: false },
      { text: "El BOE directament sense cap marge.", correct: false }
    ]
  },
  {
    question: "Què s'entén per promoció interna en l'àmbit laboral de l'Institut Municipal de Parcs i Jardins?",
    number: 31,
    answers: [
      { text: "L'ascens a llocs de treball de nivell superior dins de la classificació professional.", correct: true },
      { text: "La reducció de la jornada laboral per motius personals.", correct: false },
      { text: "La disminució de les responsabilitats sense pèrdua de sou.", correct: false },
      { text: "L'ingrés des del carrer sense estar a la plantilla.", correct: false }
    ]
  },
  {
    question: "D'acord amb el dret del treball, l'acomiadament disciplinari procedeix quan hi ha:",
    number: 32,
    answers: [
      { text: "Una disminució en els beneficis de l'empresa.", correct: false },
      { text: "Un incompliment greu i culpable del treballador.", correct: true },
      { text: "Una decisió del delegat de prevenció de riscos.", correct: false },
      { text: "La finalització d'una obra o servei determinat.", correct: false }
    ]
  },
  {
    question: "La classificació professional del personal de l'Institut de Parcs i Jardins s'estructura en:",
    number: 33,
    answers: [
      { text: "Grups professionals d'acord amb les funcions desenvolupades.", correct: true },
      { text: "Només dos nivells: personal directiu i personal operari.", correct: false },
      { text: "Lleis de caràcter civil no vinculants.", correct: false },
      { text: "Categories definides exclusivament per l'Estatut dels Treballadors.", correct: false }
    ]
  },
  {
    question: "Segons el Conveni de Parcs i Jardins de Barcelona, les hores extraordinàries:",
    number: 34,
    answers: [
      { text: "Són obligatòries per a qualsevol empleat i en qualsevol moment.", correct: false },
      { text: "Es regulen d'acord amb els límits i compensacions establertes al conveni.", correct: true },
      { text: "Estan totalment prohibides en el sector públic.", correct: false },
      { text: "Es paguen sempre amb dies festius.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut dels Treballadors, quin és el dret de participació del treballador a l'empresa?",
    number: 35,
    answers: [
      { text: "Dret a ser informat, consultat i a participar mitjançant els seus representants.", correct: true },
      { text: "Dret a votar en les eleccions municipals com a candidat d'alcaldia.", correct: false },
      { text: "Dret a fixar el pressupost d'inversions de la corporació.", correct: false },
      { text: "Dret a modificar la jornada de tota la ciutat.", correct: false }
    ]
  },
  {
    question: "En quina circumstància pot el personal laboral exercir el dret a vaga?",
    number: 36,
    answers: [
      { text: "Mai, en cap cas.", correct: false },
      { text: "En defensa dels seus interessos professionals, amb els límits legals i els serveis mínims.", correct: true },
      { text: "Només si ho aprova el govern de l'estat.", correct: false },
      { text: "Únicament durant el mes d'agost.", correct: false }
    ]
  },
  {
    question: "La retribució del personal laboral es compon bàsicament de:",
    number: 37,
    answers: [
      { text: "Només el salari base, sense cap tipus de complement.", correct: false },
      { text: "Salari base i els complements salarials establerts en el conveni col·lectiu.", correct: true },
      { text: "Un percentatge dels beneficis de l'Ajuntament de Barcelona.", correct: false },
      { text: "Propines dels usuaris dels parcs públics.", correct: false }
    ]
  },
  {
    question: "Segons la normativa laboral, el temps dedicat a la formació professional que s'imparteixi a càrrec de l'empresa és considerat:",
    number: 38,
    answers: [
      { text: "Temps lliure del treballador, sense dret a remuneració.", correct: false },
      { text: "Temps de treball efectiu o d'acord amb els termes fixats.", correct: true },
      { text: "Una falta disciplinària si es fa dins de l'horari laboral.", correct: false },
      { text: "Deure familiar.", correct: false }
    ]
  },
  {
    question: "L'Estatut dels Treballadors regula les faltes i sancions aplicant el principi de:",
    number: 39,
    answers: [
      { text: "Tipicitat.", correct: true },
      { text: "Llibertat d'empresa absoluta.", correct: false },
      { text: "Responsabilitat col·lectiva de tot el departament.", correct: false },
      { text: "Discrecionalitat total de l'empresari.", correct: false }
    ]
  },
  {
    question: "Quin dels següents és un deure específic derivat de l'Estatut dels Treballadors per al treballador?",
    number: 40,
    answers: [
      { text: "El deure de bona fe contractual.", correct: true },
      { text: "El deure de crear nous sindicats.", correct: false },
      { text: "El deure de finançar les campanyes electorals.", correct: false },
      { text: "El deure de modificar el conveni col·lectiu.", correct: false }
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