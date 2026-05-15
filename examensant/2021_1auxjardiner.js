const TEST_ID = "2021_1auxjardiner"; 
const questions = [
  {
    question: "El primer parc dissenyat com a parc públic de Barcelona, a finals de segle XIX, va ser:",
    number: 1,
    answers: [
      { text: "El parc del Laberint d’Horta.", correct: false },
      { text: "El parc de la Ciutadella.", correct: true },
      { text: "Els jardins del teatre grec.", correct: false },
      { text: "El parc del Guinardó.", correct: false }
    ]
  },
  {
    question: "L'organització territorial de l’Ajuntament de Barcelona es composa de:",
    number: 2,
    answers: [
      { text: "71 barris.", correct: false },
      { text: "7 regidories.", correct: false },
      { text: "9 gerències.", correct: false },
      { text: "10 districtes.", correct: true }
    ]
  },
  {
    question: "L’estructura de primer nivell de l’Institut Municipal de Parcs i Jardins de Barcelona, esta formada per 4 direccions, entre les quals hi ha:",
    number: 3,
    answers: [
      { text: "La Direcció de Serveis Auxiliars que, entre d’altres tasques , dirigeix, coordina i gestiona els espais verds, arbrat i jardineres de la ciutat.", correct: false },
      { text: "La Direcció de Serveis de Conservació que, entre d’altres tasques, estableix els paràmetres tècnics (de disseny, gestió, planificació...), les eines i els Plans estratègics que han de permetre guiar i evolucionar la gestió dels espais verds.", correct: false },
      { text: "La Direcció de Serveis Transversals que té per objectiu assolir la igualtat d’oportunitats entre homes i dones dins l’Institut.", correct: false },
      { text: "La Direcció de Serveis Generals que, administra els recursos per a l’assoliment dels objectius encomanats, vinculats, entre d’altres, als recursos humans, la gestió econòmica i administrativa o els serveis jurídics.", correct: true }
    ]
  },
  {
    question: "Davant de qualsevol accident laboral cal recordar la paraula PAS:",
    number: 4,
    answers: [
      { text: "PROTEGIR - APARTAR - SOCÓRRER.", correct: false },
      { text: "PROTEGIR - AVISAR - SOLUCIONAR.", correct: false },
      { text: "PROTEGIR - AVISAR - SOCÓRRER.", correct: true },
      { text: "PROTEGIR - APARTAR - SANCIONAR.", correct: false }
    ]
  },
  {
    question: "Fins quin any és vigent el II Pla d’Igualtat de Parcs i Jardins?",
    number: 5,
    answers: [
      { text: "2021.", correct: false },
      { text: "2022.", correct: false },
      { text: "2028.", correct: true },
      { text: "2030.", correct: false }
    ]
  },
  {
    question: "L’arquitecte Nicolau M. Rubió i Tudurí va participar en l’enjardinament de:",
    number: 6,
    answers: [
      { text: "El parc de la Tamarita i el Turó Park, entre molts d’altres.", correct: true },
      { text: "El parc del Laberint d’Horta, entre molts d’altres.", correct: false },
      { text: "El parc de Diagonal Mar i el Parc Central del Poble Nou, entre molts d’altres.", correct: false },
      { text: "El Parc Güell, entre molts d’altres.", correct: false }
    ]
  },
  {
    question: "Quina de les següents mesures, contemplada en aquesta convocatòria, forma part del vigent pla d’igualtat de Parcs i Jardins?",
    number: 7,
    answers: [
      { text: "La campanya publicitària realitzada per a promocionar la present oferta pública sota el lema “Soc dona, soc jardinera”.", correct: false },
      { text: "Que en cas d’empat de la puntuació final, el primer criteri de desempat sigui a favor de la persona aspirant, el gènere de la qual sigui menys representat en el col·lectiu d’auxiliar de jardineria.", correct: false },
      { text: "La composició paritària del Tribunal Qualificador.", correct: false },
      { text: "Les tres respostes (a, b i c) són mesures contemplades en aquesta convocatòria i formen part del vigent pla d’igualtat.", correct: true }
    ]
  },
  {
    question: "D’acord amb l’Ordenança de Medi Ambient de la ciutat de Barcelona:",
    number: 8,
    answers: [
      { text: "Es farà servir la Norma Barcelona com a mètode de valoració econòmica de l’arbrat al terme municipal de Barcelona.", correct: false },
      { text: "Es farà servir la Norma València com a mètode de valoració econòmica del beneficis mediambientals dels parcs urbans.", correct: false },
      { text: "Es farà servir la Norma Granada com a mètode de valoració econòmica de l’arbrat al terme municipal de Barcelona.", correct: true },
      { text: "Es farà servir la Norma Madrid com a mètode de valoració econòmica del beneficis mediambientals dels parcs urbans.", correct: false }
    ]
  },
  {
    question: "La circulació de gossos acompanyant vehicles rodats, en quin cas es permet?",
    number: 9,
    answers: [
      { text: "Motos.", correct: false },
      { text: "Tractors.", correct: false },
      { text: "Bicicletes.", correct: false },
      { text: "En cap.", correct: true }
    ]
  },
  {
    question: "Quin d’aquest beneficis aporta la natura i els espais verds a la ciutat i a la ciutadania:",
    number: 10,
    answers: [
      { text: "Genera benestar físic i psíquic.", correct: true },
      { text: "Millora l’educació en el transcendent.", correct: false },
      { text: "Reforça els vincles interpersonals.", correct: false },
      { text: "Facilita la mobilitat sostenible de les persones.", correct: false }
    ]
  },
  {
    question: "Què són els corredors verds urbans?",
    number: 11,
    answers: [
      { text: "Són les persones que corren pels diferents espais verds de la ciutat, fent ús de la infraestructura verda existent.", correct: false },
      { text: "Són les rutes emprades per les persones treballadores de Parcs i Jardins per dirigir-se d’un parc a un altre per a realitzar les feines.", correct: false },
      { text: "Són franges amb presència dominant de vegetació i un ús prioritari o exclusiu de vianants i bicicletes que connecten diferents zones verdes de la ciutat.", correct: true },
      { text: "Són zones verdes tancades al pas de persones per tal d’afavorir la cria de la fauna present a la ciutat.", correct: false }
    ]
  },
  {
    question: "Segons l’article 34 de l’Estatut dels Treballadors, quantes hores han de passar, com a mínim, entre el final de la jornada i el començament de la següent?",
    number: 12,
    answers: [
      { text: "10 hores.", correct: false },
      { text: "12 hores.", correct: true },
      { text: "8 hores.", correct: false },
      { text: "Cap de les anteriors és correcte.", correct: false }
    ]
  },
  {
    question: "Indiqui quin d’aquests enunciats és correcte:",
    number: 13,
    answers: [
      { text: "Els Estatuts d’Autonomia són normes complementàries a la Constitució pel que respecta a l’estructura territorial.", correct: true },
      { text: "El text de l’Estatut d’Autonomia de Catalunya, com la resta dels Estatuts de les altres comunitats autònomes, forma part de l’articulat de la Constitució Espanyola.", correct: false },
      { text: "El Títol III de l’Estatut d’Autonomia de Catalunya regula les institucions pròpies de Catalunya.", correct: false },
      { text: "La nacionalitat és un principi rector a l’Estatut d’Autonomia de Catalunya.", correct: false }
    ]
  },
  {
    question: "Quin d’aquests jardins és considerat un jardí històric?",
    number: 14,
    answers: [
      { text: "Els jardins de Joan Brossa.", correct: false },
      { text: "Els jardins de Laribal.", correct: true },
      { text: "Els jardins de Mossèn Cinto Verdaguer.", correct: false },
      { text: "Els jardins de Vil·la Amèlia.", correct: false }
    ]
  },
  {
    question: "Les faltes que puguin cometre els treballadors/es es classifiquen en:",
    number: 15,
    answers: [
      { text: "Baixes, mitjanes, i altes.", correct: false },
      { text: "Lleus, mitges i greus.", correct: false },
      { text: "Moderades, greus, i molt greus.", correct: false },
      { text: "Lleus, greus, i molt greus.", correct: true }
    ]
  },
  {
    question: "El parc de Collserola, declarat parc natural el novembre de 2010, té una extensió d’unes:",
    number: 16,
    answers: [
      { text: "80 hectàrees.", correct: false },
      { text: "800 hectàrees.", correct: false },
      { text: "8.000 hectàrees.", correct: true },
      { text: "80.000 hectàrees.", correct: false }
    ]
  },
  {
    question: "A quin concepte s’ajusta la següent definició? Qualsevol comportament realitzat en funció del sexe d’una persona, amb el propòsit o l’efecte d’atemptar contra la seva dignitat i crear un entorn intimidatori o ofensiu.",
    number: 17,
    answers: [
      { text: "Mala conducta.", correct: false },
      { text: "Assetjament per raó de sexe.", correct: true },
      { text: "Assetjament sexual.", correct: false },
      { text: "Segregació horitzontal.", correct: false }
    ]
  },
  {
    question: "La Constitució Espanyola va ser ratificada l’any 1978. Indiqui qui la va ratificar i en quina data:",
    number: 18,
    answers: [
      { text: "El poble espanyol en referèndum, el 6 de desembre.", correct: true },
      { text: "Les Corts en sessions plenàries del Congrés dels Diputats i del Senat, el dia 31 d’octubre.", correct: false },
      { text: "El Rei Juan Carlos I davant les Corts Generals, el dia 27 de desembre.", correct: false },
      { text: "El partit polític del govern i el principal de l’oposició, el dia 8 de desembre.", correct: false }
    ]
  },
  {
    question: "La Gerència d'Ecologia Urbana lidera les actuacions municipals de neteja urbana i de gestió dels residus sòlids urbans?",
    number: 19,
    answers: [
      { text: "Sí.", correct: true },
      { text: "No, només la neteja dels parcs urbans.", correct: false },
      { text: "Només la neteja urbana, però no la gestió de residus sòlids.", correct: false },
      { text: "Només la gestió de residus sòlids, però no la neteja urbana.", correct: false }
    ]
  },
  {
    question: "Quina forma política té l’Estat espanyol?",
    number: 20,
    answers: [
      { text: "Monarquia parlamentària.", correct: true },
      { text: "República presidencialista.", correct: false },
      { text: "Federació autonòmica.", correct: false },
      { text: "Estat confederal.", correct: false }
    ]
  },
  {
    question: "Quants districtes té la ciutat de Barcelona?",
    number: 21,
    answers: [
      { text: "8.", correct: false },
      { text: "10.", correct: true },
      { text: "12.", correct: false },
      { text: "15.", correct: false }
    ]
  },
  {
    question: "Quantes persones formen el Consell Municipal de Barcelona?",
    number: 22,
    answers: [
      { text: "35.", correct: false },
      { text: "41.", correct: true },
      { text: "50.", correct: false },
      { text: "45.", correct: false }
    ]
  },
  {
    question: "Una persona treballadora fitxa amb la targeta d’un company per amagar la seva absència o retard a la feina. Segons el conveni col·lectiu de Parcs i Jardins, tria l’única opció que casa correctament tipificació i rang de sanció.",
    number: 23,
    answers: [
      { text: "És una falta molt greu, que pot comportar una suspensió de 21 a 60 dies o l’acomiadament.", correct: false },
      { text: "És una falta greu que pot comportar una suspensió d’1 a 4 dies.", correct: false },
      { text: "És una falta lleu que pot comportar una amonestació escrita o suspensió d’1 a 4 dies.", correct: false },
      { text: "És una falta greu, que pot comportar una suspensió de 5 a 20 dies.", correct: true }
    ]
  },
  {
    question: "Quan parlem d’igualtat entre homes i dones, quan fem servir el terme “gènere” fem referència a...",
    number: 24,
    answers: [
      { text: "Les diferències socials i culturals assignades a dones i homes.", correct: true },
      { text: "El sexe assignat al néixer.", correct: false },
      { text: "Les característiques biològiques d’una persona.", correct: false },
      { text: "El tipus de feina que fa una persona.", correct: false }
    ]
  },
  {
    question: "Quin jardí històric neoclàssic-romàntic de Barcelona conserva el palau Desvalls i s’hi ofereix formació en jardineria?",
    number: 25,
    answers: [
      { text: "Parc del Laberint d’Horta.", correct: true },
      { text: "Jardins de la Tamarita.", correct: false },
      { text: "Jardins del Palau de Pedralbes.", correct: false },
      { text: "Jardins de Can Sentmenat.", correct: false }
    ]
  },
  {
    question: "Quin jardí de Barcelona representa la transformació d’un parc d’atraccions històric a Montjuïc?",
    number: 26,
    answers: [
      { text: "Jardins de Laribal.", correct: false },
      { text: "Jardins de Can Castelló.", correct: false },
      { text: "Jardins del Teatre Grec.", correct: false },
      { text: "Jardins de Joan Brossa.", correct: true }
    ]
  },
  {
    question: "Quin parc va ser seu de l’Exposició Universal de 1888?",
    number: 27,
    answers: [
      { text: "Jardins de Laribal.", correct: false },
      { text: "Park Güell.", correct: false },
      { text: "Jardins de Joan Brossa.", correct: false },
      { text: "Parc de la Ciutadella.", correct: true }
    ]
  },
  {
  question: "Segons la Llei 39/2015 del Procediment Administratiu Comú, en quin termini s’ha de realitzar la notificació d’un acte administratiu a l’interessat?",
  number: 28,
  answers: [
    { text: "10 dies hàbils.", correct: true },
    { text: "1 mes.", correct: false },
    { text: "En un termini de 15 dies naturals.", correct: false },
    { text: "Immediatament el dia de la seva signatura.", correct: false }
  ]
},
{
  question: "D’acord amb la Llei 9/2017 de Contractes del Sector Públic, quin és el límit econòmic per considerar un contracte de serveis com a ‘menor’?",
  number: 29,
  answers: [
    { text: "Inferior a 15.000 €.", correct: true },
    { text: "Inferior a 18.000 €.", correct: false },
    { text: "Superior a 50.000 €.", correct: false },
    { text: "Inferior a 40.000 €.", correct: false }
  ]
},
{
  question: "D’acord amb la Llei 9/2017 de Contractes del Sector Públic, quin és el límit econòmic superior per considerar menor un contracte d’obres?",
  number: 30,
  answers: [
    { text: "30.000 €.", correct: false },
    { text: "60.000 €.", correct: false },
    { text: "80.000 €.", correct: false },
    { text: "40.000 €.", correct: true }
  ]
},
{
  question: "Quin és el termini màxim general per resoldre i notificar un procediment administratiu si la norma reguladora no fixa un termini específic?",
  number: 31,
  answers: [
    { text: "10 dies.", correct: false },
    { text: "1 mes.", correct: false },
    { text: "3 mesos.", correct: true },
    { text: "6 mesos.", correct: false }
  ]
},
{
  question: "Quin és el termini màxim en què s'ha de cursar una notificació des que l'acte ha estat dictat?",
  number: 32,
  answers: [
    { text: "5 dies hàbils.", correct: false },
    { text: "10 dies naturals.", correct: false },
    { text: "10 dies hàbils.", correct: true },
    { text: "15 dies hàbils.", correct: false }
  ]
},
{
  question: "Si una persona aspirant presenta una sol·licitud per a la borsa de Parcs i Jardins però oblida signar-la, de quin termini disposa per esmenar la falta un cop requerida?",
  number: 33,
  answers: [
    { text: "5 dies.", correct: false },
    { text: "10 dies.", correct: true },
    { text: "15 dies.", correct: false },
    { text: "1 mes.", correct: false }
  ]
},
{
  question: "De quin termini disposa una persona interessada per interposar un recurs d’alçada contra un acte exprés?",
  number: 34,
  answers: [
    { text: "15 dies.", correct: false },
    { text: "1 mes.", correct: true },
    { text: "3 mesos.", correct: false },
    { text: "6 mesos.", correct: false }
  ]
},
{
  question: "En un procediment iniciat a sol·licitud de la persona interessada, si transcorren 3 mesos (o el termini màxim fixat) sense notificació de resolució expressa, quin efecte té el silenci administratiu amb caràcter general?",
  number: 35,
  answers: [
    { text: "Desestimatori (negatiu).", correct: false },
    { text: "Estimatori (positiu).", correct: true },
    { text: "Caducitat del procediment.", correct: false },
    { text: "Suspensió de terminis.", correct: false }
  ]
},
{
  question: "Quin és el termini màxim per dictar i notificar la resolució d’un recurs d’alçada?",
  number: 35,
  answers: [
    { text: "1 mes.", correct: false },
    { text: "2 mesos.", correct: false },
    { text: "3 mesos.", correct: true },
    { text: "No té termini límit.", correct: false }
  ]
},
{
  question: "En els procediments administratius, quan s’aplica la tramitació d’urgència per raons d’interès públic, com es veuen afectats els terminis del procediment ordinari?",
  number: 36,
  answers: [
    { text: "Es mantenen iguals però amb tramitació preferent.", correct: false },
    { text: "Es redueixen a la meitat.", correct: true },
    { text: "Es redueixen en un terç.", correct: false },
    { text: "Se suprimeixen els terminis d’al·legacions.", correct: false }
  ]
},
{
  question: "En les notificacions electròniques, quan es considera rebutjada la notificació si la persona interessada no accedeix al seu contingut després de la posada a disposició?",
  number: 37,
  answers: [
    { text: "Als 5 dies naturals.", correct: false },
    { text: "Als 10 dies naturals.", correct: true },
    { text: "Als 15 dies hàbils.", correct: false },
    { text: "Al mes de la seva posada a disposició.", correct: false }
  ]
},
{
  question: "En relació amb l’ampliació dels terminis administratius, fins a quin límit màxim pot acordar d’ofici l’Administració una ampliació del termini establert?",
  number: 38,
  answers: [
    { text: "Un mes més.", correct: false },
    { text: "El doble del termini inicial.", correct: false },
    { text: "No pot excedir la meitat del termini inicial.", correct: true },
    { text: "15 dies hàbils.", correct: false }
  ]
},
{
  question: "Segons el règim de faltes i sancions del conveni, des de quin moment comença a comptar el termini de prescripció de les infraccions disciplinàries?",
  number: 39,
  answers: [
    { text: "Des del moment en què es notifica la sanció.", correct: false },
    { text: "Des del dia en què es comet la falta.", correct: false },
    { text: "Des del moment en què l’Institut en té coneixement de la falta.", correct: true },
    { text: "Des del final del mes en què es produeix la falta.", correct: false }
  ]
},
{
  question: "Quin és el termini de PRESCRIPCIÓ de les faltes lleus segons el conveni?",
  number: 40,
  answers: [
    { text: "5 dies hàbils.", correct: false },
    { text: "10 dies hàbils.", correct: true },
    { text: "20 dies hàbils.", correct: false },
    { text: "6 mesos.", correct: false }
  ]
},
{
  question: "Quin és el termini de PRESCRIPCIÓ de les faltes greus segons el conveni?",
  number: 41,
  answers: [
    { text: "10 dies hàbils.", correct: false },
    { text: "20 dies hàbils.", correct: true },
    { text: "60 dies hàbils.", correct: false },
    { text: "6 mesos.", correct: false }
  ]
},
{
  question: "Quin és el termini de PRESCRIPCIÓ de les faltes molt greus segons el conveni?",
  number: 42,
  answers: [
    { text: "20 dies hàbils.", correct: false },
    { text: "60 dies hàbils.", correct: true },
    { text: "6 mesos.", correct: false },
    { text: "1 any.", correct: false }
  ]
},
{
  question: "Quin és el límit màxim de PRESCRIPCIÓ de qualsevol falta segons el conveni?",
  number: 43,
  answers: [
    { text: "3 mesos.", correct: false },
    { text: "6 mesos.", correct: true },
    { text: "1 any.", correct: false },
    { text: "2 anys.", correct: false }
  ]
},
{
  question: "Quina SANCIÓ pot correspondre a una falta lleu segons el conveni?",
  number: 44,
  answers: [
    { text: "Amonestació per escrit o suspensió de sou i feina de 1 a 4 dies.", correct: true },
    { text: "Suspensió de sou i feina de 5 a 20 dies.", correct: false },
    { text: "Suspensió de sou i feina de 21 a 60 dies.", correct: false },
    { text: "Acomiadament.", correct: false }
  ]
},
{
  question: "Quina SANCIÓ correspon a una falta greu segons el conveni?",
  number: 45,
  answers: [
    { text: "Amonestació verbal.", correct: false },
    { text: "Suspensió de sou i feina de 1 a 4 dies.", correct: false },
    { text: "Suspensió de sou i feina de 5 a 20 dies.", correct: true },
    { text: "Acomiadament disciplinari.", correct: false }
  ]
},
{
  question: "Quines SANCIONS poden correspondre a una falta molt greu segons el conveni?",
  number: 46,
  answers: [
    { text: "Amonestació per escrit.", correct: false },
    { text: "Suspensió de sou i feina de 5 a 20 dies.", correct: false },
    { text: "Suspensió de sou i feina de 21 a 60 dies o acomiadament disciplinari.", correct: true },
    { text: "Només sanció econòmica.", correct: false }
  ]
},
{
  question: "Quin és el termini d’audiència a la persona interessada abans d’imposar una SANCIÓ segons el conveni?",
  number: 47,
  answers: [
    { text: "24 hores.", correct: false },
    { text: "3 dies.", correct: true },
    { text: "5 dies.", correct: false },
    { text: "10 dies.", correct: false }
  ]
},
{
  question: "Quina de les següents situacions constitueix una falta greu segons els exemples del conveni?",
  number: 48,
  answers: [
    { text: "Arribar tard un sol dia.", correct: false },
    { text: "Faltar puntualment sense justificar.", correct: false },
    { text: "Usar la targeta d’un company per fitxar.", correct: true },
    { text: "No portar uniforme un dia puntual.", correct: false }
  ]
},
{
  question: "Segons el conveni, quina és la sanció corresponent a la conducta de fitxar amb la targeta d’un company, considerada falta greu?",
  number: 50,
  answers: [
    { text: "Amonestació per escrit.", correct: false },
    { text: "Suspensió de sou i feina de 1 a 4 dies.", correct: false },
    { text: "Suspensió de sou i feina de 5 a 20 dies.", correct: true },
    { text: "Acomiadament disciplinari.", correct: false }
  ]
},
{
  question: "Quina de les següents situacions pot constituir una falta molt greu segons el conveni?",
  number: 49,
  answers: [
    { text: "Retards puntuals.", correct: false },
    { text: "Disminució voluntària i continuada del rendiment.", correct: true },
    { text: "Falta lleu de puntualitat.", correct: false },
    { text: "Oblidar fitxar un dia.", correct: false }
  ]
},
{
  question: "Quina és la composició de la Comissió d’interpretació del conveni segons el nombre de vocals i la representació de la plantilla?",
  number: 50,
  answers: [
    { text: "6 vocals, 3 de plantilla.", correct: false },
    { text: "8 vocals, 5 de plantilla.", correct: true },
    { text: "10 vocals, 5 de plantilla.", correct: false },
    { text: "8 vocals, 4 de plantilla.", correct: false }
  ]
},
{
  question: "Quines són les condicions de composició i validesa dels acords de la Comissió d’Interpretació del conveni?",
  number: 52,
  answers: [
    { text: "Meitat +1 dels membres de cada part i majoria simple per validar els acords.", correct: false },
    { text: "Meitat +1 dels membres de cada part i majoria absoluta per a la validesa dels acords.", correct: true },
    { text: "Majoria simple de tots els membres sense requisits de composició.", correct: false },
    { text: "Un terç dels membres de cada part i unanimitat per als acords.", correct: false }
  ]
},
{
  question: "Què és la Comissió d’Interpretació del conveni?",
  number: 53,
  answers: [
    { text: "Un òrgan encarregat d’aplicar sancions disciplinàries.", correct: false },
    { text: "Un òrgan paritari encarregat d’interpretar i resoldre dubtes sobre l’aplicació del conveni col·lectiu.", correct: true },
    { text: "Un tribunal extern a l’empresa que resol conflictes judicials.", correct: false },
    { text: "Un departament de recursos humans de l’empresa.", correct: false }
  ]
},
{
  question: "Quina és la funció principal de la Comissió de Seguiment d’Activitats del conveni?",
  number: 54,
  answers: [
    { text: "Imposar sancions disciplinàries al personal.", correct: false },
    { text: "Debatre i actualitzar anualment les necessitats de la plantilla.", correct: true },
    { text: "Resoldre conflictes judicials entre treballadors i empresa.", correct: false },
    { text: "Aprovar les nòmines del personal.", correct: false }
  ]
},
{
  question: "Amb quin termini s’ha de denunciar la pròrroga del conveni col·lectiu de Parcs i Jardins?",
  number: 55,
  answers: [
    { text: "Amb 1 mes d’antelació al seu venciment.", correct: true },
    { text: "Amb 15 dies d’antelació.", correct: false },
    { text: "Amb 3 mesos d’antelació.", correct: false },
    { text: "No es pot denunciar la pròrroga.", correct: false }
  ]
},
{
  question: "En quin article del conveni s’estableix l’obligació de l’Institut d’atendre les mesures de contractació pública sostenible de l’Ajuntament?",
  number: 56,
  answers: [
    { text: "Article 12 - Organització interna.", correct: false },
    { text: "Article 31 - Polítiques sostenibles.", correct: true },
    { text: "Article 45 - Règim disciplinari.", correct: false },
    { text: "Article 8 - Condicions generals.", correct: false }
  ]
},
{
  question: "Quina és la consideració de les faltes de puntualitat segons el conveni quan es produeixen més de 10 en 6 mesos o 20 en un any sense justificar?",
  number: 57,
  answers: [
    { text: "Falta lleu.", correct: false },
    { text: "Falta greu.", correct: true },
    { text: "Falta molt greu.", correct: false },
    { text: "No es considera falta disciplinària.", correct: false }
  ]
},
{
  question: "Per què un auxiliar pot passar del subgrup 1r i 2n al 3r i 4t segons el conveni?",
  number: 58,
  answers: [
    { text: "Per antiguitat de 6 mesos.", correct: false },
    { text: "Per decisió unilateral de l’empresa.", correct: false },
    { text: "Per haver completat 2 anys.", correct: true },
    { text: "Per sol·licitud voluntària sense requisits.", correct: false }
  ]
},
{
  question: "Quin article de la Constitució Espanyola regula el dret al medi ambient?",
  number: 59,
  answers: [
    { text: "Article 14.", correct: false },
    { text: "Article 33.", correct: false },
    { text: "Article 45.", correct: true },
    { text: "Article 155.", correct: false }
  ]
},
{
  question: "Quants àmbits té el Pla d’Igualtat de Parcs i Jardins?",
  number: 60,
  answers: [
    { text: "7 àmbits.", correct: false },
    { text: "8 àmbits.", correct: false },
    { text: "9 àmbits.", correct: true },
    { text: "10 àmbits.", correct: false }
  ]
},
{
  question: "Quantes mesures inclou el Pla d’Igualtat de Parcs i Jardins?",
  number: 61,
  answers: [
    { text: "35 mesures.", correct: false },
    { text: "40 mesures.", correct: false },
    { text: "43 mesures.", correct: true },
    { text: "50 mesures.", correct: false }
  ]
},
{
  question: "Quin ha estat el recorregut dels Plans d’Igualtat de Parcs i Jardins fins a l’actualitat?",
  number: 62,
  answers: [
    { text: "2008 Comissió de dones, 2013-2018 1r Pla, 2019-2022 2n Pla, 2023-2028 3r Pla.", correct: true },
    { text: "2010 Comissió de dones, 2012-2016 1r Pla, 2017-2021 2n Pla, 2022-2026 3r Pla.", correct: false },
    { text: "2005 Comissió de dones, 2010-2015 1r Pla, 2016-2020 2n Pla, 2021-2025 3r Pla.", correct: false },
    { text: "2008 Comissió d’igualtat, 2014-2018 1r Pla, 2019-2023 2n Pla, 2024-2028 3r Pla.", correct: false }
  ]
},
{
  question: "Quina és la seqüència correcta d’aprovació, sanció i publicació de la Constitució Espanyola?",
  number: 63,
  answers: [
    { text: "30 d’octubre (Corts) - 6 de desembre (referèndum) - 27 de desembre (sanció del Rei) - 29 de desembre (BOE).", correct: true },
    { text: "6 de desembre (Corts) - 30 d’octubre (referèndum) - 27 de desembre (BOE) - 29 de desembre (sanció del Rei).", correct: false },
    { text: "30 d’octubre (referèndum) - 6 de desembre (Corts) - 29 de desembre (sanció del Rei) - 27 de desembre (BOE).", correct: false },
    { text: "27 de desembre (Corts) - 29 de desembre (referèndum) - 30 d’octubre (BOE) - 6 de desembre (sanció del Rei).", correct: false }
  ]
},
{
  question: "En un procediment administratiu, quin dels següents exemples correspon a un silenci administratiu positiu (estimatori)?",
  number: 64,
  answers: [
    { text: "Una reclamació administrativa contra una sanció.", correct: false },
    { text: "Una sol·licitud d’autorització que no afecta el domini públic ni el medi ambient.", correct: true },
    { text: "Un recurs administratiu contra una resolució expressa.", correct: false },
    { text: "Un procediment sancionador per infracció greu.", correct: false }
  ]
},
{
  question: "Quin dels següents supòsits és un exemple de silenci administratiu negatiu (desestimatori)?",
  number: 65,
  answers: [
    { text: "Una sol·licitud de llicència ordinària sense incidència ambiental.", correct: false },
    { text: "Una sol·licitud d’autorització en general sense excepcions legals.", correct: false },
    { text: "Una sol·licitud que afecta el domini públic o el medi ambient.", correct: true },
    { text: "Una petició d’informació interna de l’Administració.", correct: false }
  ]
},
{
  question: "Segons la regla general de la Llei 39/2015, quin és l’efecte del silenci administratiu en procediments iniciats a sol·licitud de l’interessat?",
  number: 66,
  answers: [
    { text: "Sempre desestimatori.", correct: false },
    { text: "Sempre estimatori.", correct: false },
    { text: "Estimatori amb excepcions legals.", correct: true },
    { text: "No té efectes jurídics.", correct: false }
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