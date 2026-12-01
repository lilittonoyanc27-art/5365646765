// Parte I: Preparación para el examen de Lengua Castellana y Literatura — 1.º de ESO
// Todos los contenidos en español con traducción al armenio al hacer clic.

export const PART1_META = {
  id: 'part1',
  shortTitle: { es: 'Parte I · Guía completa', hy: 'Մաս I · Ամբողջական ուղեցույց' },
  title: {
    es: 'Preparación para el examen de Lengua Castellana y Literatura — 1.º de ESO',
    hy: 'Իսպաներենի և գրականության քննության նախապատրաստում — 7-րդ դասարան'
  },
  intro: [
    {
      es: 'A continuación se presentan todos los temas del examen con explicaciones detalladas, ejemplos, preguntas de examen y respuestas. Es importante que el alumno no solo sepa elegir la respuesta correcta, sino también explicar en español por qué es correcta.',
      hy: 'Ստորև ներկայացված են լուսանկարում նշված բոլոր թեմաները՝ մանրամասն բացատրություններով, օրինակներով, քննական հարցերով և պատասխաններով։ Կարևոր է, որ աշակերտը կարողանա ոչ միայն ընտրել ճիշտ պատասխանը, այլև իսպաներենով բացատրել, թե ինչու է այն ճիշտ։'
    },
    {
      es: 'Se recogen los títulos de los temas y las explicaciones corresponden al nivel escolar habitual de 1.º de ESO. Al no disponerse de las páginas completas del libro de texto, las preguntas de examen son orientativas.',
      hy: 'Լուսանկարում նշված են թեմաների վերնագրերը, իսկ բացատրությունները ներկայացնում եմ 1.º de ESO-ի սովորական ուսումնական մակարդակին համապատասխան։ Դասագրքի ամբողջական էջերը ներկայացված չեն, ուստի քննության հարցերը օրինակելի են։'
    }
  ]
};

