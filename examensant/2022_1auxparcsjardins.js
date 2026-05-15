const TEST_ID = "2022_1auxparcsjardins"; 
const questions = [
  {
    question: "La Constitució Espanyola, en referir-se a la llibertat religiosa i de culte en el seu Art 16, estableix que:",
    answers: [
      { text: "Cap confessió tindrà caràcter estatal.", correct: true },
      { text: "La religió catòlica és oficial a l’estat per raó de costum.", correct: false },
      { text: "No es permeten les manifestacions religioses.", correct: false },
      { text: "Els festius nacionals tenen el seu origen en la religió catòlica.", correct: false }
    ]
  },
  {
    question: "Segons l’Art 17 de la Constitució Espanyola la detenció preventiva no podrà durar més temps del que sigui estrictament necessari per fer les indagacions per tal d’aclarir els fets, i en qualsevol cas,",
    answers: [
      { text: "Dins del termini màxim de 72 hores.", correct: true },
      { text: "Dins del termini màxim de 24 hores.", correct: false },
      { text: "Dins del termini màxim de 48 hores.", correct: false },
      { text: "Dins del termini màxim de 62 hores.", correct: false }
    ]
  },
  {
    question: "Quina institució de l’Estat assumeix la més alta representació de l’Estat espanyol en les relacions internacionals?",
    answers: [
      { text: "La Corona.", correct: true },
      { text: "El Govern.", correct: false },
      { text: "La Diputació Permanent.", correct: false },
      { text: "El president del Govern.", correct: false }
    ]
  },
  {
    question: "La potestat legislativa de l’Estat, és exercida per:",
    answers: [
      { text: "Les Corts Generals.", correct: true },
      { text: "El President del Govern.", correct: false },
      { text: "El Congrés dels Diputats.", correct: false },
      { text: "Els jutjats i tribunals.", correct: false }
    ]
  },
  {
    question: "La potestat jurisdiccional comprèn",
    answers: [
      { text: "Jutjar i fer executar allò que hagi estat jutjat.", correct: true },
      { text: "Jutjar i sentenciar.", correct: false },
      { text: "Conèixer i jutjar.", correct: false },
      { text: "Jutjar i organitzar la jurisdicció.", correct: false }
    ]
  },
  {
    question: "Segons la Constitució espanyola l’Estat s’organitza territorialment en",
    answers: [
      { text: "Municipis, províncies i Comunitats Autònomes.", correct: true },
      { text: "Pobles i regions.", correct: false },
      { text: "Províncies i Comunitats Autònomes.", correct: false },
      { text: "Províncies i mancomunitats.", correct: false }
    ]
  },
  {
    question: "Quina institució té la finalitat de fiscalitzar la gestió econòmica, financera i comptable del sector públic català?",
    answers: [
      { text: "La sindicatura de comptes.", correct: true },
      { text: "El síndic de greuges.", correct: false },
      { text: "El consell de garanties estatutàries.", correct: false },
      { text: "El ple del Parlament.", correct: false }
    ]
  },
  {
    question: "La responsabilitat penal dels membres del Parlament de Catalunya per fets ocorreguts fora del territori de Catalunya és exigible davant:",
    answers: [
      { text: "El Tribunal Suprem.", correct: true },
      { text: "El Tribunal Constitucional.", correct: false },
      { text: "El Tribunal Superior de Justícia de Catalunya.", correct: false },
      { text: "Els Tribunals ordinaris.", correct: false }
    ]
  },
  {
    question: "A qui correspon dirigir l’acció del Govern de la Generalitat",
    answers: [
      { text: "Al President de la Generalitat.", correct: true },
      { text: "Al Parlament de Catalunya.", correct: false },
      { text: "Al Síndic de Greuges.", correct: false },
      { text: "Al Consell de Garanties Estatutàries.", correct: false }
    ]
  },
  {
    question: "Quina d’aquestes afirmacions sobre el Salari Mínim Interprofessional és certa?",
    answers: [
      { text: "Cap de les anteriors és correcta.", correct: false },
      { text: "El fixa anualment l’empresa amb acord amb els representants legals dels treballadors.", correct: false },
      { text: "Es fixa al Conveni col·lectiu d’aplicació.", correct: false },
      { text: " És inembargable.", correct: true }
    ]
  },
  {
    question: "Segons el Conveni col·lectiu de Parcs i Jardins de Barcelona IM, el contracte de relleu:",
    answers: [
      { text: "Serà a jornada parcial, que no pot excedir de la reducció de la persona jubilada parcialment.", correct: false },
      { text: "Serà a jornada completa i de durada fins la jubilació definitiva de la persona jubilada parcialment.", correct: true },
      { text: "S’utilitza per substituir els treballadors/res fixes en períodes de vacances.", correct: false },
      { text: "La jornada del rellevista no pot coincidir mai amb la del jubilat parcial.", correct: false }
    ]
  },
  {
    question: "Quin son els grups professionals que estableix el Conveni col·lectiu de Parcs i Jardins de Barcelona IM?",
    answers: [
      { text: "Pràctica, expertesa, oficialia, auxiliar, operari.", correct: false },
      { text: "Tècnics/iques, administratius/ives, i oficis.", correct: true },
      { text: "Caps, Tècnics/iques, administratius/ives, i oficis.", correct: false },
      { text: "Serveis generals i conservació.", correct: false }
    ]
  },
  {
    question: "El personal que, en virtut de nomenament i amb caràcter no permanent, només exerceix funcions expressament qualificades de confiança o assessorament especial, és:",
    answers: [
      { text: "Personal eventual.", correct: true },
      { text: "Alt càrrec.", correct: false },
      { text: "Personal laboral temporal.", correct: false },
      { text: "Funcionari interí.", correct: false }
    ]
  },
  {
    question: "El personal laboral al servei de les Administracions Publiques pot ser:",
    answers: [
      { text: "Fix, per temps indefinit o temporal.", correct: true },
      { text: "Interí o de carrera.", correct: false },
      { text: "Només temporal.", correct: false },
      { text: "Fix discontinu.", correct: false }
    ]
  },
  {
    question: "Segons l’Art 11 del Reial decret legislatiu 5/2015, de 30 d’octubre, pel qual s’aprova el text refós de la Llei de l’Estatut bàsic de l’empleat públic, per la selecció de personal laboral temporal es necessari que es justifiquin raons:",
    answers: [
      { text: "De necessitat i urgència.", correct: true },
      { text: "D’oportunitat.", correct: false },
      { text: "D’emergència.", correct: false },
      { text: "De falta de recursos econòmics.", correct: false }
    ]
  },
  {
      question: "En referència a l’estructura política de l’Ajuntament de Barcelona, quina d’aquestes afirmacions és certa?",
      answers: [
        { text: "El Consell Municipal està compost per 43 regidors i regidores.", correct: false },
        { text: "La Comissió de Govern està formada únicament per l’alcaldessa i els tinents i les tinentes d’alcaldia, que nomena l’alcaldessa com a Presidenta.", correct: false },
        { text: "La Comissió de Govern està formada únicament per l’alcaldessa i els regidors i les regidores municipals.", correct: false },
        { text: "El Consell Municipal està compost per 41 regidors i regidores.", correct: true }
      ]
    },

  {
    question: "En referència a l’estructura executiva de l’Ajuntament de Barcelona, quina d’aquestes afirmacions és certa?",
    answers: [
      { text: "És l’estructura que executa les polítiques concretes.", correct: true },
      { text: "Està composta, entre d’altres, per 10 gerències sectorials, una per cadascun dels districtes de la ciutat.", correct: false },
      { text: "Està composta únicament per 10 gerències sectorials, una per cadascun dels districtes de la ciutat.", correct: false },
      { text: "És l’estructura que defineix les línies mestres que cal seguir.", correct: false }
    ]
  },
  {
    question: "L’Institut Municipal de Parcs i Jardins és:",
    answers: [
      { text: "Una entitat pública empresarial.", correct: true },
      { text: "Una societat mercantil local.", correct: false },
      { text: "Una empresa privada subcontractada per l’Ajuntament de Barcelona.", correct: false },
      { text: "Un consorci.", correct: false }
    ]
  },
  {
    question: "L’organització de l’Institut Municipal de Parcs i Jardins de Barcelona està composta actualment per 4 direccions, entre elles:",
    answers: [
      { text: "La Direcció d’Ecologia Urbana, que dirigeix, coordina i gestiona els espais verds, arbrat i jardineres de la ciutat.", correct: false },
      { text: "La Direcció de Serveis Tècnics i Planificació, que estableix els paràmetres tècnics, les eines i els Plans estratègics per guiar i evolucionar la gestió dels espais verds i la seva infraestructura.", correct: true },
      { text: "La Direcció de Conservació, que gestiona els recursos (per exemple recursos humans, gestió econòmica i administrativa, serveis jurídics) per aconseguir els objectius encomanats.", correct: false },
      { text: "La Direcció de Serveis Generals, que garanteix la cobertura dels serveis transversals de l’Ajuntament en relació i per l’Institut.", correct: false }
    ]
  },
  {
    question: "La principal activitat de Parcs i Jardins de Barcelona és la gestió integral del patrimoni verd de la ciutat, que inclou, entre altres funcions:",
    answers: [
      { text: "El manteniment de les àrees de joc infantil i d’esbarjo de gossos.", correct: true },
      { text: "El desenvolupament de l’agenda 2030 de l’Ajuntament de Barcelona.", correct: false },
      { text: "El manteniment i conservació del parc natural de Collserola.", correct: false },
      { text: "El manteniment del sistema de clavegueram de la ciutat.", correct: false }
    ]
  },
  {
    question: "En quin parc es celebra el Concurs Internacional de Roses Noves de Barcelona?",
    answers: [
      { text: "Al parc de Cervantes.", correct: true },
      { text: "Al parc de la Ciutadella.", correct: false },
      { text: "Al Jardí Botànic de Barcelona.", correct: false },
      { text: "Al parc de la Creueta del Coll.", correct: false }
    ]
  },
  {
    question: "Quin d’aquests parcs va ser dissenyat per Nicolau Rubió i Tudurí?",
    answers: [
      { text: "Turó Parc.", correct: true },
      { text: "Parc de la Ciutadella.", correct: false },
      { text: "Parc del Laberint d’Horta.", correct: false },
      { text: "Parc de Diagonal Mar.", correct: false }
    ]
  },
  {
    question: "En quin parc podem trobar el Centre de Formació de Parcs i Jardins de Barcelona, IM?",
    answers: [
      { text: "Al parc de Cervantes.", correct: false },
      { text: "Al parc del Laberint d’Horta.", correct: true },
      { text: "Al parc de la Ciutadella.", correct: false },
      { text: "Al parc de la Creueta del Coll.", correct: false }
    ]
  },
  {
    question: "En quin d’aquests àmbits proposa accions el Pla intern d’Igualtat 2019-2022 de l'Institut Municipal de Parcs i Jardins?",
    answers: [
      { text: "Comunicació, llenguatge i imatge corporativa.", correct: true },
      { text: "Adequació de vestuari de treball.", correct: false },
      { text: "Il·luminació dels parcs i rutes segures.", correct: false },
      { text: "L’ús d’eines i maquinària.", correct: false }
    ]
  },
  {
    question: "Direm que un comportament, verbal o físic, de naturalesa sexual que tingui el propòsit o produeixi l’efecte d’atemptar contra la dignitat d’una persona, en particular quan es crea un entorn intimidatori, degradant o ofensiu és;",
    answers: [
      { text: "Assetjament sexual.", correct: true },
      { text: "Assetjament per raó de sexe.", correct: false },
      { text: "Discriminació per raó de sexe.", correct: false },
      { text: "Segregació vertical.", correct: false }
    ]
  },
  {
    question: "D’acord amb el pla d’igualtat, quin dels grups professionals de Parcs i Jardins és paritari en termes de distribució d’homes i dones en el grup?",
    answers: [
      { text: "El grup tècnic.", correct: false },
      { text: "El grup d’oficis.", correct: false },
      { text: "El grup administratiu.", correct: true },
      { text: "Els 3 grups: oficis, administratius i tècnics.", correct: false }
    ]
  },
  {
    question: "El pla intern d'igualtat 2019-2022 de l'Institut Municipal de Parcs i Jardins es composa de:",
    answers: [
      { text: "9 àmbits de treball i 47 mesures.", correct: true },
      { text: "4 principis rectors i unes 15 recomanacions.", correct: false },
      { text: "5 objectius específics i 15 indicadors de seguiment.", correct: false },
      { text: "8 directrius generals i 18 directrius específiques.", correct: false }
    ]
  },
  {
    question: "Referent als actes administratius que es separin del criteri seguit en actuacions precedents o del dictamen emès per un òrgan consultiu, marqui la frase certa:",
    answers: [
      { text: "Han de ser motivats.", correct: true },
      { text: "Són nuls de ple dret.", correct: false },
      { text: "Són anul·lables.", correct: false },
      { text: "No són susceptibles de recurs.", correct: false }
    ]
  },
  {
    question: "Que tenen en comú els actes administratius que s’han dictat per un òrgan incompetent i els que es dicten prescindint del procediment corresponent?",
    answers: [
      { text: "Són anul·lables.", correct: false },
      { text: "Són nuls de ple dret.", correct: true },
      { text: "No són actes administratius.", correct: false },
      { text: "Han de ser motivats.", correct: false }
    ]
  },
  {
    question: "Segons l’Art. 109.2 de la Llei 39/15 d’1 d’octubre del Procediment Administratiu comú, l’Administració pública podrà rectificar els errors materials, de fet o aritmètics existents en els seus actes:",
    answers: [
      { text: "En qualsevol moment, a instància dels interessats o d’ofici.", correct: true },
      { text: "A petició del superior jeràrquic.", correct: false },
      { text: "En el període d’un mes, d’ofici o a instància dels interessats.", correct: false },
      { text: "En el període d’un mes, a instància de l’interessat.", correct: false }
    ]
  },
  {
    question: "El termini d’esmena de sol·licituds en l’inici d’un procediment administratiu a instància de l’interessat de 10 dies, es podrà ampliar en 5 dies més si",
    answers: [
      { text: "La presentació de documents presenta especial dificultat.", correct: true },
      { text: "Si és tracta d’un procés selectiu o de concurrència competitiva.", correct: false },
      { text: "Els períodes d’esmena no poden ser ampliats en cap cas.", correct: false },
      { text: "Quan la sol·licitud es refereix a un dret fonamental recollit a la CE.", correct: false }
    ]
  },
  {
    question: "Els terminis del procediment administratiu es poden reduir a la meitat en cas de:",
    answers: [
      { text: "Acord de tramitació d’urgència tret dels terminis de presentació de sol·licituds i recursos", correct: true },
      { text: "Els terminis del procediment administratiu no es poden reduir en cap cas", correct: false },
      { text: "Acord de tramitació d’urgència tret dels de pràctica de prova sol·licitada per l’interessat", correct: false },
      { text: "A sol·licitud de l’interessat", correct: false }
    ]
  },
  {
    question: "Si, d’acord amb el calendari adjunt, desde el 22 de novembre. hi han 2 caps de setmana i un festiu el dimarts 22 de novembre es publica una resolució que inicia el termini d’esmenes de 10 dies hàbils a partir de l’endemà de la publicació, quin és el darrer dia vàlid per presentar una esmena, tenint en compte que els dies 6 i 8 de desembre son festius nacionals i 26 de desembre és festiu autonòmic?",
    answers: [
      { text: "El 7 de desembre.", correct: true },
      { text: "El 2 de desembre.", correct: false },
      { text: "El 5 de desembre.", correct: false },
      { text: "El 6 de desembre.", correct: false }
    ]
  },
  {
    question: "Si, d’acord amb el mateix calendari adjunt, el dilluns 5 de desembre es publiquen unes bases que inicien el període de sol·licituds de 20 dies naturals a partir de l’endemà de la seva publicació, quin és el darrer dia vàlid per presentar la sol·licitud, tenint en compte que els dies 6 i 8 de desembre son festius nacionals i 26 de desembre és festiu autonòmic?",
    answers: [
      { text: "El 23 de desembre.", correct: false },
      { text: "El 25 de desembre.", correct: false },
      { text: "El 26 de desembre.", correct: false },
      { text: "El 27 de desembre.", correct: true }
    ]
  },
  {
    question: "Quin d’aquests elements ha de constar en l’acta d’una reunió?",
    answers: [
      { text: "Totes les anteriors.", correct: false },
      { text: "La data de realització de la reunió.", correct: true },
      { text: "La data de redacció de l’acta.", correct: false },
      { text: "La data d’aprovació de l’acta, si escau la seva aprovació.", correct: false }
    ]
  },
  {
    question: "Quina d’aquests aspectes és cert en referència als sistemes d’ordenació?",
    answers: [
      { text: "El sistema d’ordenació cronològic és el que consisteix a disposar els documents en funció d’alguna data que continguin.", correct: true },
      { text: "El sistema d’ordenació alfabètic és el que agrupa i disposa els documents atenent al número amb què es codifiquen.", correct: false },
      { text: "El sistema d’ordenació numèric és el que consisteix a organitzar els documents en funció de les lletres que conté alguna paraula que els identifica.", correct: false },
      { text: "El sistema d’ordenació temàtic és el sistema en què el criteri utilitzat per endreçar els documents és la localització del lloc on s’originen.", correct: false }
    ]
  },
  {
    question: "Quina d’aquestes afirmacions és certa en relació a la redacció d’una carta?",
    answers: [
      { text: "No és aconsellable fer servir la 2a persona del plural (vós).", correct: false },
      { text: "Cal posar les dades del destinatari al final de tot del document.", correct: false },
      { text: "Si la carta té signatura electrònica, és irrellevant posar-hi la data ja que aquesta està en la signatura.", correct: true },
      { text: "La forma de salutació va seguida d’un punt i coma (p.e.: Benvolgut senyor; )", correct: false }
    ]
  },
  {
    question: "Qui dels següents NO pot ser adjudicatari d’un contracte administratiu",
    answers: [
      { text: "Una empresa declarada en concurs de creditors.", correct: true },
      { text: "Una empresa estrangera.", correct: false },
      { text: "Una empresa amb un deute a la Seguretat Social per la que té un ajornament concedit.", correct: false },
      { text: "Una persona física.", correct: false }
    ]
  },
  {
    question: "Segons la Llei 9/2017 de 8 de novembre de contractes del sector públic, un contracte de serveis menor tindrà un valor estimat inferior a:",
    answers: [
      { text: "15.000€.", correct: true },
      { text: "12.000€.", correct: false },
      { text: "18.000€.", correct: false },
      { text: "20.000€.", correct: false }
    ]
  },
  {
    question: "La llei 9/2017 de 8 de novembre de Contractes del Sector Públic considera que, els contractes d’adquisició de programes d’ordinador desenvolupats a mida són contractes de:",
    answers: [
      { text: "Serveis.", correct: true },
      { text: "Concessió de serveis.", correct: false },
      { text: "Subministres.", correct: false },
      { text: "Obres.", correct: false }
    ]
  },
  {
    question: "Què entenem per riscos psicosocials?",
    answers: [
      { text: "Són aquells riscos laborals que es relacionen amb les condicions de l’organització del treball i afecten la salut de les persones mitjançant mecanismes psicològics o fisiològics.", correct: true },
      { text: "Són aquells riscos laborals que es refereixen als problemes que pateix el treballador quan els mètodes, els equips i les condicions de treball no s’adapten a l’anatomia, la fisiologia i la psicologia de la persona.", correct: false },
      { text: "Són aquells riscos laborals que corresponen al concepte clàssic de malaltia professional i són conseqüència de la presència d’agents contaminants al lloc de treball.", correct: false },
      { text: "Són aquells riscos laborals que corresponen al concepte clàssic d’accident laboral i, per extensió, també als accidents domèstics.", correct: false }
    ]
  },
  {
    question: "Quina d’aquestes definicions és certa en referència a l’ergonomia",
    answers: [
      { text: "Un teclat amb massa inclinació afavoreix l’aparició de problemes de fatiga visual.", correct: false },
      { text: "Tenir la pantalla per sobre de l’horitzontal de visió afavoreix l’aparició del síndrome del túnel carpià.", correct: false },
      { text: "La consulta de documents sobre la taula (sense fer servir un faristol) afavoreix l’aparició de problemes de fatiga visual.", correct: false },
      { text: "Una cadira amb un espatller no regulable afavoreix l’aparició de patologies en articulacions de les espatlles, colzes i punys.", correct: true }
    ]
  },
  {
    question: "Per tal d’evitar la fatiga visual del treball amb ordinador s’aconsella realitzar exercicis visuals emprant la regla del 20-20-20 de Jeffrey Anshel, que es refereix a:",
    answers: [
      { text: "Cada 20 minuts mirar durant 20 segons alguna cosa que es trobi lluny (a 6 metres o 20 peus de distància).", correct: true },
      { text: "Sense moure el cap, mirar 20 cops cap amunt, 20 cops cap avall i 20 cops cap a cada costat.", correct: false },
      { text: "Realitzar 3 sèries de 20 cops obrir i tanca rels ulls cada 2 hores de feina.", correct: false },
      { text: "Per cada 20 hores de treball amb ordinador realitzar 20 minuts d’estiraments de coll en sèries de 20 segons cadascuna.", correct: false }
    ]
  },
  {
    question: "Quina d’aquestes característiques forma part de l’escolta activa??",
    answers: [
      { text: "Fer saber a l’interlocutor que és escoltat i que per tant se l'entén.", correct: true },
      { text: "Escoltar el que diu l’interlocutor mentre es realitza una altra activitat (per exemple, avançar altres tasques que tenim pendents).", correct: false },
      { text: "Mantenir una discussió ferma amb l’interlocutor, si cal, tallant-lo si diu bajanades.", correct: false },
      { text: "Donar sempre la raó a l’interlocutor, digui el que digui.", correct: false }
    ]
  },
  {
    question: "L’assertivitat consisteix a:",
    answers: [
      { text: "Realitzar una escolta en què la persona que emet el missatge, interpreta, ens interessem pel que intenta comunicar-nos.", correct: false },
      { text: "Ser capaç de proposar i defensar un argument, una reclamació o una postura amb un capteniment de confiança en un/a mateix/a.", correct: true },
      { text: "Entendre emocionalment les persones, comprendre'n les emocions i els sentiments.", correct: false },
      { text: "Parlar de forma clara i directa, independentment de la resposta emocional que pugui causar en l’interlocutor.", correct: false }
    ]
  },
  {
    question: "Quina d’aquestes característiques és molt important per al bon funcionament d’un equip de treball",
    answers: [
      { text: "Cal evitar el conflicte entre els diferents membres.", correct: false },
      { text: "Cal que totes les persones que el composen tinguin caràcter similar i exerceixin el mateix rol dins l’equip.", correct: false },
      { text: "Cal que totes les persones que el composen comparteixin un propòsit, tinguin un objectiu comú.", correct: true },
      { text: "Cal que totes les persones que l’integrin lluitin per ser els líders de l’equip, sense admetre errors propis ni reconèixer els punts febles d’elles mateixes.", correct: false }
    ]
  },
  {
    question: "Volem buscar una notícia al web de l’Ajuntament de Barcelona sobre papallones. Què cal escriure a la barra de cerca d’un motor de cerca genèric (per exemple google.com) per tal que tots els resultats siguin del web de l’Ajuntament?",
    answers: [
      { text: "papallones https://ajuntament.barcelona.cat", correct: false },
      { text: "site:https://ajuntament.barcelona.cat papallones", correct: true },
      { text: "busca a https://ajuntament.barcelona.cat la paraula papallones", correct: false },
      { text: "lloc:https://ajuntament.barcelona.cat papallones", correct: false }
    ]
  },
  {
    question: "Necessitem trobar a internet el document en pdf del Pla Natura. Com el podem buscar de forma més eficient a través d’un motor de cerca genèric (per exemple google.com)?",
    answers: [
      { text: "pla natura arxiu", correct: false },
      { text: "pla natura", correct: false },
      { text: "site:pdf pla natura", correct: false },
      { text: "filetype:pdf pla natura", correct: true }
    ]
  },
  {
    question: "Si en un motor de cerca genèric (per exemple google.com), escrivim: pla natura -Barcelona què ens sortirà com a resultat?",
    answers: [
      { text: "Un conjunt de webs on hi ha la frase exacta “Pla Natura” i la paraula “Barcelona”.", correct: false },
      { text: "Un conjunt de webs on hi ha la frase exacta “Pla Natura” creades a Barcelona.", correct: false },
      { text: "Un conjunt de webs on hi ha les paraules “Pla” i “Natura” creades a Barcelona.", correct: false },
      { text: "Un conjunt de webs on hi ha les paraules “Pla” i “Natura” i no hi ha la paraula “Barcelona”.", correct: true }
    ]
  },
  {
    question: "Quina de les següents opcions és la forma correcta de buscar a Internet per una frase exacta:",
    answers: [
      { text: "# Pla director de l’arbrat de Barcelona #", correct: false },
      { text: "$ Pla director de l’arbrat de Barcelona$", correct: false },
      { text: "“Pla director de l’arbrat de Barcelona”", correct: true },
      { text: "+(Pla director de l’arbrat de Barcelona)", correct: false }
    ]
  },
  {
    question: "En l’ús de MS Word, si a un document de 20 pàgines interessa que una d’aquestes estigui orientada en horitzontal:",
    answers: [
      { text: "Cal utilitzar salts de secció.", correct: true },
      { text: "Cal canviar l’orientació de pàgina del document.", correct: false },
      { text: "Cal modificar els marges del document.", correct: false },
      { text: "Cal inserir un tipus de pàgina horitzontal.", correct: false }
    ]
  },
  {
    question: "En MS Word, quan es selecciona un origen de dades per tal de combinar dades a l’estil “combinar correspondència” es pot utilitzar un fitxer creat amb el programa...",
    answers: [
      { text: "MS Excel", correct: true },
      { text: "Paint", correct: false },
      { text: "Ms PowerPoint", correct: false },
      { text: "Internet Explorer", correct: false }
    ]
  },
  {
    question: "En MS Word, un número de pàgina es pot inserir...",
    answers: [
      { text: "... només a l’encapçalament.", correct: false },
      { text: "... només al peu de pàgina.", correct: false },
      { text: "... tant a l’encapçalament com al peu de pàgina.", correct: true },
      { text: "MS Word no permet inserir número de pàgina", correct: false }
    ]
  },
  {
    question: "L’extensió per defecte a l’hora de guardar un document MS Word és...",
    answers: [
      { text: ".docx", correct: true },
      { text: ".doxx", correct: false },
      { text: ".docm", correct: false },
      { text: ".xlsx", correct: false }
    ]
  },
  {
  question: "De les dades de la taula 1, volem veure quantes files hi ha amb dades del parc del Laberint. Quina formula hauríem de fer servir en MS Excel? columna A de 2 a 13 PARCS, Columna B de 2 a 13 DATA, Columna C de 2 a 13 visitants",
  answers: [
    { text: "=COMPT(A2:A13)", correct: false },
    { text: '=COMPTA.SI(A2:A13;"Laberint")', correct: true },
    { text: '=COMPTE.SI.CONJUNT(A2:A13;"Laberint";C2:C13)', correct: false },
    { text: '=SUMA.SI(A2:A13;"Laberint";C2:C13)', correct: false }
  ]
  },
  {
    question: "En MS Excel, a la següent funció: =SUMA(A1;A8), quines dades s’estan sumant?",
    answers: [
      { text: "Els continguts de la cel·la A1 i la cel·la A8.", correct: true },
      { text: "Totes les incloses al rang que va des de la cel·la A1 fins a la cel·la A8.", correct: false },
      { text: "Els continguts de les cel·les de la columna A.", correct: false },
      { text: "Els continguts de les cel·les de la fila A.", correct: false }
    ]
  },
  {
    question: "En MS Excel, la referència $A4 indica dins d’una fórmula o funció que ...",
    answers: [
      { text: "... la columna és fixa, encara que es copiï la fórmula sempre fa referència a la columna A.", correct: true },
      { text: "... la fila i la columna són fixes, encara que es copiï la fórmula sempre es manté $A4.", correct: false },
      { text: "... la fila és fixa, encara que es copiï la fórmula sempre fa referència a la fila 4.", correct: false },
      { text: "... la referència és relativa, si la formula està en A3 i la copiem a D6, la fórmula farà referència a la cel·la D5.", correct: false }
    ]
  },
  {
    question: "L’ordre en que s’executa un càlcul en MS Excel es pot controlar amb l’ utilització de...",
    answers: [
      { text: "Parèntesis.", correct: true },
      { text: "Claus.", correct: false },
      { text: "Guions.", correct: false },
      { text: "Claudàtors.", correct: false }
    ]
  },
  {
    question: "En MS Powerpoint, per tal de modificar el fons de totes les diapositives d’una presentació cal",
    answers: [
      { text: "treballar amb el patró de diapositives.", correct: true },
      { text: "fer servir les animacions disponibles.", correct: false },
      { text: "utilitzar les eines de la pestanya Revisar.", correct: false },
      { text: "inserir elements d’SmartArt.", correct: false }
    ]
  },
  {
    question: "Volem enviar un correu electrònic a 50 destinataris, de forma que cadascun d’ells no pugui veure les altres adreces on s’ha enviat. Com ho hem de fer?",
    answers: [
      { text: "Posant els 50 destinataris en còpia oculta (camp “Cco”).", correct: true },
      { text: "Posant els 50 destinataris com a destinataris principals (camp “Per a”).", correct: false },
      { text: "Posant els 50 destinataris en còpia (camp “Cc”).", correct: false },
      { text: "No es pot fer enviant un sol correu, cal enviar 50 cops el correu, un per a cada destinatari.", correct: false }
    ]
  },
  {
    question: "Els comptes de correu electrònic d’ús comú, permeten la tramesa d’arxius amb una mida màxima per correu electrònic d’entre:",
    answers: [
      { text: "5 i 25 Megabytes.", correct: true },
      { text: "5 i 25 Kilobytes.", correct: false },
      { text: "5 i 25 Gigabytes.", correct: false },
      { text: "5 i 25 Terabytes.", correct: false }
    ]
  },
  {
    question: "En referència a les amenaces que podem rebre d’internet, per exemple per via del correu electrònic, escolliu la opció correcta:",
    answers: [
      { text: "L’spam són correus electrònics no sol·licitats pel receptor que normalment contenen propaganda per entrar a pàgines web potencialment nocives per l’usuari.", correct: true },
      { text: "El phishing és la persuasió d’una adult cap a un nen amb la finalitat d’obtenir una connexió emocional per tal que el nen realitzi activitats sexuals.", correct: false },
      { text: "El grooming és un frau que es pot cometre per correu electrònic en el qual, emprant excuses com per exemple la seguretat, es demanen dades sobre les targetes de crèdit, claus bancàries, o altres tipus d'informació.", correct: false },
      { text: "Internet és una xarxa segura, els arxius que ens arriben a través d’ella (per exemple via correu electrònic) són sempre segurs i no tenen cap risc.", correct: false }
    ]
  },
  {
    question: "La persona física o jurídica, de naturalesa pública o privada o òrgan administratiu, que decideix sobre la finalitat, contingut i ús del tractament de les dades personals, és:",
    answers: [
      { text: "Encarregat del tractament.", correct: false },
      { text: "Afectat o interessat.", correct: false },
      { text: "Responsable del tractament.", correct: true },
      { text: "Administració pública.", correct: false }
    ]
  },
  {
    question: "Quina de les següents no és considerada categoria especial de dada personal?",
    answers: [
      { text: "Estat civil", correct: true },
      { text: "Opinions polítiques", correct: false },
      { text: "Orientació sexual", correct: false },
      { text: "Afiliació sindical", correct: false }
    ]
  },
  {
    question: "Quins són els drets de l’interessat que pot exercir davant del responsable del tractament de dades personals?",
    answers: [
      { text: "El responsable només pot respondre sobre la supressió i rectificació.", correct: false },
      { text: "Accés, rectificació, oposició, còpia, supressió, portabilitat i a no ser objecte de decisions individuals automatitzades.", correct: false },
      { text: "Accés, rectificació, oposició, limitació, supressió, portabilitat i a no ser objecte de decisions individuals automatitzades.", correct: true },
      { text: "Accés, portabilitat i a no ser objecte de decisions individuals automatitzades.", correct: false }
    ]
  },
  {
    question: "Com es diu també el dret a l’oblit de dades personals?",
    answers: [
      { text: "Dret de supressió de dades.", correct: true },
      { text: "Dret a la portabilitat de dades.", correct: false },
      { text: "Dret de limitació.", correct: false },
      { text: "Dret de rectificació.", correct: false }
    ]
  },
  {
    question: "Per exercir les seves funcions amb més eficàcia i eficiència, l’Ajuntament de Barcelona ha creat un ventall d’entitats dependents amb personalitat jurídica pròpia, com ara",
    answers: [
      { text: "Les entitats públiques empresarials, que són organismes públics municipals als quals es pot encomanar la realització d'activitats, la gestió de serveis o la producció de béns d'interès públic, susceptibles de contraprestació.", correct: true },
      { text: "Les entitats públiques empresarials, que són organismes amb personalitat jurídica pròpia i autonomia de gestió i es regeixen exclusivament pel dret administratiu.", correct: false },
      { text: "Les societats mercantils municipals, que es regeixen pel dret privat, excepte en el funcionament dels seus òrgans de govern i en l'exercici de les potestats administratives que tinguin atribuïdes.", correct: false },
      { text: "Les societats mercantils, que són organismes amb personalitat jurídica pròpia i autonomia de gestió i es regeixen exclusivament pel dret administratiu.", correct: false }
    ]
  },
  {
    question: "El Recurs d’empara davant el Tribunal Constitucional s’aplica a la protecció dels drets fonamentals de la Secció 1a del Capítol 2n de la Constitució i al dret a:",
    answers: [
      { text: "La negociació col·lectiva.", correct: false },
      { text: "L’objecció de consciencia.", correct: true },
      { text: "Al treball.", correct: false },
      { text: "A la llibertat d’empresa.", correct: false }
    ]
  },
  {
    question: "En referència a un document de MS Word, escull la frase correcta:",
    answers: [
      { text: "no es poden definir capçaleres i peus de pàgines diferents per diferents pàgines.", correct: false },
      { text: "es poden definir capçaleres i peus de pàgines diferents per diferents pàgines.", correct: true },
      { text: "es poden definir capçaleres i peus de pàgines diferents només per la primera pàgina.", correct: false },
      { text: "es poden definit capçaleres i peus de pàgines diferents diferenciant només entre pàgines parells i senars.", correct: false }
    ]
  },
  {
    question: "Segons l’Art 66 de la Llei 9/2017 les persones jurídiques només poden ser adjudicatàries d’un contracte administratiu:",
    answers: [
      { text: "Si tenen un pla d’igualtat, en tots els casos.", correct: false },
      { text: "Si les prestacions del contracte estan compreses dins dels fins, objecte o àmbit d’activitat que, segons els seus estatuts o regles fundacionals, els siguin propis.", correct: true },
      { text: "Si són Societat Anónima.", correct: false },
      { text: "Si concorren conjuntament amb altres empreses en els contractes d’obra.", correct: false }
    ]
  },
  {
    question: "La part de l’Estatut d’Autonomia de Catalunya que regula els principis d’actuació de la Generalitat s’anomena:",
    answers: [
      { text: "Part orgànica.", correct: false },
      { text: "Preàmbul", correct: false },
      { text: "Part dogmàtica.", correct: true },
      { text: "Disposició addicional.", correct: false }
    ]
  },
  {
    question: "Segons l’Art 15 del Reial decret legislatiu 5/2015, de 30 d’octubre, pel qual s’aprova el text refós de la Llei de l’Estatut bàsic de l’empleat públic, els empleats públics tenen com a dret individual que s’exerceix de manera col·lectiva:",
    answers: [
      { text: "Vacances, descansos, permisos i llicencies.", correct: false },
      { text: "Formació continua.", correct: false },
      { text: "Llibertat d’expressió.", correct: false },
      { text: "Exercici de vaga.", correct: true }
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