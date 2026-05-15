const TEST_ID = "2021_1auxadmin"; 
const questions = [
  {
    question: "L’article 3.1 de la Constitució espanyola diu que el castellà és la llengua espanyola oficial de l’Estat, i tots els espanyols i les espanyoles tenen:",
    number: 1,
    answers: [
      { text: "El dret i deure de saber-la correctament.", correct: false },
      { text: "El deure de conèixer-la i el dret d’usar-la.", correct: true },
      { text: "L’obligació d’estudiar-la.", correct: false },
      { text: "No tenen cap obligació al respecte.", correct: false }
    ]
  },
  {
    question: "D’acord amb la Constitució espanyola, quan es té la majoria d’edat?",
    number: 2,
    answers: [
      { text: "Als 18 anys.", correct: true },
      { text: "Als 21 anys.", correct: false },
      { text: "Als 16 anys, si ja es treballa.", correct: false },
      { text: "Depèn de cada comunitat autònoma.", correct: false }
    ]
  },
  {
    question: "La Constitució espanyola limita la garantia del secret de les comunicacions a:",
    number: 3,
    answers: [
      { text: "Les comunicacions reservades.", correct: false },
      { text: "Les comunicacions postals.", correct: false },
      { text: "Les comunicacions telefòniques.", correct: false },
      { text: "Totes les comunicacions, llevat de resolució judicial.", correct: true }
    ]
  },
  {
    question: "Segons l’article 1 de la Constitució espanyola, en qui resideix la sobirania nacional?",
    number: 4,
    answers: [
      { text: "En el Congrés dels Diputats i el Senat.", correct: false },
      { text: "En el Congrés dels Diputats, el Senat, i els parlaments autonòmics.", correct: false },
      { text: "En el Poder Judicial, quan dicta les sentències.", correct: false },
      { text: "En el poble espanyol, del qual emanen els poders de l’Estat.", correct: true }
    ]
  },
  {
    question: "La potestat legislativa de l'Estat, és exercida per:",
    number: 5,
    answers: [
      { text: "Les Corts Generals, formades pel Congrés dels Diputats i pel Senat.", correct: true },
      { text: "El Congrés dels Diputats.", correct: false },
      { text: "El Senat.", correct: false },
      { text: "El Congrés dels Diputats, el Senat i el Consell General del Poder Judicial.", correct: false }
    ]
  },
  {
    question: "Les Corts Generals exerceixen la potestat:",
    number: 6,
    answers: [
      { text: "Executiva.", correct: false },
      { text: "Legislativa.", correct: true },
      { text: "Sancionadora.", correct: false },
      { text: "Judicial.", correct: false }
    ]
  },
  {
    question: "El Consell General del Poder Judicial està integrat per:",
    number: 7,
    answers: [
      { text: "El rei/na, el president/a del Tribunal Constitucional, el president/a del Tribunal Suprem, el ministre/a de Justícia i la Fiscalia General de l’Estat.", correct: false },
      { text: "El president/a del Tribunal Suprem, que el presideix, i vint membres nomenats pel rei/na per un període de cinc anys.", correct: true },
      { text: "El conjunt de jutges/jutgesses i magistrats/ades que integren el poder judicial.", correct: false },
      { text: "Vint-i-un membres nomenats per elecció directa de la ciutadania entre juristes de reconegut prestigi.", correct: false }
    ]
  },
  {
    question: "L’exercici de la potestat d’executar allò que hagi estat jutjat correspon en exclusiva a:",
    number: 8,
    answers: [
      { text: "Les parts en el procés.", correct: false },
      { text: "Els jutjats i els tribunals determinats per les lleis.", correct: true },
      { text: "L’Administració penitenciària.", correct: false },
      { text: "L’Administració executiva.", correct: false }
    ]
  },
  {
    question: "Segons l’Estatut d’autonomia de Catalunya, la Generalitat la integren:",
    number: 9,
    answers: [
      { text: "La Presidència de la Generalitat, el Govern, el Tribunal de Comptes i les altres institucions que estableix el capítol V del títol II.", correct: false },
      { text: "El Parlament, la Presidència de la Generalitat, el Govern, i les altres institucions que estableix el capítol V del títol II.", correct: true },
      { text: "El president o presidenta de la Generalitat, el conseller primer o consellera primera, si escau, i els consellers/eres.", correct: false },
      { text: "La Presidència de la Generalitat, el Govern i el Defensor del Poble.", correct: false }
    ]
  },
  {
    question: "D’acord amb l’article 137 de la Constitució espanyola, com s’organitza territorialment l’Estat?",
    number: 10,
    answers: [
      { text: "En municipis, en províncies i en les comunitats autònomes que es constitueixin.", correct: true },
      { text: "En municipis i regions.", correct: false },
      { text: "En municipis, regions, i comunitats autònomes.", correct: false },
      { text: "Només en províncies i comunitats autònomes.", correct: false }
    ]
  },
  {
    question: "D'acord amb l'article 103 de la Constitució espanyola, l'Administració pública actua d'acord amb els principis:",
    number: 11,
    answers: [
      { text: "D'igualtat, solidaritat i legalitat.", correct: false },
      { text: "D’eficàcia, jerarquia, descentralització, desconcentració i coordinació.", correct: true },
      { text: "D'eficàcia, jerarquia i sostenibilitat financera.", correct: false },
      { text: "De legalitat, eficàcia i jerarquia.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Carta Municipal, les persones titulars de les tinències d'alcaldia, substitueixen l'alcalde o alcaldessa:",
    number: 12,
    answers: [
      { text: "Sí, en cas d’absència, malaltia o vacant.", correct: true },
      { text: "No, l'alcalde o alcaldessa no es pot substituir.", correct: false },
      { text: "Sí, però només el mes d'agost.", correct: false },
      { text: "Sí, una vegada durant el mandat.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Carta Municipal, a qui correspon el desenvolupament reglamentari de la Carta Municipal en els àmbits de l’organització, obres, activitats i serveis municipals?",
    number: 13,
    answers: [
      { text: "A la Generalitat de Catalunya.", correct: false },
      { text: "A l’Estat espanyol.", correct: false },
      { text: "A l’Ajuntament de Barcelona.", correct: true },
      { text: "A la Unió Europea.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Llei 7/1985, de 2 d'abril, reguladora de les bases del règim local, són elements del municipi:",
    number: 14,
    answers: [
      { text: "El territori, la població i l’organització.", correct: true },
      { text: "El padró d’habitants i el padró fiscal.", correct: false },
      { text: "El pla general metropolità i el planejament derivat.", correct: false },
      { text: "L’organització política i executiva", correct: false }
    ]
  },
  {
    question: "De conformitat amb l’article 52 del Decret legislatiu 2/2003, de 28 d’abril, que aprova el text refós de la Llei municipal i de règim local de Catalunya, el control i fiscalització dels òrgans de govern del municipi correspon a:",
    number: 15,
    answers: [
      { text: "L’alcalde o alcaldessa.", correct: false },
      { text: "La Comissió de Govern.", correct: false },
      { text: "Els tinents/tinentes d’alcalde.", correct: false },
      { text: "El Ple.", correct: true }
    ]
  },
  {
    question: "L’òrgan de màxima representació política dels ciutadans i ciutadanes en el govern de la ciutat de Barcelona és:",
    number: 16,
    answers: [
      { text: "El Consell Municipal.", correct: true },
      { text: "La Comissió de Govern.", correct: false },
      { text: "L’alcalde o alcaldessa.", correct: false },
      { text: "Les tinències d’alcaldia.", correct: false }
    ]
  },
  {
    question: "De conformitat amb l’article 85 bis de la Llei 7/1985, de 2 d’abril, reguladora de les bases del règim local, la creació i supressió dels organismes autònoms locals correspon:",
    number: 17,
    answers: [
      { text: "A la Comissió de Govern de l’entitat local.", correct: false },
      { text: "A la Generalitat de Catalunya.", correct: false },
      { text: "A l’Estat.", correct: false },
      { text: "Al Ple de l’entitat local.", correct: true }
    ]
  },
  {
    question: "El Plenari del Consell Municipal de l'Ajuntament de Barcelona, en sessió de 22 de desembre del 2006, va aprovar la nova divisió de la ciutat en barris. Quants barris en concret?",
    number: 18,
    answers: [
      { text: "73", correct: true },
      { text: "10", correct: false },
      { text: "30", correct: false },
      { text: "50", correct: false }
    ]
  },
  {
    question: "De conformitat amb l’article 21 de les Normes reguladores del funcionament dels districtes els/les portaveus disposaran a la Junta de Portaveus de:",
    number: 19,
    answers: [
      { text: "Vot nominal.", correct: false },
      { text: "Vot ponderat.", correct: true },
      { text: "Vot individual.", correct: false },
      { text: "Vot secret.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Carta Municipal, els districtes són òrgans de govern municipal que responen al concepte de:",
    number: 20,
    answers: [
      { text: "Descentralització territorial.", correct: true },
      { text: "Descentralització material.", correct: false },
      { text: "Centralització.", correct: false },
      { text: "Unitat de gestió.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Carta Municipal, el règim que gaudeix la ciutat de Barcelona és un règim:",
    number: 21,
    answers: [
      { text: "Autonòmic.", correct: false },
      { text: "Per districtes.", correct: false },
      { text: "Especial.", correct: true },
      { text: "Parlamentari.", correct: false }
    ]
  },
  {
    question: "Quin dels següents títols té la ciutat de Barcelona d'acord amb la Carta Municipal?",
    number: 22,
    answers: [
      { text: "Ciutat Comtal.", correct: true },
      { text: "Metròpoli, capital de l’Àrea Metropolitana.", correct: false },
      { text: "Ciutat de Catalunya.", correct: false },
      { text: "Vila de Catalunya.", correct: false }
    ]
  },
  {
    question: "En el procediment administratiu, la presentació d'una denúncia:",
    number: 23,
    answers: [
      { text: "No confereix, per si sola, la condició d'interessat/ada en el procediment.", correct: true },
      { text: "Confereix, per si sola, la condició d'interessat/ada en el procediment.", correct: false },
      { text: "Suposa l'inici del procediment a sol·licitud de part interessada.", correct: false },
      { text: "Donarà inici al procediment encara que no expressi la identitat de la persona o persones que les presenten.", correct: false }
    ]
  },
  {
    question: "Respecte als terminis administratius, l'article 30 de la Llei 39/2015 estableix que quan els terminis s'assenyalin per dies:",
    number: 24,
    answers: [
      { text: "S'entén que aquests són naturals.", correct: false },
      { text: "S'entén que aquests són hàbils, i s'exclouen del còmput tots els festius.", correct: false },
      { text: "S'entén que aquests són inhàbils, i s'exclouen del còmput els diumenges i els declarats festius.", correct: false },
      { text: "S'entén que aquests són hàbils, i s'exclouen del còmput els dissabtes, els diumenges i els declarats festius.", correct: true }
    ]
  },
  {
    question: "D’acord amb l’article 40 de la Llei 39/2015, d’1 d’octubre, del procediment administratiu comú de les administracions públiques, la notificació s'ha de cursar:",
    number: 25,
    answers: [
      { text: "Dins del termini de 10 dies a partir de la data en què s'hagi dictat l'acte.", correct: true },
      { text: "Dins del termini de 15 dies a partir de la data en què s'hagi dictat l'acte.", correct: false },
      { text: "Dins del termini de 20 dies a partir de la data en què s'hagi dictat l'acte.", correct: false },
      { text: "Dins del termini de 30 dies a partir de la data en què s'hagi dictat l'acte.", correct: false }
    ]
  },
  {
    question: "L'administració pública pot tramitar d'urgència un procediment?",
    number: 26,
    answers: [
      { text: "No.", correct: false },
      { text: "Sí, reduint a la meitat tots els terminis establerts per al procediment ordinari.", correct: false },
      { text: "Només quan raons d'interès públic ho aconsellin.", correct: true },
      { text: "Sí, sempre que les parts no interposin cap recurs contra l'acord que declari l'aplicació de la tramitació d'urgència.", correct: false }
    ]
  },
  {
    question: "En el procediment administratiu, quan les normes reguladores dels procediments no fixin el termini màxim per resoldre i notificar, aquest és de:",
    number: 27,
    answers: [
      { text: "Tres mesos.", correct: true },
      { text: "Quatre mesos.", correct: false },
      { text: "Sis mesos.", correct: false },
      { text: "Dos mesos.", correct: false }
    ]
  },
  {
    question: "D’acord amb la Llei 39/2015, en quin moment les persones interessades poden adduir al·legacions i aportar documents o altres elements de judici?",
    number: 28,
    answers: [
      { text: "En qualsevol moment del procediment anterior al tràmit d'audiència.", correct: true },
      { text: "Exclusivament en el tràmit d'informació pública.", correct: false },
      { text: "Només abans de redactar la proposta de resolució.", correct: false },
      { text: "Exclusivament quan hi ha la proposta de resolució que ha d'indicar el termini per formular al·legacions i presentar els documents i les informacions que es considerin pertinents.", correct: false }
    ]
  },
  {
    question: "El termini per interposar un recurs extraordinari de revisió, quan en dictar-los s'hagi incorregut en error de fet, que resulti dels mateixos documents incorporats a l'expedient és:",
    number: 29,
    answers: [
      { text: "Dins el termini d’un mes següent a la data de la notificació de la resolució impugnada.", correct: false },
      { text: "Dins el termini de tres mesos següents a la data de la notificació de la resolució impugnada.", correct: false },
      { text: "Dins el termini de sis mesos següents a la data de la notificació de la resolució impugnada.", correct: false },
      { text: "Dins el termini de quatre anys següents a la data de la notificació de la resolució impugnada.", correct: true }
    ]
  },
  {
    question: "El termini per interposar un recurs d’alçada si l’acte és exprés és de:",
    number: 30,
    answers: [
      { text: "15 dies.", correct: false },
      { text: "1 mes.", correct: true },
      { text: "2 mesos.", correct: false },
      { text: "3 mesos.", correct: false }
    ]
  },
  {
    question: "De les següents respostes, indica la que és exemple d'acte administratiu:",
    number: 31,
    answers: [
      { text: "Els contractes o convenis administratius.", correct: false },
      { text: "Les sol·licituds o instàncies que presentin les persones interessades.", correct: false },
      { text: "Els recursos interposats per les persones interessades.", correct: false },
      { text: "La resolució d'un recurs d'alçada.", correct: true }
    ]
  },
  {
    question: "L’impost sobre béns immobles:",
    number: 32,
    answers: [
      { text: "És un tribut directe d’exacció voluntària per als ajuntaments.", correct: false },
      { text: "És un tribut indirecte d’exacció voluntària per als ajuntaments.", correct: false },
      { text: "És un tribut directe d’exacció obligatòria per als ajuntaments.", correct: true },
      { text: "És un tribut indirecte d’exacció obligatòria per als ajuntaments.", correct: false }
    ]
  },
  {
    question: "D’acord amb l’article 20 del text refós de la Llei reguladora de les hisendes locals, les entitats locals, per a la utilització privativa o l’aprofitament especial del domini públic local, poden establir:",
    number: 33,
    answers: [
      { text: "Preus públics.", correct: false },
      { text: "Impostos.", correct: false },
      { text: "Contribució especial.", correct: false },
      { text: "Taxes.", correct: true }
    ]
  },
  {
    question: "Quin dels següents tributs municipals té caràcter potestatiu quant a la seva imposició?",
    number: 34,
    answers: [
      { text: "L'impost sobre construccions, instal·lacions i obres (ICIO).", correct: true },
      { text: "L'impost sobre vehicles de tracció mecànica (IVTM).", correct: false },
      { text: "L'impost sobre béns immobles (IBI).", correct: false },
      { text: "L'impost sobre activitats econòmiques (IAE).", correct: false }
    ]
  },
  {
    question: "La potestat reglamentària en matèria tributària dels ens locals s'exercirà a través de:",
    number: 35,
    answers: [
      { text: "Bases.", correct: false },
      { text: "Decrets.", correct: false },
      { text: "Lleis.", correct: false },
      { text: "Ordenances.", correct: true }
    ]
  },
  {
    question: "Respecte de l’impost sobre vehicles de tracció mecànica és CERT que:",
    number: 36,
    answers: [
      { text: "Els ajuntaments l’han d’exigir obligatòriament.", correct: true },
      { text: "És un tribut indirecte.", correct: false },
      { text: "El subjecte passiu és el conductor habitual.", correct: false },
      { text: "La gestió, liquidació, inspecció i recaptació corresponen a l’ajuntament del domicili fiscal del conductor habitual.", correct: false }
    ]
  },
  {
    question: "La base imposable de l'ICIO, impost sobre construccions, instal·lacions i obres, està constituïda per:",
    number: 37,
    answers: [
      { text: "El cost del material i la totalitat dels honoraris, inclòs IVA, de l'obra, construcció o instal·lació.", correct: false },
      { text: "El cost real i efectiu de la construcció, instal·lació o obra.", correct: true },
      { text: "El 90% del cost estimatiu de l'obra, construcció o instal·lació.", correct: false },
      { text: "Cap dels valors quantificats en les respostes anteriors.", correct: false }
    ]
  },
  {
    question: "L’activitat de foment dels ens locals:",
    number: 38,
    answers: [
      { text: "S’exerceix de conformitat amb els principis d’objectivitat, arbitrarietat, lliure concurrència i igualtat, i amb adequació a la legalitat pressupostària.", correct: false },
      { text: "S’exerceix de conformitat amb els principis de publicitat, objectivitat, lliure concurrència i igualtat, i amb adequació a la legalitat pressupostària.", correct: true },
      { text: "S’exerceix de conformitat amb els principis de publicitat, objectivitat, privacitat, lliure concurrència i igualtat, i amb adequació a la legalitat pressupostària.", correct: false },
      { text: "S’exerceix de conformitat amb els principis de publicitat, sancionador, lliure concurrència i igualtat, i amb adequació a la legalitat pressupostària.", correct: false }
    ]
  },
  {
    question: "El procediment de concessió de les subvencions dels ens locals:",
    number: 39,
    answers: [
      { text: "S'ha de resoldre en el termini de sis mesos i la manca de resolució dins d'aquest termini produeix efectes desestimatoris.", correct: false },
      { text: "S'ha de resoldre en el termini de sis mesos i la manca de resolució dins d'aquest termini produeix efectes estimatoris.", correct: false },
      { text: "S'ha de resoldre en el termini de tres mesos i la manca de resolució dins d'aquest termini produeix efectes estimatoris.", correct: false },
      { text: "S'ha de resoldre en el termini de tres mesos i la manca de resolució dins d'aquest termini produeix efectes desestimatoris.", correct: true }
    ]
  },
  {
    question: "D’acord amb el III Pla d’igualtat d’oportunitats entre dones i homes de l’Ajuntament de Barcelona 2020-2023, és una funció de la Comissió Paritària de Seguiment del III Pla d’Igualtat:",
    number: 40,
    answers: [
      { text: "Vetllar pel compliment de la legislació vigent en matèria d’igualtat efectiva de dones i homes, pel principi d’igualtat de tracte i d’oportunitats i la no discriminació per raó de sexe.", correct: false },
      { text: "Obtenir informació periòdica sobre el resultat de l’aplicació de les diferents mesures dels plans d’igualtat.", correct: true },
      { text: "Revisar el diagnòstic quantitatiu i participar en el diagnòstic qualitatiu de les dades estadístiques desagregades per sexe de l’Ajuntament de Barcelona i els organismes municipals adscrits a l’Acord de condicions de treball.", correct: false },
      { text: "Fer el seguiment de l’aplicació i evolució del Pla d’igualtat.", correct: false }
    ]
  },
  {
    question: "En relació amb el seguiment i avaluació del III Pla d’Igualtat, quina d’aquestes respostes és la CORRECTA?",
    number: 41,
    answers: [
      { text: "Com a resultat del procés de seguiment, s’hauran d’elaborar informes de seguiment semestrals.", correct: false },
      { text: "Els informes de seguiment seran trimestrals durant el primer any i posteriorment seran semestrals.", correct: false },
      { text: "Els informes de seguiment recolliran les conclusions en relació amb el nivell de desenvolupament de les mesures previstes, els possibles ajustaments/reformulacions de mesures o les noves mesures necessàries.", correct: true },
      { text: "No es disposa d’indicadors de procés per al conjunt de les mesures dissenyades.", correct: false }
    ]
  },
  {
    question: "Quin és l’òrgan executiu municipal màxim en el qual recau la competència per a l’execució i la supervisió del III Pla d’Igualtat?",
    number: 42,
    answers: [
      { text: "Gerència d’Àrea de Drets Socials, Justícia Global, Feminismes i LGTBI.", correct: false },
      { text: "Gerència de Persones i Desenvolupament Organitzatiu.", correct: false },
      { text: "Gerència Municipal.", correct: true },
      { text: "El Ple municipal.", correct: false }
    ]
  },
  {
    question: "D’acord amb el III Pla d’igualtat el terme “segregació horitzontal” fa referència a:",
    number: 43,
    answers: [
      { text: "Concentració en determinades ocupacions que, en el cas de les dones, generalment es caracteritzen per una remuneració, un reconeixement i un valor social inferiors.", correct: true },
      { text: "Concentració en determinats llocs de treball que, en el cas de les dones, generalment es caracteritzen per ser els de responsabilitat més baixa i menys remuneració.", correct: false },
      { text: "Barrera invisible que dificulta o obstaculitza l’accés de les dones als nivells més alts de poder, de decisió o de responsabilitat d’una empresa.", correct: false },
      { text: "Reserva de llocs per a un col·lectiu específic a causa de la seva infrarepresentació en la presa de decisions, en les oportunitats de formació i en l'accés a llocs de treball.", correct: false }
    ]
  },
  {
    question: "El III Pla d’igualtat de l’Ajuntament de Barcelona:",
    number: 44,
    answers: [
      { text: "Té 7 àmbits d’intervenció, 30 mesures i 60 accions.", correct: false },
      { text: "Té 7 àmbits d’intervenció, cada un dels quals té associat un objectiu i un o diversos resultats estratègics.", correct: true },
      { text: "Té 5 àmbits d’intervenció, dels quals se’n deriven 19 objectius i 81 mesures.", correct: false },
      { text: "Estableix 10 objectius estratègics per a cadascun dels 5 àmbits d’intervenció.", correct: false }
    ]
  },
  {
    question: "De conformitat con el que disposa el Reglament (UE) 2016/679, quin nom rep el dret que reconeix a la persona la facultat d’obtenir del responsable del tractament la limitació del tractament de les dades?",
    number: 45,
    answers: [
      { text: "Dret a la limitació del tractament.", correct: true },
      { text: "Dret a la supressió de les dades.", correct: false },
      { text: "Dret de comunicació.", correct: false },
      { text: "Dret de difusió.", correct: false }
    ]
  },
  {
    question: "En relació amb el dret de supressió, assenyala la resposta FALSA:",
    number: 46,
    answers: [
      { text: "També rep el nom de «dret a l'oblit».", correct: false },
      { text: "És el dret a obtenir del responsable del tractament, sense dilació indeguda, la supressió de les dades personals que li concerneixin.", correct: false },
      { text: "Té com a límit que el tractament sigui necessari per a finalitats d'arxiu en interès públic, finalitats de recerca científica o històrica o finalitats estadístiques.", correct: false },
      { text: "És el dret a obtenir del responsable del tractament la limitació del tractament de les dades.", correct: true }
    ]
  },
  {
    question: "Segons el Títol II de la Llei orgànica 3/2008 de protecció de dades personals i garantia dels drets digitals, és un principi de protecció de dades:",
    number: 47,
    answers: [
      { text: "El consentiment dels/de les menors d’edat.", correct: false },
      { text: "La transparència i informació a la persona afectada.", correct: true },
      { text: "El dret a la limitació del tractament.", correct: false },
      { text: "El dret de rectificació.", correct: false }
    ]
  },
  {
    question: "En relació amb els tractaments de les dades relatives a infraccions i sancions administratives:",
    number: 48,
    answers: [
      { text: "Han de tenir sempre el consentiment de la persona interessada.", correct: false },
      { text: "Només són possibles quan els duguin a terme advocats/ades i procuradors/ores.", correct: false },
      { text: "Els tractaments s’han de limitar a les dades estrictament necessàries per a la finalitat que es persegueix.", correct: true },
      { text: "Els ha d’autoritzar en tot cas una norma amb rang de llei.", correct: false }
    ]
  },
  {
    question: "Segons el règim sancionador de la Llei orgànica 3/2008 de protecció de dades personals i garantia dels drets digitals, les infraccions molt greus prescriuen:",
    number: 49,
    answers: [
      { text: "Als 2 anys.", correct: false },
      { text: "Als 5 anys.", correct: false },
      { text: "Als 3 anys.", correct: true },
      { text: "A l'any.", correct: false }
    ]
  },
  {
    question: "Segons la Llei orgànica 3/2018 de protecció de dades personals i garantia dels drets digitals, quina de les següents NO és una categoria especial de dades?",
    number: 50,
    answers: [
      { text: "L’origen racial.", correct: false },
      { text: "L’orientació sexual.", correct: false },
      { text: "L'estat civil.", correct: true },
      { text: "La ideologia.", correct: false }
    ]
  },
  {
    question: "En relació als drets individuals previstos a l’art. 14 de l’Estatut bàsic de l’empleat públic, quina és l’afirmació CORRECTA?",
    number: 51,
    answers: [
      { text: "Els empleats/ades públics/públiques tenen dret a la inamobilitat en la condició de funcionari/ària de carrera.", correct: true },
      { text: "Els funcionaris/àries tenen dret a la mobilitat en la condició de funcionari/ària independentment de la seva naturalesa.", correct: false },
      { text: "Els empleats/ades públics/públiques tenen dret a la inamobilitat en la condició de funcionari/ària de carrera o personal laboral fix.", correct: false },
      { text: "Els empleats/ades públics/públiques tenen dret a la mobilitat en la condició de funcionari/ària de carrera.", correct: false }
    ]
  },
  {
    question: "Segons l'EBEP, els funcionaris/àries de carrera poden obtenir excedència voluntària per interès particular, quan hagin prestat serveis efectius:",
    number: 52,
    answers: [
      { text: "En la mateixa Administració pública per un període mínim de 2 anys immediatament anteriors.", correct: false },
      { text: "En la mateixa Administració pública per un període mínim de 5 anys immediatament anteriors.", correct: false },
      { text: "En qualsevol Administració pública per un període mínim de 2 anys, no essent necessari que siguin immediatament.", correct: false },
      { text: "En qualsevol Administració pública per un període mínim de 5 anys immediatament anteriors.", correct: true }
    ]
  },
  {
    question: "La imposició de sancions per faltes lleus, d'acord amb l'EBEP, es realitza mitjançant:",
    number: 53,
    answers: [
      { text: "Procediment sumari amb audiència a la persona interessada.", correct: true },
      { text: "Procediment sumari sense audiència a la persona interessada.", correct: false },
      { text: "Procediment judicial.", correct: false },
      { text: "No hi ha cap procediment establert.", correct: false }
    ]
  },
  {
    question: "Segons l'Estatut bàsic de l'empleat públic, la provisió de llocs de treball es realitza sota els principis de:",
    number: 54,
    answers: [
      { text: "Igualtat, oportunitat, capacitat i publicitat.", correct: false },
      { text: "Igualtat, mèrit, capacitat i lliure concurrència.", correct: false },
      { text: "Igualtat, mèrit, capacitat i publicitat.", correct: true },
      { text: "Igualtat, mèrit, objectivitat i imparcialitat.", correct: false }
    ]
  },
  {
    question: "D’acord amb l’Estatut bàsic de l’empleat públic, l’incompliment de les normes sobre incompatibilitats quan això doni lloc a una situació d’incompatibilitat:",
    number: 55,
    answers: [
      { text: "És una falta greu.", correct: false },
      { text: "És una falta molt greu.", correct: true },
      { text: "És una falta lleu.", correct: false },
      { text: "No està tipificat com a falta.", correct: false }
    ]
  },
  {
    question: "D’acord amb l’Estatut bàsic de l’empleat públic, han de ser objecte de l’oferta d’ocupació pública:",
    number: 56,
    answers: [
      { text: "Les necessitats de recursos humans, amb assignació pressupostària, que s’hagin de proveir mitjançant la incorporació de personal de nou ingrés.",  correct: true },
      { text: "Les necessitats de recursos humans, sense assignació pressupostària, que s’hagin de proveir mitjançant la incorporació de personal de nou ingrés.", correct: false },
      { text: "Les necessitats de recursos humans, amb o sense assignació pressupostària, que s’hagin de proveir mitjançant la incorporació de personal de nou ingrés.", correct: false },
      { text: "Les necessitats de recursos humans, amb o sense assignació pressupostària, que s’hagin de proveir mitjançant la incorporació només de personal funcionari de carrera de nou ingrés.", correct: false }
    ]
  },
  {
    question: "Les persones que NO tenen la nacionalitat espanyola:",
    number: 57,
    answers: [
      { text: "No poden accedir a les ocupacions públiques ni com a funcionàries ni com a personal laboral.", correct: false },
      { text: "Poden accedir a les administracions públiques com a personal laboral si tenen la residencia legal a Espanya.", correct: true },
      { text: "Poden accedir en tots els casos, com a personal funcionari, en igualtat de condicions que els ciutadans/anes espanyols/oles, a les ocupacions públiques.", correct: false },
      { text: "No poden accedir a les administracions públiques com a personal laboral en cap cas.", correct: false }
    ]
  },
  {
    question: "D’acord amb l’art 61 del text refós de l’Estatut bàsic de l’empleat públic, els sistemes selectius de funcionaris/àries de carrera són:",
    number: 58,
    answers: [
      { text: "Oposició, concurs oposició i, excepcionalment, concurs de mèrits.", correct: true },
      { text: "Només oposició i concurs oposició.", correct: false },
      { text: "Oposició, concurs oposició i lliure designació.", correct: false },
      { text: "Concurs de mèrits i lliure designació.", correct: false }
    ]
  },
  {
    question: "Una vegada superat el procés selectiu, si la persona NO acredita que compleix els requisits i les condicions que exigeix la convocatòria:",
    number: 59,
    answers: [
      { text: "Se la nomena funcionària per haver superat el procés selectiu.", correct: false },
      { text: "Hi ha un marge addicional de 15 dies per complir els requisits.", correct: false },
      { text: "No cal acreditar que es compleixen els requisits i condicions de la convocatòria.", correct: false },
      { text: "No pot ser nomenada com a funcionària.", correct: true }
    ]
  },
  {
    question: "D’acord amb l’art 59 del text refós de l’Estatut bàsic de l’empleat públic, en les ofertes d’ocupació pública s’ha de reservar una quota de les vacants per ser cobertes entre persones amb discapacitat NO inferior a:",
    number: 60,
    answers: [
      { text: "2%", correct: false },
      { text: "5%", correct: false },
      { text: "7%", correct: true },
      { text: "No s’ha de reservar quota.", correct: false }
    ]
  },
  {
    question: "Quina de les següents afirmacions NO és certa respecte de l’excedència voluntària per interès particular:",
    number: 61,
    answers: [
      { text: "Es declara d’ofici si un cop finalitzada la causa d’una situació diferent a la de servei actiu no es demana el reingrés en termini.", correct: true },
      { text: "La seva concessió queda subordinada a les necessitats del servei degudament motivades.", correct: false },
      { text: "No hi ha període mínim de prestació de serveis efectius per tal de poder demanar-la.", correct: false },
      { text: "No es pot declarar quan al funcionari/ària públic/a se li instrueixi expedient disciplinari.", correct: false }
    ]
  },
  {
    question: "Un funcionari/ària de carrera que es presenta a un concurs de provisió d’un lloc de treball a la seva administració i el guanya està fent:",
    number: 62,
    answers: [
      { text: "Promoció interna vertical.", correct: false },
      { text: "Carrera horitzontal.", correct: false },
      { text: "Promoció interna horitzontal.", correct: false },
      { text: "Carrera vertical.", correct: true }
    ]
  },
  {
    question: "La carrera vertical, consisteix en l’ascens en l’estructura de llocs de treball. Quin és el nivell màxim al qual poden arribar els funcionaris/àries de l’Administració local del grup A1?",
    number: 63,
    answers: [
      { text: "27", correct: false },
      { text: "24", correct: false },
      { text: "30", correct: true },
      { text: "18", correct: false }
    ]
  },
  {
    question: "Si un funcionari/ària de carrera adquireix la condició de funcionari/ària al servei d’una organització internacional, la seva situació administrativa a l’administració d’origen serà:",
    number: 64,
    answers: [
      { text: "Servei actiu.", correct: false },
      { text: "Serveis especials.", correct: true },
      { text: "Excedència.", correct: false },
      { text: "Servei en altres administracions públiques.", correct: false }
    ]
  },
  {
    question: "En el cicle de vida de la documentació, els documents que han perdut tot el seu valor administratiu però han anat adquirint valor testimonial o històric permanent se troben en la fase:",
    number: 65,
    answers: [
      { text: "Inactiva.", correct: true },
      { text: "General.", correct: false },
      { text: "Semiactiva.", correct: false },
      { text: "Activa.", correct: false }
    ]
  },
  {
    question: "La documentació que generen les dependències municipals, una vegada finalitzada la seva funció administrativa, és a dir, una vegada finalitzat l’expedient o raó que va donar lloc a la seva creació, té aquestes possibilitats:",
    number: 66,
    answers: [
      { text: "Tot tipus de documentació generada per les dependències municipals s'ha de conservar permanentment.", correct: false },
      { text: "La dependència municipal que genera la documentació decideix quina documentació de l'expedient és conservada i quina és eliminada.", correct: false },
      { text: "Pot ser conservada de forma permanent en l'arxiu corresponent o eliminada físicament en els terminis establers per la Comissió de Tria i Eliminació de la documentació municipal (CTE).", correct: true },
      { text: "Tot tipus de documentació generada per les dependències municipals es pot eliminar, després de 4 anys.", correct: false }
    ]
  },
  {
    question: "En presentar qualsevol document a un registre electrònic d’una administració pública:",
    number: 67,
    answers: [
      { text: "S'emit automàticament un rebut consistent en una còpia autenticada del document, incloent-hi únicament la data i hora de presentació.", correct: false },
      { text: "No s'emit cap rebut, ja que l'administració pública no està obligada a generar-lo, però és recomanable.", correct: false },
      { text: "S’emet automàticament un rebut consistent en una còpia autenticada del document de què es tracti, incloent-hi la data i hora de presentació i el número d’entrada de registre.", correct: true },
      { text: "La persona que presenta el document, ha de sol·licitar expressament el rebut.", correct: false }
    ]
  },
  {
    question: "L'Oficina d'Atenció Ciutadana de la plaça Sant Miquel ofereix la possibilitat de ser atès en sis idiomes. Quins són els sis idiomes?",
    number: 68,
    answers: [
      { text: "Català, castellà, anglès, francès, rus i àrab.", correct: false },
      { text: "Català, castellà, anglès, francès, àrab i urdú.", correct: true },
      { text: "Català, castellà, anglès, francès, alemany i àrab.", correct: false },
      { text: "Català, castellà, anglès, francès, rus i urdú.", correct: false }
    ]
  },
  {
    question: "En relació amb el sistema informàtic per a la gestió de comunicacions d'incidències, reclamacions, queixes, suggeriments, peticions de servei, consultes web i agraïments (IRIS) de la ciutadania. Quina resposta és CORRECTA?",
    number: 69,
    answers: [
      { text: "Les comunicacions tramitades pel sistema IRIS tindran la condició de sol·licitud o denúncia i quedaran registrades.", correct: false },
      { text: "Les comunicacions tramitades pel sistema IRIS tindran la condició de sol·licitud, denúncia o recurs administratiu i aturaran els terminis establerts per presentar-los.", correct: false },
      { text: "Les comunicacions tramitades pel sistema IRIS no tindran mai la condició de sol·licitud, denúncia, al·legació ni recurs administratiu ni aturaran els terminis establerts per presentar-los.", correct: true },
      { text: "Les comunicacions tramitades pel sistema IRIS tindran la condició de sol·licitud, denúncia, al·legació o recurs i quedaran registrades.", correct: false }
    ]
  },
  {
    question: "En relació amb el sistema informàtic per a la gestió de comunicacions d'incidències, reclamacions, queixes, suggeriments, peticions de servei, consultes web i agraïments (IRIS) de la ciutadania. Quina resposta NO és un principi general?",
    number: 70,
    answers: [
      { text: "Facilitar l'exercici del dret d'accés a la informació administrativa.", correct: true },
      { text: "Agilitzar la tramitació d'incidències reclamacions, queixes, suggeriments, peticions de servei i consultes web.", correct: false },
      { text: "Facilitar el dret de la ciutadania a rebre resposta de les seves comunicacions a l'Ajuntament.", correct: false },
      { text: "Facilitar la participació ciutadana.", correct: false }
    ]
  },
  {
    question: "Amb la voluntat de donar un tracte directe i personalitzat, l'Ajuntament de Barcelona, ofereix els següents canals d'atenció ciutadana:",
    number: 71,
    answers: [
      { text: "El telèfon 012 d'informació, el web bcn i el telèfon de civisme 900 226 226.", correct: false },
      { text: "El telèfon 010, el web bcn, les oficines d'atenció ciutadana de cada Districte i el telèfon 061 urgències.", correct: false },
      { text: "El telèfon 010 i el web bcn i el telèfon 012 d'informació.", correct: false },
      { text: "El telèfon 010, el web bcn i el telèfon del civisme 900 226 226, les oficines d'atenció ciutadana de cada Districte i el Quiosc (terminal d'autoservei electrònic).", correct: true }
    ]
  },
  {
    question: "El Districte de l’Eixample neix amb l’enderrocament de l’antiga muralla medieval a mitjans del segle XIX i amb una idea nova de planificació i urbanització. Qui va ser l’arquitecte d’aquesta transformació?",
    number: 72,
    answers: [
      { text: "Antoni Gaudí.", correct: false },
      { text: "Ildefons Cerdà.", correct: true },
      { text: "Lluís Domènech i Montaner.", correct: false },
      { text: "Enric Sagnier.", correct: false }
    ]
  },
  {
    question: "La Font Màgica de Montjuïc va ser l'obra mestra de l’enginyer Carles Buïgas, construïda amb motiu de:",
    number: 73,
    answers: [
      { text: "L'Exposició Universal de l’any 1929.", correct: true },
      { text: "El Congrés Eucarístic de 1952.", correct: false },
      { text: "La Primera Copa Barcelona d’Automobilisme al circuit de Montjuïc el 1933.", correct: false },
      { text: "L'Exposició Universal de l’any 1888.", correct: false }
    ]
  },
  {
    question: "En el segle XIII es crea una nova estructura d’autogovern de la ciutat de Barcelona formada per 128 jurats. Com s’anomena aquesta estructura municipal?",
    number: 74,
    answers: [
      { text: "Consolat de Mar.", correct: false },
      { text: "Consell de Cent.", correct: true },
      { text: "Corts Catalanes.", correct: false },
      { text: "Taula de Canvi.", correct: false }
    ]
  },
  {
    question: "El 22@ és un projecte econòmic, urbanístic i social que ha transformat un barri de Barcelona. En quin districte de la ciutat s’ha concentrat aquesta transformació?",
    number: 75,
    answers: [
      { text: "Ciutat Vella.", correct: false },
      { text: "Nou Barris.", correct: false },
      { text: "Sant Martí.", correct: true },
      { text: "Sants-Montjuïc.", correct: false }
    ]
  },
  {
    question: "Quin museu visitaries per trobar una màscara inca?",
    number: 76,
    answers: [
      { text: "Museu etnogràfic i de les cultures del món.", correct: true },
      { text: "Museu de la xocolata.", correct: false },
      { text: "Museu Frederic Marés.", correct: false },
      { text: "Palau de la Virreina.", correct: false }
    ]
  },
  {
    question: "Què és la Casa dels Entremesos?",
    number: 77,
    answers: [
      { text: "És un equipament cultural on es troba exposada pràcticament tota la imatgeria festiva de Ciutat Vella.", correct: true },
      { text: "És un museu ubicat al Districte de l'Eixample vinculat a la cultura popular de la ciutat de Barcelona.", correct: false },
      { text: "És una col·lecció privada d'andròmines del Districte de Sants.", correct: false },
      { text: "És una biblioteca de Sant Martí especialitzada en teatre popular.", correct: false }
    ]
  },
  {
    question: "Quina o quines són les patrones de la ciutat de Barcelona?",
    number: 78,
    answers: [
      { text: "La Mare de Déu de Montserrat.", correct: false },
      { text: "Santa Jordina.", correct: false },
      { text: "Santa Eulàlia i la mare de Déu de la Mercè.", correct: true },
      { text: "Cap de les anteriors és correcta.", correct: false }
    ]
  },
  {
    question: "Gairebé tots els museus municipals obren gratuïtament:",
    number: 79,
    answers: [
      { text: "El primer diumenge de cada mes.", correct: true },
      { text: "El tercer diumenge de cada mes.", correct: false },
      { text: "Tots els diumenges de cada mes.", correct: false },
      { text: "El segon diumenge de cada mes.", correct: false }
    ]
  },
  {
    question: "Segons la Constitució espanyola:",
    number: 80,
    answers: [
      { text: "Les sentències seran motivades sempre i pronunciades en audiència pública.", correct: true },
      { text: "El govern respon solidàriament de la seva gestió únicament davant el Senat.", correct: false },
      { text: "La potestat reglamentària es controla per part del superior jeràrquic de l'òrgan que ha dictat el reglament.", correct: false },
      { text: "Els Estatuts d'autonomia s'aproven mitjançant llei ordinària.", correct: false }
    ]
  },
  {
    question: "De qui depèn la Sindicatura de Comptes?",
    number: 81,
    answers: [
      { text: "De la conselleria d’Hisenda.", correct: false },
      { text: "Del Tribunal de Comptes.", correct: false },
      { text: "Orgànicament, del Parlament de Catalunya.", correct: true },
      { text: "Funcionalment, de la Conselleria d’Economia.", correct: false }
    ]
  },
  {
    question: "De conformitat amb l’article 42.3 i 194 de la Llei orgànica 5/1985, de 19 de juny, del règim electoral general, la durada del mandat dels membres dels ajuntaments és de:",
    number: 82,
    answers: [
      { text: "Sis anys.", correct: false },
      { text: "Cinc anys.", correct: false },
      { text: "Quatre anys.", correct: true },
      { text: "Tres anys.", correct: false }
    ]
  },
  {
    question: "De conformitat amb l’article 101 la Llei 40/2015, d’1 d’octubre, de règim jurídic del sector públic, els recursos econòmics dels organismes autònoms de l'Ajuntament de Barcelona NO podran venir de les següents fonts:",
    number: 83,
    answers: [
      { text: "Donacions o llegats d’entitats privades i particulars que hagin realitzat operacions financeres en paradisos fiscals considerades delictives.", correct: true },
      { text: "Els béns i valors que constitueixen el seu patrimoni.", correct: false },
      { text: "Les consignacions específiques que tinguessin assignades en els pressupostos generals de l’Estat.", correct: false },
      { text: "Els productes i rendes del seu patrimoni.", correct: false }
    ]
  },
  {
    question: "Tal com estableix la Llei 39/2015, de procediment administratiu comú de les administracions públiques, el procediment administratiu s'inicia:",
    number: 84,
    answers: [
      { text: "Amb el tràmit d'audiència prèvia a la persona interessada.", correct: false },
      { text: "D'ofici o a sol·licitud de la persona interessada.", correct: true },
      { text: "Sempre a petició de la persona interessada.", correct: false },
      { text: "Sempre d'ofici, per acord de l’òrgan competent.", correct: false }
    ]
  },
  {
    question: "D'acord amb la Llei general tributària, els tributs poden ser:",
    number: 85,
    answers: [
      { text: "Impostos directes, multes i taxes.", correct: false },
      { text: "Impostos, taxes i contribucions especials.", correct: true },
      { text: "Impostos indirectes, multes i taxes.", correct: false },
      { text: "Preus públics, impostos i taxes.", correct: false }
    ]
  },
  {
    question: "La Comissió Tècnica d’Igualtat fa amb caràcter ordinari:",
    number: 86,
    answers: [
      { text: "1 reunió mensual.", correct: true },
      { text: "1 reunió trimestral.", correct: false },
      { text: "1 reunió semestral.", correct: false },
      { text: "1 reunió anual.", correct: false }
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