export const PART1_SECTIONS = [
  // TEMARIO
  {
    id: 'p1-temario',
    num: '00',
    title: { es: 'Temario del examen', hy: 'Քննության թեմաները' },
    blocks: [
      {
        type: 'grid',
        cols: 2,
        compact: true,
        items: [
          { title: { es: 'Funciones del lenguaje', hy: 'Լեզվի գործառույթները' } },
          { title: { es: 'Modalidades oracionales', hy: 'Նախադասությունների տեսակները' } },
          { title: { es: 'Elementos de la comunicación', hy: 'Հաղորդակցության տարրերը' } },
          { title: { es: 'Categorías gramaticales', hy: 'Խոսքի մասերը' } },
          { title: { es: 'Sustantivo', hy: 'Գոյական' } },
          { title: { es: 'Adjetivo', hy: 'Ածական' } },
          { title: { es: 'Verbo', hy: 'Բայ' } },
          { title: { es: 'Adverbio', hy: 'Մակբայ' } },
          { title: { es: 'Nexos', hy: 'Կապակցող բառեր' } },
          { title: { es: 'Pronombres', hy: 'Դերանուններ' } },
          { title: { es: 'Determinantes', hy: 'Որոշիչ բառեր' } },
          { title: { es: 'Análisis morfológico de verbos', hy: 'Բայերի ձևաբանական վերլուծություն' } },
          { title: { es: 'Perífrasis verbales', hy: 'Բայական կառույցներ' } },
          { title: { es: 'Tema 1. La comunicación y los textos', hy: 'Թեմա 1. Հաղորդակցությունը և տեքստերը' } },
          { title: { es: 'Tema 6. La lengua como sistema', hy: 'Թեմա 6. Լեզուն որպես համակարգ' } },
          { title: { es: 'Tema 7. Palabras y significados', hy: 'Թեմա 7. Բառերը և դրանց իմաստները' } },
          { title: { es: 'Tema 10. Introducción a la literatura', hy: 'Թեմա 10. Գրականության ներածություն' } }
        ]
      }
    ]
  },

  // 1. FUNCIONES DEL LENGUAJE
  {
    id: 'p1-s1',
    num: '01',
    title: { es: '1. Funciones del lenguaje', hy: '1. Լեզվի գործառույթները' },
    blocks: [
      {
        type: 'h3',
        es: '¿Qué son las funciones del lenguaje?',
        hy: 'Ի՞նչ են լեզվի գործառույթները։'
      },
      {
        type: 'p',
        es: 'Las funciones del lenguaje son las diferentes finalidades con las que utilizamos la lengua para comunicarnos.',
        hy: 'Լեզվի գործառույթները այն տարբեր նպատակներն են, որոնց համար մենք օգտագործում ենք լեզուն հաղորդակցվելիս։'
      },
      {
        type: 'p',
        es: 'Existen seis funciones principales del lenguaje.',
        hy: 'Գոյություն ունի լեզվի վեց հիմնական գործառույթ։'
      },
      {
        type: 'h3',
        es: '1. Función referencial o representativa',
        hy: '1. Տեղեկատվական գործառույթ'
      },
      {
        type: 'p',
        es: 'Se utiliza para transmitir información objetiva sobre la realidad.',
        hy: 'Օգտագործվում է իրականության մասին օբյեկտիվ տեղեկություն հաղորդելու համար։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Madrid es la capital de España.', hy: 'Մադրիդը Իսպանիայի մայրաքաղաքն է։' },
          {
            es: 'El agua hierve a 100 grados Celsius a presión atmosférica normal.',
            hy: 'Ջուրը սովորական մթնոլորտային ճնշման պայմաններում եռում է 100 աստիճանում։'
          },
          { es: 'El partido empieza a las cinco.', hy: 'Խաղը սկսվում է ժամը հինգին։' }
        ]
      },
      {
        type: 'h3',
        es: '2. Función expresiva o emotiva',
        hy: '2. Զգացմունքային գործառույթ'
      },
      {
        type: 'p',
        es: 'Se utiliza para expresar sentimientos, emociones, deseos y opiniones del emisor.',
        hy: 'Օգտագործվում է խոսողի զգացմունքները, ցանկությունները և կարծիքն արտահայտելու համար։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: '¡Estoy muy contento!', hy: 'Ես շատ ուրախ եմ։' },
          { es: '¡Qué miedo tengo!', hy: 'Որքա՜ն վախեցած եմ։' },
          { es: 'Me encanta este libro.', hy: 'Ես շատ եմ սիրում այս գիրքը։' }
        ]
      },
      {
        type: 'h3',
        es: '3. Función apelativa o conativa',
        hy: '3. Ներգործող գործառույթ'
      },
      {
        type: 'p',
        es: 'Se utiliza para influir en el receptor, pedirle algo, darle una orden o provocar una respuesta.',
        hy: 'Օգտագործվում է զրուցակցի վրա ազդելու, ինչ-որ բան խնդրելու, հրահանգ տալու կամ պատասխան ստանալու համար։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Cierra la puerta, por favor.', hy: 'Փակի՛ր դուռը, խնդրում եմ։' },
          { es: '¿Puedes ayudarme?', hy: 'Կարո՞ղ ես ինձ օգնել։' },
          { es: 'Escucha atentamente.', hy: 'Ուշադի՛ր լսիր։' }
        ]
      },
      {
        type: 'h3',
        es: '4. Función fática o de contacto',
        hy: '4. Կապ հաստատող գործառույթ'
      },
      {
        type: 'p',
        es: 'Se utiliza para iniciar, mantener, comprobar o finalizar la comunicación.',
        hy: 'Օգտագործվում է հաղորդակցությունը սկսելու, պահպանելու, ստուգելու կամ ավարտելու համար։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' },
          { es: 'Hola, ¿qué tal?', hy: 'Բարև, ինչպե՞ս ես։' },
          { es: '¿Sigues ahí?', hy: 'Դեռ այստե՞ղ ես։' },
          { es: 'Hasta mañana.', hy: 'Մինչև վաղը։' }
        ]
      },
      {
        type: 'h3',
        es: '5. Función metalingüística',
        hy: '5. Մետալեզվական գործառույթ'
      },
      {
        type: 'p',
        es: 'Se utiliza cuando hablamos de la propia lengua, sus palabras o sus reglas gramaticales.',
        hy: 'Օգտագործվում է, երբ խոսում ենք հենց լեզվի, բառերի կամ քերականական կանոնների մասին։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: '«Casa» es un sustantivo.', hy: '«Casa»-ն գոյական է։' },
          {
            es: 'Los verbos expresan acciones, procesos o estados.',
            hy: 'Բայերն արտահայտում են գործողություններ, ընթացքներ կամ վիճակներ։'
          },
          {
            es: '«Hermoso» es sinónimo de «bonito».',
            hy: '«Hermoso»-ն «bonito» բառի հոմանիշն է։'
          }
        ]
      },
      {
        type: 'h3',
        es: '6. Función poética o estética',
        hy: '6. Գեղարվեստական գործառույթ'
      },
      {
        type: 'p',
        es: 'Se centra en la forma del mensaje y utiliza el lenguaje de manera creativa para producir un efecto estético.',
        hy: 'Կենտրոնանում է հաղորդագրության ձևի վրա և լեզուն օգտագործում է ստեղծագործաբար՝ գեղարվեստական ազդեցություն ստեղծելու համար։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Tus ojos son dos estrellas.', hy: 'Քո աչքերը երկու աստղ են։' },
          { es: 'El viento canta entre los árboles.', hy: 'Քամին երգում է ծառերի միջև։' },
          { es: 'La luna sonríe en el cielo.', hy: 'Լուսինը ժպտում է երկնքում։' }
        ]
      },
      {
        type: 'h3',
        es: 'Tabla para memorizar',
        hy: 'Աղյուսակ հիշելու համար'
      },
      {
        type: 'table',
        headers: [
          { es: 'Función', hy: 'Գործառույթ' },
          { es: '¿En qué se centra?', hy: 'Ինչի՞ վրա է կենտրոնանում' },
          { es: 'Finalidad', hy: 'Նպատակը' }
        ],
        rows: [
          [
            { es: 'Referencial', hy: 'Տեղեկատվական' },
            { es: 'Contexto', hy: 'Համատեքստ' },
            { es: 'Informar objetivamente', hy: 'Տեղեկացնել' }
          ],
          [
            { es: 'Expresiva', hy: 'Զգացմունքային' },
            { es: 'Emisor', hy: 'Ուղարկող' },
            { es: 'Expresar sentimientos', hy: 'Զգացմունք արտահայտել' }
          ],
          [
            { es: 'Apelativa', hy: 'Ներգործող' },
            { es: 'Receptor', hy: 'Ստացող' },
            { es: 'Influir en el interlocutor', hy: 'Ազդել զրուցակցի վրա' }
          ],
          [
            { es: 'Fática', hy: 'Կապ հաստատող' },
            { es: 'Canal', hy: 'Կապուղի' },
            { es: 'Establecer o mantener el contacto', hy: 'Կապ հաստատել' }
          ],
          [
            { es: 'Metalingüística', hy: 'Մետալեզվական' },
            { es: 'Código', hy: 'Կոդ (լեզու)' },
            { es: 'Explicar la propia lengua', hy: 'Բացատրել լեզուն' }
          ],
          [
            { es: 'Poética', hy: 'Գեղարվեստական' },
            { es: 'Mensaje', hy: 'Հաղորդագրություն' },
            { es: 'Crear un efecto estético', hy: 'Գեղարվեստական ազդեցություն ստեղծել' }
          ]
        ]
      },
      {
        type: 'h3',
        es: 'Preguntas de examen',
        hy: 'Քննական հարցեր'
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: {
              es: '1. ¿Qué función del lenguaje predomina en «¡Estoy muy feliz!»?',
              hy: '1. Լեզվի ո՞ր գործառույթն է գերակշռում «¡Estoy muy feliz!» նախադասության մեջ։'
            },
            a: {
              es: 'Función expresiva o emotiva, porque el emisor manifiesta su estado de ánimo y sus sentimientos de alegría.',
              hy: 'Զգացմունքային գործառույթ, քանի որ խոսողն արտահայտում է իր հոգեվիճակն ու ուրախության զգացումը։'
            }
          },
          {
            q: {
              es: '2. ¿Qué función aparece en «Abre el libro»?',
              hy: '2. Ի՞նչ գործառույթ է ներկայացված «Abre el libro» նախադասության մեջ։'
            },
            a: {
              es: 'Función apelativa o conativa, porque el emisor da una orden para que el receptor realice una acción.',
              hy: 'Ներգործող գործառույթ, քանի որ խոսողը հրահանգ է տալիս՝ զրուցակցին գործողություն կատարել տալու համար։'
            }
          },
          {
            q: {
              es: '3. ¿Qué función tiene «La palabra árbol es un sustantivo»?',
              hy: '3. Ի՞նչ գործառույթ ունի «La palabra árbol es un sustantivo» նախադասությունը։'
            },
            a: {
              es: 'Función metalingüística, porque se utiliza la lengua para hablar sobre una palabra y su categoría gramatical.',
              hy: 'Մետալեզվական գործառույթ, քանի որ լեզուն օգտագործվում է բառի և դրա խոսքի մասի մասին խոսելու համար։'
            }
          },
          {
            q: {
              es: '4. ¿Qué función predomina en «¿Me oyes bien?»?',
              hy: '4. Ո՞ր գործառույթն է գերակշռում «¿Me oyes bien?» հարցի մեջ։'
            },
            a: {
              es: 'Función fática o de contacto, porque el emisor comprueba si el canal de comunicación funciona correctamente.',
              hy: 'Կապ հաստատող գործառույթ, քանի որ խոսողը ստուգում է՝ արդյոք հաղորդակցության կապուղին ճիշտ է գործում։'
            }
          },
          {
            q: {
              es: '5. ¿Qué función tiene «El sol sale por el este»?',
              hy: '5. Ի՞նչ գործառույթ ունի «El sol sale por el este» նախադասությունը։'
            },
            a: {
              es: 'Función referencial o representativa, porque transmite un dato objetivo y comprobable sobre la realidad.',
              hy: 'Տեղեկատվական գործառույթ, քանի որ փոխանցում է իրականության մասին օբյեկտիվ և ստուգելի փաստ։'
            }
          },
          {
            q: {
              es: '6. ¿Qué función aparece en «Tus manos son de seda»?',
              hy: '6. Ի՞նչ գործառույթ է ներկայացված «Tus manos son de seda» արտահայտության մեջ։'
            },
            a: {
              es: 'Función poética o estética, porque emplea una metáfora para embellecer el mensaje y producir un efecto artístico.',
              hy: 'Գեղարվեստական գործառույթ, քանի որ օգտագործում է փոխաբերություն՝ խոսքը գեղեցկացնելու և գեղարվեստական ազդեցություն ստեղծելու համար։'
            }
          }
        ]
      }
    ]
  },

  // 2. MODALIDADES ORACIONALES
  {
    id: 'p1-s2',
    num: '02',
    title: { es: '2. Modalidades oracionales', hy: '2. Նախադասությունների տեսակները' },
    blocks: [
      {
        type: 'p',
        es: 'Las modalidades oracionales expresan la actitud o la intención del hablante ante lo que dice.',
        hy: 'Նախադասությունների տեսակներն արտահայտում են խոսողի վերաբերմունքը կամ նպատակը իր ասածի նկատմամբ։'
      },
      { type: 'h3', es: '2.1. Enunciativas', hy: '2.1. Պատմողական' },
      {
        type: 'p',
        es: 'Transmiten información. Pueden ser afirmativas o negativas.',
        hy: 'Հաղորդում են տեղեկություն։ Կարող են լինել հաստատական կամ ժխտական։'
      },
      {
        type: 'list',
        items: [
          { es: 'Pablo estudia español.', hy: 'Պաբլոն իսպաներեն է սովորում։' },
          { es: 'Pablo no estudia francés.', hy: 'Պաբլոն ֆրանսերեն չի սովորում։' }
        ]
      },
      { type: 'h3', es: '2.2. Interrogativas', hy: '2.2. Հարցական' },
      {
        type: 'p',
        es: 'Se utilizan para formular preguntas.',
        hy: 'Օգտագործվում են հարցեր տալու համար։'
      },
      {
        type: 'list',
        items: [
          { es: 'Directas: ¿Dónde vives?', hy: 'Ուղղակի՝ Որտե՞ղ ես ապրում։' },
          { es: 'Indirectas: No sé dónde vives.', hy: 'Անուղղակի՝ Չգիտեմ, թե որտեղ ես ապրում։' }
        ]
      },
      {
        type: 'p',
        es: 'Las interrogativas también pueden ser totales o parciales.',
        hy: 'Հարցական նախադասությունները կարող են լինել նաև ընդհանուր (totales) կամ մասնակի (parciales)։'
      },
      {
        type: 'list',
        items: [
          { es: 'Total: ¿Tienes hermanos?', hy: 'Ընդհանուր՝ Եղբայրներ ունե՞ս։' },
          { es: 'Parcial: ¿Cuántos hermanos tienes?', hy: 'Մասնակի՝ Քանի՞ եղբայր ունես։' }
        ]
      },
      { type: 'h3', es: '2.3. Exclamativas', hy: '2.3. Բացականչական' },
      {
        type: 'p',
        es: 'Expresan emociones intensas, sorpresa, alegría o admiración.',
        hy: 'Արտահայտում են ուժեղ զգացմունքներ, զարմանք, ուրախություն կամ հիացմունք։'
      },
      {
        type: 'list',
        items: [
          { es: '¡Qué bonito es este lugar!', hy: 'Ի՜նչ գեղեցիկ է այս վայրը։' },
          { es: '¡Qué alegría!', hy: 'Ի՜նչ ուրախություն։' }
        ]
      },
      { type: 'h3', es: '2.4. Exhortativas o imperativas', hy: '2.4. Հրամայական' },
      {
        type: 'p',
        es: 'Expresan órdenes, instrucciones, consejos, peticiones o prohibiciones.',
        hy: 'Արտահայտում են հրամաններ, հրահանգներ, խորհուրդներ, խնդրանքներ կամ արգելքներ։'
      },
      {
        type: 'list',
        items: [
          { es: 'Haz los deberes.', hy: 'Կատարի՛ր տնային աշխատանքները։' },
          { es: 'No corras.', hy: 'Մի՛ վազիր։' },
          { es: 'Ven aquí.', hy: 'Արի՛ այստեղ։' }
        ]
      },
      { type: 'h3', es: '2.5. Desiderativas', hy: '2.5. Ցանկություն արտահայտող' },
      {
        type: 'p',
        es: 'Expresan un deseo.',
        hy: 'Արտահայտում են ցանկություն կամ մաղթանք։'
      },
      {
        type: 'list',
        items: [
          { es: 'Ojalá apruebe el examen.', hy: 'Երանի քննությունը հանձնեմ։' },
          { es: 'Que tengas un buen día.', hy: 'Բարի օր քեզ։' }
        ]
      },
      { type: 'h3', es: '2.6. Dubitativas', hy: '2.6. Կասկած արտահայտող' },
      {
        type: 'p',
        es: 'Expresan duda, posibilidad o incertidumbre.',
        hy: 'Արտահայտում են կասկած, հավանականություն կամ անորոշություն։'
      },
      {
        type: 'list',
        items: [
          { es: 'Quizás venga mañana.', hy: 'Գուցե նա վաղը գա։' },
          { es: 'Tal vez esté en casa.', hy: 'Հնարավոր է՝ նա տանն է։' },
          { es: 'Probablemente llueva.', hy: 'Հավանաբար անձրև գա։' }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabras o señales', hy: 'Բառեր կամ նշաններ' },
          { es: 'Modalidad', hy: 'Նախադասության տեսակը' }
        ],
        rows: [
          [
            { es: 'Información, afirmación, negación', hy: 'Տեղեկություն, հաստատում, ժխտում' },
            { es: 'Enunciativa', hy: 'Պատմողական' }
          ],
          [
            { es: '¿...?', hy: 'Հարցական նշաններ (¿...?)' },
            { es: 'Interrogativa directa', hy: 'Ուղղակի հարցական' }
          ],
          [
            { es: '¡...!', hy: 'Բացականչական նշաններ (¡...!)' },
            { es: 'Habitualmente exclamativa', hy: 'Սովորաբար բացականչական' }
          ],
          [
            { es: 'Orden, consejo, prohibición', hy: 'Հրաման, խորհուրդ, արգելք' },
            { es: 'Exhortativa', hy: 'Հրամայական' }
          ],
          [
            { es: 'Ojalá, que tengas...', hy: 'Երանի, թող ունենաս...' },
            { es: 'Desiderativa', hy: 'Ցանկություն արտահայտող' }
          ],
          [
            { es: 'Quizás, tal vez, probablemente', hy: 'Գուցե, հնարավոր է, հավանաբար' },
            { es: 'Dubitativa', hy: 'Կասկած արտահայտող' }
          ]
        ]
      },
      {
        type: 'note',
        label: { es: 'Importante', hy: 'Կարևոր է' },
        es: 'Hay que prestar atención al significado de la oración, no solo a los signos de puntuación. Por ejemplo, «¡Sal de aquí!» es una oración exhortativa, a pesar de llevar signos de exclamación.',
        hy: 'Պետք է ուշադրություն դարձնել նախադասության իմաստին, ոչ միայն կետադրական նշաններին։ Օրինակ՝ «¡Sal de aquí!» հրամայական նախադասություն է, չնայած բացականչական նշաններին։'
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [
            { es: 'Ojalá ganemos el partido.', hy: 'Երանի հաղթենք խաղը։' },
            { es: 'Desiderativa', hy: 'Ցանկություն արտահայտող' }
          ],
          [
            { es: '¿Cuándo empieza la clase?', hy: 'Ե՞րբ է սկսվում դասը։' },
            { es: 'Interrogativa', hy: 'Հարցական' }
          ],
          [
            { es: 'No tengo dinero.', hy: 'Ես գումար չունեմ։' },
            { es: 'Enunciativa negativa', hy: 'Ժխտական պատմողական' }
          ],
          [
            { es: 'Quizás llegue tarde.', hy: 'Գուցե ուշանա։' },
            { es: 'Dubitativa', hy: 'Կասկած արտահայտող' }
          ],
          [
            { es: '¡Qué precioso!', hy: 'Ի՜նչ չքնաղ է։' },
            { es: 'Exclamativa', hy: 'Բացականչական' }
          ],
          [
            { es: 'No hables durante el examen.', hy: 'Մի՛ խոսիր քննության ընթացքում։' },
            { es: 'Exhortativa', hy: 'Հրամայական' }
          ],
          [
            { es: 'Mañana tenemos clase.', hy: 'Վաղը դաս ունենք։' },
            { es: 'Enunciativa afirmativa', hy: 'Հաստատական պատմողական' }
          ]
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta de examen: ¿Por qué «Ojalá ganemos el partido» es una oración desiderativa?',
              hy: 'Քննական հարց՝ Ինչո՞ւ է «Ojalá ganemos el partido» նախադասությունը ցանկություն արտահայտող։'
            },
            a: {
              es: 'Porque el hablante expresa el deseo de ganar el partido.',
              hy: 'Քանի որ խոսողն արտահայտում է խաղում հաղթելու ցանկություն։'
            }
          }
        ]
      }
    ]
  },

  // 3. ELEMENTOS DE LA COMUNICACIÓN
  {
    id: 'p1-s3',
    num: '03',
    title: { es: '3. Elementos de la comunicación', hy: '3. Հաղորդակցության տարրերը' },
    blocks: [
      {
        type: 'p',
        es: 'La comunicación es el proceso mediante el cual una persona transmite información a otra.',
        hy: 'Հաղորդակցությունը գործընթաց է, որի միջոցով մի մարդ տեղեկություն է փոխանցում մեկ այլ մարդու։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Definición en español', hy: 'Սահմանում և բացատրություն' }
        ],
        rows: [
          [
            { es: 'Emisor', hy: 'Ուղարկող' },
            { es: 'Persona que transmite el mensaje.', hy: 'Հաղորդագրությունն ուղարկող անձը։' }
          ],
          [
            { es: 'Receptor', hy: 'Ստացող' },
            { es: 'Persona que recibe el mensaje.', hy: 'Հաղորդագրությունը ստացող անձը։' }
          ],
          [
            { es: 'Mensaje', hy: 'Հաղորդագրություն' },
            { es: 'Información que se transmite.', hy: 'Փոխանցվող տեղեկությունը։' }
          ],
          [
            { es: 'Código', hy: 'Կոդ' },
            {
              es: 'Sistema de signos utilizado (por ejemplo, el español).',
              hy: 'Նշանների համակարգը, օրինակ՝ իսպաներենը։'
            }
          ],
          [
            { es: 'Canal', hy: 'Կապուղի' },
            {
              es: 'Medio por el que se transmite el mensaje.',
              hy: 'Միջոցը, որով փոխանցվում է հաղորդագրությունը։'
            }
          ],
          [
            { es: 'Contexto', hy: 'Համատեքստ' },
            {
              es: 'Circunstancias en las que ocurre la comunicación.',
              hy: 'Իրավիճակը, որում տեղի է ունենում հաղորդակցությունը։'
            }
          ]
        ]
      },
      {
        type: 'p',
        es: 'También pueden estudiarse el referente (aquello a lo que se refiere el mensaje) y el ruido (interferencia que dificulta la comunicación).',
        hy: 'Լրացուցիչ տարրեր են հաղորդագրության առարկան (referente) և հաղորդակցությանը խանգարող աղմուկը (ruido)։'
      },
      { type: 'h3', es: 'Ejemplo completo', hy: 'Ամբողջական օրինակ' },
      {
        type: 'p',
        es: 'La profesora dice a sus alumnos en el aula: «Mañana tenemos un examen».',
        hy: 'Ուսուցչուհին դասարանում ասում է աշակերտներին. «Վաղը քննություն ունենք»։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Emisor', hy: 'Ուղարկող' }, { es: 'La profesora', hy: 'Ուսուցչուհին' }],
          [{ es: 'Receptor', hy: 'Ստացող' }, { es: 'Los alumnos', hy: 'Աշակերտները' }],
          [
            { es: 'Mensaje', hy: 'Հաղորդագրություն' },
            { es: 'Mañana tenemos un examen.', hy: 'Վաղը քննություն ունենք։' }
          ],
          [{ es: 'Código', hy: 'Կոդ' }, { es: 'La lengua española', hy: 'Իսպաներեն' }],
          [
            { es: 'Canal', hy: 'Կապուղի' },
            { es: 'El aire, mediante la voz', hy: 'Օդը՝ ձայնի միջոցով' }
          ],
          [
            { es: 'Contexto', hy: 'Համատեքստ' },
            { es: 'El aula, durante la clase', hy: 'Դասարանը՝ դասի ընթացքում' }
          ]
        ]
      },
      { type: 'h3', es: 'Pregunta de examen', hy: 'Քննական հարց' },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Carlos envía un mensaje de WhatsApp a Marta: «Llegaré a las seis». Identifica los elementos de la comunicación.',
              hy: 'Կառլոսը WhatsApp-ով Մարտային հաղորդագրություն է ուղարկում. «Կժամանեմ ժամը վեցին»։ Որոշի՛ր հաղորդակցության տարրերը։'
            },
            aList: [
              { es: 'Emisor: Carlos.', hy: 'Ուղարկող՝ Կառլոսը։' },
              { es: 'Receptor: Marta.', hy: 'Ստացող՝ Մարտան։' },
              { es: 'Mensaje: Llegaré a las seis.', hy: 'Հաղորդագրություն՝ Կժամանեմ ժամը վեցին։' },
              { es: 'Código: La lengua española.', hy: 'Կոդ՝ Իսպաներենը։' },
              { es: 'Canal: El medio digital (WhatsApp).', hy: 'Կապուղի՝ Թվային կապուղին (WhatsApp)։' },
              {
                es: 'Contexto: Una conversación por mensajería.',
                hy: 'Համատեքստ՝ Հաղորդագրությունների միջոցով զրույցը։'
              }
            ]
          }
        ]
      }
    ]
  },

  // 4. CATEGORÍAS GRAMATICALES
  {
    id: 'p1-s4',
    num: '04',
    title: { es: '4. Categorías gramaticales', hy: '4. Խոսքի մասերը' },
    blocks: [
      {
        type: 'p',
        es: 'Las categorías gramaticales son los grupos en los que se clasifican las palabras según sus características y funciones.',
        hy: 'Խոսքի մասերը բառերի խմբերն են, որոնք դասակարգվում են ըստ իրենց հատկանիշների և գործառույթների։'
      },
      { type: 'h3', es: 'Palabras variables e invariables', hy: 'Փոփոխվող և անփոփոխ բառեր' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Palabras variables', hy: 'Փոփոխվող բառեր' },
            list: [
              { es: 'Sustantivos', hy: 'Գոյականներ' },
              { es: 'Adjetivos', hy: 'Ածականներ' },
              { es: 'Verbos', hy: 'Բայեր' },
              { es: 'Determinantes', hy: 'Որոշիչ բառեր' },
              { es: 'Pronombres', hy: 'Դերանուններ' }
            ]
          },
          {
            title: { es: 'Palabras invariables', hy: 'Անփոփոխ բառեր' },
            list: [
              { es: 'Adverbios', hy: 'Մակբայներ' },
              { es: 'Preposiciones', hy: 'Նախդիրներ' },
              { es: 'Conjunciones', hy: 'Շաղկապներ' },
              { es: 'Interjecciones', hy: 'Ձայնարկություններ' }
            ]
          }
        ]
      },
      {
        type: 'note',
        label: { es: 'Aclaración', hy: 'Պարզաբանում' },
        es: 'Las categorías variables tienen formas que pueden cambiar según el género, el número, la persona o el tiempo. Sin embargo, no todas las palabras de estos grupos admiten todos estos cambios.',
        hy: 'Փոփոխվող խոսքի մասերն ունեն ձևեր, որոնք կարող են փոխվել ըստ սեռի, թվի, դեմքի կամ ժամանակի։ Սակայն այդ խմբերի ոչ բոլոր բառերն են ունենում բոլոր փոփոխությունները։'
      },

      // 4.1 Sustantivo
      { type: 'h3', es: '4.1. El sustantivo', hy: '4.1. Գոյական' },
      {
        type: 'p',
        es: 'El sustantivo es la palabra que designa personas, animales, objetos, lugares, sentimientos, ideas o realidades.',
        hy: 'Գոյականը ցույց է տալիս անձ, կենդանի, առարկա, վայր, զգացմունք կամ գաղափար։'
      },
      { type: 'h4', es: 'Tipos de sustantivos', hy: 'Գոյականների տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Común', hy: 'Հասարակ' }, { es: 'niño, ciudad, perro', hy: 'տղա, քաղաք, շուն' }],
          [{ es: 'Propio', hy: 'Հատուկ' }, { es: 'Madrid, Carlos, España', hy: 'Մադրիդ, Կառլոս, Իսպանիա' }],
          [{ es: 'Concreto', hy: 'Կոնկրետ' }, { es: 'mesa, pelota, árbol', hy: 'սեղան, գնդակ, ծառ' }],
          [{ es: 'Abstracto', hy: 'Վերացական' }, { es: 'amor, miedo, felicidad', hy: 'սեր, վախ, երջանկություն' }],
          [{ es: 'Individual', hy: 'Անհատական' }, { es: 'jugador, oveja', hy: 'խաղացող, ոչխար' }],
          [{ es: 'Colectivo', hy: 'Հավաքական' }, { es: 'equipo, rebaño', hy: 'թիմ, հոտ' }],
          [{ es: 'Contable', hy: 'Հաշվելի' }, { es: 'libro, manzana', hy: 'գիրք, խնձոր' }],
          [{ es: 'Incontable', hy: 'Անհաշվելի' }, { es: 'agua, azúcar, arena', hy: 'ջուր, շաքար, ավազ' }]
        ]
      },
      {
        type: 'p',
        es: 'Sustantivo común: designa seres u objetos de una misma clase.',
        hy: 'Հասարակ գոյականը անվանում է նույն տեսակի անձանց կամ առարկաներին։'
      },
      {
        type: 'p',
        es: 'Sustantivo propio: identifica a un ser o lugar determinado y se escribe con mayúscula inicial.',
        hy: 'Հատուկ գոյականը անվանում է որոշակի անձ կամ վայր և գրվում է մեծատառով։'
      },
      {
        type: 'p',
        es: 'Sustantivo colectivo: en singular designa un conjunto de seres.',
        hy: 'Հավաքական գոյականը եզակի թվով ցույց է տալիս անձանց կամ առարկաների խումբ։'
      },
      {
        type: 'list',
        items: [
          { es: 'Árbol → bosque', hy: 'Ծառ → անտառ' },
          { es: 'Abeja → enjambre', hy: 'Մեղու → մեղուների պարս' },
          { es: 'Jugador → equipo', hy: 'Խաղացող → թիմ' }
        ]
      },
      { type: 'h4', es: 'Género y número', hy: 'Սեռ և թիվ' },
      {
        type: 'table',
        headers: [
          { es: 'Género / número', hy: 'Սեռ / թիվ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Masculino singular', hy: 'Արական եզակի' }, { es: 'El niño', hy: 'Տղան' }],
          [{ es: 'Masculino plural', hy: 'Արական հոգնակի' }, { es: 'Los niños', hy: 'Տղաները' }],
          [{ es: 'Femenino singular', hy: 'Իգական եզակի' }, { es: 'La niña', hy: 'Աղջիկը' }],
          [{ es: 'Femenino plural', hy: 'Իգական հոգնակի' }, { es: 'Las niñas', hy: 'Աղջիկները' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Atención al género', hy: 'Ուշադրություն սեռին' },
        es: 'El género de algunos sustantivos no coincide con su última letra:',
        hy: 'Որոշ գոյականների սեռը չի համապատասխանում վերջին տառին։'
      },
      {
        type: 'list',
        items: [
          { es: 'El problema — género masculino', hy: 'El problema — արական սեռ' },
          { es: 'La mano — género femenino', hy: 'La mano — իգական սեռ' },
          { es: 'El día — género masculino', hy: 'El día — արական սեռ' },
          { es: 'La foto — género femenino', hy: 'La foto — իգական սեռ' }
        ]
      },
      { type: 'h4', es: 'Análisis morfológico del sustantivo', hy: 'Գոյականի ձևաբանական վերլուծություն' },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Análisis', hy: 'Վերլուծություն' }
        ],
        rows: [
          [
            { es: 'Perros', hy: 'Շներ' },
            {
              es: 'Común, concreto, individual, contable, masculino, plural.',
              hy: 'Հասարակ, կոնկրետ, անհատական, հաշվելի, արական սեռ, հոգնակի թիվ։'
            }
          ],
          [
            { es: 'Felicidad', hy: 'Երջանկություն' },
            {
              es: 'Común, abstracto, femenino, singular.',
              hy: 'Հասարակ, վերացական, իգական սեռ, եզակի թիվ։'
            }
          ],
          [
            { es: 'Bosque', hy: 'Անտառ' },
            {
              es: 'Común, concreto, colectivo, contable, masculino, singular.',
              hy: 'Հասարակ, կոնկրետ, հավաքական, հաշվելի, արական սեռ, եզակի թիվ։'
            }
          ],
          [
            { es: 'Marta', hy: 'Մարտա' },
            { es: 'Propio, femenino, singular.', hy: 'Հատուկ, իգական սեռ, եզակի թիվ։' }
          ]
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta de examen: Analiza morfológicamente la palabra «jugadores».',
              hy: 'Քննական հարց՝ Կատարի՛ր «jugadores» բառի ձևաբանական վերլուծությունը։'
            },
            a: {
              es: 'Sustantivo común, concreto, individual, contable, masculino y plural.',
              hy: 'Հասարակ, կոնկրետ, անհատական, հաշվելի գոյական, արական սեռ, հոգնակի թիվ։'
            }
          }
        ]
      },

      // 4.2 Adjetivo
      { type: 'h3', es: '4.2. El adjetivo', hy: '4.2. Ածական' },
      {
        type: 'p',
        es: 'El adjetivo es una palabra que expresa una cualidad, característica o propiedad del sustantivo.',
        hy: 'Ածականը ցույց է տալիս գոյականի հատկանիշը, որակը կամ հատկությունը։'
      },
      {
        type: 'list',
        items: [
          { es: 'Un niño inteligente.', hy: 'Խելացի տղա։' },
          { es: 'Una casa grande.', hy: 'Մեծ տուն։' },
          { es: 'Un coche rojo.', hy: 'Կարմիր մեքենա։' }
        ]
      },
      {
        type: 'p',
        es: 'El adjetivo concuerda con el sustantivo en género y número.',
        hy: 'Ածականը համաձայնում է գոյականի հետ սեռով և թվով։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Singular', hy: 'Եզակի' },
          { es: 'Plural', hy: 'Հոգնակի' }
        ],
        rows: [
          [{ es: 'Niño alto', hy: 'Բարձրահասակ տղա' }, { es: 'Niños altos', hy: 'Բարձրահասակ տղաներ' }],
          [{ es: 'Niña alta', hy: 'Բարձրահասակ աղջիկ' }, { es: 'Niñas altas', hy: 'Բարձրահասակ աղջիկներ' }],
          [{ es: 'Chico inteligente', hy: 'Խելացի տղա' }, { es: 'Chicos inteligentes', hy: 'Խելացի տղաներ' }],
          [{ es: 'Chica inteligente', hy: 'Խելացի աղջիկ' }, { es: 'Chicas inteligentes', hy: 'Խելացի աղջիկներ' }]
        ]
      },
      { type: 'h4', es: 'Grados del adjetivo', hy: 'Ածականի համեմատության աստիճանները' },
      {
        type: 'table',
        headers: [
          { es: 'Grado', hy: 'Աստիճան' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Positivo', hy: 'Դրական' }, { es: 'Alto', hy: 'Բարձրահասակ' }],
          [
            { es: 'Comparativo de superioridad', hy: 'Գերազանցության համեմատական' },
            { es: 'Más alto que', hy: 'Ավելի բարձրահասակ' }
          ],
          [
            { es: 'Comparativo de igualdad', hy: 'Հավասարության համեմատական' },
            { es: 'Tan alto como', hy: 'Նույնքան բարձրահասակ' }
          ],
          [
            { es: 'Comparativo de inferioridad', hy: 'Նվազության համեմատական' },
            { es: 'Menos alto que', hy: 'Ավելի քիչ բարձրահասակ' }
          ],
          [
            { es: 'Superlativo absoluto', hy: 'Բացարձակ գերադրական' },
            { es: 'Altísimo / muy alto', hy: 'Շատ բարձրահասակ' }
          ],
          [
            { es: 'Superlativo relativo', hy: 'Հարաբերական գերադրական' },
            { es: 'El más alto de la clase', hy: 'Դասարանի ամենաբարձրահասակը' }
          ]
        ]
      },
      { type: 'h4', es: 'Adjetivos especificativos y explicativos', hy: 'Տարբերակիչ և բացատրական ածականներ' },
      {
        type: 'p',
        es: 'Especificativo: distingue al sustantivo de otros de su misma clase.',
        hy: 'Տարբերակիչ ածական՝ տարբերակում է գոյականը նույն տեսակի մյուս առարկաներից։'
      },
      {
        type: 'list',
        items: [
          {
            es: 'Los alumnos responsables aprobaron.',
            hy: 'Պատասխանատու աշակերտները հանձնեցին քննությունը։'
          }
        ]
      },
      {
        type: 'p',
        es: 'Explicativo: destaca una cualidad sin utilizarla para distinguir al sustantivo.',
        hy: 'Բացատրական ածական՝ ընդգծում է գոյականի հատկանիշը՝ առանց այն մյուսներից առանձնացնելու։'
      },
      {
        type: 'list',
        items: [
          {
            es: 'La blanca nieve cubría las montañas.',
            hy: 'Սպիտակ ձյունը ծածկում էր լեռները։'
          }
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta de examen: ¿En qué grado está el adjetivo en «Pedro es tan rápido como Juan»?',
              hy: 'Քննական հարց՝ Ո՞ր աստիճանում է ածականը «Pedro es tan rápido como Juan» նախադասության մեջ։'
            },
            a: {
              es: 'Grado comparativo de igualdad, porque se comparan dos personas que poseen una cualidad en el mismo grado.',
              hy: 'Հավասարության համեմատական աստիճան, քանի որ երկու անձ ունեն նույն հատկանիշը հավասար չափով։'
            }
          }
        ]
      },

      // 4.3 Verbo
      { type: 'h3', es: '4.3. El verbo', hy: '4.3. Բայ' },
      {
        type: 'p',
        es: 'El verbo es la palabra que expresa acciones, estados o procesos.',
        hy: 'Բայը խոսքի մաս է, որը ցույց է տալիս գործողություն, վիճակ կամ ընթացք։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Acción', hy: 'Գործողություն' },
          { es: 'Estado', hy: 'Վիճակ' },
          { es: 'Proceso', hy: 'Ընթացք' }
        ],
        rows: [
          [{ es: 'Correr', hy: 'Վազել' }, { es: 'Estar', hy: 'Լինել (գտնվել)' }, { es: 'Crecer', hy: 'Մեծանալ' }],
          [{ es: 'Escribir', hy: 'Գրել' }, { es: 'Parecer', hy: 'Թվալ' }, { es: 'Envejecer', hy: 'Ծերանալ' }],
          [{ es: 'Comer', hy: 'Ուտել' }, { es: 'Ser', hy: 'Լինել' }, { es: 'Mejorar', hy: 'Լավանալ' }]
        ]
      },
      { type: 'h4', es: 'Las tres conjugaciones', hy: 'Երեք խոնարհումները' },
      {
        type: 'table',
        headers: [
          { es: 'Conjugación', hy: 'Խոնարհում' },
          { es: 'Terminación', hy: 'Վերջավորություն' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Primera', hy: 'Առաջին' }, { es: '-ar', hy: '-ar' }, { es: 'Hablar, estudiar, jugar', hy: 'Խոսել, սովորել, խաղալ' }],
          [{ es: 'Segunda', hy: 'Երկրորդ' }, { es: '-er', hy: '-er' }, { es: 'Comer, beber, aprender', hy: 'Ուտել, խմել, սովորել' }],
          [{ es: 'Tercera', hy: 'Երրորդ' }, { es: '-ir', hy: '-ir' }, { es: 'Vivir, escribir, salir', hy: 'Ապրել, գրել, դուրս գալ' }]
        ]
      },
      { type: 'h4', es: 'Formas no personales del verbo', hy: 'Բայի անդեմ ձևերը' },
      {
        type: 'p',
        es: 'No expresan por sí mismas persona gramatical.',
        hy: 'Ինքնուրույն չեն արտահայտում քերականական դեմք։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Forma', hy: 'Ձև' },
          { es: 'Hablar', hy: 'Խոսել' },
          { es: 'Comer', hy: 'Ուտել' },
          { es: 'Vivir', hy: 'Ապրել' }
        ],
        rows: [
          [
            { es: 'Infinitivo', hy: 'Անորոշ դերբայ' },
            { es: 'Hablar', hy: 'Խոսել' },
            { es: 'Comer', hy: 'Ուտել' },
            { es: 'Vivir', hy: 'Ապրել' }
          ],
          [
            { es: 'Gerundio', hy: 'Ընթացք արտահայտող ձև' },
            { es: 'Hablando', hy: 'Խոսելիս' },
            { es: 'Comiendo', hy: 'Ուտելիս' },
            { es: 'Viviendo', hy: 'Ապրելիս' }
          ],
          [
            { es: 'Participio', hy: 'Անցյալ դերբայ' },
            { es: 'Hablado', hy: 'Խոսած' },
            { es: 'Comido', hy: 'Կերած' },
            { es: 'Vivido', hy: 'Ապրած' }
          ]
        ]
      },
      { type: 'h4', es: 'Modos verbales', hy: 'Բայի եղանակները' },
      {
        type: 'table',
        headers: [
          { es: 'Modo', hy: 'Եղանակ' },
          { es: 'Uso', hy: 'Կիրառություն' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [
            { es: 'Indicativo', hy: 'Սահմանական' },
            { es: 'Hechos reales e información objetiva', hy: 'Իրական փաստեր և տեղեկություններ' },
            { es: 'Estudio español.', hy: 'Ես իսպաներեն եմ սովորում։' }
          ],
          [
            { es: 'Subjuntivo', hy: 'Ստորադասական' },
            { es: 'Deseo, duda, valoración, etc.', hy: 'Ցանկություն, կասկած, գնահատական և այլն' },
            { es: 'Ojalá estudies.', hy: 'Երանի սովորես։' }
          ],
          [
            { es: 'Imperativo', hy: 'Հրամայական' },
            { es: 'Órdenes e instrucciones', hy: 'Հրաման և հրահանգ' },
            { es: 'Estudia.', hy: 'Սովորի՛ր։' }
          ]
        ]
      },
      { type: 'h4', es: 'Tiempos simples y compuestos', hy: 'Պարզ և բաղադրյալ ժամանակներ' },
      {
        type: 'p',
        es: 'Tiempos simples: están formados por una sola forma verbal. Ejemplos: estudio, estudié, estudiaba, estudiaré.',
        hy: 'Պարզ ժամանակները կազմված են մեկ բայական ձևից։ Օրինակ՝ estudio, estudié, estudiaba, estudiaré։'
      },
      {
        type: 'p',
        es: 'Tiempos compuestos: se forman con el verbo auxiliar haber y un participio. Ejemplos: he estudiado, había estudiado, habré estudiado.',
        hy: 'Բաղադրյալ ժամանակները կազմվում են haber օժանդակ բայով և անցյալ դերբայով։ Օրինակ՝ he estudiado, había estudiado, habré estudiado։'
      },

      // 4.4 Adverbio
      { type: 'h3', es: '4.4. El adverbio', hy: '4.4. Մակբայ' },
      {
        type: 'p',
        es: 'El adverbio es una palabra invariable que puede modificar a un verbo, a un adjetivo, a otro adverbio o a una oración.',
        hy: 'Մակբայը անփոփոխ խոսքի մաս է, որը կարող է բնութագրել բայը, ածականը, մեկ այլ մակբայ կամ ամբողջ նախադասությունը։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Lugar', hy: 'Տեղի' }, { es: 'Aquí, allí, cerca, lejos', hy: 'Այստեղ, այնտեղ, մոտ, հեռու' }],
          [{ es: 'Tiempo', hy: 'Ժամանակի' }, { es: 'Hoy, ayer, mañana, nunca', hy: 'Այսօր, երեկ, վաղը, երբեք' }],
          [{ es: 'Modo', hy: 'Ձևի' }, { es: 'Bien, mal, despacio, así', hy: 'Լավ, վատ, դանդաղ, այսպես' }],
          [{ es: 'Cantidad', hy: 'Քանակի' }, { es: 'Mucho, poco, bastante, muy', hy: 'Շատ, քիչ, բավականին, շատ' }],
          [{ es: 'Afirmación', hy: 'Հաստատման' }, { es: 'Sí, también, ciertamente', hy: 'Այո, նաև, անշուշտ' }],
          [{ es: 'Negación', hy: 'Ժխտման' }, { es: 'No, tampoco, jamás', hy: 'Ոչ, նույնպես ոչ, երբեք' }],
          [{ es: 'Duda', hy: 'Կասկածի' }, { es: 'Quizás, acaso, probablemente', hy: 'Գուցե, միգուցե, հավանաբար' }]
        ]
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Carlos corre rápidamente.', hy: 'Կառլոսն արագ է վազում։' },
          { es: 'Marta es muy inteligente.', hy: 'Մարտան շատ խելացի է։' },
          { es: 'Vive bastante lejos.', hy: 'Նա բավականին հեռու է ապրում։' },
          { es: 'Mañana tenemos un examen.', hy: 'Վաղը քննություն ունենք։' }
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta de examen: Identifica el adverbio y su tipo en «Mi hermano vive lejos».',
              hy: 'Քննական հարց՝ Որոշի՛ր մակբայը և դրա տեսակը «Mi hermano vive lejos» նախադասության մեջ։'
            },
            a: {
              es: '«Lejos» es un adverbio de lugar, porque indica dónde vive.',
              hy: '«Lejos»-ը տեղի մակբայ է, քանի որ ցույց է տալիս բնակվելու վայրը։'
            }
          }
        ]
      },

      // 4.5 Nexos
      { type: 'h3', es: '4.5. Los nexos', hy: '4.5. Կապակցող բառեր' },
      {
        type: 'p',
        es: 'Los nexos son palabras o expresiones que sirven para unir palabras, grupos de palabras u oraciones.',
        hy: 'Կապակցող բառերը կամ արտահայտությունները միացնում են բառեր, բառակապակցություններ կամ նախադասություններ։'
      },
      {
        type: 'p',
        es: 'Nexo no es una única categoría gramatical. Pueden funcionar como nexos las conjunciones, las preposiciones y otras palabras, como los relativos.',
        hy: '«Nexo»-ն առանձին խոսքի մաս չէ։ Կապակցող գործառույթ կարող են կատարել շաղկապները, նախդիրները և այլ բառեր։'
      },
      { type: 'h4', es: 'Las conjunciones', hy: 'Շաղկապներ' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Nexos', hy: 'Կապակցող բառեր' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Copulativas', hy: 'Միավորող' }, { es: 'y, e, ni', hy: 'և, ոչ էլ' }, { es: 'Pedro y Luis estudian.', hy: 'Պեդրոն և Լուիսը սովորում են։' }],
          [{ es: 'Disyuntivas', hy: 'Բաժանարար' }, { es: 'o, u', hy: 'կամ' }, { es: '¿Té o café?', hy: 'Թե՞յ, թե՞ սուրճ։' }],
          [{ es: 'Adversativas', hy: 'Հակադրական' }, { es: 'pero, sino', hy: 'բայց, այլ' }, { es: 'Quiero ir, pero no puedo.', hy: 'Ուզում եմ գնալ, բայց չեմ կարող։' }],
          [{ es: 'Causales', hy: 'Պատճառական' }, { es: 'porque, puesto que', hy: 'որովհետև, քանի որ' }, { es: 'No salgo porque llueve.', hy: 'Դուրս չեմ գալիս, որովհետև անձրև է գալիս։' }],
          [{ es: 'Condicionales', hy: 'Պայմանական' }, { es: 'si', hy: 'եթե' }, { es: 'Si estudias, aprobarás.', hy: 'Եթե սովորես, կհանձնես։' }],
          [{ es: 'Concesivas', hy: 'Զիջական' }, { es: 'aunque', hy: 'թեև, չնայած' }, { es: 'Iré aunque llueva.', hy: 'Կգնամ, նույնիսկ եթե անձրև գա։' }],
          [{ es: 'Completivas', hy: 'Լրացական' }, { es: 'que, si', hy: 'որ, թե արդյոք' }, { es: 'Creo que vendrá.', hy: 'Կարծում եմ, որ նա կգա։' }]
        ]
      },
      { type: 'h4', es: 'Las preposiciones', hy: 'Նախդիրներ' },
      {
        type: 'p',
        es: 'Son palabras invariables que establecen relaciones entre elementos de la oración.',
        hy: 'Անփոփոխ բառեր են, որոնք կապ են հաստատում նախադասության անդամների միջև։'
      },
      {
        type: 'note',
        label: { es: 'Lista de preposiciones', hy: 'Նախդիրների ցանկ' },
        es: 'A, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía.',
        hy: 'Իսպաներենի հիմնական նախդիրներն են՝ a, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía։'
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Voy a Madrid.', hy: 'Գնում եմ Մադրիդ։' },
          { es: 'Estudio con mi amigo.', hy: 'Սովորում եմ ընկերոջս հետ։' },
          { es: 'El libro está sobre la mesa.', hy: 'Գիրքը սեղանի վրա է։' }
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta de examen: ¿Qué tipo de nexo es «pero» en la oración «Estoy cansado, pero voy a entrenar»?',
              hy: 'Քննական հարց՝ Ի՞նչ տեսակի կապակցող բառ է «pero»-ն «Estoy cansado, pero voy a entrenar» նախադասության մեջ։'
            },
            a: {
              es: 'Es una conjunción adversativa, porque establece una oposición entre dos ideas.',
              hy: 'Հակադրական շաղկապ է, քանի որ հակադրություն է արտահայտում երկու մտքերի միջև։'
            }
          }
        ]
      },

      // 4.6 Pronombres
      { type: 'h3', es: '4.6. Los pronombres', hy: '4.6. Դերանուններ' },
      {
        type: 'p',
        es: 'Los pronombres son palabras que pueden referirse a personas, animales, objetos o ideas sin nombrarlos directamente.',
        hy: 'Դերանուններն այն բառերն են, որոնք ցույց են տալիս անձեր, առարկաներ կամ գաղափարներ՝ առանց դրանք ուղղակի անվանելու։'
      },
      {
        type: 'list',
        items: [
          { es: 'María estudia. → Ella estudia.', hy: 'Մարիան սովորում է։ → Նա սովորում է։' },
          { es: 'Compré el libro. → Lo compré.', hy: 'Գնեցի գիրքը։ → Գնեցի այն։' },
          { es: 'Pedro y Luis juegan. → Ellos juegan.', hy: 'Պեդրոն և Լուիսը խաղում են։ → Նրանք խաղում են։' }
        ]
      },
      { type: 'h4', es: 'Tipos de pronombres', hy: 'Դերանունների տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Personales', hy: 'Անձնական' }, { es: 'Yo, tú, él, ella, nosotros, me, te, lo, le', hy: 'Ես, դու, նա, մենք, ինձ, քեզ, նրան' }],
          [{ es: 'Demostrativos', hy: 'Ցուցական' }, { es: 'Este, ese, aquel, esto, eso', hy: 'Սա, դա, նա' }],
          [{ es: 'Posesivos', hy: 'Ստացական' }, { es: 'El mío, la tuya, los nuestros', hy: 'Իմը, քոնը, մերը' }],
          [{ es: 'Indefinidos', hy: 'Անորոշ' }, { es: 'Alguien, nadie, algo, algunos', hy: 'Ինչ-որ մեկը, ոչ ոք, ինչ-որ բան, ոմանք' }],
          [{ es: 'Numerales', hy: 'Թվային' }, { es: 'Dos, tres, el primero', hy: 'Երկուսը, երեքը, առաջինը' }],
          [{ es: 'Interrogativos', hy: 'Հարցական' }, { es: 'Quién, qué, cuál, cuánto', hy: 'Ո՞վ, ի՞նչ, ո՞րը, որքա՞ն' }],
          [{ es: 'Exclamativos', hy: 'Բացականչական' }, { es: 'Quién, qué, cuánto', hy: 'Ո՜վ, ի՜նչ, որքա՜ն' }],
          [{ es: 'Relativos', hy: 'Հարաբերական' }, { es: 'Que, quien, el cual', hy: 'Որը, ով' }]
        ]
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Ella juega al fútbol.', hy: 'Նա ֆուտբոլ է խաղում։' },
          { es: 'Nadie conoce la respuesta.', hy: 'Ոչ ոք չգիտի պատասխանը։' },
          { es: '¿Quién ha llamado?', hy: 'Ո՞վ է զանգահարել։' },
          { es: 'Ese es mi favorito.', hy: 'Դա իմ սիրելին է։' },
          { es: 'El chico que estudia conmigo.', hy: 'Տղան, որը սովորում է ինձ հետ։' }
        ]
      },

      // 4.7 Determinantes
      { type: 'h3', es: '4.7. Los determinantes', hy: '4.7. Որոշիչ բառեր' },
      {
        type: 'p',
        es: 'Los determinantes acompañan al sustantivo y ayudan a identificarlo, delimitarlo o cuantificarlo.',
        hy: 'Որոշիչ բառերն ուղեկցում են գոյականին և օգնում են որոշել, հստակեցնել կամ ցույց տալ դրա քանակը։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Artículos', hy: 'Հոդեր' }, { es: 'El libro, una casa', hy: 'Գիրքը, մի տուն' }],
          [{ es: 'Demostrativos', hy: 'Ցուցական' }, { es: 'Este coche, aquella niña', hy: 'Այս մեքենան, այն աղջիկը' }],
          [{ es: 'Posesivos', hy: 'Ստացական' }, { es: 'Mi perro, nuestros amigos', hy: 'Իմ շունը, մեր ընկերները' }],
          [{ es: 'Numerales cardinales', hy: 'Քանակական' }, { es: 'Dos libros, tres alumnos', hy: 'Երկու գիրք, երեք աշակերտ' }],
          [{ es: 'Numerales ordinales', hy: 'Դասական' }, { es: 'Primer día, segundo partido', hy: 'Առաջին օր, երկրորդ խաղ' }],
          [{ es: 'Indefinidos', hy: 'Անորոշ' }, { es: 'Algunos niños, muchas personas', hy: 'Որոշ երեխաներ, շատ մարդիկ' }],
          [{ es: 'Interrogativos', hy: 'Հարցական' }, { es: '¿Qué libro? ¿Cuántos años?', hy: 'Ո՞ր գիրքը։ Քանի՞ տարեկան։' }],
          [{ es: 'Exclamativos', hy: 'Բացականչական' }, { es: '¡Qué día! ¡Cuánta gente!', hy: 'Ի՜նչ օր։ Ի՜նչ շատ մարդ։' }]
        ]
      },
      { type: 'h4', es: 'Diferencia entre determinante y pronombre', hy: 'Որոշիչ բառի և դերանվան տարբերությունը' },
      {
        type: 'p',
        es: 'Esta es una de las diferencias más importantes del examen.',
        hy: 'Սա քննության ամենակարևոր տարբերություններից մեկն է։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Determinante', hy: 'Որոշիչ բառ' },
          { es: 'Pronombre', hy: 'Դերանուն' }
        ],
        rows: [
          [{ es: 'Este libro es interesante.', hy: 'Այս գիրքը հետաքրքիր է։' }, { es: 'Este es interesante.', hy: 'Սա հետաքրքիր է։' }],
          [{ es: 'Algunos alumnos estudian.', hy: 'Որոշ աշակերտներ սովորում են։' }, { es: 'Algunos estudian.', hy: 'Ոմանք սովորում են։' }],
          [{ es: '¿Qué película prefieres?', hy: 'Ո՞ր ֆիլմն ես նախընտրում։' }, { es: '¿Qué prefieres?', hy: 'Ի՞նչ ես նախընտրում։' }],
          [{ es: 'Tengo tres libros.', hy: 'Երեք գիրք ունեմ։' }, { es: 'Tengo tres.', hy: 'Երեքն ունեմ։' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Regla para recordar', hy: 'Հիշելու կանոն' },
        es: 'Determinante: acompaña al sustantivo. Pronombre: se utiliza sin nombrar directamente al sustantivo.',
        hy: 'Որոշիչ բառ (Determinante)՝ ուղեկցում է գոյականին։ Դերանուն (Pronombre)՝ օգտագործվում է առանց գոյականը ուղղակի անվանելու։'
      },
      { type: 'h4', es: 'Ejercicio de examen resuelto', hy: 'Լուծված քննական առաջադրանք' },
      {
        type: 'p',
        es: 'Clasifica todas las palabras de la siguiente oración: «Mis dos amigos estudian mucho porque quieren aprobar el examen.»',
        hy: 'Դասակարգի՛ր հետևյալ նախադասության բոլոր բառերը. «Իմ երկու ընկերները շատ են սովորում, որովհետև ցանկանում են հանձնել քննությունը։»'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Categoría gramatical', hy: 'Խոսքի մասը' }
        ],
        rows: [
          [{ es: 'Mis', hy: 'Իմ' }, { es: 'Determinante posesivo', hy: 'Ստացական որոշիչ' }],
          [{ es: 'Dos', hy: 'Երկու' }, { es: 'Determinante numeral cardinal', hy: 'Քանակական որոշիչ' }],
          [{ es: 'Amigos', hy: 'Ընկերներ' }, { es: 'Sustantivo', hy: 'Գոյական' }],
          [{ es: 'Estudian', hy: 'Սովորում են' }, { es: 'Verbo', hy: 'Բայ' }],
          [{ es: 'Mucho', hy: 'Շատ' }, { es: 'Adverbio de cantidad', hy: 'Քանակի մակբայ' }],
          [{ es: 'Porque', hy: 'Որովհետև' }, { es: 'Conjunción causal', hy: 'Պատճառական շաղկապ' }],
          [{ es: 'Quieren', hy: 'Ցանկանում են' }, { es: 'Verbo', hy: 'Բայ' }],
          [{ es: 'Aprobar', hy: 'Հանձնել' }, { es: 'Verbo en infinitivo', hy: 'Անորոշ դերբայ' }],
          [{ es: 'El', hy: 'Որոշյալ հոդ' }, { es: 'Determinante artículo', hy: 'Որոշյալ հոդ' }],
          [{ es: 'Examen', hy: 'Քննություն' }, { es: 'Sustantivo', hy: 'Գոյական' }]
        ]
      }
    ]
  },

  // 5. ANÁLISIS MORFOLÓGICO DE LOS VERBOS
  {
    id: 'p1-s5',
    num: '05',
    title: { es: '5. Análisis morfológico de los verbos', hy: '5. Բայերի ձևաբանական վերլուծություն' },
    blocks: [
      {
        type: 'p',
        es: 'Para realizar el análisis morfológico de un verbo debemos identificar sus características gramaticales.',
        hy: 'Բայի ձևաբանական վերլուծության համար անհրաժեշտ է որոշել նրա քերականական հատկանիշները։'
      },
      { type: 'h3', es: '¿Qué debemos indicar en el examen?', hy: 'Ի՞նչ պետք է նշենք քննության ժամանակ' },
      {
        type: 'grid',
        cols: 2,
        compact: true,
        items: [
          { title: { es: 'Infinitivo', hy: 'Անորոշ դերբայ' } },
          { title: { es: 'Conjugación', hy: 'Խոնարհում' } },
          { title: { es: 'Persona', hy: 'Դեմք' } },
          { title: { es: 'Número', hy: 'Թիվ' } },
          { title: { es: 'Tiempo verbal', hy: 'Բայական ժամանակ' } },
          { title: { es: 'Modo', hy: 'Եղանակ' } },
          { title: { es: 'Forma simple o compuesta', hy: 'Պարզ կամ բաղադրյալ ձև' } },
          { title: { es: 'Regular o irregular', hy: 'Կանոնավոր կամ անկանոն' } }
        ]
      },
      { type: 'h3', es: 'Principales tiempos del indicativo', hy: 'Սահմանական եղանակի հիմնական ժամանակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tiempo verbal', hy: 'Բայական ժամանակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' },
          { es: 'Equivalencia / explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Presente', hy: 'Ներկա' }, { es: 'Estudio', hy: 'Սովորում եմ' }, { es: 'Acción actual o habitual', hy: 'Սովորում եմ' }],
          [{ es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' }, { es: 'He estudiado', hy: 'Սովորել եմ' }, { es: 'Pasado reciente o conectado al presente', hy: 'Սովորել եմ' }],
          [{ es: 'Pretérito perfecto simple o indefinido', hy: 'Պարզ անցյալ' }, { es: 'Estudié', hy: 'Սովորեցի' }, { es: 'Acción pasada terminada', hy: 'Սովորեցի' }],
          [{ es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Estudiaba', hy: 'Սովորում էի' }, { es: 'Acción pasada habitual o en curso', hy: 'Սովորում էի' }],
          [{ es: 'Pretérito pluscuamperfecto', hy: 'Անցյալ վաղակատար' }, { es: 'Había estudiado', hy: 'Սովորել էի' }, { es: 'Pasado anterior a otro pasado', hy: 'Սովորել էի' }],
          [{ es: 'Pretérito anterior', hy: 'Նախանցյալ պարզ' }, { es: 'Hube estudiado', hy: 'Սովորած էի (հազվադեպ)' }, { es: 'Tiempo pasado poco usado', hy: 'Հազվադեպ օգտագործվող անցյալ ժամանակ' }],
          [{ es: 'Futuro simple', hy: 'Ապառնի պարզ' }, { es: 'Estudiaré', hy: 'Կսովորեմ' }, { es: 'Acción futura', hy: 'Կսովորեմ' }],
          [{ es: 'Futuro compuesto o perfecto', hy: 'Ապառնի բաղադրյալ' }, { es: 'Habré estudiado', hy: 'Սովորած կլինեմ' }, { es: 'Acción futura ya terminada', hy: 'Սովորած կլինեմ' }],
          [{ es: 'Condicional simple', hy: 'Պայմանական պարզ' }, { es: 'Estudiaría', hy: 'Կսովորեի' }, { es: 'Acción hipotética o condicional', hy: 'Կսովորեի' }],
          [{ es: 'Condicional compuesto', hy: 'Պայմանական բաղադրյալ' }, { es: 'Habría estudiado', hy: 'Սովորած կլինեի' }, { es: 'Acción hipotética terminada en el pasado', hy: 'Սովորած կլինեի' }]
        ]
      },
      { type: 'h3', es: 'Principales tiempos del subjuntivo', hy: 'Ստորադասական եղանակի հիմնական ժամանակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tiempo verbal', hy: 'Բայական ժամանակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Presente', hy: 'Ներկա' }, { es: 'Estudie', hy: 'Սովորի / սովորեմ' }],
          [{ es: 'Pretérito perfecto', hy: 'Բաղադրյալ անցյալ' }, { es: 'Haya estudiado', hy: 'Սովորած լինի' }],
          [{ es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Estudiara / estudiase', hy: 'Սովորեր' }],
          [{ es: 'Pretérito pluscuamperfecto', hy: 'Անցյալ վաղակատար' }, { es: 'Hubiera / hubiese estudiado', hy: 'Սովորած լիներ' }]
        ]
      },
      { type: 'h3', es: 'Ejemplo 1. Cantábamos', hy: 'Օրինակ 1. Cantábamos' },
      {
        type: 'morph-box',
        parts: [
          { text: 'Cant-', role: { es: 'Raíz / lexema', hy: 'Արմատ' } },
          { text: '-ábamos', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Característica', hy: 'Հատկանիշ' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Infinitivo', hy: 'Անորոշ դերբայ' }, { es: 'Cantar', hy: 'Երգել' }],
          [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: 'Primera (-ar)', hy: 'Առաջին (-ar)' }],
          [{ es: 'Persona', hy: 'Դեմք' }, { es: 'Primera', hy: 'Առաջին' }],
          [{ es: 'Número', hy: 'Թիվ' }, { es: 'Plural', hy: 'Հոգնակի' }],
          [{ es: 'Tiempo', hy: 'Ժամանակ' }, { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' }],
          [{ es: 'Modo', hy: 'Եղանակ' }, { es: 'Indicativo', hy: 'Սահմանական' }],
          [{ es: 'Forma', hy: 'Ձև' }, { es: 'Simple', hy: 'Պարզ' }],
          [{ es: 'Tipo', hy: 'Տեսակ' }, { es: 'Regular', hy: 'Կանոնավոր' }]
        ]
      },
      {
        type: 'p',
        es: 'Explicación: «Cantábamos» significa «nosotros cantábamos» en pasado continuo. Es primera persona del plural, pretérito imperfecto de indicativo.',
        hy: 'Հայերեն բացատրություն։ «Cantábamos» նշանակում է «մենք երգում էինք»։ Առաջին դեմք է, հոգնակի թիվ, անցյալ անկատար ժամանակ, սահմանական եղանակ։'
      },
      { type: 'h3', es: 'Ejemplo 2. Hemos comido', hy: 'Օրինակ 2. Hemos comido' },
      {
        type: 'table',
        headers: [
          { es: 'Característica', hy: 'Հատկանիշ' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Infinitivo', hy: 'Անորոշ դերբայ' }, { es: 'Comer', hy: 'Ուտել' }],
          [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: 'Segunda (-er)', hy: 'Երկրորդ (-er)' }],
          [{ es: 'Persona', hy: 'Դեմք' }, { es: 'Primera', hy: 'Առաջին' }],
          [{ es: 'Número', hy: 'Թիվ' }, { es: 'Plural', hy: 'Հոգնակի' }],
          [{ es: 'Tiempo', hy: 'Ժամանակ' }, { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' }],
          [{ es: 'Modo', hy: 'Եղանակ' }, { es: 'Indicativo', hy: 'Սահմանական' }],
          [{ es: 'Forma', hy: 'Ձև' }, { es: 'Compuesta', hy: 'Բաղադրյալ' }],
          [{ es: 'Tipo', hy: 'Տեսակ' }, { es: 'Regular', hy: 'Կանոնավոր' }]
        ]
      },
      {
        type: 'p',
        es: '«Hemos comido» es una forma compuesta porque está formada por el verbo auxiliar haber y el participio comido.',
        hy: '«Hemos comido» նշանակում է «մենք կերել ենք»։ Բաղադրյալ ձև է, քանի որ կազմված է haber օժանդակ բայով և comido դերբայով։'
      },
      { type: 'h3', es: 'Ejemplo 3. Escribieron', hy: 'Օրինակ 3. Escribieron' },
      {
        type: 'table',
        headers: [
          { es: 'Característica', hy: 'Հատկանիշ' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Infinitivo', hy: 'Անորոշ դերբայ' }, { es: 'Escribir', hy: 'Գրել' }],
          [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: 'Tercera (-ir)', hy: 'Երրորդ (-ir)' }],
          [{ es: 'Persona', hy: 'Դեմք' }, { es: 'Tercera', hy: 'Երրորդ' }],
          [{ es: 'Número', hy: 'Թիվ' }, { es: 'Plural', hy: 'Հոգնակի' }],
          [{ es: 'Tiempo', hy: 'Ժամանակ' }, { es: 'Pretérito perfecto simple', hy: 'Անցյալ պարզ' }],
          [{ es: 'Modo', hy: 'Եղանակ' }, { es: 'Indicativo', hy: 'Սահմանական' }],
          [{ es: 'Forma', hy: 'Ձև' }, { es: 'Simple', hy: 'Պարզ' }],
          [
            { es: 'Tipo', hy: 'Տեսակ' },
            {
              es: 'Irregular en su conjugación (participio: escrito)',
              hy: 'Անկանոն իր խոնարհման մեջ (անցյալ դերբայ՝ escrito)'
            }
          ]
        ]
      },
      {
        type: 'p',
        es: 'En «escribieron», esta forma concreta sigue el modelo regular, pero el verbo «escribir» posee un participio irregular: «escrito».',
        hy: '«Escribieron» նշանակում է «նրանք գրեցին»։ Այս կոնկրետ ժամանակում ձևը կանոնավոր է կազմված, սակայն escribir բայն ունի անկանոն participio՝ escrito։'
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'p',
        es: 'Analiza las siguientes formas verbales.',
        hy: 'Վերլուծի՛ր հետևյալ բայական ձևերը։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Verbo', hy: 'Բայ' },
          { es: 'Infinitivo', hy: 'Անորոշ դերբայ' },
          { es: 'Persona y número', hy: 'Դեմք և թիվ' },
          { es: 'Tiempo y modo', hy: 'Ժամանակ և եղանակ' }
        ],
        rows: [
          [{ es: 'Hablamos (ahora)', hy: 'Խոսում ենք (հիմա)' }, { es: 'Hablar', hy: 'Խոսել' }, { es: '1.ª plural', hy: '1-ին հոգնակի' }, { es: 'Presente, indicativo', hy: 'Ներկա, սահմանական' }],
          [{ es: 'Vivías', hy: 'Ապրում էիր' }, { es: 'Vivir', hy: 'Ապրել' }, { es: '2.ª singular', hy: '2-րդ եզակի' }, { es: 'Imperfecto, indicativo', hy: 'Անցյալ անկատար, սահմանական' }],
          [{ es: 'Compraron', hy: 'Գնեցին' }, { es: 'Comprar', hy: 'Գնել' }, { es: '3.ª plural', hy: '3-րդ հոգնակի' }, { es: 'Indefinido, indicativo', hy: 'Անցյալ պարզ, սահմանական' }],
          [{ es: 'He terminado', hy: 'Ավարտել եմ' }, { es: 'Terminar', hy: 'Ավարտել' }, { es: '1.ª singular', hy: '1-ին եզակի' }, { es: 'Perfecto compuesto, indicativo', hy: 'Բաղադրյալ անցյալ, սահմանական' }],
          [{ es: 'Saldréis', hy: 'Դուրս կգաք' }, { es: 'Salir', hy: 'Դուրս գալ' }, { es: '2.ª plural', hy: '2-րդ հոգնակի' }, { es: 'Futuro simple, indicativo', hy: 'Ապառնի պարզ, սահմանական' }],
          [{ es: 'Habían llegado', hy: 'Ժամանել էին' }, { es: 'Llegar', hy: 'Ժամանել' }, { es: '3.ª plural', hy: '3-րդ հոգնակի' }, { es: 'Pluscuamperfecto, indicativo', hy: 'Անցյալ վաղակատար, սահմանական' }],
          [{ es: 'Comeríamos', hy: 'Կուտեինք' }, { es: 'Comer', hy: 'Ուտել' }, { es: '1.ª plural', hy: '1-ին հոգնակի' }, { es: 'Condicional simple, indicativo', hy: 'Պայմանական պարզ, սահմանական' }],
          [{ es: 'Estudies', hy: 'Սովորես' }, { es: 'Estudiar', hy: 'Սովորել' }, { es: '2.ª singular', hy: '2-րդ եզակի' }, { es: 'Presente, subjuntivo', hy: 'Ներկա, ստորադասական' }],
          [{ es: 'Tuvieron', hy: 'Ունեցան' }, { es: 'Tener', hy: 'Ունենալ' }, { es: '3.ª plural', hy: '3-րդ հոգնակի' }, { es: 'Indefinido, indicativo', hy: 'Անցյալ պարզ, սահմանական' }],
          [{ es: 'Habrás terminado', hy: 'Ավարտած կլինես' }, { es: 'Terminar', hy: 'Ավարտել' }, { es: '2.ª singular', hy: '2-րդ եզակի' }, { es: 'Futuro compuesto, indicativo', hy: 'Ապառնի բաղադրյալ, սահմանական' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Atención', hy: 'Ուշադրություն' },
        es: 'Algunas formas verbales sin contexto pueden corresponder a varios tiempos o personas. Por ejemplo, «hablamos» puede ser presente y también pretérito perfecto simple.',
        hy: 'Որոշ բայական ձևեր առանց համատեքստի կարող են համապատասխանել մի քանի ժամանակի կամ դեմքի։ Օրինակ՝ hablamos կարող է լինել և՛ ներկա, և՛ անցյալ պարզ ժամանակ։'
      }
    ]
  },

  // 6. PERÍFRASIS VERBALES
  {
    id: 'p1-s6',
    num: '06',
    title: { es: '6. Perífrasis verbales', hy: '6. Բայական կառույցներ' },
    blocks: [
      {
        type: 'p',
        es: 'Una perífrasis verbal es una construcción formada por un verbo auxiliar y un verbo en forma no personal que funcionan conjuntamente como un solo núcleo verbal.',
        hy: 'Բայական կառույցը կազմված է օժանդակ բայից և բայի անդեմ ձևից, որոնք միասին հանդես են գալիս որպես մեկ բայական ամբողջություն։'
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Tengo', role: { es: 'Verbo auxiliar', hy: 'Օժանդակ բայ' } },
          { text: 'que', role: { es: 'Nexo', hy: 'Կապակցող բառ' } },
          { text: 'estudiar', role: { es: 'Infinitivo', hy: 'Անորոշ դերբայ' } }
        ],
        result: { es: 'Tengo que estudiar.', hy: 'Ես պետք է սովորեմ։' }
      },
      { type: 'h3', es: '6.1. Perífrasis modales', hy: '6.1. Եղանակային կառույցներ' },
      {
        type: 'p',
        es: 'Expresan obligación, necesidad, posibilidad o probabilidad.',
        hy: 'Արտահայտում են պարտականություն, անհրաժեշտություն, հնարավորություն կամ հավանականություն։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Perífrasis', hy: 'Բայական կառույց' },
          { es: 'Significado', hy: 'Իմաստ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Tener que + infinitivo', hy: 'Tener que + անորոշ դերբայ' }, { es: 'Obligación', hy: 'Պարտականություն' }, { es: 'Tengo que estudiar.', hy: 'Ես պետք է սովորեմ։' }],
          [{ es: 'Deber + infinitivo', hy: 'Deber + անորոշ դերբայ' }, { es: 'Obligación', hy: 'Պարտականություն' }, { es: 'Debes descansar.', hy: 'Դու պետք է հանգստանաս։' }],
          [{ es: 'Hay que + infinitivo', hy: 'Hay que + անորոշ դերբայ' }, { es: 'Necesidad', hy: 'Անհրաժեշտություն' }, { es: 'Hay que trabajar.', hy: 'Պետք է աշխատել։' }],
          [{ es: 'Poder + infinitivo', hy: 'Poder + անորոշ դերբայ' }, { es: 'Posibilidad', hy: 'Հնարավորություն' }, { es: 'Puede venir.', hy: 'Կարող է գալ։' }],
          [{ es: 'Deber de + infinitivo', hy: 'Deber de + անորոշ դերբայ' }, { es: 'Probabilidad', hy: 'Հավանականություն' }, { es: 'Debe de tener frío.', hy: 'Հավանաբար մրսում է։' }]
        ]
      },
      { type: 'h3', es: '6.2. Perífrasis aspectuales', hy: '6.2. Գործողության փուլն արտահայտող կառույցներ' },
      {
        type: 'p',
        es: 'Indican el momento, el desarrollo, la repetición o la finalización de una acción.',
        hy: 'Ցույց են տալիս գործողության սկիզբը, ընթացքը, կրկնությունը կամ ավարտը։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Perífrasis', hy: 'Կառույց' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Ingresiva', hy: 'Մոտալուտ գործողություն' }, { es: 'Ir a + infinitivo', hy: 'Ir a + անորոշ դերբայ' }, { es: 'Voy a estudiar.', hy: 'Պատրաստվում եմ սովորել։' }],
          [{ es: 'Incoativa', hy: 'Սկիզբ' }, { es: 'Empezar a + infinitivo', hy: 'Empezar a + անորոշ դերբայ' }, { es: 'Empezó a correr.', hy: 'Սկսեց վազել։' }],
          [{ es: 'Incoativa', hy: 'Սկիզբ' }, { es: 'Ponerse a + infinitivo', hy: 'Ponerse a + անորոշ դերբայ' }, { es: 'Se puso a llorar.', hy: 'Սկսեց լաց լինել։' }],
          [{ es: 'Durativa', hy: 'Ընթացք' }, { es: 'Estar + gerundio', hy: 'Estar + գերունդիո' }, { es: 'Estoy leyendo.', hy: 'Կարդում եմ։' }],
          [{ es: 'Continuativa', hy: 'Շարունակություն' }, { es: 'Seguir + gerundio', hy: 'Seguir + գերունդիո' }, { es: 'Sigue trabajando.', hy: 'Շարունակում է աշխատել։' }],
          [{ es: 'Durativa', hy: 'Տևողություն' }, { es: 'Llevar + gerundio', hy: 'Llevar + գերունդիո' }, { es: 'Llevo dos horas estudiando.', hy: 'Երկու ժամ է՝ սովորում եմ։' }],
          [{ es: 'Terminativa', hy: 'Ավարտ' }, { es: 'Dejar de + infinitivo', hy: 'Dejar de + անորոշ դերբայ' }, { es: 'Dejó de fumar.', hy: 'Դադարեց ծխել։' }],
          [{ es: 'Terminativa / reciente', hy: 'Ավարտ / հենց նոր ավարտված' }, { es: 'Acabar de + infinitivo', hy: 'Acabar de + անորոշ դերբայ' }, { es: 'Acabo de llegar.', hy: 'Հենց նոր եկա։' }],
          [{ es: 'Reiterativa', hy: 'Կրկնություն' }, { es: 'Volver a + infinitivo', hy: 'Volver a + անորոշ դերբայ' }, { es: 'Volvió a llamar.', hy: 'Նորից զանգահարեց։' }],
          [{ es: 'Habitual', hy: 'Սովորություն' }, { es: 'Soler + infinitivo', hy: 'Soler + անորոշ դերբայ' }, { es: 'Suelo entrenar.', hy: 'Սովորաբար մարզվում եմ։' }]
        ]
      },
      { type: 'h3', es: 'Diferencia importante', hy: 'Կարևոր տարբերություն' },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Está estudiando.', hy: 'Նա սովորում է։' }, { es: 'Sí es perífrasis verbal.', hy: 'Այո՛, բայական կառույց է։' }],
          [{ es: 'Tiene que estudiar.', hy: 'Նա պետք է սովորի։' }, { es: 'Sí es perífrasis verbal.', hy: 'Այո՛, բայական կառույց է։' }],
          [
            { es: 'Voy a Madrid a estudiar.', hy: 'Գնում եմ Մադրիդ՝ սովորելու։' },
            {
              es: 'No es perífrasis «ir a + infinitivo»: expresa desplazamiento y finalidad.',
              hy: '«ir a + infinitivo» բայական կառույց չէ՝ արտահայտում է տեղաշարժ և նպատակ։'
            }
          ],
          [
            { es: 'He estudiado.', hy: 'Սովորել եմ։' },
            {
              es: 'Es un tiempo compuesto, no una perífrasis verbal en la clasificación escolar habitual.',
              hy: 'Բաղադրյալ ժամանակ է, ոչ թե բայական կառույց՝ դպրոցական սովորական դասակարգմամբ։'
            }
          ]
        ]
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: {
              es: '1. Identifica la perífrasis verbal en «Los alumnos tienen que preparar el examen».',
              hy: '1. Որոշի՛ր բայական կառույցը «Los alumnos tienen que preparar el examen» նախադասության մեջ։'
            },
            a: {
              es: '«Tienen que preparar». Es una perífrasis modal de obligación.',
              hy: '«Tienen que preparar»՝ պարտականություն արտահայտող եղանակային կառույց է։'
            }
          },
          {
            q: {
              es: '2. ¿Qué expresa «Estoy haciendo los deberes»?',
              hy: '2. Ի՞նչ է արտահայտում «Estoy haciendo los deberes» բայական կառույցը։'
            },
            a: {
              es: 'Una acción en desarrollo. Es una perífrasis aspectual durativa.',
              hy: 'Արտահայտում է ընթացքի մեջ գտնվող գործողություն։ Ընթացք արտահայտող կառույց է։'
            }
          },
          {
            q: {
              es: '3. ¿Qué tipo de perífrasis es «Volvió a llamar»?',
              hy: '3. Ի՞նչ տեսակի բայական կառույց է «Volvió a llamar»-ը։'
            },
            a: {
              es: 'Perífrasis aspectual reiterativa, porque indica la repetición de una acción.',
              hy: 'Կրկնություն արտահայտող կառույց է, քանի որ գործողությունը նորից կատարվել է։'
            }
          },
          {
            q: {
              es: '4. ¿Qué tipo de perífrasis es «Acabo de comer»?',
              hy: '4. Ի՞նչ տեսակի բայական կառույց է «Acabo de comer»-ը։'
            },
            a: {
              es: 'Perífrasis aspectual que expresa una acción recién terminada.',
              hy: 'Արտահայտում է հենց նոր ավարտված գործողություն։'
            }
          }
        ]
      }
    ]
  },

  // 7. TEMA 1. LA COMUNICACIÓN Y LOS TEXTOS
  {
    id: 'p1-s7',
    num: '07',
    title: { es: '7. Tema 1. La comunicación y los textos', hy: '7. Թեմա 1. Հաղորդակցությունը և տեքստերը' },
    blocks: [
      { type: 'h3', es: '7.1. Comunicación verbal y no verbal', hy: '7.1. Բառային և ոչ բառային հաղորդակցություն' },
      {
        type: 'p',
        es: 'Comunicación verbal: utiliza palabras, de forma oral o escrita.',
        hy: 'Բառային հաղորդակցությունն իրականացվում է բառերի միջոցով՝ բանավոր կամ գրավոր։'
      },
      {
        type: 'p',
        es: 'Comunicación no verbal: utiliza gestos, imágenes, señales, movimientos o sonidos no lingüísticos.',
        hy: 'Ոչ բառային հաղորդակցությունն իրականացվում է ժեստերի, պատկերների, նշանների, շարժումների կամ ոչ լեզվական ձայների միջոցով։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Comunicación verbal', hy: 'Բառային հաղորդակցություն' },
          { es: 'Comunicación no verbal', hy: 'Ոչ բառային հաղորդակցություն' }
        ],
        rows: [
          [{ es: 'Una conversación', hy: 'Զրույց' }, { es: 'Una sonrisa', hy: 'Ժպիտ' }],
          [{ es: 'Una carta', hy: 'Նամակ' }, { es: 'Un gesto', hy: 'Ժեստ' }],
          [{ es: 'Una llamada', hy: 'Հեռախոսազանգ' }, { es: 'Un semáforo', hy: 'Լուսացույց' }],
          [{ es: 'Un mensaje escrito', hy: 'Գրավոր հաղորդագրություն' }, { es: 'Un abrazo', hy: 'Գրկախառնություն' }]
        ]
      },
      { type: 'h3', es: '7.2. ¿Qué es un texto?', hy: '7.2. Ի՞նչ է տեքստը' },
      {
        type: 'p',
        es: 'Un texto es una unidad de comunicación que transmite un mensaje completo y tiene una intención comunicativa.',
        hy: 'Տեքստը հաղորդակցության միավոր է, որը փոխանցում է ամբողջական հաղորդագրություն և ունի որոշակի հաղորդակցական նպատակ։'
      },
      { type: 'h4', es: 'Propiedades del texto', hy: 'Տեքստի հատկությունները' },
      {
        type: 'grid',
        cols: 3,
        items: [
          {
            title: { es: 'Adecuación', hy: 'Համապատասխանություն' },
            body: {
              es: 'El texto debe adaptarse al receptor, a la situación y a la intención comunicativa.',
              hy: 'Տեքստը պետք է համապատասխանի ստացողին, իրավիճակին և հաղորդակցության նպատակին։'
            },
            list: [
              { es: 'A un amigo: Hola, ¿qué tal?', hy: 'Ընկերոջը՝ Բարև, ինչպե՞ս ես։' },
              { es: 'A un director: Buenos días, ¿cómo está usted?', hy: 'Տնօրենին՝ Բարի օր, ինչպե՞ս եք։' }
            ]
          },
          {
            title: { es: 'Coherencia', hy: 'Իմաստային ամբողջականություն' },
            body: {
              es: 'Las ideas del texto deben estar relacionadas entre sí y tener un sentido lógico.',
              hy: 'Տեքստի մտքերը պետք է կապված լինեն միմյանց հետ և տրամաբանական իմաստ ունենան։'
            }
          },
          {
            title: { es: 'Cohesión', hy: 'Կապակցվածություն' },
            body: {
              es: 'Las palabras y oraciones deben estar conectadas mediante recursos lingüísticos, como pronombres, sinónimos y conectores.',
              hy: 'Բառերը և նախադասությունները պետք է կապված լինեն լեզվական միջոցներով, օրինակ՝ դերանուններով, հոմանիշներով և կապակցող բառերով։'
            }
          }
        ]
      },
      {
        type: 'note',
        label: { es: 'Ejemplo de cohesión', hy: 'Կապակցվածության օրինակ' },
        es: '«Ana compró un libro. Después, lo leyó en casa.» — «Después» conecta las acciones y «lo» sustituye al sustantivo «libro».',
        hy: '«Անան գիրք գնեց։ Այնուհետև այն կարդաց տանը։» — «Después»-ը կապակցում է գործողությունները, իսկ «lo»-ն փոխարինում է «libro» գոյականին։'
      },
      { type: 'h3', es: '7.3. Tipos de textos', hy: '7.3. Տեքստերի տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Finalidad', hy: 'Նպատակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Narrativo', hy: 'Պատմողական' }, { es: 'Contar acontecimientos', hy: 'Պատմել իրադարձություններ' }, { es: 'Cuento, novela', hy: 'Պատմվածք, վեպ' }],
          [{ es: 'Descriptivo', hy: 'Նկարագրական' }, { es: 'Describir una persona, objeto o lugar', hy: 'Նկարագրել անձ, առարկա կամ վայր' }, { es: 'Descripción de una ciudad', hy: 'Քաղաքի նկարագրություն' }],
          [{ es: 'Dialogado', hy: 'Երկխոսական' }, { es: 'Presentar una conversación', hy: 'Ներկայացնել զրույց' }, { es: 'Entrevista, conversación', hy: 'Հարցազրույց, զրույց' }],
          [{ es: 'Expositivo', hy: 'Բացատրական' }, { es: 'Explicar e informar', hy: 'Բացատրել և տեղեկացնել' }, { es: 'Libro de ciencias', hy: 'Գիտական դասագիրք' }],
          [{ es: 'Argumentativo', hy: 'Փաստարկային' }, { es: 'Justificar una opinión', hy: 'Հիմնավորել կարծիքը' }, { es: 'Artículo de opinión', hy: 'Կարծիքի հոդված' }],
          [{ es: 'Instructivo', hy: 'Հրահանգային' }, { es: 'Dar instrucciones', hy: 'Տալ հրահանգներ' }, { es: 'Receta, instrucciones', hy: 'Բաղադրատոմս, հրահանգներ' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Texto narrativo', hy: 'Պատմողական տեքստ' },
            body: {
              es: 'Ayer, Pablo salió de casa, tomó el autobús y llegó al estadio.',
              hy: 'Երեկ Պաբլոն դուրս եկավ տնից, նստեց ավտոբուս և հասավ մարզադաշտ։'
            }
          },
          {
            title: { es: 'Texto descriptivo', hy: 'Նկարագրական տեքստ' },
            body: {
              es: 'La casa era pequeña, luminosa y tenía un jardín precioso.',
              hy: 'Տունը փոքր էր, լուսավոր և ուներ գեղեցիկ այգի։'
            }
          },
          {
            title: { es: 'Texto dialogado', hy: 'Երկխոսական տեքստ' },
            body: {
              es: '— ¿Dónde está la biblioteca? — Está al lado del colegio.',
              hy: '— Որտե՞ղ է գրադարանը։ — Դպրոցի կողքին է։'
            }
          },
          {
            title: { es: 'Texto expositivo', hy: 'Բացատրական տեքստ' },
            body: {
              es: 'La Tierra gira alrededor del Sol. Este movimiento se llama traslación.',
              hy: 'Երկիրը պտտվում է Արեգակի շուրջ։ Այս շարժումը կոչվում է ուղեծրային շարժում։'
            }
          },
          {
            title: { es: 'Texto argumentativo', hy: 'Փաստարկային տեքստ' },
            body: {
              es: 'Creo que todos los niños deberían practicar deporte, porque mejora la salud y favorece el trabajo en equipo.',
              hy: 'Կարծում եմ, որ բոլոր երեխաները պետք է սպորտով զբաղվեն, որովհետև դա բարելավում է առողջությունը և նպաստում թիմային աշխատանքին։'
            }
          },
          {
            title: { es: 'Texto instructivo', hy: 'Հրահանգային տեքստ' },
            body: {
              es: 'Primero, abre el libro. Después, lee el texto y responde a las preguntas.',
              hy: 'Սկզբում բացի՛ր գիրքը։ Այնուհետև կարդա՛ տեքստը և պատասխանի՛ր հարցերին։'
            }
          }
        ]
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: {
              es: '1. ¿Cuáles son las tres propiedades fundamentales del texto?',
              hy: '1. Որո՞նք են տեքստի երեք հիմնական հատկությունները։'
            },
            a: {
              es: 'Adecuación, coherencia y cohesión.',
              hy: 'Համապատասխանություն, իմաստային ամբողջականություն և կապակցվածություն։'
            }
          },
          {
            q: {
              es: '2. ¿Qué tipo de texto cuenta acontecimientos protagonizados por personajes?',
              hy: '2. Ո՞ր տեքստն է պատմում հերոսների հետ տեղի ունեցած իրադարձությունների մասին։'
            },
            a: { es: 'El texto narrativo.', hy: 'Պատմողական տեքստը։' }
          },
          {
            q: {
              es: '3. ¿Qué tipo de texto pretende convencer al receptor?',
              hy: '3. Ո՞ր տեքստի նպատակն է համոզել ընթերցողին։'
            },
            a: { es: 'El texto argumentativo.', hy: 'Փաստարկային տեքստը։' }
          },
          {
            q: {
              es: '4. ¿Qué propiedad permite que las ideas tengan un sentido lógico?',
              hy: '4. Ո՞ր հատկությունն է ապահովում մտքերի տրամաբանական կապը։'
            },
            a: { es: 'La coherencia.', hy: 'Իմաստային ամբողջականությունը։' }
          }
        ]
      }
    ]
  },

  // 8. TEMA 6. LA LENGUA COMO SISTEMA
  {
    id: 'p1-s8',
    num: '08',
    title: { es: '8. Tema 6. La lengua como sistema', hy: '8. Թեմա 6. Լեզուն որպես համակարգ' },
    blocks: [
      { type: 'h3', es: '8.1. Lenguaje, lengua y habla', hy: '8.1. Լեզվական ունակություն, լեզու և խոսք' },
      {
        type: 'p',
        es: 'Es fundamental saber diferenciar estos tres conceptos.',
        hy: 'Այս երեք հասկացությունները պետք է կարողանալ տարբերակել։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Concepto', hy: 'Հասկացություն' },
          { es: 'Definición', hy: 'Սահմանում' }
        ],
        rows: [
          [
            { es: 'Lenguaje', hy: 'Լեզվական ունակություն' },
            {
              es: 'Capacidad humana para comunicarse mediante signos.',
              hy: 'Նշանների միջոցով հաղորդակցվելու մարդկային ունակություն։'
            }
          ],
          [
            { es: 'Lengua', hy: 'Լեզու' },
            {
              es: 'Sistema de signos y reglas compartido por una comunidad.',
              hy: 'Որոշակի համայնքի կողմից օգտագործվող լեզվական համակարգ։'
            }
          ],
          [
            { es: 'Habla', hy: 'Խոսք' },
            {
              es: 'Uso individual y concreto de una lengua.',
              hy: 'Լեզվի անհատական և կոնկրետ օգտագործում։'
            }
          ]
        ]
      },
      {
        type: 'note',
        label: { es: 'Ejemplo', hy: 'Օրինակ' },
        es: 'El español es una lengua. La manera particular en la que una persona habla español es su habla.',
        hy: 'Իսպաներենը լեզու է։ Իսկ այն եղանակը, որով կոնկրետ մարդն օգտագործում է իսպաներենը, նրա անհատական խոսքն է։'
      },
      { type: 'h3', es: '8.2. El signo lingüístico', hy: '8.2. Լեզվական նշան' },
      {
        type: 'p',
        es: 'El signo lingüístico está formado por un significante y un significado.',
        hy: 'Լեզվական նշանը կազմված է նշանակիչից և նշանակյալից։'
      },
      {
        type: 'diagram-signo',
        title: { es: 'Signo lingüístico', hy: 'Լեզվական նշան' },
        left: {
          label: { es: 'Significante', hy: 'Նշանակիչ' },
          example: 'Á-r-b-o-l',
          desc: { es: 'La forma sonora o escrita', hy: 'Բառի հնչյունային կամ գրավոր ձևը' }
        },
        right: {
          label: { es: 'Significado', hy: 'Նշանակյալ' },
          example: { es: 'Planta de tronco leñoso y ramas', hy: 'Ծառի մտային պատկերը' },
          desc: { es: 'El concepto mental', hy: 'Մտքում ձևավորվող հասկացությունը' }
        }
      },
      {
        type: 'p',
        es: 'Significante: la forma sonora del signo, que puede representarse mediante letras.',
        hy: 'Նշանակիչը բառի հնչյունային ձևն է, որը կարող է ներկայացվել տառերով։'
      },
      {
        type: 'p',
        es: 'Significado: la idea o el concepto que asociamos al significante.',
        hy: 'Նշանակյալը այն գաղափարն է, որը կապում ենք բառի հետ։'
      },
      { type: 'h3', es: '8.3. Las unidades de la lengua', hy: '8.3. Լեզվի միավորները' },
      {
        type: 'chain',
        steps: [
          { term: { es: 'Fonema', hy: 'Հնչույթ' }, example: { es: '/p/', hy: '/p/' } },
          { term: { es: 'Morfema', hy: 'Ձևույթ' }, example: { es: '-s', hy: '-s' } },
          { term: { es: 'Palabra', hy: 'Բառ' }, example: { es: 'Perros', hy: 'Շներ' } },
          { term: { es: 'Sintagma', hy: 'Բառակապակցություն' }, example: { es: 'Los perros pequeños', hy: 'Փոքր շները' } },
          { term: { es: 'Oración', hy: 'Նախադասություն' }, example: { es: 'Los perros pequeños juegan.', hy: 'Փոքր շները խաղում են։' } },
          { term: { es: 'Texto', hy: 'Տեքստ' }, example: { es: 'Conjunto organizado de enunciados', hy: 'Կազմակերպված արտահայտությունների ամբողջություն' } }
        ]
      },
      {
        type: 'list',
        items: [
          {
            es: 'Fonema: unidad mínima sin significado propio que permite distinguir palabras (ejemplos: pala / bala; casa / pasa).',
            hy: 'Հնչույթը լեզվի փոքրագույն միավորն է, որը չունի ինքնուրույն իմաստ, բայց տարբերակում է բառերը (pala / bala, casa / pasa)։'
          },
          {
            es: 'Morfema: unidad mínima que posee significado léxico o gramatical.',
            hy: 'Ձևույթը իմաստ ունեցող լեզվական փոքրագույն միավորն է։'
          },
          {
            es: 'Palabra: unidad lingüística que puede estar formada por uno o varios morfemas.',
            hy: 'Բառը լեզվական միավոր է, որը կարող է կազմված լինել մեկ կամ մի քանի ձևույթներից։'
          },
          {
            es: 'Sintagma: palabra o grupo de palabras que funciona como una unidad.',
            hy: 'Բառակապակցությունը մեկ բառ է կամ բառերի խումբ, որը գործում է որպես մեկ ամբողջություն։'
          },
          {
            es: 'Oración: unidad gramatical que presenta una predicación, generalmente mediante un verbo.',
            hy: 'Նախադասությունը քերականական միավոր է, որը սովորաբար բայի միջոցով արտահայտում է միտք։'
          }
        ]
      },
      { type: 'h3', es: '8.4. Lexema y morfemas', hy: '8.4. Արմատ և ձևույթներ' },
      {
        type: 'p',
        es: 'Lexema o raíz: aporta el significado léxico principal de la palabra.',
        hy: 'Արմատը փոխանցում է բառի հիմնական բառային իմաստը։'
      },
      {
        type: 'p',
        es: 'Morfemas: pueden aportar información gramatical o formar nuevas palabras.',
        hy: 'Ձևույթները կարող են տալ քերականական տեղեկություն կամ կազմել նոր բառեր։'
      },
      {
        type: 'morph-box',
        title: { es: 'Ejemplo: Niñas', hy: 'Օրինակ՝ Niñas (աղջիկներ)' },
        parts: [
          { text: 'Niñ-', role: { es: 'Lexema', hy: 'Արմատ' } },
          { text: '-a', role: { es: 'Morfema de género', hy: 'Իգական սեռ' } },
          { text: '-s', role: { es: 'Morfema de número', hy: 'Հոգնակի թիվ' } }
        ]
      },
      { type: 'h4', es: 'Tipos de morfemas', hy: 'Ձևույթների տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Función', hy: 'Գործառույթ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [
            { es: 'Flexivos', hy: 'Քերականական (Flexivos)' },
            { es: 'Cambian el género, el número o las características verbales', hy: 'Փոխում են սեռը, թիվը կամ բայական հատկանիշները' },
            { es: 'Gat-o-s', hy: 'Gat-o-s (կատուներ)' }
          ],
          [
            { es: 'Derivativos: prefijos', hy: 'Բառակազմական՝ նախածանցներ' },
            { es: 'Se añaden delante de la raíz', hy: 'Ավելանում են արմատից առաջ' },
            { es: 'Des-hacer', hy: 'Des-hacer (քանդել)' }
          ],
          [
            { es: 'Derivativos: sufijos', hy: 'Բառակազմական՝ վերջածանցներ' },
            { es: 'Se añaden detrás de la raíz', hy: 'Ավելանում են արմատից հետո' },
            { es: 'Pan-adero', hy: 'Pan-adero (հացթուխ)' }
          ]
        ]
      },
      { type: 'h4', es: 'Ejemplos de análisis', hy: 'Վերլուծության օրինակներ' },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Lexema', hy: 'Արմատ' },
          { es: 'Morfemas', hy: 'Ձևույթներ' }
        ],
        rows: [
          [{ es: 'Gatos', hy: 'Կատուներ' }, { es: 'Gat-', hy: 'Gat-' }, { es: '-o, -s', hy: '-o, -s' }],
          [{ es: 'Niñas', hy: 'Աղջիկներ' }, { es: 'Niñ-', hy: 'Niñ-' }, { es: '-a, -s', hy: '-a, -s' }],
          [{ es: 'Desleal', hy: 'Անհավատարիմ' }, { es: 'Leal', hy: 'Leal' }, { es: 'Des-', hy: 'Des-' }],
          [{ es: 'Librería', hy: 'Գրախանութ' }, { es: 'Libr-', hy: 'Libr-' }, { es: '-ería', hy: '-ería' }],
          [{ es: 'Imposible', hy: 'Անհնար' }, { es: 'Posible', hy: 'Posible' }, { es: 'Im-', hy: 'Im-' }]
        ]
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: {
              es: '1. ¿Qué diferencia hay entre fonema y morfema?',
              hy: '1. Ի՞նչ տարբերություն կա հնչույթի և ձևույթի միջև։'
            },
            a: {
              es: 'El fonema no posee significado propio, mientras que el morfema posee significado léxico o gramatical.',
              hy: 'Հնչույթը չունի ինքնուրույն իմաստ, իսկ ձևույթն ունի բառային կամ քերականական իմաստ։'
            }
          },
          {
            q: {
              es: '2. Identifica el lexema y los morfemas de «gatitas».',
              hy: '2. Որոշի՛ր «gatitas» բառի արմատն ու ձևույթները։'
            },
            a: {
              es: 'Gat- es el lexema; -it- es un morfema derivativo diminutivo; -a es un morfema flexivo de género y -s es un morfema flexivo de número.',
              hy: 'Gat-ը արմատն է, -it-ը՝ փոքրացուցիչ ածանց, -a-ն՝ իգական սեռի, իսկ -s-ը՝ հոգնակի թվի ձևույթն է։'
            }
          },
          {
            q: {
              es: '3. ¿Qué diferencia hay entre lengua y habla?',
              hy: '3. Ի՞նչ տարբերություն կա լեզվի և խոսքի միջև։'
            },
            a: {
              es: 'La lengua es un sistema compartido por una comunidad, mientras que el habla es el uso individual de ese sistema.',
              hy: 'Լեզուն ընդհանուր համակարգ է, իսկ խոսքը այդ համակարգի անհատական օգտագործումն է։'
            }
          }
        ]
      }
    ]
  },

  // 9. TEMA 7. PALABRAS Y SIGNIFICADOS
  {
    id: 'p1-s9',
    num: '09',
    title: { es: '9. Tema 7. Palabras y significados', hy: '9. Թեմա 7. Բառերը և դրանց իմաստները' },
    blocks: [
      { type: 'h3', es: '9.1. Sinonimia', hy: '9.1. Հոմանիշություն' },
      {
        type: 'p',
        es: 'Los sinónimos son palabras que tienen un significado igual o parecido.',
        hy: 'Հոմանիշները նույն կամ նման իմաստ ունեցող բառերն են։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Sinónimo', hy: 'Հոմանիշ' }
        ],
        rows: [
          [{ es: 'Bonito', hy: 'Գեղեցիկ' }, { es: 'Hermoso', hy: 'Չքնաղ / գեղեցիկ' }],
          [{ es: 'Rápido', hy: 'Արագ' }, { es: 'Veloz', hy: 'Արագաշարժ' }],
          [{ es: 'Feliz', hy: 'Երջանիկ' }, { es: 'Contento', hy: 'Ուրախ / գոհ' }],
          [{ es: 'Comenzar', hy: 'Սկսել' }, { es: 'Empezar', hy: 'Սկսել' }],
          [{ es: 'Terminar', hy: 'Ավարտել' }, { es: 'Acabar', hy: 'Վերջացնել' }],
          [{ es: 'Inteligente', hy: 'Խելացի' }, { es: 'Listo', hy: 'Խելամիտ' }]
        ]
      },
      { type: 'h3', es: '9.2. Antonimia', hy: '9.2. Հականիշություն' },
      {
        type: 'p',
        es: 'Los antónimos son palabras que tienen significados opuestos.',
        hy: 'Հականիշները հակառակ իմաստ ունեցող բառերն են։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Antónimo', hy: 'Հականիշ' }
        ],
        rows: [
          [{ es: 'Alto', hy: 'Բարձր' }, { es: 'Bajo', hy: 'Ցածր' }],
          [{ es: 'Grande', hy: 'Մեծ' }, { es: 'Pequeño', hy: 'Փոքր' }],
          [{ es: 'Fácil', hy: 'Հեշտ' }, { es: 'Difícil', hy: 'Դժվար' }],
          [{ es: 'Alegría', hy: 'Ուրախություն' }, { es: 'Tristeza', hy: 'Տխրություն' }],
          [{ es: 'Cerca', hy: 'Մոտ' }, { es: 'Lejos', hy: 'Հեռու' }],
          [{ es: 'Entrar', hy: 'Մտնել' }, { es: 'Salir', hy: 'Դուրս գալ' }],
          [{ es: 'Generoso', hy: 'Առատաձեռն' }, { es: 'Egoísta', hy: 'Եսասեր' }]
        ]
      },
      { type: 'h3', es: '9.3. Monosemia', hy: '9.3. Միիմաստություն' },
      {
        type: 'p',
        es: 'Una palabra monosémica tiene un solo significado. Ejemplos: termómetro, oxígeno, hipotenusa.',
        hy: 'Միիմաստ բառը ունի մեկ իմաստ։ Օրինակներ՝ ջերմաչափ, թթվածին, ներքնաձիգ։'
      },
      { type: 'h3', es: '9.4. Polisemia', hy: '9.4. Բազմիմաստություն' },
      {
        type: 'p',
        es: 'Una palabra polisémica tiene varios significados relacionados entre sí.',
        hy: 'Բազմիմաստ բառն ունի մի քանի փոխկապակցված իմաստներ։'
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Hoja', hy: 'Տերև / թերթ / շեղբ' },
            list: [
              { es: 'Hoja de un árbol.', hy: 'Ծառի տերև։' },
              { es: 'Hoja de papel.', hy: 'Թղթի թերթ։' },
              { es: 'Hoja de un cuchillo.', hy: 'Դանակի շեղբ։' }
            ]
          },
          {
            title: { es: 'Cabeza', hy: 'Գլուխ' },
            list: [
              { es: 'Cabeza de una persona.', hy: 'Մարդու գլուխ։' },
              { es: 'Cabeza de una organización.', hy: 'Կազմակերպության ղեկավար։' },
              { es: 'Cabeza de una fila.', hy: 'Շարքի սկիզբ։' }
            ]
          }
        ]
      },
      { type: 'h3', es: '9.5. Homonimia', hy: '9.5. Համանունություն' },
      {
        type: 'p',
        es: 'Las palabras homónimas tienen la misma forma escrita o sonora, pero significados diferentes y orígenes distintos.',
        hy: 'Համանունները նույն գրավոր կամ հնչյունային ձևն ունեցող, սակայն տարբեր իմաստներ և ծագում ունեցող բառերն են։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Homógrafas', hy: 'Համագիրներ' }, { es: 'Vino / vino', hy: 'Vino / vino' }, { es: 'Bebida / verbo venir', hy: 'Գինի / եկավ' }],
          [{ es: 'Homógrafas', hy: 'Համագիրներ' }, { es: 'Sal / sal', hy: 'Sal / sal' }, { es: 'Sustancia / verbo salir', hy: 'Աղ / դո՛ւրս արի' }],
          [{ es: 'Homófonas', hy: 'Համահունչեր' }, { es: 'Hola / ola', hy: 'Hola / ola' }, { es: 'Saludo / onda del mar', hy: 'Բարև / ալիք' }],
          [{ es: 'Homófonas', hy: 'Համահունչեր' }, { es: 'Vaca / baca', hy: 'Vaca / baca' }, { es: 'Animal / portaequipajes del coche', hy: 'Կով / մեքենայի տանիքի բեռնակիր' }],
          [{ es: 'Homófonas', hy: 'Համահունչեր' }, { es: 'Bello / vello', hy: 'Bello / vello' }, { es: 'Hermoso / pelo fino del cuerpo', hy: 'Գեղեցիկ / մարմնի բարակ մազեր' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Diferencia entre polisemia y homonimia', hy: 'Բազմիմաստության և համանունության տարբերությունը' },
        es: 'En la polisemia, los significados de una misma palabra están relacionados; en la homonimia se trata de palabras distintas que coinciden en la forma.',
        hy: 'Բազմիմաստության դեպքում մեկ բառի իմաստները փոխկապակցված են, իսկ համանունության դեպքում տարբեր բառերի ձևերը համընկնում են։'
      },
      { type: 'h3', es: '9.6. Hiperónimos e hipónimos', hy: '9.6. Ընդհանուր և մասնավոր իմաստ ունեցող բառեր' },
      {
        type: 'p',
        es: 'Hiperónimo: palabra de significado general que incluye otras palabras.',
        hy: 'Հիպերոնիմ՝ ընդհանուր իմաստ ունեցող բառ, որն ընդգրկում է այլ բառերի իմաստները։'
      },
      {
        type: 'p',
        es: 'Hipónimo: palabra cuyo significado está incluido en el de otra más general.',
        hy: 'Հիպոնիմ՝ ավելի մասնավոր իմաստ ունեցող բառ։'
      },
      {
        type: 'hyperonym-box',
        parent: { es: 'Fruta (Hiperónimo)', hy: 'Միրգ (Ընդհանուր իմաստ ունեցող բառ)' },
        childrenLabel: { es: 'Hipónimos', hy: 'Մասնավոր իմաստ ունեցող բառեր' },
        children: [
          { es: 'Manzana', hy: 'Խնձոր' },
          { es: 'Pera', hy: 'Տանձ' },
          { es: 'Plátano', hy: 'Բանան' },
          { es: 'Naranja', hy: 'Նարինջ' }
        ]
      },
      {
        type: 'list',
        label: { es: 'Otros ejemplos', hy: 'Այլ օրինակներ' },
        items: [
          { es: 'Animal → perro, gato, caballo.', hy: 'Կենդանի → շուն, կատու, ձի։' },
          { es: 'Deporte → fútbol, tenis, baloncesto.', hy: 'Սպորտ → ֆուտբոլ, թենիս, բասկետբոլ։' },
          { es: 'Vehículo → coche, autobús, motocicleta.', hy: 'Փոխադրամիջոց → մեքենա, ավտոբուս, մոտոցիկլետ։' }
        ]
      },
      { type: 'h3', es: '9.7. Campo semántico y familia léxica', hy: '9.7. Իմաստային դաշտ և բառակազմական ընտանիք' },
      {
        type: 'p',
        es: 'Campo semántico: conjunto de palabras de la misma categoría gramatical que comparten una parte de su significado. Ejemplo: fútbol, tenis, baloncesto, natación.',
        hy: 'Իմաստային դաշտ՝ նույն խոսքի մասին պատկանող բառերի խումբ, որոնք ունեն ընդհանուր իմաստային հատկանիշ։ Օրինակ՝ ֆուտբոլ, թենիս, բասկետբոլ, լող։'
      },
      {
        type: 'p',
        es: 'Familia léxica: conjunto de palabras que comparten una misma raíz. Ejemplo: pan, panadero, panadería, panecillo.',
        hy: 'Բառակազմական ընտանիք՝ միևնույն արմատն ունեցող բառերի խումբ։ Օրինակ՝ pan, panadero, panadería, panecillo։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Campo semántico', hy: 'Իմաստային դաշտ' },
          { es: 'Familia léxica', hy: 'Բառակազմական ընտանիք' }
        ],
        rows: [
          [{ es: 'Casa, piso, apartamento', hy: 'Տուն, բնակարան' }, { es: 'Casa, casita, caserío', hy: 'Casa, casita, caserío' }],
          [{ es: 'Libro, revista, periódico', hy: 'Գիրք, ամսագիր, թերթ' }, { es: 'Libro, librero, librería', hy: 'Libro, librero, librería' }],
          [{ es: 'Flor, árbol, arbusto', hy: 'Ծաղիկ, ծառ, թուփ' }, { es: 'Flor, florero, florista', hy: 'Flor, florero, florista' }]
        ]
      },
      { type: 'h3', es: '9.8. Denotación y connotación', hy: '9.8. Ուղղակի և փոխաբերական իմաստ' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Denotación', hy: 'Ուղղակի իմաստ' },
            body: {
              es: 'Es el significado objetivo y básico de una palabra.',
              hy: 'Բառի հիմնական, ուղղակի իմաստն է։'
            },
            list: [
              { es: 'Corazón: órgano que impulsa la sangre.', hy: 'Սիրտ՝ արյան շրջանառությունն ապահովող օրգան։' }
            ]
          },
          {
            title: { es: 'Connotación', hy: 'Հավելյալ կամ փոխաբերական իմաստ' },
            body: {
              es: 'Es el conjunto de significados asociados, subjetivos, culturales o afectivos de una palabra.',
              hy: 'Բառի հետ կապված լրացուցիչ, զգացմունքային կամ մշակութային իմաստն է։'
            },
            list: [
              { es: 'Tiene un gran corazón. (Es una persona muy bondadosa.)', hy: 'Նա շատ բարի մարդ է։' }
            ]
          }
        ]
      },
      { type: 'h3', es: '9.9. Formación de palabras', hy: '9.9. Բառակազմություն' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Definición', hy: 'Սահմանում' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [
            { es: 'Simples', hy: 'Պարզ' },
            { es: 'No se forman mediante derivación ni composición', hy: 'Չեն կազմվում ածանցմամբ կամ բարդացմամբ' },
            { es: 'Pan, sol, mesa', hy: 'Հաց, արև, սեղան' }
          ],
          [
            { es: 'Derivadas', hy: 'Ածանցավոր' },
            { es: 'Se forman mediante prefijos o sufijos derivativos', hy: 'Կազմվում են բառակազմական նախածանցներով կամ վերջածանցներով' },
            { es: 'Panadero, deshacer', hy: 'Հացթուխ, քանդել' }
          ],
          [
            { es: 'Compuestas', hy: 'Բարդ' },
            { es: 'Se forman uniendo dos o más bases léxicas', hy: 'Կազմվում են երկու կամ ավելի բառային հիմքերի միացմամբ' },
            { es: 'Paraguas, sacapuntas', hy: 'Հովանոց, սրիչ' }
          ],
          [
            { es: 'Parasintéticas', hy: 'Պարասինթետիկ' },
            { es: 'Combinan determinados procesos de formación simultáneamente', hy: 'Միաժամանակ համադրում են բառակազմական տարբեր գործընթացներ' },
            { es: 'Enrojecer, aterrizar', hy: 'Կարմրել, վայրէջք կատարել' }
          ]
        ]
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. ¿Qué relación semántica existe entre «feliz» y «contento»?', hy: '1. Ի՞նչ իմաստային կապ կա «feliz» և «contento» բառերի միջև։' },
            a: { es: 'Sinonimia, porque tienen significados semejantes.', hy: 'Հոմանիշություն, քանի որ ունեն նման իմաստներ։' }
          },
          {
            q: { es: '2. ¿Qué relación existe entre «entrar» y «salir»?', hy: '2. Ի՞նչ կապ կա «entrar» և «salir» բառերի միջև։' },
            a: { es: 'Antonimia, porque expresan acciones opuestas.', hy: 'Հականիշություն, քանի որ հակառակ գործողություններ են արտահայտում։' }
          },
          {
            q: { es: '3. ¿Por qué «hoja» es una palabra polisémica?', hy: '3. Ինչո՞ւ է «hoja»-ն բազմիմաստ բառ։' },
            a: { es: 'Porque tiene varios significados relacionados, como hoja de árbol y hoja de papel.', hy: 'Քանի որ ունի մի քանի փոխկապակցված իմաստներ՝ ծառի տերև և թղթի թերթ։' }
          },
          {
            q: { es: '4. ¿Qué es «animal» respecto a «perro» y «gato»?', hy: '4. Ի՞նչ է «animal» բառը «perro» և «gato» բառերի նկատմամբ։' },
            a: { es: 'Es un hiperónimo, porque incluye el significado de ambas palabras.', hy: 'Ընդհանուր իմաստ ունեցող բառ է, քանի որ ընդգրկում է երկու բառերի իմաստները։' }
          },
          {
            q: { es: '5. ¿Qué forman «mar, marino, marinero, marítimo»?', hy: '5. Ի՞նչ են կազմում «mar, marino, marinero, marítimo» բառերը։' },
            a: { es: 'Una familia léxica, porque comparten una raíz de origen común.', hy: 'Բառակազմական ընտանիք են, քանի որ ունեն ընդհանուր ծագման արմատ։' }
          },
          {
            q: { es: '6. ¿Qué tipo de palabra es «sacapuntas» según su formación?', hy: '6. Ի՞նչ տեսակի բառ է «sacapuntas»-ը ըստ կազմության։' },
            a: { es: 'Una palabra compuesta, porque se forma mediante la unión de «sacar» y «puntas».', hy: 'Բարդ բառ է, քանի որ կազմված է երկու բառային հիմքերից։' }
          }
        ]
      }
    ]
  },

  // 10. TEMA 10. INTRODUCCIÓN A LA LITERATURA
  {
    id: 'p1-s10',
    num: '10',
    title: { es: '10. Tema 10. Introducción a la literatura', hy: '10. Թեմա 10. Գրականության ներածություն' },
    blocks: [
      { type: 'h3', es: '10.1. ¿Qué es la literatura?', hy: '10.1. Ի՞նչ է գրականությունը' },
      {
        type: 'p',
        es: 'La literatura es el arte que utiliza la palabra como medio de expresión para transmitir ideas, emociones, sentimientos o historias.',
        hy: 'Գրականությունը արվեստի տեսակ է, որն օգտագործում է բառը որպես արտահայտման միջոց՝ գաղափարներ, զգացմունքներ և պատմություններ փոխանցելու համար։'
      },
      {
        type: 'p',
        es: 'En los textos literarios suele predominar la función poética del lenguaje.',
        hy: 'Գրական տեքստերում սովորաբար գերակշռում է լեզվի գեղարվեստական գործառույթը։'
      },
      { type: 'h3', es: '10.2. Literatura oral y escrita', hy: '10.2. Բանավոր և գրավոր գրականություն' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Literatura oral', hy: 'Բանավոր գրականություն' },
            list: [
              { es: 'Se transmite oralmente.', hy: 'Փոխանցվում է բանավոր։' },
              { es: 'Leyendas, canciones populares, refranes.', hy: 'Լեգենդներ, ժողովրդական երգեր, ասացվածքներ։' }
            ]
          },
          {
            title: { es: 'Literatura escrita', hy: 'Գրավոր գրականություն' },
            list: [
              { es: 'Se transmite mediante textos escritos.', hy: 'Փոխանցվում է գրավոր։' },
              { es: 'Novelas, poemas, obras teatrales.', hy: 'Վեպեր, բանաստեղծություններ, թատերական ստեղծագործություններ։' }
            ]
          }
        ]
      },
      { type: 'h3', es: '10.3. Literatura popular y culta', hy: '10.3. Ժողովրդական և հեղինակային գրականություն' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Literatura popular', hy: 'Ժողովրդական գրականություն' },
            body: {
              es: 'Suele transmitirse de generación en generación, frecuentemente de forma oral y con autor desconocido.',
              hy: 'Սովորաբար փոխանցվում է սերնդից սերունդ, հաճախ բանավոր եղանակով և անհայտ հեղինակով։'
            }
          },
          {
            title: { es: 'Literatura culta', hy: 'Հեղինակային գրականություն' },
            body: {
              es: 'Generalmente está creada por un autor conocido y presenta una elaboración artística consciente.',
              hy: 'Սովորաբար ստեղծվում է հայտնի հեղինակի կողմից և ունի գիտակցված գեղարվեստական մշակում։'
            }
          }
        ]
      },
      { type: 'h3', es: '10.4. Los géneros literarios', hy: '10.4. Գրական ժանրերը' },
      {
        type: 'grid',
        cols: 3,
        items: [
          {
            title: { es: 'Narrativo', hy: 'Պատմողական' },
            body: { es: 'Cuenta historias.', hy: 'Պատմում է պատմություններ։' }
          },
          {
            title: { es: 'Lírico', hy: 'Քնարական' },
            body: { es: 'Expresa sentimientos.', hy: 'Արտահայտում է զգացմունքներ։' }
          },
          {
            title: { es: 'Dramático', hy: 'Դրամատիկական' },
            body: { es: 'Se representa en escena.', hy: 'Ներկայացվում է բեմում։' }
          }
        ]
      },

      // A. Narrativo
      { type: 'h3', es: 'A. Género narrativo', hy: 'Ա. Պատմողական ժանր' },
      {
        type: 'p',
        es: 'Cuenta acontecimientos reales o ficticios que les ocurren a unos personajes en un tiempo y espacio determinados.',
        hy: 'Պատմում է իրական կամ հորինված իրադարձություններ, որոնք տեղի են ունենում հերոսների հետ որոշակի ժամանակում և վայրում։'
      },
      { type: 'h4', es: 'Elementos de la narración', hy: 'Պատմության տարրերը' },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Definición', hy: 'Սահմանում' }
        ],
        rows: [
          [{ es: 'Narrador', hy: 'Պատմողը' }, { es: 'Voz que cuenta la historia.', hy: 'Ձայնը, որը պատմում է պատմությունը։' }],
          [{ es: 'Personajes', hy: 'Հերոսները' }, { es: 'Seres que participan en la historia.', hy: 'Պատմությանը մասնակցող անձինք կամ կերպարները։' }],
          [{ es: 'Acción', hy: 'Իրադարձությունները' }, { es: 'Acontecimientos que suceden.', hy: 'Տեղի ունեցող դեպքերը։' }],
          [{ es: 'Espacio', hy: 'Գործողության վայրը' }, { es: 'Lugar donde sucede la historia.', hy: 'Վայրը, որտեղ տեղի է ունենում պատմությունը։' }],
          [{ es: 'Tiempo', hy: 'Գործողության ժամանակը' }, { es: 'Momento y duración de los hechos.', hy: 'Դեպքերի պահն ու տևողությունը։' }]
        ]
      },
      { type: 'h4', es: 'Tipos de narrador', hy: 'Պատմողի տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Explicación', hy: 'Բացատրություն' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [
            { es: 'Protagonista', hy: 'Գլխավոր հերոս' },
            { es: 'El personaje principal cuenta su propia historia.', hy: 'Գլխավոր հերոսն ինքն է պատմում։' },
            { es: 'Ayer fui al estadio.', hy: 'Երեկ գնացի մարզադաշտ։' }
          ],
          [
            { es: 'Testigo', hy: 'Վկա' },
            { es: 'Cuenta los hechos que ha presenciado.', hy: 'Պատմում է իր տեսած իրադարձությունները։' },
            { es: 'Vi cómo Pablo entró.', hy: 'Տեսա, թե ինչպես Պաբլոն ներս մտավ։' }
          ],
          [
            { es: 'Omnisciente', hy: 'Ամենագետ' },
            { es: 'Conoce los pensamientos y sentimientos de los personajes.', hy: 'Գիտի հերոսների մտքերն ու զգացմունքները։' },
            { es: 'Pablo tenía miedo, aunque nadie lo sabía.', hy: 'Պաբլոն վախենում էր, թեև ոչ ոք չգիտեր։' }
          ],
          [
            { es: 'Observador externo', hy: 'Արտաքին դիտորդ' },
            { es: 'Relata solo lo que se observa desde fuera.', hy: 'Պատմում է արտաքինից դիտվող իրադարձությունները։' },
            { es: 'Pablo entró y cerró la puerta.', hy: 'Պաբլոն ներս մտավ և փակեց դուռը։' }
          ]
        ]
      },
      { type: 'h4', es: 'Estructura de la narración', hy: 'Պատմության կառուցվածքը' },
      {
        type: 'grid',
        cols: 3,
        items: [
          {
            title: { es: '1. Planteamiento', hy: '1. Նախաբան' },
            body: {
              es: 'Se presentan los personajes, el lugar y la situación inicial.',
              hy: 'Ներկայացվում են հերոսները, վայրը և սկզբնական իրավիճակը։'
            }
          },
          {
            title: { es: '2. Nudo', hy: '2. Հանգույց' },
            body: {
              es: 'Aparece un problema o conflicto y se desarrollan los acontecimientos.',
              hy: 'Առաջանում է խնդիր կամ հակամարտություն, և զարգանում են իրադարձությունները։'
            }
          },
          {
            title: { es: '3. Desenlace', hy: '3. Հանգուցալուծում' },
            body: {
              es: 'El conflicto llega a su resolución.',
              hy: 'Խնդիրը հասնում է իր լուծմանը։'
            }
          }
        ]
      },
      { type: 'h4', es: 'Subgéneros narrativos', hy: 'Պատմողական ենթաժանրեր' },
      {
        type: 'grid',
        cols: 3,
        compact: true,
        items: [
          { title: { es: 'Cuento', hy: 'Պատմվածք' } },
          { title: { es: 'Novela', hy: 'Վեպ' } },
          { title: { es: 'Fábula', hy: 'Առակ' } },
          { title: { es: 'Leyenda', hy: 'Լեգենդ' } },
          { title: { es: 'Mito', hy: 'Առասպել' } }
        ]
      },

      // B. Lírico
      { type: 'h3', es: 'B. Género lírico', hy: 'Բ. Քնարական ժանր' },
      {
        type: 'p',
        es: 'Expresa sentimientos, emociones, pensamientos o estados de ánimo mediante una voz poética.',
        hy: 'Արտահայտում է զգացմունքներ, մտքեր և հոգեվիճակներ քնարական ձայնի միջոցով։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Concepto', hy: 'Հասկացություն' },
          { es: 'Definición', hy: 'Սահմանում' }
        ],
        rows: [
          [{ es: 'Verso', hy: 'Բանաստեղծական տող' }, { es: 'Cada línea de un poema.', hy: 'Բանաստեղծության յուրաքանչյուր տողը։' }],
          [{ es: 'Estrofa', hy: 'Տուն' }, { es: 'Conjunto de versos.', hy: 'Տողերի խումբ։' }],
          [{ es: 'Poema', hy: 'Բանաստեղծություն' }, { es: 'Composición poética.', hy: 'Բանաստեղծական ստեղծագործություն։' }],
          [{ es: 'Rima', hy: 'Հանգ' }, { es: 'Coincidencia de sonidos al final de los versos.', hy: 'Տողերի վերջում հնչյունների համընկնում։' }],
          [{ es: 'Métrica', hy: 'Բանաստեղծական չափ' }, { es: 'Medida silábica de los versos y su organización.', hy: 'Տողերի վանկային չափը և դրանց կազմակերպումը։' }],
          [{ es: 'Yo lírico', hy: 'Քնարական ձայն' }, { es: 'Voz que expresa los sentimientos.', hy: 'Ձայնը, որն արտահայտում է զգացմունքները։' }]
        ]
      },
      { type: 'h4', es: 'La métrica', hy: 'Բանաստեղծական չափ' },
      {
        type: 'p',
        es: 'Medir un verso consiste en contar sus sílabas métricas teniendo en cuenta determinadas reglas.',
        hy: 'Բանաստեղծական տողը չափելու համար հաշվում ենք դրա վանկերը՝ հաշվի առնելով որոշակի կանոններ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Sílabas', hy: 'Վանկեր' },
          { es: 'Nombre del verso', hy: 'Տողի անվանումը' }
        ],
        rows: [
          [{ es: '2', hy: '2 վանկ' }, { es: 'Bisílabo', hy: 'Երկվանկանի' }],
          [{ es: '3', hy: '3 վանկ' }, { es: 'Trisílabo', hy: 'Եռավանկանի' }],
          [{ es: '4', hy: '4 վանկ' }, { es: 'Tetrasílabo', hy: 'Քառավանկանի' }],
          [{ es: '5', hy: '5 վանկ' }, { es: 'Pentasílabo', hy: 'Հնգավանկանի' }],
          [{ es: '6', hy: '6 վանկ' }, { es: 'Hexasílabo', hy: 'Վեցվանկանի' }],
          [{ es: '7', hy: '7 վանկ' }, { es: 'Heptasílabo', hy: 'Յոթվանկանի' }],
          [{ es: '8', hy: '8 վանկ' }, { es: 'Octosílabo', hy: 'Ութվանկանի' }],
          [{ es: '9', hy: '9 վանկ' }, { es: 'Eneasílabo', hy: 'Իննավանկանի' }],
          [{ es: '10', hy: '10 վանկ' }, { es: 'Decasílabo', hy: 'Տասնավանկանի' }],
          [{ es: '11', hy: '11 վանկ' }, { es: 'Endecasílabo', hy: 'Տասնմեկվանկանի' }],
          [{ es: '12', hy: '12 վանկ' }, { es: 'Dodecasílabo', hy: 'Տասներկուվանկանի' }],
          [{ es: '14', hy: '14 վանկ' }, { es: 'Alejandrino', hy: 'Տասնչորսվանկանի (ալեքսանդրյան)' }]
        ]
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Arte menor', hy: 'Փոքր չափ (Arte menor)' },
            body: {
              es: 'Versos de hasta ocho sílabas métricas. Se representan con letras minúsculas (a, b, c).',
              hy: 'Մինչև ութ վանկ ունեցող տողեր։ Նշվում են փոքրատառերով՝ a, b, c։'
            }
          },
          {
            title: { es: 'Arte mayor', hy: 'Մեծ չափ (Arte mayor)' },
            body: {
              es: 'Versos de nueve o más sílabas métricas. Se representan con letras mayúsculas (A, B, C).',
              hy: 'Ինը և ավելի վանկ ունեցող տողեր։ Նշվում են մեծատառերով՝ A, B, C։'
            }
          }
        ]
      },
      { type: 'h4', es: 'La sinalefa', hy: 'Սինալեֆա' },
      {
        type: 'p',
        es: 'La sinalefa consiste en unir en una sola sílaba métrica la vocal final de una palabra y la vocal inicial de la siguiente.',
        hy: 'Սինալեֆան առաջանում է, երբ բառի վերջին ձայնավորը և հաջորդ բառի առաջին ձայնավորը հաշվվում են որպես մեկ բանաստեղծական վանկ։'
      },
      {
        type: 'syllables',
        title: { es: 'Ejemplo: «Mi amigo canta»', hy: 'Օրինակ՝ «Mi amigo canta» (Իմ ընկերը երգում է)' },
        groups: [
          {
            label: { es: '6 sílabas gramaticales', hy: '6 քերականական վանկ' },
            chips: ['Mi', 'a', 'mi', 'go', 'can', 'ta']
          },
          {
            label: { es: '5 sílabas métricas (con sinalefa)', hy: '5 բանաստեղծական վանկ (սինալեֆայով)' },
            chips: ['Mi_a', 'mi', 'go', 'can', 'ta'],
            highlightIndex: 0
          }
        ]
      },
      { type: 'h4', es: 'Regla de la última palabra', hy: 'Վերջին բառի կանոնը' },
      {
        type: 'table',
        headers: [
          { es: 'Última palabra', hy: 'Վերջին բառը' },
          { es: 'Regla', hy: 'Կանոն' }
        ],
        rows: [
          [{ es: 'Aguda', hy: 'Վերջնաշեշտ (Aguda)' }, { es: 'Se suma una sílaba (+1).', hy: 'Ավելացնում ենք մեկ վանկ (+1)։' }],
          [{ es: 'Llana', hy: 'Նախավերջնաշեշտ (Llana)' }, { es: 'No se modifica el número.', hy: 'Չենք փոխում վանկերի թիվը։' }],
          [{ es: 'Esdrújula', hy: 'Վերջից երրորդ վանկաշեշտ (Esdrújula)' }, { es: 'Se resta una sílaba (−1).', hy: 'Հանում ենք մեկ վանկ (−1)։' }]
        ]
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: '«Canta mi corazón»: 6 + 1 = 7 sílabas.', hy: '«Canta mi corazón»՝ 6 + 1 = 7 վանկ (վերջնաշեշտ)։' },
          { es: '«Canta la niña»: 5 sílabas.', hy: '«Canta la niña»՝ 5 վանկ (նախավերջնաշեշտ)։' },
          { es: '«Brilla la lámpara»: 6 − 1 = 5 sílabas.', hy: '«Brilla la lámpara»՝ 6 − 1 = 5 վանկ (esdrújula)։' }
        ]
      },
      { type: 'h4', es: 'Tipos de rima', hy: 'Հանգավորման տեսակները' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Rima consonante', hy: 'Բաղաձայնական (ամբողջական) հանգ' },
            body: {
              es: 'Coinciden las vocales y las consonantes desde la última vocal tónica. Ejemplos: canción – corazón, camino – destino.',
              hy: 'Համընկնում են շեշտված վերջին ձայնավորից սկսած բոլոր ձայնավորներն ու բաղաձայնները։ Օրինակ՝ canción – corazón, camino – destino։'
            }
          },
          {
            title: { es: 'Rima asonante', hy: 'Ասոնանսային (ձայնավորային) հանգ' },
            body: {
              es: 'Coinciden únicamente las vocales desde la última vocal tónica. Ejemplos: casa – rama, luna – espuma.',
              hy: 'Համընկնում են միայն շեշտված վերջին ձայնավորից սկսած ձայնավորները։ Օրինակ՝ casa – rama, luna – espuma։'
            }
          }
        ]
      },
      { type: 'h4', es: 'El romance', hy: 'Ռոմանս' },
      {
        type: 'p',
        es: 'El romance es una composición poética tradicional formada generalmente por una serie indefinida de versos octosílabos, con rima asonante en los versos pares y sin rima obligatoria en los impares.',
        hy: 'Ռոմանսը ավանդական բանաստեղծական ստեղծագործություն է, որը սովորաբար կազմված է անորոշ քանակով ութվանկանի տողերից։ Զույգ տողերն ունեն ասոնանսային հանգ, իսկ կենտ տողերը պարտադիր հանգ չունեն։'
      },
      {
        type: 'poem',
        lines: [
          { es: 'Por los caminos del bosque', hy: 'Անտառի արահետներով', metric: '8–' },
          { es: 'canta la niña temprano.', hy: 'վաղ առավոտյան երգում է աղջիկը։', metric: '8a' },
          { es: 'Los pájaros van volando', hy: 'Թռչունները թռչում են', metric: '8–' },
          { es: 'sobre los verdes tejados.', hy: 'կանաչ տանիքների վրայով։', metric: '8a' }
        ],
        note: {
          es: 'Rima asonante: a-o (temprano / tejados).',
          hy: 'Ասոնանսային հանգ՝ a-o (temprano / tejados)։'
        }
      },

      // C. Dramático
      { type: 'h3', es: 'C. Género dramático o teatral', hy: 'Գ. Դրամատիկական կամ թատերական ժանր' },
      {
        type: 'p',
        es: 'Está formado por obras destinadas principalmente a ser representadas ante un público. La acción se desarrolla a través de las palabras y actuaciones de los personajes.',
        hy: 'Ներառում է ստեղծագործություններ, որոնք հիմնականում նախատեսված են հանդիսատեսի առաջ բեմադրվելու համար։ Գործողությունը զարգանում է հերոսների խոսքի և գործողությունների միջոցով։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Diálogo', hy: 'Երկխոսություն' }, { es: 'Conversación entre personajes.', hy: 'Հերոսների միջև զրույց։' }],
          [{ es: 'Monólogo', hy: 'Մենախոսություն' }, { es: 'Intervención extensa de un solo personaje.', hy: 'Մեկ հերոսի ընդարձակ խոսք։' }],
          [{ es: 'Aparte', hy: 'Հանդիսատեսին ուղղված խոսք' }, { es: 'Palabras dirigidas al público que otros personajes supuestamente no oyen.', hy: 'Հանդիսատեսին ուղղված խոսք, որը մյուս հերոսները իբր չեն լսում։' }],
          [{ es: 'Acotaciones', hy: 'Հեղինակի բեմական ցուցումներ' }, { es: 'Indicaciones del autor sobre gestos, movimientos y escenario.', hy: 'Հեղինակի ցուցումները ժեստերի, շարժումների և բեմի մասին։' }],
          [{ es: 'Acto', hy: 'Արար' }, { es: 'División principal de una obra.', hy: 'Ստեղծագործության հիմնական բաժանումը։' }],
          [{ es: 'Escena', hy: 'Տեսարան' }, { es: 'Parte de la obra delimitada a menudo por la entrada o salida de personajes.', hy: 'Ստեղծագործության հատված՝ հաճախ սահմանազատված հերոսների մուտքով կամ ելքով։' }],
          [{ es: 'Escenario', hy: 'Բեմ' }, { es: 'Lugar físico de la representación.', hy: 'Բեմադրության ֆիզիկական վայրը։' }],
          [{ es: 'Escenografía', hy: 'Բեմանկարչություն, ձևավորում' }, { es: 'Elementos visuales que ambientan la representación.', hy: 'Տեսողական տարրեր, որոնք ձևավորում են ներկայացումը։' }]
        ]
      },
      { type: 'h4', es: 'Subgéneros teatrales', hy: 'Թատերական ենթաժանրեր' },
      {
        type: 'table',
        headers: [
          { es: 'Género', hy: 'Ժանր' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [
            { es: 'Tragedia', hy: 'Ողբերգություն' },
            { es: 'Presenta conflictos graves, frecuentemente con desenlace desgraciado.', hy: 'Ներկայացնում է ծանր հակամարտություններ՝ հաճախ ողբերգական ավարտով։' }
          ],
          [
            { es: 'Comedia', hy: 'Կատակերգություն' },
            { es: 'Presenta situaciones humorísticas y suele tener un final feliz.', hy: 'Ներկայացնում է հումորային իրավիճակներ և սովորաբար ունենում է բարի ավարտ։' }
          ],
          [
            { es: 'Drama', hy: 'Դրամա' },
            { es: 'Presenta conflictos humanos y puede combinar elementos trágicos y cómicos.', hy: 'Ներկայացնում է մարդկային հակամարտություններ և կարող է համադրել ողբերգական ու կատակերգական տարրեր։' }
          ]
        ]
      },
      { type: 'h4', es: 'Ejemplo de texto teatral', hy: 'Թատերական տեքստի օրինակ' },
      {
        type: 'theater',
        lines: [
          { speaker: 'CARLOS', es: '¿Has visto mi mochila?', hy: 'Տեսե՞լ ես իմ ուսապարկը։' },
          { speaker: 'MARTA', es: 'Está debajo de la mesa.', hy: 'Սեղանի տակ է։' },
          { isStage: true, es: '(Carlos mira debajo de la mesa y sonríe.)', hy: '(Կառլոսը նայում է սեղանի տակ և ժպտում է։)' },
          { speaker: 'CARLOS', es: '¡Muchas gracias!', hy: 'Շատ շնորհակալություն։' }
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta: ¿Qué es la frase escrita entre paréntesis?',
              hy: 'Հարց՝ Ի՞նչ է փակագծերի մեջ գրված նախադասությունը։'
            },
            a: {
              es: 'Es una acotación, porque indica los movimientos y gestos que debe realizar el personaje.',
              hy: 'Բեմական ցուցում է, քանի որ ցույց է տալիս, թե ինչ շարժումներ և ժեստեր պետք է կատարի հերոսը։'
            }
          }
        ]
      }
    ]
  },

  // 11. FIGURAS LITERARIAS
  {
    id: 'p1-s11',
    num: '11',
    title: { es: '11. Figuras literarias', hy: '11. Գեղարվեստական արտահայտչամիջոցներ' },
    blocks: [
      {
        type: 'p',
        es: 'Las figuras literarias son recursos que utilizan los escritores para embellecer el lenguaje, destacar ideas y producir determinados efectos.',
        hy: 'Գեղարվեստական արտահայտչամիջոցները լեզվական հնարքներ են, որոնք գրողներն օգտագործում են խոսքը գեղեցկացնելու, մտքերն ընդգծելու և ազդեցություն ստեղծելու համար։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Figura', hy: 'Արտահայտչամիջոց' },
          { es: 'Definición', hy: 'Սահմանում' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Metáfora', hy: 'Փոխաբերություն' }, { es: 'Identificación figurada entre dos realidades.', hy: 'Երկու երևույթների փոխաբերական նույնացում։' }, { es: 'Tus ojos son estrellas.', hy: 'Քո աչքերը աստղեր են։' }],
          [{ es: 'Símil', hy: 'Համեմատություն' }, { es: 'Comparación explícita entre dos elementos.', hy: 'Երկու տարրերի ուղղակի համեմատություն։' }, { es: 'Corre como el viento.', hy: 'Վազում է քամու պես։' }],
          [{ es: 'Personificación', hy: 'Անձնավորում' }, { es: 'Atribución de cualidades humanas a seres no humanos.', hy: 'Մարդկային հատկանիշների վերագրում ոչ մարդկային էակներին կամ առարկաներին։' }, { es: 'El viento susurra.', hy: 'Քամին շշնջում է։' }],
          [{ es: 'Hipérbole', hy: 'Չափազանցություն' }, { es: 'Exageración intencionada.', hy: 'Միտումնավոր չափազանցություն։' }, { es: 'Te lo he dicho mil veces.', hy: 'Քեզ հազար անգամ եմ ասել։' }],
          [{ es: 'Anáfora', hy: 'Սկզբնաբառի կրկնություն' }, { es: 'Repetición al principio de versos o enunciados.', hy: 'Կրկնություն տողերի կամ արտահայտությունների սկզբում։' }, { es: 'Aquí vivo, aquí sueño, aquí espero.', hy: 'Այստեղ ապրում եմ, այստեղ երազում եմ, այստեղ սպասում եմ։' }],
          [{ es: 'Aliteración', hy: 'Հնչյունակրկնություն' }, { es: 'Repetición expresiva de sonidos.', hy: 'Հնչյունների արտահայտիչ կրկնություն։' }, { es: 'Tres tristes tigres.', hy: 'Երեք տխուր վագր։' }],
          [{ es: 'Antítesis', hy: 'Հակադրություն' }, { es: 'Contraposición de ideas.', hy: 'Գաղափարների հակադրում։' }, { es: 'Es tan corto el amor y tan largo el olvido.', hy: 'Այնքան կարճ է սերը և այնքան երկար՝ մոռացումը։' }],
          [{ es: 'Paradoja', hy: 'Պարադոքս' }, { es: 'Unión de ideas aparentemente contradictorias.', hy: 'Առաջին հայացքից հակասող մտքերի միավորում։' }, { es: 'Solo sé que no sé nada.', hy: 'Գիտեմ միայն, որ ոչինչ չգիտեմ։' }],
          [{ es: 'Sinestesia', hy: 'Զգայությունների համադրում' }, { es: 'Unión de sensaciones de sentidos distintos.', hy: 'Տարբեր զգայարանների զգացողությունների համադրում։' }, { es: 'Una voz dulce.', hy: 'Քաղցր ձայն։' }],
          [{ es: 'Epíteto', hy: 'Մակդիր' }, { es: 'Adjetivo que destaca una cualidad característica.', hy: 'Ածական, որն ընդգծում է բնորոշ հատկանիշը։' }, { es: 'La blanca nieve.', hy: 'Սպիտակ ձյունը։' }],
          [{ es: 'Enumeración', hy: 'Թվարկում' }, { es: 'Acumulación de elementos.', hy: 'Տարրերի կուտակում / թվարկում։' }, { es: 'Libros, lápices, cuadernos y carpetas.', hy: 'Գրքեր, մատիտներ, տետրեր և թղթապանակներ։' }],
          [{ es: 'Hipérbaton', hy: 'Շարադասության փոփոխություն' }, { es: 'Alteración del orden habitual de las palabras.', hy: 'Բառերի սովորական դասավորության փոփոխություն։' }, { es: 'Del jardín las flores recogió.', hy: 'Այգուց ծաղիկները հավաքեց։' }],
          [{ es: 'Epanadiplosis', hy: 'Սկզբի և վերջի կրկնություն' }, { es: 'Repetición de una palabra al principio y al final.', hy: 'Նույն բառի կրկնություն սկզբում և վերջում։' }, { es: 'Verde que te quiero verde.', hy: 'Կանաչ, որ քեզ սիրում եմ կանաչ։' }],
          [{ es: 'Onomatopeya', hy: 'Ձայնանմանություն' }, { es: 'Imitación lingüística de un sonido.', hy: 'Հնչյունի լեզվական նմանակում։' }, { es: 'Tic-tac, miau, pum.', hy: 'Տիկ-տակ, մյաու, պում։' }]
        ]
      },
      { type: 'h3', es: 'Figuras literarias explicadas', hy: 'Գեղարվեստական արտահայտչամիջոցների բացատրություններ' },
      {
        type: 'list',
        items: [
          {
            es: 'Metáfora: «Tus ojos son estrellas». Los ojos se identifican de manera figurada con las estrellas.',
            hy: 'Փոխաբերություն՝ «Քո աչքերը աստղեր են»։ Աչքերը փոխաբերական իմաստով նույնացվում են աստղերի հետ։'
          },
          {
            es: 'Símil: «Tus ojos brillan como estrellas». Hay una comparación explícita mediante la palabra «como».',
            hy: 'Համեմատություն՝ «Քո աչքերը փայլում են աստղերի պես»։ Կա ուղղակի համեմատություն՝ como բառով։'
          },
          {
            es: 'Personificación: «La luna me sonríe». La luna no puede sonreír, pero se le atribuye una cualidad humana.',
            hy: 'Անձնավորում՝ «Լուսինը ժպտում է ինձ»։ Լուսինը չի կարող ժպտալ, բայց նրան վերագրվում է մարդկային հատկություն։'
          },
          {
            es: 'Hipérbole: «Me muero de hambre». Se utiliza una exageración para destacar un hambre muy intensa.',
            hy: 'Չափազանցություն՝ «Սովից մեռնում եմ»։ Օգտագործվում է չափազանցություն՝ ուժեղ քաղցն ընդգծելու համար։'
          },
          {
            es: 'Sinestesia: «Una voz dulce». Se combinan sensaciones del oído y del gusto.',
            hy: 'Սինեսթեզիա՝ «Քաղցր ձայն»։ Միավորվում են լսողության և համի զգացողությունները։'
          },
          {
            es: 'Epanadiplosis: «Silencio, necesito silencio». La misma palabra se repite al principio y al final de la expresión.',
            hy: 'Սկզբի և վերջի կրկնություն՝ «Լռություն, ինձ անհրաժեշտ է լռություն»։ Նույն բառը կրկնվում է արտահայտության սկզբում և վերջում։'
          }
        ]
      },
      { type: 'h3', es: 'Preguntas de examen', hy: 'Քննական հարցեր' },
      {
        type: 'table',
        headers: [
          { es: 'Pregunta', hy: 'Հարց' },
          { es: 'Respuesta y explicación', hy: 'Պատասխան և բացատրություն' }
        ],
        rows: [
          [{ es: '«El sol me saluda». ¿Qué figura es?', hy: '«Արևը բարևում է ինձ»։ Ի՞նչ արտահայտչամիջոց է։' }, { es: 'Personificación: el sol realiza una acción humana.', hy: 'Անձնավորում՝ արևը կատարում է մարդկային գործողություն։' }],
          [{ es: '«He esperado una eternidad».', hy: '«Սպասել եմ մի հավերժություն»։' }, { es: 'Hipérbole: exagera el tiempo de espera.', hy: 'Չափազանցություն՝ չափազանցնում է սպասման ժամանակը։' }],
          [{ es: '«Su pelo es de oro».', hy: '«Նրա մազերը ոսկուց են»։' }, { es: 'Metáfora: identifica el cabello con el oro.', hy: 'Փոխաբերություն՝ մազերը նույնացնում է ոսկու հետ։' }],
          [{ es: '«Es fuerte como un león».', hy: '«Առյուծի պես ուժեղ է»։' }, { es: 'Símil: realiza una comparación explícita.', hy: 'Համեմատություն՝ կատարում է ուղղակի համեմատություն։' }],
          [{ es: '«Un silencio atronador».', hy: '«Խլացնող լռություն»։' }, { es: 'Oxímoron: une términos aparentemente incompatibles.', hy: 'Օքսիմորոն՝ հակասական հասկացությունների միավորում։' }],
          [{ es: '«Hoy canto, hoy río, hoy sueño».', hy: '«Այսօր երգում եմ, այսօր ծիծաղում եմ, այսօր երազում եմ»։' }, { es: 'Anáfora: repite «hoy» al comienzo de cada segmento.', hy: 'Սկզբի կրկնություն՝ «hoy» բառը կրկնվում է յուրաքանչյուր հատվածի սկզբում։' }]
        ]
      }
    ]
  },

  // 12. SIMULACRO DE EXAMEN (20 PREGUNTAS)
  {
    id: 'p1-s12',
    num: '12',
    title: { es: '12. Simulacro de examen', hy: '12. Փորձնական քննություն' },
    blocks: [
      {
        type: 'p',
        es: 'En esta sección, las preguntas están redactadas como pueden aparecer en el examen de 1.º de ESO. Primero el alumno debe intentar responder por su cuenta y después comparar sus respuestas con las explicaciones.',
        hy: 'Այս բաժնում հարցերը կազմված են այնպես, ինչպես կարող են հանդիպել 1.º de ESO-ի քննության ժամանակ։ Սկզբում աշակերտը պետք է փորձի ինքնուրույն պատասխանել, իսկ հետո համեմատի պատասխանները բացատրությունների հետ։'
      },
      {
        type: 'quiz',
        id: 'simulacro-20',
        title: { es: 'Examen interactivo', hy: 'Ինտերակտիվ քննություն' },
        subtitle: { es: '20 preguntas · 10 puntos', hy: '20 հարց · 10 միավոր' },
        questions: [
          {
            num: 1,
            q: { es: '¿Qué función del lenguaje predomina en «¡Qué alegría volver a verte!»?', hy: 'Լեզվի ո՞ր գործառույթն է գերակշռում «¡Qué alegría volver a verte!» նախադասության մեջ։' },
            options: [
              { letter: 'A', es: 'Referencial', hy: 'Տեղեկատվական' },
              { letter: 'B', es: 'Expresiva', hy: 'Զգացմունքային' },
              { letter: 'C', es: 'Metalingüística', hy: 'Մետալեզվական' },
              { letter: 'D', es: 'Fática', hy: 'Կապ հաստատող' }
            ],
            correct: 'B',
            explanation: {
              es: 'Es función expresiva porque el emisor expresa un sentimiento de alegría.',
              hy: 'Զգացմունքային գործառույթ է, քանի որ խոսողն արտահայտում է ուրախության զգացում։'
            }
          },
          {
            num: 2,
            q: { es: '¿Cuál es la modalidad de «Tal vez mañana no tengamos clase»?', hy: 'Ո՞ր տեսակի նախադասություն է «Tal vez mañana no tengamos clase»-ը։' },
            options: [
              { letter: 'A', es: 'Desiderativa', hy: 'Ցանկություն արտահայտող' },
              { letter: 'B', es: 'Exhortativa', hy: 'Հրամայական' },
              { letter: 'C', es: 'Dubitativa', hy: 'Կասկած արտահայտող' },
              { letter: 'D', es: 'Enunciativa', hy: 'Պատմողական' }
            ],
            correct: 'C',
            explanation: {
              es: 'Es dubitativa porque expresa duda o posibilidad mediante «tal vez».',
              hy: 'Կասկած արտահայտող է, քանի որ «tal vez» արտահայտությամբ կասկած կամ հավանականություն է ցույց տալիս։'
            }
          },
          {
            num: 3,
            q: { es: '¿Quién recibe el mensaje en un acto comunicativo?', hy: 'Ո՞վ է ստանում հաղորդագրությունը հաղորդակցական գործընթացում։' },
            options: [
              { letter: 'A', es: 'El receptor', hy: 'Ստացողը' },
              { letter: 'B', es: 'El emisor', hy: 'Ուղարկողը' },
              { letter: 'C', es: 'El canal', hy: 'Կապուղին' },
              { letter: 'D', es: 'El código', hy: 'Կոդը' }
            ],
            correct: 'A',
            explanation: {
              es: 'El receptor es la persona que recibe e interpreta el mensaje.',
              hy: 'Ստացողը (receptor) այն անձն է, որը ստանում և ընկալում է հաղորդագրությունը։'
            }
          },
          {
            num: 4,
            q: { es: '¿Qué categoría gramatical tiene «rápidamente»?', hy: 'Ո՞ր խոսքի մասին է պատկանում «rápidamente» բառը։' },
            options: [
              { letter: 'A', es: 'Adjetivo', hy: 'Ածական' },
              { letter: 'B', es: 'Sustantivo', hy: 'Գոյական' },
              { letter: 'C', es: 'Verbo', hy: 'Բայ' },
              { letter: 'D', es: 'Adverbio', hy: 'Մակբայ' }
            ],
            correct: 'D',
            explanation: {
              es: 'Es un adverbio de modo (invariable, terminado en -mente).',
              hy: 'Ձևի մակբայ է (անփոփոխ բառ՝ -mente վերջածանցով)։'
            }
          },
          {
            num: 5,
            q: { es: '¿Qué tipo de sustantivo es «rebaño»?', hy: 'Ի՞նչ տեսակի գոյական է «rebaño»-ն։' },
            options: [
              { letter: 'A', es: 'Propio', hy: 'Հատուկ' },
              { letter: 'B', es: 'Colectivo', hy: 'Հավաքական' },
              { letter: 'C', es: 'Abstracto', hy: 'Վերացական' },
              { letter: 'D', es: 'Incontable', hy: 'Անհաշվելի' }
            ],
            correct: 'B',
            explanation: {
              es: 'Es colectivo porque en singular designa un conjunto de animales (ovejas).',
              hy: 'Հավաքական գոյական է, քանի որ եզակի թվով ցույց է տալիս կենդանիների (ոչխարների) խումբ։'
            }
          },
          {
            num: 6,
            q: { es: '¿Qué es «aquellos» en «Aquellos libros son interesantes»?', hy: 'Ի՞նչ խոսքի մաս է «aquellos»-ը «Aquellos libros son interesantes» նախադասության մեջ։' },
            options: [
              { letter: 'A', es: 'Pronombre personal', hy: 'Անձնական դերանուն' },
              { letter: 'B', es: 'Adverbio', hy: 'Մակբայ' },
              { letter: 'C', es: 'Determinante demostrativo', hy: 'Ցուցական որոշիչ' },
              { letter: 'D', es: 'Conjunción', hy: 'Շաղկապ' }
            ],
            correct: 'C',
            explanation: {
              es: 'Es un determinante demostrativo porque acompaña y delimita al sustantivo «libros».',
              hy: 'Ցուցական որոշիչ է, քանի որ ուղեկցում է «libros» գոյականին։'
            }
          },
          {
            num: 7,
            q: { es: '¿En qué grado está «inteligentísimo»?', hy: 'Ո՞ր աստիճանում է «inteligentísimo» ածականը։' },
            options: [
              { letter: 'A', es: 'Superlativo absoluto', hy: 'Բացարձակ գերադրական' },
              { letter: 'B', es: 'Positivo', hy: 'Դրական' },
              { letter: 'C', es: 'Comparativo de igualdad', hy: 'Հավասարության համեմատական' },
              { letter: 'D', es: 'Superlativo relativo', hy: 'Հարաբերական գերադրական' }
            ],
            correct: 'A',
            explanation: {
              es: 'Está en grado superlativo absoluto porque lleva el sufijo -ísimo.',
              hy: 'Բացարձակ գերադրական աստիճանում է, քանի որ ունի -ísimo վերջածանցը։'
            }
          },
          {
            num: 8,
            q: { es: '¿En qué tiempo está «habíamos comido»?', hy: 'Ո՞ր ժամանակով է խոնարհված «habíamos comido» բայը։' },
            options: [
              { letter: 'A', es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' },
              { letter: 'B', es: 'Futuro compuesto', hy: 'Ապառնի բաղադրյալ' },
              { letter: 'C', es: 'Pretérito perfecto simple', hy: 'Անցյալ պարզ' },
              { letter: 'D', es: 'Pretérito pluscuamperfecto', hy: 'Անցյալ վաղակատար' }
            ],
            correct: 'D',
            explanation: {
              es: 'Se forma con el imperfecto del auxiliar haber (habíamos) más el participio (comido): pretérito pluscuamperfecto.',
              hy: 'Կազմված է haber օժանդակ բայի անկատար ձևով (habíamos) և դերբայով (comido)՝ անցյալ վաղակատար։'
            }
          },
          {
            num: 9,
            q: { es: '¿Cuál es la perífrasis de obligación?', hy: 'Ո՞ր կառույցն է արտահայտում պարտականություն։' },
            options: [
              { letter: 'A', es: 'Sigo estudiando', hy: 'Շարունակում եմ սովորել' },
              { letter: 'B', es: 'Tengo que estudiar', hy: 'Պետք է սովորեմ' },
              { letter: 'C', es: 'Acabo de estudiar', hy: 'Հենց նոր վերջացրի սովորելը' },
              { letter: 'D', es: 'Volví a estudiar', hy: 'Նորից սովորեցի' }
            ],
            correct: 'B',
            explanation: {
              es: '«Tener que + infinitivo» es una perífrasis modal de obligación.',
              hy: '«Tener que + infinitivo»-ն պարտականություն արտահայտող եղանակային կառույց է։'
            }
          },
          {
            num: 10,
            q: { es: '¿Qué propiedad del texto permite adaptar el mensaje al receptor?', hy: 'Ո՞ր հատկությունն է թույլ տալիս հաղորդագրությունը հարմարեցնել ստացողին։' },
            options: [
              { letter: 'A', es: 'Coherencia', hy: 'Իմաստային ամբողջականություն' },
              { letter: 'B', es: 'Rima', hy: 'Հանգ' },
              { letter: 'C', es: 'Adecuación', hy: 'Համապատասխանություն' },
              { letter: 'D', es: 'Cohesión', hy: 'Կապակցվածություն' }
            ],
            correct: 'C',
            explanation: {
              es: 'La adecuación consiste en adaptar el texto al receptor, la situación y la intención comunicativa.',
              hy: 'Համապատասխանությունը (adecuación) տեքստի հարմարեցումն է ստացողին, իրավիճակին և նպատակին։'
            }
          },
          {
            num: 11,
            q: { es: '¿Qué tipo de texto es una receta de cocina?', hy: 'Ի՞նչ տեսակի տեքստ է խոհարարական բաղադրատոմսը։' },
            options: [
              { letter: 'A', es: 'Instructivo', hy: 'Հրահանգային' },
              { letter: 'B', es: 'Lírico', hy: 'Քնարական' },
              { letter: 'C', es: 'Argumentativo', hy: 'Փաստարկային' },
              { letter: 'D', es: 'Narrativo', hy: 'Պատմողական' }
            ],
            correct: 'A',
            explanation: {
              es: 'Es un texto instructivo porque ofrece pasos y órdenes para realizar una tarea.',
              hy: 'Հրահանգային տեքստ է, քանի որ ներկայացնում է քայլեր և հրահանգներ։'
            }
          },
          {
            num: 12,
            q: { es: '¿Cuál es el lexema de «florista»?', hy: 'Ո՞րն է «florista» բառի արմատը։' },
            options: [
              { letter: 'A', es: '-ista', hy: '-ista' },
              { letter: 'B', es: 'Flo-', hy: 'Flo-' },
              { letter: 'C', es: '-ta', hy: '-ta' },
              { letter: 'D', es: 'Flor-', hy: 'Flor-' }
            ],
            correct: 'D',
            explanation: {
              es: 'El lexema es «flor-» y «-ista» es un sufijo derivativo.',
              hy: 'Արմատը «flor-»-ն է, իսկ «-ista»-ն՝ բառակազմական վերջածանց։'
            }
          },
          {
            num: 13,
            q: { es: '¿Qué son «comenzar» y «empezar»?', hy: 'Ի՞նչ իմաստային կապ կա «comenzar» և «empezar» բառերի միջև։' },
            options: [
              { letter: 'A', es: 'Antónimos', hy: 'Հականիշներ' },
              { letter: 'B', es: 'Sinónimos', hy: 'Հոմանիշներ' },
              { letter: 'C', es: 'Homófonos', hy: 'Համահունչեր' },
              { letter: 'D', es: 'Hipónimos entre sí', hy: 'Միմյանց հիպոնիմներ' }
            ],
            correct: 'B',
            explanation: {
              es: 'Son sinónimos porque tienen el mismo significado.',
              hy: 'Հոմանիշներ են, քանի որ ունեն նույն իմաստը։'
            }
          },
          {
            num: 14,
            q: { es: '¿Cuál es el hiperónimo de «manzana», «pera» y «naranja»?', hy: 'Ո՞րն է «manzana», «pera» և «naranja» բառերի ընդհանուր իմաստ ունեցող բառը։' },
            options: [
              { letter: 'A', es: 'Verdura', hy: 'Բանջարեղեն' },
              { letter: 'B', es: 'Alimento líquido', hy: 'Հեղուկ սնունդ' },
              { letter: 'C', es: 'Fruta', hy: 'Միրգ' },
              { letter: 'D', es: 'Árbol', hy: 'Ծառ' }
            ],
            correct: 'C',
            explanation: {
              es: '«Fruta» es el hiperónimo que engloba esos hipónimos.',
              hy: '«Fruta»-ն (միրգ) ընդհանուր իմաստ ունեցող բառն է, որն ընդգրկում է այդ բառերը։'
            }
          },
          {
            num: 15,
            q: { es: '¿A qué género literario pertenece normalmente una novela?', hy: 'Ո՞ր գրական ժանրին է պատկանում վեպը։' },
            options: [
              { letter: 'A', es: 'Narrativo', hy: 'Պատմողական' },
              { letter: 'B', es: 'Dramático', hy: 'Դրամատիկական' },
              { letter: 'C', es: 'Lírico', hy: 'Քնարական' },
              { letter: 'D', es: 'Instructivo', hy: 'Հրահանգային' }
            ],
            correct: 'A',
            explanation: {
              es: 'La novela es un subgénero narrativo porque cuenta una historia extensa con personajes y narrador.',
              hy: 'Վեպը պատմողական ենթաժանր է, քանի որ պատմում է ընդարձակ պատմություն հերոսներով և պատմողով։'
            }
          },
          {
            num: 16,
            q: { es: '¿Qué figura literaria aparece en «Las montañas dormían»?', hy: 'Ի՞նչ գեղարվեստական արտահայտչամիջոց է օգտագործված «Las montañas dormían» նախադասության մեջ։' },
            options: [
              { letter: 'A', es: 'Hipérbole', hy: 'Չափազանցություն' },
              { letter: 'B', es: 'Anáfora', hy: 'Սկզբնաբառի կրկնություն' },
              { letter: 'C', es: 'Símil', hy: 'Համեմատություն' },
              { letter: 'D', es: 'Personificación', hy: 'Անձնավորում' }
            ],
            correct: 'D',
            explanation: {
              es: 'Es personificación porque se atribuye a las montañas una acción propia de los seres vivos (dormir).',
              hy: 'Անձնավորում է, քանի որ լեռներին վերագրվում է շնչավոր էակների գործողություն (քնել)։'
            }
          },
          {
            num: 17,
            q: { es: '¿Cómo se llama un verso de ocho sílabas?', hy: 'Ինչպե՞ս է կոչվում ութվանկանի բանաստեղծական տողը։' },
            options: [
              { letter: 'A', es: 'Heptasílabo', hy: 'Յոթվանկանի' },
              { letter: 'B', es: 'Octosílabo', hy: 'Ութվանկանի' },
              { letter: 'C', es: 'Endecasílabo', hy: 'Տասնմեկվանկանի' },
              { letter: 'D', es: 'Decasílabo', hy: 'Տասնավանկանի' }
            ],
            correct: 'B',
            explanation: {
              es: 'Un verso de ocho sílabas métricas se llama octosílabo (arte menor).',
              hy: 'Ութ վանկ ունեցող տողը կոչվում է octosílabo (փոքր չափ)։'
            }
          },
          {
            num: 18,
            q: { es: '¿Qué es una acotación teatral?', hy: 'Ի՞նչ է թատերական բեմական ցուցումը։' },
            options: [
              { letter: 'A', es: 'Una rima', hy: 'Հանգ' },
              { letter: 'B', es: 'Un protagonista', hy: 'Գլխավոր հերոս' },
              { letter: 'C', es: 'Una indicación del autor sobre la representación', hy: 'Հեղինակի ցուցումը բեմադրության մասին' },
              { letter: 'D', es: 'Una estrofa', hy: 'Բանաստեղծական տուն' }
            ],
            correct: 'C',
            explanation: {
              es: 'Las acotaciones son las indicaciones del autor sobre gestos, movimientos, vestuario y escenario.',
              hy: 'Բեմական ցուցումները հեղինակի նշումներն են ժեստերի, շարժումների և բեմի մասին։'
            }
          },
          {
            num: 19,
            q: { es: '¿Qué figura aparece en «Te quiero más que a mi vida» si se utiliza para exagerar el sentimiento?', hy: 'Ո՞ր արտահայտչամիջոցն է օգտագործված զգացմունքը չափազանցնելու համար «Te quiero más que a mi vida» արտահայտության մեջ։' },
            options: [
              { letter: 'A', es: 'Hipérbole', hy: 'Չափազանցություն' },
              { letter: 'B', es: 'Aliteración', hy: 'Հնչյունակրկնություն' },
              { letter: 'C', es: 'Anáfora', hy: 'Սկզբնաբառի կրկնություն' },
              { letter: 'D', es: 'Onomatopeya', hy: 'Ձայնանմանություն' }
            ],
            correct: 'A',
            explanation: {
              es: 'Es una hipérbole porque exagera de manera intencionada la intensidad del sentimiento.',
              hy: 'Չափազանցություն (hipérbole) է, քանի որ միտումնավոր չափազանցնում է զգացմունքի ուժգնությունը։'
            }
          },
          {
            num: 20,
            q: { es: '¿Qué tipo de rima tiene normalmente un romance en los versos pares?', hy: 'Ռոմանսի զույգ տողերը սովորաբար ի՞նչ հանգ ունեն։' },
            options: [
              { letter: 'A', es: 'Consonante', hy: 'Բաղաձայնական' },
              { letter: 'B', es: 'No tienen nunca rima', hy: 'Երբեք հանգ չունեն' },
              { letter: 'C', es: 'Rima consonante y asonante simultáneamente', hy: 'Միաժամանակ երկու հանգ' },
              { letter: 'D', es: 'Asonante', hy: 'Ասոնանսային' }
            ],
            correct: 'D',
            explanation: {
              es: 'El romance lleva rima asonante en los versos pares y los impares quedan sueltos.',
              hy: 'Ռոմանսի զույգ տողերն ունեն ասոնանսային հանգ, իսկ կենտ տողերը մնում են անհանգ։'
            }
          }
        ]
      }
    ]
  },

  // 13. EXAMEN ESCRITO CON TEXTO
  {
    id: 'p1-s13',
    num: '13',
    title: { es: '13. Examen escrito con texto', hy: '13. Գրավոր քննություն տեքստով' },
    blocks: [
      {
        type: 'p',
        es: 'Esta tarea es especialmente importante porque en el examen escolar suele presentarse un texto del que hay que identificar categorías gramaticales, perífrasis verbales, determinar el tipo de texto y realizar análisis morfológicos.',
        hy: 'Այս առաջադրանքը հատկապես կարևոր է, քանի որ դպրոցական քննության ժամանակ հաճախ տրվում է տեքստ, որից պետք է գտնել խոսքի մասերը, բայական կառույցները, որոշել տեքստի տեսակը և կատարել ձևաբանական վերլուծություն։'
      },
      {
        type: 'reading-text',
        title: { es: 'Texto: Un día inolvidable', hy: 'Տեքստ՝ Անմոռանալի օր' },
        paragraphs: [
          {
            es: 'El sábado pasado, Daniel se levantó muy temprano porque tenía un partido importante. Estaba nervioso, pero también se sentía feliz. Su padre le dijo:',
            hy: 'Անցյալ շաբաթ օրը Դանիելը շատ վաղ արթնացավ, որովհետև կարևոր խաղ ուներ։ Նա անհանգիստ էր, բայց միևնույն ժամանակ իրեն երջանիկ էր զգում։ Հայրն ասաց նրան.'
          },
          {
            es: '— Tienes que confiar en ti mismo. ¡Seguro que todo saldrá bien!',
            hy: '— Դու պետք է վստահես ինքդ քեզ։ Վստահ եմ, որ ամեն ինչ լավ կանցնի։'
          },
          {
            es: 'Daniel llegó al estadio con sus compañeros. El cielo estaba cubierto de nubes y el viento susurraba entre los árboles.',
            hy: 'Դանիելն իր թիմակիցների հետ ժամանեց մարզադաշտ։ Երկինքը ծածկված էր ամպերով, իսկ քամին շշնջում էր ծառերի միջև։'
          },
          {
            es: 'Durante el partido, Daniel jugó muy bien. Aunque su equipo no ganó, todos estaban orgullosos de su esfuerzo.',
            hy: 'Խաղի ընթացքում Դանիելը շատ լավ խաղաց։ Չնայած նրա թիմը չհաղթեց, բոլորը հպարտանում էին նրա ջանքերով։'
          },
          {
            es: 'Al regresar a casa, comprendió que lo más importante no era ganar, sino disfrutar del juego y aprender de cada experiencia.',
            hy: 'Տուն վերադառնալով՝ նա հասկացավ, որ ամենակարևորը ոչ թե հաղթելն է, այլ խաղից հաճույք ստանալը և յուրաքանչյուր փորձից սովորելը։'
          }
        ]
      },
      { type: 'h3', es: 'Preguntas y respuestas', hy: 'Հարցեր և պատասխաններ' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. ¿Qué tipo de texto es y por qué?', hy: '1. Ի՞նչ տեսակի տեքստ է և ինչո՞ւ։' },
            a: {
              es: 'Es un texto narrativo porque cuenta acontecimientos que le suceden a un personaje en un tiempo y espacio determinados.',
              hy: 'Պատմողական տեքստ է, քանի որ պատմում է հերոսի հետ որոշակի ժամանակում և վայրում տեղի ունեցած իրադարձությունների մասին։'
            }
          },
          {
            q: { es: '2. ¿Quién es el protagonista?', hy: '2. Ո՞վ է գլխավոր հերոսը։' },
            a: { es: 'El protagonista es Daniel.', hy: 'Գլխավոր հերոսը Դանիելն է։' }
          },
          {
            q: { es: '3. ¿Qué tipo de narrador aparece?', hy: '3. Ի՞նչ տեսակի պատմող կա տեքստում։' },
            a: {
              es: 'Un narrador omnisciente en tercera persona, porque conoce los sentimientos y pensamientos de Daniel.',
              hy: 'Երրորդ դեմքով ամենագետ պատմող է, քանի որ գիտի Դանիելի զգացմունքներն ու մտքերը։'
            }
          },
          {
            q: { es: '4. Identifica tres sustantivos comunes y uno propio.', hy: '4. Գտի՛ր երեք հասարակ և մեկ հատուկ գոյական։' },
            a: {
              es: 'Partido, estadio y árboles son sustantivos comunes. Daniel es un sustantivo propio.',
              hy: 'Partido, estadio և árboles բառերը հասարակ գոյականներ են, իսկ Daniel-ը հատուկ գոյական է։'
            }
          },
          {
            q: { es: '5. Encuentra dos adjetivos.', hy: '5. Գտի՛ր երկու ածական։' },
            a: { es: 'Importante y nervioso.', hy: 'Կարևոր և անհանգիստ։' }
          },
          {
            q: { es: '6. Identifica dos adverbios y clasifícalos.', hy: '6. Գտի՛ր երկու մակբայ և որոշի՛ր դրանց տեսակը։' },
            a: {
              es: '«Muy» es un adverbio de cantidad y «bien» es un adverbio de modo.',
              hy: 'Muy-ը քանակի մակբայ է, իսկ bien-ը՝ ձևի։'
            }
          },
          {
            q: { es: '7. Analiza morfológicamente «comprendió».', hy: '7. Կատարի՛ր «comprendió» բայի ձևաբանական վերլուծությունը։' },
            a: {
              es: 'Verbo comprender, segunda conjugación, tercera persona del singular, pretérito perfecto simple de indicativo, forma simple, verbo regular.',
              hy: 'Comprender բայ, երկրորդ խոնարհում, երրորդ դեմք, եզակի թիվ, անցյալ պարզ ժամանակ, սահմանական եղանակ, պարզ ձև, կանոնավոր բայ։'
            },
            aTable: {
              headers: [
                { es: 'Característica', hy: 'Հատկանիշ' },
                { es: 'Respuesta', hy: 'Պատասխան' }
              ],
              rows: [
                [{ es: 'Infinitivo', hy: 'Անորոշ դերբայ' }, { es: 'Comprender', hy: 'Հասկանալ' }],
                [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: 'Segunda', hy: 'Երկրորդ' }],
                [{ es: 'Persona', hy: 'Դեմք' }, { es: 'Tercera', hy: 'Երրորդ' }],
                [{ es: 'Número', hy: 'Թիվ' }, { es: 'Singular', hy: 'Եզակի' }],
                [{ es: 'Tiempo', hy: 'Ժամանակ' }, { es: 'Pretérito perfecto simple', hy: 'Անցյալ պարզ' }],
                [{ es: 'Modo', hy: 'Եղանակ' }, { es: 'Indicativo', hy: 'Սահմանական' }],
                [{ es: 'Forma', hy: 'Ձև' }, { es: 'Simple', hy: 'Պարզ' }],
                [{ es: 'Tipo', hy: 'Տեսակ' }, { es: 'Regular', hy: 'Կանոնավոր' }]
              ]
            }
          },
          {
            q: { es: '8. Identifica una perífrasis verbal.', hy: '8. Գտի՛ր բայական կառույց։' },
            a: {
              es: '«Tienes que confiar» es una perífrasis modal de obligación.',
              hy: '«Tienes que confiar»-ը պարտականություն արտահայտող բայական կառույց է։'
            }
          },
          {
            q: { es: '9. ¿Qué función del lenguaje predomina en «Tienes que confiar en ti mismo»?', hy: '9. Լեզվի ո՞ր գործառույթն է գերակշռում «Tienes que confiar en ti mismo» նախադասության մեջ։' },
            a: {
              es: 'La función apelativa, porque el padre intenta influir en Daniel mediante un consejo.',
              hy: 'Ներգործող գործառույթն է, քանի որ հայրը խորհուրդ է տալիս Դանիելին։'
            }
          },
          {
            q: { es: '10. ¿Qué modalidad tiene «¡Seguro que todo saldrá bien!»?', hy: '10. Ի՞նչ տեսակի նախադասություն է «¡Seguro que todo saldrá bien!»-ը։' },
            a: {
              es: 'Es una oración exclamativa que expresa confianza y seguridad.',
              hy: 'Բացականչական նախադասություն է, որն արտահայտում է վստահություն։'
            }
          },
          {
            q: { es: '11. ¿Qué figura literaria aparece en «El viento susurraba entre los árboles»?', hy: '11. Ի՞նչ գեղարվեստական արտահայտչամիջոց կա «El viento susurraba entre los árboles» նախադասության մեջ։' },
            a: {
              es: 'Personificación, porque se atribuye al viento una acción humana: susurrar.',
              hy: 'Անձնավորում, քանի որ քամուն վերագրվում է մարդկային գործողություն՝ շշնջալ։'
            }
          },
          {
            q: { es: '12. ¿Qué tipo de nexo es «aunque»?', hy: '12. Ի՞նչ տեսակի շաղկապ է «aunque»-ն։' },
            a: {
              es: 'Es una conjunción concesiva, porque introduce una dificultad que no impide lo expresado en la oración principal.',
              hy: 'Զիջական շաղկապ է, քանի որ ներկայացնում է դժվարություն, որը չի խանգարում գլխավոր մտքի իրականացմանը։'
            }
          },
          {
            q: { es: '13. Identifica un determinante posesivo y un pronombre personal.', hy: '13. Գտի՛ր մեկ ստացական որոշիչ և մեկ անձնական դերանուն։' },
            a: {
              es: '«Su» en «su padre» es un determinante posesivo. «Le» en «su padre le dijo» es un pronombre personal.',
              hy: 'Su-ն ստացական որոշիչ է, իսկ le-ն՝ անձնական դերանուն։'
            }
          },
          {
            q: { es: '14. ¿Cuál es el tema principal del texto?', hy: '14. Ո՞րն է տեքստի հիմնական թեման։' },
            a: {
              es: 'La importancia del esfuerzo, la confianza en uno mismo y el aprendizaje, independientemente del resultado de una competición.',
              hy: 'Ջանքերի, ինքնավստահության և սովորելու կարևորությունը՝ անկախ մրցույթի արդյունքից։'
            }
          },
          {
            q: { es: '15. Divide el texto en planteamiento, nudo y desenlace.', hy: '15. Բաժանի՛ր տեքստը նախաբանի, հանգույցի և հանգուցալուծման։' },
            aList: [
              {
                es: 'Planteamiento: Daniel se prepara para un partido importante y recibe un consejo de su padre.',
                hy: 'Նախաբան՝ Դանիելը պատրաստվում է կարևոր խաղի և խորհուրդ ստանում հորից։'
              },
              {
                es: 'Nudo: Daniel participa en el partido y su equipo no gana.',
                hy: 'Հանգույց՝ Դանիելը մասնակցում է խաղին, սակայն նրա թիմը չի հաղթում։'
              },
              {
                es: 'Desenlace: Daniel comprende que disfrutar y aprender son más importantes que ganar.',
                hy: 'Հանգուցալուծում՝ Դանիելը հասկանում է, որ սովորելը և խաղից հաճույք ստանալն ավելի կարևոր են, քան հաղթելը։'
              }
            ]
          }
        ]
      }
    ]
  },

  // 14. REPASO FINAL ANTES DEL EXAMEN
  {
    id: 'p1-s14',
    num: '14',
    title: { es: '14. Repaso final antes del examen', hy: '14. Վերջնական կրկնություն քննությունից առաջ' },
    blocks: [
      {
        type: 'p',
        es: 'El alumno debe ser capaz de responder en español y sin pistas a todas las cuestiones siguientes.',
        hy: 'Աշակերտը պետք է կարողանա իսպաներենով ինքնուրույն պատասխանել հետևյալ բոլոր հարցերին՝ առանց հուշումների։'
      },
      {
        type: 'checklist',
        id: 'repaso-20',
        title: { es: 'Lista de preparación', hy: 'Նախապատրաստման ցանկ' },
        items: [
          { es: 'Nombrar y explicar las seis funciones del lenguaje.', hy: 'Թվարկել և բացատրել լեզվի վեց գործառույթները։' },
          { es: 'Diferenciar las seis modalidades oracionales.', hy: 'Տարբերակել նախադասությունների վեց տեսակները։' },
          { es: 'Identificar los elementos de la comunicación.', hy: 'Որոշել հաղորդակցության տարրերը։' },
          { es: 'Clasificar las categorías gramaticales.', hy: 'Դասակարգել խոսքի մասերը։' },
          { es: 'Analizar sustantivos y adjetivos.', hy: 'Վերլուծել գոյականներն ու ածականները։' },
          { es: 'Diferenciar determinantes y pronombres.', hy: 'Տարբերակել որոշիչ բառերն ու դերանունները։' },
          { es: 'Identificar los tipos de adverbios y nexos.', hy: 'Որոշել մակբայների և կապակցող բառերի տեսակները։' },
          { es: 'Realizar un análisis morfológico completo de un verbo.', hy: 'Կատարել բայի ամբողջական ձևաբանական վերլուծություն։' },
          { es: 'Reconocer y clasificar las perífrasis verbales.', hy: 'Ճանաչել և դասակարգել բայական կառույցները։' },
          { es: 'Explicar adecuación, coherencia y cohesión.', hy: 'Բացատրել տեքստի երեք հիմնական հատկությունները։' },
          { es: 'Diferenciar lenguaje, lengua y habla.', hy: 'Տարբերակել լեզվական ունակությունը, լեզուն և խոսքը։' },
          { es: 'Separar lexemas y morfemas.', hy: 'Առանձնացնել արմատներն ու ձևույթները։' },
          { es: 'Diferenciar sinonimia, antonimia, polisemia y homonimia.', hy: 'Տարբերակել հոմանիշությունը, հականիշությունը, բազմիմաստությունը և համանունությունը։' },
          { es: 'Reconocer campos semánticos y familias léxicas.', hy: 'Ճանաչել իմաստային դաշտերն ու բառակազմական ընտանիքները։' },
          { es: 'Explicar los tres géneros literarios.', hy: 'Բացատրել գրական երեք հիմնական ժանրերը։' },
          { es: 'Identificar los tipos de narrador.', hy: 'Որոշել պատմողի տեսակները։' },
          { es: 'Medir versos e identificar la sinalefa.', hy: 'Հաշվել բանաստեղծական վանկերն ու գտնել սինալեֆան։' },
          { es: 'Diferenciar rima consonante y asonante.', hy: 'Տարբերակել հանգավորման տեսակները։' },
          { es: 'Identificar diálogos, monólogos y acotaciones.', hy: 'Տարբերակել երկխոսությունը, մենախոսությունն ու բեմական ցուցումները։' },
          { es: 'Reconocer y justificar las figuras literarias.', hy: 'Ճանաչել և հիմնավորել գեղարվեստական արտահայտչամիջոցները։' }
        ]
      },
      { type: 'h3', es: 'Frases útiles para responder en el examen', hy: 'Քննության ժամանակ պատասխանելու օգտակար արտահայտություններ' },
      {
        type: 'grid',
        cols: 2,
        compact: true,
        items: [
          { title: { es: 'Se trata de...', hy: 'Խոսքը վերաբերում է...' } },
          { title: { es: 'Pertenece a la categoría de...', hy: 'Պատկանում է ... խմբին։' } },
          { title: { es: 'La función predominante es...', hy: 'Գերակշռող գործառույթն է...' } },
          { title: { es: 'Podemos identificar...', hy: 'Կարող ենք առանձնացնել...' } },
          { title: { es: 'Se caracteriza por...', hy: 'Բնութագրվում է...' } },
          { title: { es: 'La diferencia principal es que...', hy: 'Հիմնական տարբերությունն այն է, որ...' } },
          { title: { es: 'El autor utiliza este recurso para...', hy: 'Հեղինակն օգտագործում է այս միջոցը, որպեսզի...' } },
          { title: { es: 'Es un ejemplo de... porque...', hy: 'Սա ... օրինակ է, որովհետև...' } },
          { title: { es: 'El verbo está conjugado en...', hy: 'Բայը խոնարհված է ... ժամանակով։' } },
          { title: { es: 'La intención del emisor es...', hy: 'Խոսողի նպատակն է...' } }
        ]
      },
      {
        type: 'note',
        label: { es: 'Consejo importante para el examen', hy: 'Կարևոր խորհուրդ քննության համար' },
        es: 'No basta con escribir «metáfora», «adverbio» o «función apelativa». Es recomendable justificar siempre la respuesta. Por ejemplo: «Es una personificación porque el autor atribuye una cualidad humana a un elemento de la naturaleza». Este tipo de respuestas completas demuestran que el alumno no solo ha memorizado la definición, sino que ha comprendido el tema.',
        hy: 'Բավական չէ գրել միայն «փոխաբերություն», «մակբայ» կամ «ներգործող գործառույթ»։ Անհրաժեշտ է նաև հիմնավորել պատասխանը։ Օրինակ՝ «Սա անձնավորում է, քանի որ հեղինակը բնության տարրին վերագրում է մարդկային հատկություն»։ Այսպիսի ամբողջական պատասխանները ցույց են տալիս, որ աշակերտը ոչ միայն անգիր է սովորել սահմանումը, այլև հասկացել է թեման։'
      }
    ]
  }
];
