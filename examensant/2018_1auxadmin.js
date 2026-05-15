const TEST_ID = "2018_1auxadmin"; 
const questions = [
  {
    question: "Quin és un dels valors superiors de l'ordenament jurídic espanyol?",
    number: 1,
    answers: [
      { text: "La igualtat.", correct: true },
      { text: "La seguretat.", correct: false },
      { text: "La prosperitat.", correct: false },
      { text: "La riquesa.", correct: false }
    ]
  },
  {
    question: "Quin és l'òrgan superior col·legiat que dirigeix l'acció política i l'Administració de la Generalitat?",
    number: 3,
    answers: [
      { text: "El Parlament.", correct: false },
      { text: "La Presidència de la Generalitat.", correct: false },
      { text: "El Govern.", correct: true },
      { text: "El Consell de Garanties Estatutàries.", correct: false }
    ]
  },
  {
    question: "Quin és l'òrgan fiscalitzador extern dels comptes, de la gestió econòmica i del control d’eficiència de la Generalitat?",
    number: 4,
    answers: [
      { text: "El Tribunal Superior de Justícia.", correct: false },
      { text: "El Consell de Garanties Estatutàries.", correct: false },
      { text: "El Consell de l'Audiovisual de Catalunya.", correct: false },
      { text: "La Sindicatura de Comptes.", correct: true }
    ]
  },
  {
    question: "Quin és l'òrgan jurisdiccional en què culmina l'organització judicial a Catalunya?",
    number: 5,
    answers: [
      { text: "El Tribunal Constitucional.", correct: false },
      { text: "El Consell de Justícia de Catalunya.", correct: false },
      { text: "El Tribunal Superior de Justícia de Catalunya.", correct: true },
      { text: "El Tribunal Suprem.", correct: false }
    ]
  },
  {
    question: "Quin és el percentatge mínim dels recursos ordinaris del pressupost municipal que s’ha de gestionar pels districtes segons la Carta Municipal de Barcelona?",
    number: 6,
    answers: [
      { text: "10%", correct: false },
      { text: "15%", correct: true },
      { text: "20%", correct: false },
      { text: "25%", correct: false }
    ]
  },
  {
    question: "Quin és l’òrgan de màxima representació política dels ciutadans en el govern de Barcelona?",
    number: 7,
    answers: [
      { text: "El Consell Municipal.", correct: true },
      { text: "Els Consells de Districte.", correct: false },
      { text: "La Comissió de Govern.", correct: false },
      { text: "L’Alcalde/essa.", correct: false }
    ]
  },
  {
    question: "Qui constitueix la Junta de Portaveus al municipi de Barcelona?",
    number: 8,
    answers: [
      { text: "Els regidors de districte.", correct: false },
      { text: "Els portaveus designats per cada grup municipal.", correct: true },
      { text: "Els tinents d’alcalde.", correct: false },
      { text: "Els membres de la Comissió de Govern.", correct: false }
    ]
  },
  {
    question: "Segons la Llei 39/2015, quin és el termini general per resoldre un procediment administratiu si no s’estableix un termini específic?",
    number: 9,
    answers: [
      { text: "10 dies hàbils.", correct: false },
      { text: "6 mesos.", correct: false },
      { text: "3 mesos.", correct: true },
      { text: "12 mesos.", correct: false }
    ]
  },
  {
    question: "Segons la llei 39/2015, en quant al còmput de terminis, sempre que aquests s’assenyalin en dies, s’entén que són dies:",
    number: 10,
    answers: [
      { text: "naturals.", correct: false },
      { text: "la norma no ho especifica.", correct: false },
      { text: "hàbils, que exclouen del còmput diumenges i festius.", correct: false },
      { text: "hàbils, que exclouen del còmput dissabtes, diumenges i festius.", correct: true }
    ]
  },
  {
    question: "Els actes de les administracions públiques són nuls de ple dret en el cas següent, entre d’altres (assenyala la resposta correcta):",
    number: 11,
    answers: [
      { text: "En el cas que lesionin els drets i les llibertats susceptibles d’empara constitucional.", correct: true },
      { text: "En el cas que estiguin signat per un òrgan que no compleix el criteri de paritat de gènere.", correct: false },
      { text: "En el cas que tinguin un contingut poc raonable.", correct: false },
      { text: "En el cas que siguin constitutius d’incompliment de recomanacions organitzatives de l’òrgan que els ha dictat.", correct: false }
    ]
  },
  {
    question: "Els actes de les administracions públiques subjectes al dret administratiu es presumeixen vàlids i produeixen efectes, llevat que aquests disposin una altra cosa, des de el següent moment:",
    number: 12,
    answers: [
      { text: "Des de la data en que les persones interessades emetin un acusament de rebut.", correct: false },
      { text: "Des de la data en què es dictin.", correct: true },
      { text: "Des de el dia en que es va iniciar l’expedient.", correct: false },
      { text: "Des de que l’acte es publica als diaris oficials.", correct: false }
    ]
  },
  {
    question: "La Subvenció és un mitja de l’activitat administrativa:",
    number: 16,
    answers: [
      { text: "de Contractació.", correct: false },
      { text: "de Policia.", correct: false },
      { text: "Sancionadora.", correct: false },
      { text: "de Foment.", correct: true }
    ]
  },
  {
    question: "Segons la llei 38/2003, de 17 de novembre, General de Subvencions, quin és el termini màxim per resoldre i notificar la resolució del procediment? El termini es computarà a partir de la publicació de la corresponent convocatòria. (Assenyala la resposta correcta):",
    number: 17,
    answers: [
      { text: "No pot excedir els sis mesos, llevat que una norma amb rang de llei estableixi un termini més gran o així estigui previst a la normativa de la Unió Europea.", correct: true },
      { text: "No pot excedir els nou mesos, llevat que una norma amb rang de llei estableixi un termini més gran o així estigui previst a la normativa de la Unió Europea.", correct: false },
      { text: "No pot excedir els dotze mesos, llevat que una norma amb rang de llei estableixi un termini més gran o així estigui previst a la normativa de la Unió Europea.", correct: false },
      { text: "no pot excedir els divuit mesos, llevat que una norma amb rang de llei estableixi un termini més gran o així estigui previst a la normativa de la Unió Europea.", correct: false }
    ]
  },
  {
    question: "Segons el III Pla d’igualtat d’oportunitats entre dones i homes de l’Ajuntament de Barcelona, una de les funcions de la Comissió Paritària de Seguiment del Pla d’Igualtat és:",
    number: 18,
    answers: [
      { text: "Fer propostes sobre les mesures que s’han de dur a terme en el Pla d’igualtat.", correct: false },
      { text: "Acompanyar i impulsar la implementació del Pla d’igualtat, informar i assessorar sobre la forma i/o aplicació de les mesures i vigilar-ne l’acompliment.", correct: false },
      { text: "Obtenir informació anual sobre l’evolució global dels Plans d’Igualtat.", correct: true },
      { text: "Emetre informes valoratius sobre el grau d’execució de les mesures del Pla d’igualtat i dels seus resultats, que tindran caràcter preceptiu i vinculant.", correct: false }
    ]
  },
  {
    question: "Segons l’article 3 de la Llei 4/2023, de 28 de febrer, per a la igualtat real i efectiva de les persones trans i per a la garantia dels drets de les persones LGTBI, tota actitud, conducta o discurs de rebuig cap a les persones bisexuals s’anomena:",
    number: 19,
    answers: [
      { text: "Transfòbia.", correct: false },
      { text: "LGTBI-fòbia.", correct: false },
      { text: "Homofòbia.", correct: false },
      { text: "Bifòbia.", correct: true }
    ]
  },
  {
    question: "Quin principi estableix que les dades personals han de ser adequades, pertinents i limitades al que és necessari en relació amb els fins per als quals són tractades?",
    number: 20,
    answers: [
      { text: "Principi de minimització de les dades.", correct: true },
      { text: "Principi de limitació del termini de conservació.", correct: false },
      { text: "Principi d'exactitud.", correct: false },
      { text: "Principi de licitud, lleialtat i transparència.", correct: false }
    ]
  },
  {
    question: "Són funcionaris interins els que, per raons expressament justificades de necessitat i urgència, són nomenats com a tals quan es doni la circumstància següent, entre d’altres (assenyala la resposta correcta):",
    number: 21,
    answers: [
      { text: "L’excés o l’acumulació de tasques per un termini màxim de tres mesos, dins d’un període de dotze mesos.", correct: false },
      { text: "L’existència de places vacants quan no sigui possible la seva cobertura per personal eventual o personal laboral.", correct: false },
      { text: "La substitució transitòria dels titulars, per temps estrictament necessari.", correct: true },
      { text: "L’execució de programes de caràcter temporal, que no poden tenir una durada superior a dos anys, ampliable fins a sis mesos més per les lleis de funció pública que es dictin en desplegament d’aquest Estatut.", correct: false }
    ]
  },
  {
    question: "Un dels drets individuals exercit col·lectivament dels empleats públics és el següent:",
    number: 22,
    answers: [
      { text: "A la llibertat d’expressió dins dels límits de l’ordenament jurídic.", correct: false },
      { text: "A la lliure associació professional.", correct: false },
      { text: "A la inamovibilitat en la condició de funcionari de carrera.", correct: false },
      { text: "A la llibertat sindical.", correct: true }
    ]
  },
  {
    question: "Segons el Reial decret legislatiu 5/2015, de 30 d’octubre, pel qual s’aprova el text refós de la Llei de l’Estatut bàsic de l’empleat públic, quins són alguns dels fonaments d’actuació? (assenyala la resposta correcta):",
    number: 23,
    answers: [
      { text: "Drets limitats de l’empleat públic a les vacances anuals i a la jornada laboral.", correct: false },
      { text: "Igualtat, mèrit i capacitat en l’accés i en la promoció professional.", correct: true },
      { text: "Drets limitats de l’empleat públic a la protecció en cas d’accident laboral.", correct: false },
      { text: "Desenvolupament i qualificació professional puntual dels empleats públics, fora de la jornada laboral.", correct: false }
    ]
  },
  {
    question: "D’acord amb el TREBEP, quina és la descripció d’una de les modalitats de la carrera professional dels funcionaris de carrera? (Assenyala la resposta correcta):",
    number: 24,
    answers: [
      { text: "Promoció interna horitzontal, que consisteix en l’accés a cossos o escales del mateix subgrup professional.", correct: true },
      { text: "Carrera horitzontal, que consisteix en la progressió de grau, categoria, esglaó o altres conceptes anàlegs, i implica canvi de de lloc de treball.", correct: false },
      { text: "Promoció interna vertical, que consisteix en l’ascens en l’estructura de llocs de treball pels procediments de provisió.", correct: false },
      { text: "Carrera vertical que consisteix en l’ascens des d’un cos o escala d’un subgrup, o grup de classificació professional en el supòsit que aquest no tingui subgrup, a un altre de superior.", correct: false }
    ]
  },
  {
    question: "Els funcionaris de carrera, quan de temps han d’haver prestat serveis efectius en qualsevol de les administracions públiques per sol·licitar l’excedència voluntària per interès particular?",
    number: 25,
    answers: [
      { text: "Al ser funcionari de carrera no és necessari computar temps efectiu.", correct: false },
      { text: "Durant un període mínim de cinc anys immediatament anteriors.", correct: true },
      { text: "Durant un període mínim de dos anys immediatament anteriors.", correct: false },
      { text: "Durant un període mínim de dos anys ininterromputs de prestació.", correct: false }
    ]
  },
  {
    question: "Les administracions públiques NO requereixen als interessats l’ús obligatori de signatura per:",
    number: 26,
    answers: [
      { text: "Interposar recursos.", correct: false },
      { text: "Rebre notificacions electròniques.", correct: true },
      { text: "Renunciar a drets.", correct: false },
      { text: "Presentar declaracions responsables o comunicacions.", correct: false }
    ]
  },
  {
    question: "Els documents electrònics s’han de conservar en un format que permeti garantir....(assenyala la resposta correcta):",
    number: 27,
    answers: [
      { text: "l’eliminació del document en el moment que indiqui la normativa.", correct: false },
      { text: "l’enviament de documentació quan necessitem disposar d’un justificant de la tramesa electrònica.", correct: false },
      { text: "l’autenticitat, la integritat i la conservació del document.", correct: true },
      { text: "la participació en la informació del document.", correct: false }
    ]
  },
  {
    question: "Quina es la diferència entre un certificat digital i una signatura electrònica?",
    number: 28,
    answers: [
      { text: "El certificat digital no permet identificar la persona i la signatura electrònica sí que ho permet.", correct: false },
      { text: "La signatura electrònica es el conjunt de dades en forma electrònica que poden ser utilitzades com a mitja d’identificació de la persona signant, mentre que el certificat electrònic es un document signat electrònicament per un prestador de serveis de certificació que verifica la signatura i conforma la identitat de la persona.", correct: true },
      { text: "El certificat electrònic únicament serveixi per a les persones jurídiques i la signatura electrònica serveix per a persones físiques.", correct: false },
      { text: "El certificat electrònic únicament serveixi per a les persones físiques i la signatura electrònica serveix per a persones jurídiques.", correct: false }
    ]
  },
  {
    question: "Quin tipus de document administratiu es el certificat intern que es produeix dins les actuacions administratives i que acredita l'execució d'un tràmit, com el desglossament d'un document d'un expedient, la presa de possessió d'un funcionari, una modificació de sou, etc.",
    number: 29,
    answers: [
      { text: "Notificació.", correct: false },
      { text: "Diligència.", correct: true },
      { text: "Resolució.", correct: false },
      { text: "Carta.", correct: false }
    ]
  },
  {
    question: "D’acord la Carta de Serveis d’Atenció a la ciutadania de l’Ajuntament de Barcelona, quin dels següents NO és un canal per rebre informació i realitzar tràmits municipals?",
    number: 30,
    answers: [
      { text: "010 Telèfon d’Informació Ciutadana.", correct: false },
      { text: "Gaseta Municipal.", correct: true },
      { text: "Oficina Virtual de Tràmits.", correct: false },
      { text: "Oficines d’Atenció a la Ciutadania (OACs).", correct: false }
    ]
  },
  {
    question: "La Seu Electrònica de l’Ajuntament de Barcelona és,",
    number: 31,
    answers: [
      { text: "Un espai virtual que té a disposició la ciutadania per accedir a la informació, els serveis i els tràmits de l’Ajuntament.", correct: true },
      { text: "Un taulell electrònic on s’emmagatzemen els actes administratius.", correct: false },
      { text: "El certificat electrònic municipal per a realitzar tràmits.", correct: false },
      { text: "Una oficina d’assistència en matèria de registres.", correct: false }
    ]
  },
  {
    question: "Quina afirmació és CORRECTA en relació al Comitè de Seguretat i Salut, segons la Llei 31/1995, de 8 de novembre, de prevenció de riscos laborals?",
    number: 35,
    answers: [
      { text: "Es constituirà en totes les empreses o centres de treball que comptin amb més de 100 treballadors/ores.", correct: false },
      { text: "Es constituirà en totes les empreses que pertanyin al sector de la construcció.", correct: false },
      { text: "Es constituirà en totes les empreses o centres de treball que comptin amb 50 o més treballadors/ores.", correct: true },
      { text: "Es constituirà en totes les empreses.", correct: false }
    ]
  },
  {
    question: "Els delegats/ades de prevenció són:",
    number: 36,
    answers: [
      { text: "Els/les representants dels treballadors/ores amb funcions específiques en matèria de prevenció de riscos en el treball.", correct: true },
      { text: "Els treballadors/ores que tenen coneixements de prevenció de riscos laborals.", correct: false },
      { text: "Els treballadors/ores amb més experiència de l’empresa.", correct: false },
      { text: "Els/les representants de l’empresa que es designen per a negociar el Conveni.", correct: false }
    ]
  },
  {
    question: "Quin és el termini de renovació dels membres del Tribunal Constitucional?",
    number: 41,
    answers: [
      { text: "5 anys.", correct: false },
      { text: "9 anys.", correct: true },
      { text: "7 anys.", correct: false },
      { text: "6 anys.", correct: false }
    ]
  },
  {
    question: "Segons la llei 39/2015, quan el procediment s’hagi iniciat d’ofici, es produeix la caducitat quan no s’hagi dictat resolució des del seu inici en el transcurs de:",
    number: 42,
    answers: [
      { text: "1 any.", correct: false },
      { text: "6 mesos.", correct: true },
      { text: "3 mesos.", correct: false },
      { text: "15 dies", correct: false }
    ]
  },
  {
    question: "El document mitjançant el qual l’Administració dóna a conèixer a la persona interessada una resolució o un acte administratiu és...:",
    number: 43,
    answers: [
      { text: "Un informe.", correct: false },
      { text: "Un acord.", correct: false },
      { text: "Una diligència", correct: false },
      { text: "Una notificació.", correct: true }
    ]
  },
  {
    question: "Quina de les següents opcions de protecció del document de Word utilitzareu per fer que els comandaments d’escriptura, edició, marques de revisió estiguin deshabilitats o desactivats i l’arxiu passi a ser només de lectura?",
    number: 1,
    answers: [
      { text: "Marca-ho com a final.", correct: true },
      { text: "Control de canvis.", correct: false },
      { text: "Xifrat AES.", correct: false },
      { text: "Marca com a protegit.", correct: false }
    ]
  },
  {
    question: "Per defecte, en Word, a quina de les següents pestanyes de la barra de menú s’ha d’accedir per restringir l’edició, és a dir, limitar en quina mesura poden editar i formatar el document els altres usuaris/àries?",
    number: 2,
    answers: [
      { text: "Inici.", correct: false },
      { text: "Revisió.", correct: true },
      { text: "Inserció.", correct: false },
      { text: "Visualització.", correct: false }
    ]
  },
  {
    question: "El vostre document ha de disposar d’una primera pàgina que identifiqui el contingut de la memòria amb la frase «Ningú pot xiular una simfonia» , el nom del departament i la data. Aquesta pàgina no estarà numerada. Amb aquesta finalitat, quina opció escollireu?",
    number: 3,
    answers: [
      { text: "Inserir capçalera.", correct: false },
      { text: "Inserir portada.", correct: true },
      { text: "Inserir taula.", correct: false },
      { text: "Inserir imatge predissenyada.", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents combinacions de tecles permet posar una paraula en negreta?",
    number: 4,
    answers: [
      { text: "Ctrl + N.", correct: true },
      { text: "Ctrl + K.", correct: false },
      { text: "Ctrl + S.", correct: false },
      { text: "Ctrl + T.", correct: false }
    ]
  },
  {
    question: "Per defecte, en Word, a quina de les següents pestanyes de la barra de menú s’ha d’accedir per aplicar un estil ràpid?",
    number: 5,
    answers: [
      { text: "Inici.", correct: true },
      { text: "Visualització.", correct: false },
      { text: "Inserció.", correct: false },
      { text: "Referències.", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents combinacions de tecles permet aplicar un espaiat simple al paràgraf?",
    number: 6,
    answers: [
      { text: "Ctrl + S.", correct: false },
      { text: "Ctrl + F1.", correct: false },
      { text: "Ctrl + M.", correct: false },
      { text: "Ctrl + 1.", correct: true }
    ]
  },
  {
    question: "En Word, quin dels botons de comandament següents permet canviar el color del text?",
    number: 7,
    answers: [
      { text: "B.", correct: false },
      { text: "A.", correct: false },
      { text: "C.", correct: true },
      { text: "D.", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents combinacions de tecles permet enganxar el contingut del Porta-retalls?",
    number: 8,
    answers: [
      { text: "Ctrl + C.", correct: false },
      { text: "Ctrl + W.", correct: false },
      { text: "Ctrl + B.", correct: false },
      { text: "Ctrl + V.", correct: true }
    ]
  },
  {
    question: "Per defecte, en Word, a quina de les següents pestanyes de la barra de menú s’ha d’accedir per introduir un objecte incrustat, com ara un altre document de Word o un gràfic d’Excel?",
    number: 9,
    answers: [
      { text: "Inici.", correct: false },
      { text: "Visualització.", correct: false },
      { text: "Inserció.", correct: true },
      { text: "Disseny.", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents opcions permet vincular diferents parts del document, per exemple, creant un enllaç a un gràfic que apareix en una altra part del document?",
    number: 10,
    answers: [
      { text: "Referència creuada.", correct: true },
      { text: "Parts ràpides.", correct: false },
      { text: "Marcador.", correct: false },
      { text: "Vincle d’objecte.", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents combinacions de tecles permet accedir a l’opció de cerca i substitueix text?",
    number: 11,
    answers: [
      { text: "Ctrl + W.", correct: false },
      { text: "Ctrl + L.", correct: true },
      { text: "Ctrl + P.", correct: false },
      { text: "Ctrl + Y.", correct: false }
    ]
  },
  {
    question: "Voleu enviar la memòria a totes les persones que treballen al departament, però de forma personalitzada, fent constar al document el seu nom i el seu càrrec. Disposem d’un fitxer Excel on es recullen aquestes dades. De quina manera ho heu de fer?",
    number: 12,
    answers: [
      { text: "Utilitzar «Insereix una cita».", correct: false },
      { text: "Utilitzar «Combinació de correspondència».", correct: true },
      { text: "Utilitzar «Índex de continguts».", correct: false },
      { text: "Utilitzar «Parts ràpides».", correct: false }
    ]
  },
  {
    question: "Mentre redacteu el document us seria de gran utilitat disposar de sinònims per evitar repetir determinades paraules. Quina combinació de tecles obre la finestra de cerca de sinònims?",
    number: 13,
    answers: [
      { text: "Ctrl + S.", correct: false },
      { text: "Ctrl + M.", correct: false },
      { text: "Majúscules + F7.", correct: true },
      { text: "Majúscules + F3.", correct: false }
    ]
  },
  {
    question: "Ja heu finalitzat el document i el voleu guardar. Quina combinació de tecles utilitzareu?",
    number: 14,
    answers: [
      { text: "Ctrl + A.", correct: false },
      { text: "Ctrl + G.", correct: true },
      { text: "Majúscules + F4.", correct: false },
      { text: "Alt + G.", correct: false }
    ]
  },
  {
    question: "Han possat tots els noms de clientes a la columna 2 que té com a nom: nom proveidor amb nom i cognoms a la mateixa columna, la segona columna es buida i es diu: Primer cognom,la 3era columna es diu segon cognom i la 4ta columna es diu nom totes les columnes son buides menys la primera on hi han tots els noms. Què haureu de fer per separar el nom d’acord amb les capçaleres indicades?",
    number: 15,
    answers: [
      { text: "Utilitzar l’opció «Text en columnes».", correct: true },
      { text: "Utilitzar la funció CONCATENA.", correct: false },
      { text: "Utilitzar la combinació de tecles Ctrl + Shift.", correct: false },
      { text: "Utilitzar l’opció «Desagrupar».", correct: false }
    ]
  },
  {
    question: "El full de càlcul conté més de 1000 files de dades. En Excel, quina tecla d’accés ràpid permet anar al principi d’un full de càlcul?",
    number: 16,
    answers: [
      { text: "Ctrl + Av Pág.", correct: false },
      { text: "Alt + Re Pág.", correct: false },
      { text: "Ctrl + Inicio.", correct: true },
      { text: "Ctrl + Fin.", correct: false }
    ]
  },
  {
    question: "Quina de les següents opcions permet fer referència a l’interval de cel·les següent? estàn seleccionades de la columna E fila 5 a la G 12 tot en quadre.",
    number: 17,
    answers: [
      { text: "=E5,G12", correct: false },
      { text: "=E5;G12", correct: false },
      { text: "=E5/G12", correct: false },
      { text: "=E5:G12", correct: true }
    ]
  },
  {
    question: "Les dades corresponents a l’any 2018 consten a la columna D entre la fila 2 i la 200. A la cel·la E3 consta l’import pendent de facturar de l’any 2017 que es va ingressar durant l’any 2018. En Excel, quina de les següents fórmules suma el contingut de l’interval des de D2 a D200 amb el contingut de la cel·la E3?",
    number: 18,
    answers: [
      { text: "=SUMA(D2:D200;E3).", correct: true },
      { text: "=SUMA(D2;D200;E3).", correct: false },
      { text: "=SUMA(D2,D200;E3).", correct: false },
      { text: "=SUMA(D2,D200,E3).", correct: false }
    ]
  },
  {
    question: "Heu de crear una nova columna amb el resultat de multiplicar l’import facturat pel valor que consta a la cel·la W2. En Excel, quin dels següents símbols és utilitzat per crear una referència absoluta en una fórmula?",
    number: 19,
    answers: [
      { text: "%", correct: false },
      { text: "&", correct: false },
      { text: "#", correct: false },
      { text: "$", correct: true }
    ]
  },
  {
    question: "Heu seleccionat les següents cel·les d’un document Excel i voleu generar un gràfic a partir d’aquesta informació. Com ho faríeu?",
    number: 20,
    answers: [
      { text: "Utilitzant les tecles Alt + F1.", correct: true },
      { text: "Utilitzant l’opció “Format condicional”.", correct: false },
      { text: "Utilitzant l’opció “Disseny de pàgina”", correct: false },
      { text: "Utilitzant les tecles Ctrl + Q.", correct: false }
    ]
  },
  {
    question: "Per defecte, en Excel, a quina de les següents pestanyes de la barra de menú hem d’accedir per trobar el botó «Suprimeix els duplicats»?",
    number: 21,
    answers: [
      { text: "Dades.", correct: true },
      { text: "Inici.", correct: false },
      { text: "Fórmules.", correct: false },
      { text: "Inserció.", correct: false }
    ]
  },
  {
    question: "En Excel, quin dels següents símbols permet disminuir el nombre de decimals que es mostra en una cel·la?",
    number: 22,
    answers: [
      { text: "flecha hacia un izquierda con 0 arriba y ,00 abajo", correct: false },
      { text: "comilla", correct: false },
      { text: "fletxa hacia derecha con 0 arriba y ,00 abajo", correct: true },
      { text: "%", correct: false }
    ]
  },
  {
    question: "Pregunta amb celdas no es pot fer sense veure les caselles.",
    number: 23,
    answers: [
      { text: "No disponible.", correct: true },
      { text: "Opció 1.", correct: false },
      { text: "Opció 2.", correct: false },
      { text: "Opció 3.", correct: false }
    ]
  },
  {
    question: "Quina funció utilitzareu per incorporar en aquest nou full la dada Província que consta al full d’Excel inicial?",
    number: 24,
    answers: [
      { text: "COMPTA.SI", correct: false },
      { text: "CONSULV", correct: true },
      { text: "RETALLA", correct: false },
      { text: "NOMPROPI", correct: false }
    ]
  },
  {
    question: "En Excel, quina de les següents fórmules retorna el resultat obtingut a la cel·la F2? A la columna A1 titol projecte, B1 Ingressos, C1 vuit, D1 vuit, E1 Projecte. F1 Posició",
    number: 25,
    answers: [
      { text: "=COINCIDEIX.SI(E2;A2:A4)", correct: false },
      { text: "=COINCIDEIX.ENTRE(E2;A2:A4)", correct: false },
      { text: "=COINCIDEIX(E2;A2:A4)", correct: true },
      { text: "=COINCIDEIXH(E2;A2:A4)", correct: false }
    ]
  },
  {
    question: "En Word, quina de les següents combinacions de tecles permet crear un nou document?",
    number: 26,
    answers: [
      { text: "Ctrl + I.", correct: false },
      { text: "Ctrl + T.", correct: false },
      { text: "Ctrl + L.", correct: false },
      { text: "Ctrl + U.", correct: true }
    ]
  },
  {
    question: "Per defecte, en Word, a quina de les següents pestanyes de la barra de menú s’ha d’accedir per dividir la finestra actual en dues parts, permetent així veure les diferents seccions del document al mateix temps?",
    number: 27,
    answers: [
      { text: "Inici.", correct: false },
      { text: "Inserció.", correct: false },
      { text: "Presentació de pàgina.", correct: false },
      { text: "Visualització.", correct: true }
    ]
  },
  {
    question: "Per defecte, en Word, a quina de les següents pestanyes de la barra de menú s’ha d’accedir per afegir una llengua de visualització o d’edició?",
    number: 28,
    answers: [
      { text: "Visualització.", correct: false },
      { text: "Fitxer.", correct: true },
      { text: "Inici.", correct: false },
      { text: "Referències.", correct: false }
    ]
  },
  {
    question: "En Excel, quina de les següents combinacions de tecles permet subratllar un text?",
    number: 29,
    answers: [
      { text: "Ctrl + K.", correct: false },
      { text: "Ctrl + S.", correct: true },
      { text: "Ctrl + N.", correct: false },
      { text: "Ctrl + T.", correct: false }
    ]
  },
  {
    question: "En Excel, quina de les següents opcions permet fer referència a la cel·la C3 del full anomenat “Mensualitat”?",
    number: 30,
    answers: [
      { text: "=“Mensualitat”C3", correct: false },
      { text: "=C3:Mensualitat", correct: false },
      { text: "=C3!Mensualitat", correct: false },
      { text: "=Mensualitat!C3", correct: true }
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