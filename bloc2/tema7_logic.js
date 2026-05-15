const TEST_ID = "tema7"; 
const questions = [
  {
    question: "Quin percentatge aproximat de la plantilla va respondre l'enquesta del Pla d'Igualtat?",
    number: 1,
    answers: [
      { text: "Aproximadament el 25% del conjunt de la plantilla.", correct: false },
      { text: "Aproximadament el 57% del conjunt de la plantilla.", correct: true },
      { text: "Aproximadament el 80% del conjunt de la plantilla.", correct: false },
      { text: "Aproximadament el 30% del conjunt de la plantilla.", correct: false }
    ]
  },
  {
    question: "Segons les dades del Pla d'Igualtat, quin percentatge de persones enquestades declaren tenir persones dependents a càrrec?",
    number: 2,
    answers: [
      { text: "Un 53% dels enquestats.", correct: true },
      { text: "Un 14% dels enquestats.", correct: false },
      { text: "Un 43% dels enquestats.", correct: false },
      { text: "Un 5,4% dels enquestats.", correct: false }
    ]
  },
  {
    question: "Dins l'enquesta del Pla d'Igualtat, quin percentatge de respostes fa referència a menors a càrrec?",
    number: 3,
    answers: [
      { text: "Un 5%.", correct: false },
      { text: "Un 53%.", correct: false },
      { text: "Un 43%.", correct: true },
      { text: "Un 14%.", correct: false }
    ]
  },
  {
    question: "Segons l'informe sobre el col·lectiu LGTBIQ+, quin percentatge de persones enquestades s'hi va declarar?",
    number: 4,
    answers: [
      { text: "Un 5,4%.", correct: true },
      { text: "Un 20%.", correct: false },
      { text: "Un 10,2%.", correct: false },
      { text: "Un 43%.", correct: false }
    ]
  },
  {
    question: "Quina conclusió es desprèn sobre el col·lectiu LGTBIQ+ a partir del percentatge de declaració en l'enquesta?",
    number: 5,
    answers: [
      { text: "Que està sobrerepresentat en l'Institut.", correct: false },
      { text: "Que el percentatge és inferior a l'estimat per a la població general, indicant que alguns prefereixen no declarar-se.", correct: true },
      { text: "Que tots els membres del col·lectiu ocupen càrrecs de direcció.", correct: false },
      { text: "Que cap persona pertany a aquest col·lectiu.", correct: false }
    ]
  },
  {
    question: "Quin percentatge de la plantilla està d'acord amb la idea que la igualtat de gènere forma part dels valors de Parcs i Jardins?",
    number: 6,
    answers: [
      { text: "Un 50%.", correct: false },
      { text: "Un 75%.", correct: true },
      { text: "Un 90%.", correct: false },
      { text: "Un 35%.", correct: false }
    ]
  },
  {
    question: "Què mostra l'eina PSQCAT utilitzada l'any 2021 sobre la percepció entre homes i dones?",
    number: 7,
    answers: [
      { text: "Que les dones tenen major influència i reconeixement.", correct: false },
      { text: "Que no existeix cap diferència en la percepció.", correct: false },
      { text: "Resultats desiguals on les dones percebien menys influència i reconeixement.", correct: true },
      { text: "Que els homes tenen menys influència en el ritme de treball.", correct: false }
    ]
  },
  {
    question: "Segons les dades de l'enquesta sobre el reconeixement, quin percentatge d'homes considera que gaudeixen del mateix reconeixement?",
    number: 8,
    answers: [
      { text: "El 73%.", correct: true },
      { text: "El 50%.", correct: false },
      { text: "El 25%.", correct: false },
      { text: "El 90%.", correct: false }
    ]
  },
  {
    question: "Quants àmbits conformen el Pla d'Igualtat de l'Institut Municipal de Parcs i Jardins?",
    number: 9,
    answers: [
      { text: "4 àmbits.", correct: false },
      { text: "6 àmbits.", correct: false },
      { text: "9 àmbits.", correct: true },
      { text: "12 àmbits.", correct: false }
    ]
  },
  {
    question: "L'objectiu general del III Pla d'Igualtat inclou expressament incorporar altres dimensions de la desigualtat. Quina de les següents NO s'esmenta com a nova dimensió?",
    number: 10,
    answers: [
      { text: "La diversitat funcional.", correct: false },
      { text: "L'origen geogràfic.", correct: false },
      { text: "La diversitat sexual i de gènere.", correct: false },
      { text: "El nivell d'estudis acadèmics oficials.", correct: true }
    ]
  },
  {
    question: "A quin àmbit pertany l'objectiu específic d'institucionalitzar la igualtat de tracte i oportunitats com a principi transversal?",
    number: 11,
    answers: [
      { text: "Àmbit 1: Cultura Institucional.", correct: true },
      { text: "Àmbit 2: Condicions laborals.", correct: false },
      { text: "Àmbit 4: Formació.", correct: false },
      { text: "Àmbit 9: Comunicació.", correct: false }
    ]
  },
  {
    question: "Quin és l'objectiu específic de l'Àmbit 3 (Polítiques de gestió de persones) del Pla d'Igualtat?",
    number: 12,
    answers: [
      { text: "Reduir el salari dels càrrecs directius.", correct: false },
      { text: "Afavorir una presència equilibrada de dones i homes en tots els àmbits.", correct: true },
      { text: "Eliminar la formació contínua.", correct: false },
      { text: "Garantir un entorn laboral lliure de riscos psicosocials sense perspectiva de gènere.", correct: false }
    ]
  },
  {
    question: "Quin àmbit s'encarrega d'institucionalitzar pràctiques inclusives i no sexistes en l'ús del llenguatge i les imatges?",
    number: 13,
    answers: [
      { text: "Àmbit 1.", correct: false },
      { text: "Àmbit 4.", correct: false },
      { text: "Àmbit 8.", correct: false },
      { text: "Àmbit 9.", correct: true }
    ]
  },
  {
    question: "Segons les mesures de l'Àmbit 2 (Condicions laborals), amb quina periodicitat s'avalua la rotació de tasques de les brigades?",
    number: 14,
    answers: [
      { text: "Diàriament.", correct: false },
      { text: "S'avalua amb perspectiva de gènere en la definició general de mesures, no està quantificat per dies.", correct: true },
      { text: "Cada 5 anys.", correct: false },
      { text: "Només durant l'hivern.", correct: false }
    ]
  },
  {
    question: "Quina mesura s'inclou dins de l'Àmbit 3 per als tribunals i juntes d'avaluació en els processos selectius?",
    number: 15,
    answers: [
      { text: "Eliminar les proves físiques.", correct: false },
      { text: "Realitzar formació sobre possibles biaixos de gènere.", correct: true },
      { text: "Canviar els membres dels tribunals cada mes.", correct: false },
      { text: "Fer les proves exclusivament de manera telemàtica.", correct: false }
    ]
  },
  {
    question: "L'Àmbit 5 (Política retributiva) preveu analitzar anualment:",
    number: 16,
    answers: [
      { text: "El nombre d'hores extres de cada treballador.", correct: false },
      { text: "Els resultats de la bretxa salarial.", correct: true },
      { text: "El cost del teletreball.", correct: false },
      { text: "La jubilació parcial dels majors de 65 anys.", correct: false }
    ]
  },
  {
    question: "Quina és la funció de l'Àmbit 6 respecte a la utilització de les hores establertes per visita al metge?",
    number: 17,
    answers: [
      { text: "Reduir-les a la meitat.", correct: false },
      { text: "Ampliar-les per a temes de conciliació com visites mèdiques de fills menors o dependents.", correct: true },
      { text: "Eliminar-les totalment.", correct: false },
      { text: "Substituir-les per dies de formació.", correct: false }
    ]
  },
  {
    question: "Segons l'Àmbit 7 (Prevenció de riscos laborals), què s'adaptarà progressivament als centres de treball?",
    number: 18,
    answers: [
      { text: "Els lavabos per a l'ús de productes reutilitzables d'higiene menstrual.", correct: true },
      { text: "La maquinària pesant de jardineria.", correct: false },
      { text: "El vestuari del personal directiu.", correct: false },
      { text: "Les zones d'aparcament de vehicles municipals.", correct: false }
    ]
  },
  {
    question: "Quina mesura es proposa en l'Àmbit 8 per a la prevenció de possibles situacions d'assetjament?",
    number: 19,
    answers: [
      { text: "Sancionar econòmicament els denunciants sense proves.", correct: false },
      { text: "Posar en marxa una bústia única per a denúncies anònimes.", correct: true },
      { text: "Crear un sindicat especial.", correct: false },
      { text: "Tancar totes les oficines.", correct: false }
    ]
  },
  {
    question: "Quantes mesures totals componen el Pla d'Igualtat de l'Institut Municipal de Parcs i Jardins?",
    number: 20,
    answers: [
      { text: "20 mesures.", correct: false },
      { text: "30 mesures.", correct: false },
      { text: "43 mesures.", correct: true },
      { text: "50 mesures.", correct: false }
    ]
  },
  {
    question: "Dins de l'Àmbit 1, una de les mesures del Pla és:",
    number: 21,
    answers: [
      { text: "Realitzar una formació al conjunt de la plantilla sobre el III Pla d'Igualtat.", correct: true },
      { text: "Modificar el Conveni Col·lectiu general.", correct: false },
      { text: "Augmentar el preu de l'entrada als parcs.", correct: false },
      { text: "Crear una nova àrea de selecció de personal.", correct: false }
    ]
  },
  {
    question: "Què es busca específicament en les mesures de selecció de l'Àmbit 3?",
    number: 22,
    answers: [
      { text: "Augmentar el nombre de persones de l'exterior.", correct: false },
      { text: "Realitzar campanyes de crida a dones.", correct: true },
      { text: "Eliminar qualsevol prova escrita.", correct: false },
      { text: "Canviar l'horari de la prova pràctica.", correct: false }
    ]
  },
  {
    question: "Quina formació s'ha d'incorporar a la jornada de la formació d'acollida (Àmbit 4)?",
    number: 23,
    answers: [
      { text: "Formació de prevenció d'incendis.", correct: false },
      { text: "Formació en igualtat de gènere.", correct: true },
      { text: "Formació de jardineria avançada.", correct: false },
      { text: "Formació de contractació pública.", correct: false }
    ]
  },
  {
    question: "Segons l'Àmbit 7 (PRL), quina indicació s'estableix per a les persones que tenen més de 60/62 anys i no poden accedir a la jubilació parcial?",
    number: 24,
    answers: [
      { text: "Acomiadament obligatori.", correct: false },
      { text: "Valorar una reducció de l'edat en casos amb discapacitat o altres supòsits.", correct: true },
      { text: "Canviar-los de municipi.", correct: false },
      { text: "Passar-los a la categoria de comandament sense formació.", correct: false }
    ]
  },
  {
    question: "A quina àmbit correspon la mesura d'elaborar una guia pròpia de Parcs i Jardins sobre comunicació inclusiva?",
    number: 25,
    answers: [
      { text: "Àmbit 1.", correct: false },
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 8.", correct: false },
      { text: "Àmbit 9.", correct: true }
    ]
  },
  {
    question: "Quina és la finalitat de l'Àmbit 6 (Conciliació)?",
    number: 26,
    answers: [
      { text: "Garantir un gaudi igualitari dels permisos de conciliació.", correct: true },
      { text: "Reduir el nombre de dies lliures a l'any.", correct: false },
      { text: "Donar prioritat als homes en les reduccions de jornada.", correct: false },
      { text: "Limitar la formació externa.", correct: false }
    ]
  },
  {
    question: "Dins de l'Àmbit 4 (Formació), quina és una mesura específica establerta per als nous comandaments?",
    number: 27,
    answers: [
      { text: "Un itinerari de formació per a les persones que accedeixin a càrrecs de comandament.", correct: true },
      { text: "Una reducció salarial del 5%.", correct: false },
      { text: "Una prova de coneixement sobre la ciutat.", correct: false },
      { text: "Excloure'ls de les formacions de seguretat.", correct: false }
    ]
  },
  {
    question: "Segons el Pla d'Igualtat, les dones enquestades se senten:",
    number: 28,
    answers: [
      { text: "Igual de reconegudes que els homes en un 73%.", correct: false },
      { text: "Més reconegudes que els homes en tots els àmbits.", correct: false },
      { text: "Menys reconegudes que els homes (el 50% d'elles considera que hi ha el mateix reconeixement davant del 73% dels homes).", correct: true },
      { text: "Sense opinió en relació amb els seus companys.", correct: false }
    ]
  },
  {
    question: "A quin àmbit pertany la mesura de revisar el protocol de prevenció i abordatge de l'assetjament sexual?",
    number: 29,
    answers: [
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 7.", correct: false },
      { text: "Àmbit 8.", correct: true },
      { text: "Àmbit 9.", correct: false }
    ]
  },
  {
    question: "Quina mesura s'inclou en l'Àmbit 2 (Condicions laborals) per planificar les tasques?",
    number: 30,
    answers: [
      { text: "Establir reunions setmanals per a la planificació de tasques a les brigades.", correct: true },
      { text: "Establir una bústia de suggeriments mensuals.", correct: false },
      { text: "Augmentar el teletreball en totes les brigades.", correct: false },
      { text: "Contractar més personal de neteja viària.", correct: false }
    ]
  },
  {
    question: "Segons l'enquesta de l'Àmbit 1, una mesura per difondre el pla consisteix en:",
    number: 31,
    answers: [
      { text: "Difondre amb caràcter anual el III Pla d'Igualtat.", correct: true },
      { text: "Publicar un llibre cada deu anys.", correct: false },
      { text: "Fer una reunió obligatòria el primer mes.", correct: false },
      { text: "Eliminar el portal web de l'Institut.", correct: false }
    ]
  },
  {
    question: "Segons les dades del Pla, quin percentatge d'homes i dones es troba en desacord amb els imaginaris de gènere?",
    number: 32,
    answers: [
      { text: "Només les dones hi estan en desacord.", correct: false },
      { text: "La plantilla està majoritàriament en desacord, tot i que els imaginaris són una mica més presents entre els homes.", correct: true },
      { text: "Ambdós grups hi estan totalment d'acord.", correct: false },
      { text: "No hi ha dades sobre els imaginaris de la plantilla.", correct: false }
    ]
  },
  {
    question: "A quin àmbit correspon la mesura 35, sobre incloure al plec de condicions de les revisions mèdiques especificitats de gènere?",
    number: 33,
    answers: [
      { text: "Àmbit 5.", correct: false },
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 7.", correct: true },
      { text: "Àmbit 9.", correct: false }
    ]
  },
  {
    question: "Quina de les següents afirmacions descriu l'Àmbit 9 (Comunicació) del Pla d'Igualtat?",
    number: 34,
    answers: [
      { text: "Busca compatibilitzar el temps de treball i el temps de vida personal.", correct: false },
      { text: "Institucionalitza pràctiques inclusives i no sexistes en llenguatge i imatges.", correct: true },
      { text: "Estableix protocols contra l'assetjament.", correct: false },
      { text: "Controla els complements salarials.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'Àmbit 3, es realitzen informes d'impacte de gènere de cada procés de:",
    number: 35,
    answers: [
      { text: "Selecció i promoció interna.", correct: true },
      { text: "Jubilació anticipada.", correct: false },
      { text: "Baixes per malaltia comuna.", correct: false },
      { text: "Formació online.", correct: false }
    ]
  },
  {
    question: "En l'Àmbit 5 (Política retributiva), què es busca millorar per garantir la igualtat retributiva?",
    number: 36,
    answers: [
      { text: "El control dels factors que poden generar discriminacions directes o indirectes.", correct: true },
      { text: "L'augment de les hores de treball efectiu.", correct: false },
      { text: "La disminució de les vacances del personal.", correct: false },
      { text: "L'eliminació dels complements de lloc de treball.", correct: false }
    ]
  },
  {
    question: "Quina és la funció de la mesura 26 de l'Àmbit 6?",
    number: 37,
    answers: [
      { text: "Elaborar i difondre càpsules informatives sobre mesures de conciliació.", correct: true },
      { text: "Modificar la jornada laboral de l'Ajuntament de Barcelona.", correct: false },
      { text: "Augmentar el temps de teletreball al 100%.", correct: false },
      { text: "Sancionar a qui no utilitzi el portal corporatiu.", correct: false }
    ]
  },
  {
    question: "Segons el Pla d'Igualtat, les sessions de formació a àrees de treball específiques inclouen matèries com:",
    number: 38,
    answers: [
      { text: "Contractació amb perspectiva de gènere.", correct: true },
      { text: "Gestió dels tributs municipals.", correct: false },
      { text: "Normativa de trànsit de la Guàrdia Urbana.", correct: false },
      { text: "Cap de les anteriors és correcta.", correct: false }
    ]
  },
  {
    question: "Quina és una consideració sobre els resultats de la plantilla respecte als imaginaris de gènere?",
    number: 39,
    answers: [
      { text: "Són iguals en homes i dones.", correct: false },
      { text: "Són més presents entre els homes que entre les dones.", correct: true },
      { text: "Només es presenten en el personal directiu.", correct: false },
      { text: "No s'han analitzat en l'enquesta.", correct: false }
    ]
  },
  {
    question: "A quin àmbit pertany la mesura d'impulsar la participació de les persones amb discapacitat –especialment dones– a la comunicació interna?",
    number: 40,
    answers: [
      { text: "Àmbit 3.", correct: false },
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 8.", correct: false },
      { text: "Àmbit 9.", correct: true }
    ]
  },
  {
    question: "Quin és l'objectiu general del III Pla d'Igualtat de l'Institut Municipal de Parcs i Jardins de Barcelona?",
    number: 1,
    answers: [
      { text: "Avançar en la igualtat d'oportunitats entre dones i homes, incorporant dimensions com l'origen geogràfic, la diversitat funcional, l'edat o la diversitat sexual i de gènere.", correct: true },
      { text: "Reduir un 20% la plantilla d'homes per contractar exclusivament dones.", correct: false },
      { text: "Establir un nou horari laboral únic per a tots els treballadors de l'Ajuntament de Barcelona.", correct: false },
      { text: "Eliminar els complements salarials per antiguitat.", correct: false }
    ]
  },
  {
    question: "Quants àmbits d'actuació inclou el Pla d'Igualtat de Parcs i Jardins?",
    number: 2,
    answers: [
      { text: "4 àmbits.", correct: false },
      { text: "6 àmbits.", correct: false },
      { text: "9 àmbits.", correct: true },
      { text: "12 àmbits.", correct: false }
    ]
  },
  {
    question: "Quin és l'objectiu específic de l'Àmbit 1: Cultura Institucional?",
    number: 3,
    answers: [
      { text: "Garantir un entorn lliure d'assetjament.", correct: false },
      { text: "Institucionalitzar la igualtat de tracte i d'oportunitats entre dones i homes com a principis bàsics i transversals de l'organització.", correct: true },
      { text: "Revisar els lavabos dels centres de treball.", correct: false },
      { text: "Garantir la igualtat retributiva.", correct: false }
    ]
  },
  {
    question: "Segons l'Àmbit 3 (Polítiques de gestió de persones), quin és l'objectiu específic per a la selecció i promoció?",
    number: 4,
    answers: [
      { text: "Afavorir una presència equilibrada de dones i homes en tots els àmbits de l'organització.", correct: true },
      { text: "Establir quotes obligatòries per edat.", correct: false },
      { text: "Reduir el nombre de proves teòriques.", correct: false },
      { text: "Augmentar el teletreball per a les persones amb menys de 30 anys.", correct: false }
    ]
  },
  {
    question: "L'Àmbit 4 (Formació) del Pla d'Igualtat estableix mesures de sensibilització. Quina d'aquestes és una mesura específica per a càrrecs de comandament?",
    number: 5,
    answers: [
      { text: "Excloure els comandaments de les formacions d'igualtat.", correct: false },
      { text: "Establir un itinerari de formació per a les persones que hagin realitzat una promoció interna o han accedit a càrrecs de comandament.", correct: true },
      { text: "Reduir el seu sou si no compleixen la normativa.", correct: false },
      { text: "Impartir només formació presencial de cap de setmana.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'Àmbit 5 (Política retributiva), quina és l'acció que es realitza anualment per garantir la igualtat?",
    number: 6,
    answers: [
      { text: "Revisar els expedients disciplinaris dels treballadors.", correct: false },
      { text: "Analitzar i difondre els resultats de la bretxa salarial a Parcs i Jardins.", correct: true },
      { text: "Modificar les taules salarials de forma unilateral.", correct: false },
      { text: "Augmentar el nombre d'hores extraordinàries del personal operari.", correct: false }
    ]
  },
  {
    question: "A quina àmbit correspon la mesura que permet utilitzar les 25 hores establertes en Conveni per a visites al metge, ampliant el seu ús a temes de conciliació?",
    number: 7,
    answers: [
      { text: "Àmbit 3.", correct: false },
      { text: "Àmbit 5.", correct: false },
      { text: "Àmbit 6 (Conciliació de la vida personal, familiar i laboral).", correct: true },
      { text: "Àmbit 8.", correct: false }
    ]
  },
  {
    question: "Quina mesura està recollida en l'Àmbit 7 (Prevenció de Riscos Laborals) del Pla d'Igualtat?",
    number: 8,
    answers: [
      { text: "Adaptar progressivament els lavabos dels centres de treball a l'ús de productes reutilitzables d'higiene menstrual.", correct: true },
      { text: "Prohibir l'entrada de dones a les brigades de jardineria.", correct: false },
      { text: "Eliminar les revisions mèdiques anuals.", correct: false },
      { text: "Augmentar la jornada laboral dels majors de 62 anys.", correct: false }
    ]
  },
  {
    question: "Quina mesura es recull a l'Àmbit 8 (Prevenció de l'assetjament sexual i per raó de sexe)?",
    number: 9,
    answers: [
      { text: "Posar en marxa una bústia única per a denúncies anònimes davant possibles situacions d'assetjament.", correct: true },
      { text: "Augmentar la plantilla de seguretat en els parcs.", correct: false },
      { text: "Sancionar econòmicament als testimonis d'un assetjament.", correct: false },
      { text: "Publicar els noms de tots els treballadors implicats en el portal corporatiu.", correct: false }
    ]
  },
  {
    question: "L'Àmbit 9 del Pla d'Igualtat està dedicat a la Comunicació. Quin és el seu objectiu específic?",
    number: 10,
    answers: [
      { text: "Crear una xarxa social interna per als treballadors.", correct: false },
      { text: "Institucionalitzar pràctiques inclusives i no sexistes en l'ús del llenguatge i les imatges a tota l'organització.", correct: true },
      { text: "Limitar la comunicació formal a un sol dia per setmana.", correct: false },
      { text: "Substituir tots els documents escrits per vídeos informatius.", correct: false }
    ]
  },
  {
    question: "Quantes mesures totals s'inclouen al III Pla d'Igualtat de Parcs i Jardins?",
    number: 11,
    answers: [
      { text: "25 mesures.", correct: false },
      { text: "30 mesures.", correct: false },
      { text: "43 mesures.", correct: true },
      { text: "60 mesures.", correct: false }
    ]
  },
  {
    question: "Segons el Pla d'Igualtat, quin percentatge de la plantilla va respondre l'enquesta?",
    number: 12,
    answers: [
      { text: "Aproximadament el 25% del conjunt de la plantilla.", correct: false },
      { text: "Aproximadament el 57%.", correct: true },
      { text: "Aproximadament el 85%.", correct: false },
      { text: "El 100% de la plantilla de Parcs i Jardins.", correct: false }
    ]
  },
  {
    question: "De les persones enquestades, quin percentatge va declarar pertànyer al col·lectiu LGTBIQ+?",
    number: 13,
    answers: [
      { text: "Un 5,4%.", correct: true },
      { text: "Un 12%.", correct: false },
      { text: "Un 25%.", correct: false },
      { text: "Un 42%.", correct: false }
    ]
  },
  {
    question: "Segons les dades del Pla d'Igualtat, quin col·lectiu es considera que podria estar infrarepresentat en l'enquesta i requereix més mesures?",
    number: 14,
    answers: [
      { text: "Les persones amb discapacitat funcional.", correct: false },
      { text: "El col·lectiu LGTBIQ+.", correct: true },
      { text: "El personal de neteja viària.", correct: false },
      { text: "Els homes majors de 60 anys.", correct: false }
    ]
  },
  {
    question: "Quin percentatge de la plantilla està d'acord amb la idea que la igualtat de gènere forma part dels valors de Parcs i Jardins?",
    number: 15,
    answers: [
      { text: "El 50%.", correct: false },
      { text: "El 75%.", correct: true },
      { text: "El 90%.", correct: false },
      { text: "El 40%.", correct: false }
    ]
  },
  {
    question: "Què va mostrar l'anàlisi de riscos psicosocials (eina PSQCAT) realitzada l'any 2021?",
    number: 16,
    answers: [
      { text: "Resultats idèntics entre homes i dones.", correct: false },
      { text: "Resultats desiguals on les dones percebien menor influència i reconeixement que els homes.", correct: true },
      { text: "Una falta de comunicació generalitzada entre els comandaments.", correct: false },
      { text: "Que les dones tenien major influència sobre el ritme de treball.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'enquesta del Pla d'Igualtat, quin percentatge d'homes considera que homes i dones gaudeixen del mateix reconeixement?",
    number: 17,
    answers: [
      { text: "El 50%.", correct: false },
      { text: "El 73%.", correct: true },
      { text: "El 90%.", correct: false },
      { text: "El 35%.", correct: false }
    ]
  },
  {
    question: "A quin àmbit pertany l'elaboració d'informes de l'impacte de gènere dels processos selectius i de promoció?",
    number: 18,
    answers: [
      { text: "Àmbit 1.", correct: false },
      { text: "Àmbit 2.", correct: false },
      { text: "Àmbit 3 (Polítiques de gestió de persones).", correct: true },
      { text: "Àmbit 4.", correct: false }
    ]
  },
  {
    question: "Quina mesura es proposa en l'Àmbit 2 per a les brigades de Parcs i Jardins?",
    number: 19,
    answers: [
      { text: "Avaluar la rotació de tasques amb perspectiva de gènere.", correct: true },
      { text: "Externalitzar totes les activitats de la brigada.", correct: false },
      { text: "Eliminar les reunions de planificació.", correct: false },
      { text: "Augmentar l'ús de vehicles contaminants.", correct: false }
    ]
  },
  {
    question: "A quina àmbit pertany la mesura d'elaborar una guia pròpia sobre comunicació inclusiva?",
    number: 20,
    answers: [
      { text: "Àmbit 1.", correct: false },
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 8.", correct: false },
      { text: "Àmbit 9.", correct: true }
    ]
  },
  {
    question: "Segons els resultats de l'enquesta sobre imaginaris de gènere, qui els presenta de forma més present?",
    number: 21,
    answers: [
      { text: "Són més presents entre els homes que entre les dones.", correct: true },
      { text: "Són molt més presents entre les dones.", correct: false },
      { text: "No existeixen diferències entre ambdós col·lectius.", correct: false },
      { text: "Només es presenten en el personal administratiu.", correct: false }
    ]
  },
  {
    question: "Quina acció s'estableix per al personal que té entre 60 i 62 anys i no pot accedir a la jubilació parcial a l'Àmbit 7?",
    number: 22,
    answers: [
      { text: "L'acomiadament anticipat.", correct: false },
      { text: "Valorar una reducció de l'edat en casos de persones amb discapacitat.", correct: true },
      { text: "L'assignació a un lloc de màxima exigència física.", correct: false },
      { text: "Canviar-los de municipi de residència.", correct: false }
    ]
  },
  {
    question: "Quina formació s'ha d'incorporar a la jornada de formació d'acollida de l'Àmbit 4?",
    number: 23,
    answers: [
      { text: "Formació de jardineria avançada.", correct: false },
      { text: "Formació en igualtat de gènere.", correct: true },
      { text: "Formació en l'ús de programes informàtics de l'Ajuntament.", correct: false },
      { text: "Formació de prevenció d'incendis forestals.", correct: false }
    ]
  },
  {
    question: "Quina mesura s'inclou dins de l'Àmbit 5 per regular les hores extraordinàries?",
    number: 24,
    answers: [
      { text: "Eliminar-les totalment per als treballadors de l'Institut.", correct: false },
      { text: "Establir un protocol de bones pràctiques per a uniformitzar la gestió de les hores extraordinàries.", correct: true },
      { text: "Cobrar-les exclusivament en efectiu.", correct: false },
      { text: "Fer que siguin obligatòries per a tot el personal.", correct: false }
    ]
  },
  {
    question: "Què es busca específicament en l'Àmbit 6 del Pla d'Igualtat?",
    number: 25,
    answers: [
      { text: "Garantir un gaudi igualitari dels permisos de conciliació.", correct: true },
      { text: "Augmentar el nombre d'hores d'atenció al públic.", correct: false },
      { text: "Prohibir el teletreball per al personal administratiu.", correct: false },
      { text: "Limitar els permisos per malaltia.", correct: false }
    ]
  },
  {
    question: "Quin és el propòsit d'establir una bústia única per a denúncies anònimes (Mesura 37)?",
    number: 26,
    answers: [
      { text: "Controlar el rendiment de la plantilla.", correct: false },
      { text: "Davant possibles situacions d'assetjament sexual i per raó de sexe.", correct: true },
      { text: "Gestionar els permisos de vacances.", correct: false },
      { text: "Informar sobre les condicions de seguretat.", correct: false }
    ]
  },
  {
    question: "Com es consideren els dos dies de lliure disposició establerts en el Conveni per a visites de tutoria dels fills menors o dependents?",
    number: 27,
    answers: [
      { text: "Es poden utilitzar en fraccions mínimes de dues hores.", correct: true },
      { text: "S'han d'agafar en dies complets sense fraccionar.", correct: false },
      { text: "Estan prohibits per motius de conciliació.", correct: false },
      { text: "S'han de recuperar el cap de setmana.", correct: false }
    ]
  },
  {
    question: "Quina mesura es pren a l'Àmbit 3 respecte als processos selectius i de promoció?",
    number: 28,
    answers: [
      { text: "Incloure temari d'estudi referent a la igualtat.", correct: true },
      { text: "Reduir el temari d'oposicions de jardineria.", correct: false },
      { text: "Realitzar les proves exclusivament de manera presencial a l'exterior.", correct: false },
      { text: "Permetre que els opositors escullin el tribunal.", correct: false }
    ]
  },
  {
    question: "Segons l'Àmbit 1, a més de difondre el posicionament institucional, què s'ha de difondre amb caràcter anual?",
    number: 29,
    answers: [
      { text: "El pressupost de l'ajuntament.", correct: false },
      { text: "El III Pla d'Igualtat de Parcs i Jardins.", correct: true },
      { text: "La llista d'absències del personal.", correct: false },
      { text: "El pla de control de plagues.", correct: false }
    ]
  },
  {
    question: "Quin percentatge de dones enquestades està d'acord que gaudeixen del mateix reconeixement que els homes?",
    number: 30,
    answers: [
      { text: "El 73%.", correct: false },
      { text: "El 50%.", correct: true },
      { text: "El 14%.", correct: false },
      { text: "El 80%.", correct: false }
    ]
  },
  {
    question: "A quin àmbit pertany l'objectiu de garantir un entorn saludable i lliure de riscos que incorpori la perspectiva de gènere?",
    number: 31,
    answers: [
      { text: "Àmbit 5.", correct: false },
      { text: "Àmbit 6.", correct: false },
      { text: "Àmbit 7 (Prevenció de Riscos Laborals).", correct: true },
      { text: "Àmbit 9.", correct: false }
    ]
  },
  {
    question: "Com es defineix la Cultura Institucional segons el Pla d'Igualtat?",
    number: 32,
    answers: [
      { text: "El conjunt de valors i pràctiques que orienten i guien l'acció de les organitzacions.", correct: true },
      { text: "La despesa en material de jardineria.", correct: false },
      { text: "El tipus de contracte formal que signen els treballadors.", correct: false },
      { text: "Els horaris d'entrada i sortida del personal.", correct: false }
    ]
  },
  {
    question: "Quina mesura es desenvolupa per impulsar la participació del personal amb discapacitat a la comunicació interna?",
    number: 33,
    answers: [
      { text: "Excloure'ls de l'ús del llenguatge inclusiu.", correct: false },
      { text: "Impulsar la participació de les persones amb discapacitat –especialment dones– a la comunicació interna de l'organització.", correct: true },
      { text: "Crear un canal de televisió privat per a ells.", correct: false },
      { text: "Assignar-los les tasques de màxima responsabilitat directiva.", correct: false }
    ]
  },
  {
    question: "Quina de les següents afirmacions és correcta sobre l'Àmbit 4 (Formació)?",
    number: 34,
    answers: [
      { text: "Prohibeix realitzar formació online.", correct: false },
      { text: "Preveu mantenir la formació en igualtat de gènere en la formació contínua.", correct: true },
      { text: "S'elimina la formació de seguretat en el treball.", correct: false },
      { text: "Només es fa una formació quan un treballador es jubila.", correct: false }
    ]
  },
  {
    question: "En l'enquesta del Pla d'Igualtat, quin percentatge de les respostes va indicar tenir dependents a càrrec que són persones grans?",
    number: 35,
    answers: [
      { text: "Un 5%.", correct: false },
      { text: "Un 14%.", correct: true },
      { text: "Un 43%.", correct: false },
      { text: "Un 53%.", correct: false }
    ]
  },
  {
    question: "Segons el III Pla d'Igualtat, quantes mesures corresponen a l'Àmbit 2 (Condicions laborals)?",
    number: 36,
    answers: [
      { text: "4 mesures.", correct: false },
      { text: "8 mesures.", correct: false },
      { text: "5 mesures.", correct: false },
      { text: "Hi ha un total de 8 mesures.", correct: true }
    ]
  },
  {
    question: "Quina mesura s'inclou a l'Àmbit 3 per als processos selectius de l'Institut?",
    number: 37,
    answers: [
      { text: "Mantenir les mesures d'igualtat institucionalitzades en els processos selectius.", correct: true },
      { text: "Fer els processos sense cap tipus de mesura d'igualtat.", correct: false },
      { text: "Limitar la participació de les dones als processos de selecció.", correct: false },
      { text: "Donar punts addicionals als homes sense tenir en compte el mèrit.", correct: false }
    ]
  },
  {
    question: "Segons el III Pla d'Igualtat, per què s'ha modificat el nom i l'enfocament de l'antic pla?",
    number: 38,
    answers: [
      { text: "Perquè no es podia aplicar cap mesura.", correct: false },
      { text: "Per incorporar dimensions com la diversitat funcional, l'edat o l'origen geogràfic, parlant de diversitat des d'un punt de vista més ampli.", correct: true },
      { text: "Perquè la Unió Europea ho va imposar de forma obligatòria.", correct: false },
      { text: "Per reduir les hores de conciliació de la plantilla.", correct: false }
    ]
  },
  {
    question: "A quina mesura fa referència la revisió de la documentació del Servei de Prevenció de Riscos Laborals?",
    number: 39,
    answers: [
      { text: "A l'Àmbit 6.", correct: false },
      { text: "A l'Àmbit 7.", correct: true },
      { text: "A l'Àmbit 8.", correct: false },
      { text: "A l'Àmbit 9.", correct: false }
    ]
  },
  {
    question: "Quin és l'objectiu específic de l'Àmbit 2 del Pla d'Igualtat?",
    number: 40,
    answers: [
      { text: "Garantir que les condicions laborals s'alineen plenament amb el principi d'igualtat de tracte i d'oportunitats.", correct: true },
      { text: "Augmentar les hores extraordinàries.", correct: false },
      { text: "Controlar el teletreball dels comandaments.", correct: false },
      { text: "Reduir el nombre de baixes laborals anuals.", correct: false }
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