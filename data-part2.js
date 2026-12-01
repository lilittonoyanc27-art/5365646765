// Parte II: Preparación intensiva para el examen de Lengua — 1.º de ESO
// Todos los contenidos en español con traducción al armenio al hacer clic.

export const PART2_META = {
  id: 'part2',
  shortTitle: { es: 'Parte II · Práctica intensiva', hy: 'Մաս II · Խորացված պրակտիկա' },
  title: {
    es: 'Preparación intensiva para el examen de Lengua — 1.º de ESO',
    hy: 'Իսպաներենի քննության խորացված նախապատրաստում — 7-րդ դասարան'
  },
  intro: [
    {
      es: 'En esta segunda parte profundizaremos especialmente en los ejercicios que suelen generar más dudas entre los alumnos. En cada tema encontrarás teoría, ejercicios de examen, soluciones correctas y sus justificaciones.',
      hy: 'Այս անգամ ավելի մանրամասն կուսումնասիրենք հատկապես այն առաջադրանքները, որոնցում աշակերտները հաճախ շփոթվում են։ Յուրաքանչյուր թեմայում կլինեն տեսություն, քննական առաջադրանքներ, ճիշտ պատասխաններ և դրանց հիմնավորումները՝ իսպաներենով և հայերենով։'
    },
    {
      es: 'Los ejercicios son nuevos, pero corresponden exactamente a todos los temas del examen.',
      hy: 'Առաջադրանքները նոր են, բայց համապատասխանում են լուսանկարում նշված թեմաներին։'
    }
  ]
};

export const PART2_SECTIONS = [
  // 1. FUNCIONES DEL LENGUAJE Y MODALIDADES ORACIONALES
  {
    id: 'p2-s1',
    num: '01',
    title: {
      es: '1. Funciones del lenguaje y modalidades oracionales',
      hy: '1. Լեզվի գործառույթները և նախադասությունների տեսակները'
    },
    blocks: [
      {
        type: 'p',
        es: 'Es muy importante comprender la diferencia entre estos dos temas.',
        hy: 'Շատ կարևոր է հասկանալ այս երկու թեմաների տարբերությունը։'
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Función del lenguaje', hy: 'Լեզվի գործառույթ' },
            body: {
              es: 'La función del lenguaje indica para qué se utiliza el mensaje.',
              hy: 'Լեզվի գործառույթը ցույց է տալիս, թե ինչ նպատակով է օգտագործվում հաղորդագրությունը։'
            }
          },
          {
            title: { es: 'Modalidad oracional', hy: 'Նախադասության տեսակ' },
            body: {
              es: 'La modalidad oracional indica la actitud del hablante ante lo que expresa.',
              hy: 'Նախադասության տեսակը ցույց է տալիս խոսողի վերաբերմունքն իր արտահայտած մտքի նկատմամբ։'
            }
          }
        ]
      },
      {
        type: 'p',
        es: 'Una misma oración puede tener a la vez una función del lenguaje determinada y una modalidad oracional concreta.',
        hy: 'Միևնույն նախադասությունը կարող է ունենալ և՛ որոշակի գործառույթ, և՛ որոշակի տեսակ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Función del lenguaje', hy: 'Լեզվի գործառույթ' },
          { es: 'Modalidad oracional', hy: 'Նախադասության տեսակ' }
        ],
        rows: [
          [{ es: 'Madrid está en España.', hy: 'Մադրիդը Իսպանիայում է։' }, { es: 'Referencial', hy: 'Տեղեկատվական' }, { es: 'Enunciativa', hy: 'Պատմողական' }],
          [{ es: '¡Estoy muy contento!', hy: 'Ես շատ ուրախ եմ։' }, { es: 'Expresiva', hy: 'Զգացմունքային' }, { es: 'Exclamativa', hy: 'Բացականչական' }],
          [{ es: 'Cierra la ventana.', hy: 'Փակի՛ր պատուհանը։' }, { es: 'Apelativa', hy: 'Ներգործող' }, { es: 'Exhortativa', hy: 'Հրամայական' }],
          [{ es: '¿Dónde vives?', hy: 'Որտե՞ղ ես ապրում։' }, { es: 'Apelativa', hy: 'Ներգործող' }, { es: 'Interrogativa', hy: 'Հարցական' }],
          [{ es: 'Ojalá apruebe el examen.', hy: 'Երանի քննությունը հանձնեմ։' }, { es: 'Expresiva', hy: 'Զգացմունքային' }, { es: 'Desiderativa', hy: 'Ցանկություն արտահայտող' }],
          [{ es: 'Tal vez llegue tarde.', hy: 'Հնարավոր է՝ ուշանա։' }, { es: 'Expresiva', hy: 'Զգացմունքային' }, { es: 'Dubitativa', hy: 'Կասկած արտահայտող' }],
          [{ es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' }, { es: 'Fática', hy: 'Կապ հաստատող' }, { es: 'Interrogativa', hy: 'Հարցական' }],
          [{ es: '«Mesa» es un sustantivo.', hy: '«Mesa»-ն գոյական է։' }, { es: 'Metalingüística', hy: 'Մետալեզվական' }, { es: 'Enunciativa', hy: 'Պատմողական' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 1. Identifica y justifica', hy: 'Վարժություն 1. Որոշի՛ր և հիմնավորի՛ր' },
      {
        type: 'p',
        es: 'Identifica la función del lenguaje y la modalidad oracional de cada oración. Justifica tu respuesta.',
        hy: 'Որոշի՛ր լեզվի գործառույթը և նախադասության տեսակը։ Հիմնավորի՛ր պատասխանը։'
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. ¡Qué maravilloso es este paisaje!', hy: '1. Ի՜նչ հրաշալի է այս բնապատկերը։' },
            a: {
              es: 'Función: expresiva. Modalidad: exclamativa. Porque el hablante expresa admiración mediante una exclamación.',
              hy: 'Զգացմունքային գործառույթ և բացականչական նախադասություն, քանի որ խոսողն արտահայտում է հիացմունք։'
            }
          },
          {
            q: { es: '2. No olvides traer tus libros.', hy: '2. Մի՛ մոռացիր բերել քո գրքերը։' },
            a: {
              es: 'Función: apelativa. Modalidad: exhortativa. Porque el emisor da una instrucción o un consejo.',
              hy: 'Ներգործող գործառույթ և հրամայական նախադասություն, քանի որ խոսողը հրահանգ կամ խորհուրդ է տալիս։'
            }
          },
          {
            q: { es: '3. La biblioteca abre a las nueve.', hy: '3. Գրադարանը բացվում է ժամը իննին։' },
            a: {
              es: 'Función: referencial. Modalidad: enunciativa afirmativa. Porque transmite información objetiva.',
              hy: 'Տեղեկատվական գործառույթ և հաստատական պատմողական նախադասություն, քանի որ փոխանցում է օբյեկտիվ տեղեկություն։'
            }
          },
          {
            q: { es: '4. ¿Puedes cerrar la puerta?', hy: '4. Կարո՞ղ ես փակել դուռը։' },
            a: {
              es: 'Función: apelativa. Modalidad: interrogativa directa total. Tiene forma de pregunta, pero su intención es pedir al receptor que realice una acción.',
              hy: 'Ներգործող գործառույթ և ուղղակի ընդհանուր հարցական նախադասություն։ Հարցի ձև ունի, բայց նպատակը զրուցակցից գործողություն խնդրելն է։'
            }
          },
          {
            q: { es: '5. Ojalá mañana haga buen tiempo.', hy: '5. Երանի վաղը լավ եղանակ լինի։' },
            a: {
              es: 'Función: expresiva. Modalidad: desiderativa. Porque expresa un deseo.',
              hy: 'Զգացմունքային գործառույթ և ցանկություն արտահայտող նախադասություն, քանի որ արտահայտում է ցանկություն։'
            }
          },
          {
            q: { es: '6. Quizás el profesor llegue tarde.', hy: '6. Գուցե ուսուցիչը ուշանա։' },
            a: {
              es: 'Función: expresiva. Modalidad: dubitativa. Porque expresa incertidumbre mediante «quizás».',
              hy: 'Զգացմունքային գործառույթ և կասկած արտահայտող նախադասություն, քանի որ արտահայտում է անորոշություն և կասկած։'
            }
          },
          {
            q: { es: '7. ¿Hola? ¿Hay alguien ahí? (en una llamada telefónica)', hy: '7. Ալո՞, ինչ-որ մեկը կա՞ այնտեղ (հեռախոսազանգի ժամանակ)։' },
            a: {
              es: 'Función: fática. Modalidad: interrogativa. Porque, en este contexto, el emisor comprueba si la comunicación sigue funcionando.',
              hy: 'Կապ հաստատող գործառույթ և հարցական նախադասություն։ Այս իրավիճակում խոսողը ստուգում է՝ արդյոք կապը գործում է։'
            }
          },
          {
            q: { es: '8. La palabra «rápidamente» es un adverbio.', hy: '8. «Rápidamente» բառը մակբայ է։' },
            a: {
              es: 'Función: metalingüística. Modalidad: enunciativa afirmativa. Porque habla de una categoría de la propia lengua.',
              hy: 'Մետալեզվական գործառույթ և հաստատական պատմողական նախադասություն, քանի որ խոսքը լեզվի քերականական կառուցվածքի մասին է։'
            }
          },
          {
            q: { es: '9. Tus ojos iluminan mi mundo.', hy: '9. Քո աչքերը լուսավորում են իմ աշխարհը։' },
            a: {
              es: 'Función: poética. Modalidad: enunciativa afirmativa. Porque utiliza el lenguaje de manera figurada.',
              hy: 'Գեղարվեստական գործառույթ և հաստատական պատմողական նախադասություն, քանի որ լեզուն օգտագործվում է փոխաբերական իմաստով։'
            }
          },
          {
            q: { es: '10. No hemos terminado los deberes.', hy: '10. Մենք չենք ավարտել տնային աշխատանքները։' },
            a: {
              es: 'Función: referencial. Modalidad: enunciativa negativa. Porque transmite información mediante una negación.',
              hy: 'Տեղեկատվական գործառույթ և ժխտական պատմողական նախադասություն, քանի որ տեղեկություն է հաղորդում ժխտական ձևով։'
            }
          }
        ]
      },
      {
        type: 'note',
        label: { es: 'Atención', hy: 'Ուշադրություն' },
        es: 'Una oración puede presentar varias funciones del lenguaje, pero en el examen normalmente se pide identificar la predominante.',
        hy: 'Միևնույն նախադասությունը կարող է ունենալ մի քանի գործառույթ, սակայն քննության ժամանակ սովորաբար պահանջվում է նշել գերակշռող գործառույթը։'
      }
    ]
  },

  // 2. ELEMENTOS DE LA COMUNICACIÓN
  {
    id: 'p2-s2',
    num: '02',
    title: { es: '2. Elementos de la comunicación', hy: '2. Հաղորդակցության տարրերը' },
    blocks: [
      { type: 'h3', es: 'Diferencias importantes', hy: 'Կարևոր տարբերություններ' },
      {
        type: 'p',
        es: 'Los alumnos suelen confundir los conceptos de código, canal, mensaje y contexto.',
        hy: 'Աշակերտները հաճախ շփոթում են código, canal, mensaje և contexto հասկացությունները։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Pregunta que debemos hacer', hy: 'Հարցը, որը պետք է տանք' }
        ],
        rows: [
          [{ es: 'Emisor', hy: 'Ուղարկող' }, { es: '¿Quién transmite?', hy: 'Ո՞վ է ուղարկում։' }],
          [{ es: 'Receptor', hy: 'Ստացող' }, { es: '¿Quién recibe?', hy: 'Ո՞վ է ստանում։' }],
          [{ es: 'Mensaje', hy: 'Հաղորդագրություն' }, { es: '¿Qué información transmite?', hy: 'Ի՞նչ տեղեկություն է փոխանցվում։' }],
          [{ es: 'Código', hy: 'Կոդ' }, { es: '¿Qué sistema de signos utiliza?', hy: 'Ի՞նչ լեզու կամ նշանների համակարգ է օգտագործվում։' }],
          [{ es: 'Canal', hy: 'Կապուղի' }, { es: '¿Por qué medio se transmite?', hy: 'Ի՞նչ միջոցով է փոխանցվում։' }],
          [{ es: 'Contexto', hy: 'Համատեքստ' }, { es: '¿En qué situación ocurre?', hy: 'Ի՞նչ իրավիճակում է տեղի ունենում։' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 2. Situaciones comunicativas', hy: 'Վարժություն 2. Հաղորդակցական իրավիճակներ' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: {
              es: 'Situación 1: Durante una clase de matemáticas, el profesor escribe en la pizarra: «Mañana habrá un examen». Identifica todos los elementos de la comunicación.',
              hy: 'Իրավիճակ 1. Մաթեմատիկայի դասի ընթացքում ուսուցիչը գրատախտակին գրում է. «Վաղը քննություն կլինի»։ Որոշի՛ր հաղորդակցության բոլոր տարրերը։'
            },
            aTable: {
              headers: [
                { es: 'Elemento', hy: 'Տարր' },
                { es: 'Respuesta', hy: 'Պատասխան' }
              ],
              rows: [
                [{ es: 'Emisor', hy: 'Ուղարկող' }, { es: 'El profesor', hy: 'Ուսուցիչը' }],
                [{ es: 'Receptor', hy: 'Ստացող' }, { es: 'Los alumnos', hy: 'Աշակերտները' }],
                [{ es: 'Mensaje', hy: 'Հաղորդագրություն' }, { es: 'Mañana habrá un examen.', hy: 'Վաղը քննություն կլինի։' }],
                [{ es: 'Código', hy: 'Կոդ' }, { es: 'Español escrito', hy: 'Գրավոր իսպաներեն' }],
                [{ es: 'Canal', hy: 'Կապուղի' }, { es: 'Visual, mediante la pizarra', hy: 'Տեսողական՝ գրատախտակի միջոցով' }],
                [{ es: 'Contexto', hy: 'Համատեքստ' }, { es: 'Una clase de matemáticas', hy: 'Մաթեմատիկայի դաս' }]
              ]
            }
          },
          {
            q: {
              es: 'Situación 2: Un árbitro muestra una tarjeta roja a un jugador durante un partido.',
              hy: 'Իրավիճակ 2. Մրցավարը ֆուտբոլային խաղի ընթացքում խաղացողին կարմիր քարտ է ցույց տալիս։'
            },
            a: {
              es: 'Es comunicación no verbal porque se transmite el mensaje mediante una señal visual, sin necesidad de utilizar palabras.',
              hy: 'Ոչ բառային հաղորդակցություն է, քանի որ հաղորդագրությունը փոխանցվում է տեսողական նշանի միջոցով՝ առանց բառեր օգտագործելու։'
            },
            aTable: {
              headers: [
                { es: 'Elemento', hy: 'Տարր' },
                { es: 'Respuesta', hy: 'Պատասխան' }
              ],
              rows: [
                [{ es: 'Emisor', hy: 'Ուղարկող' }, { es: 'El árbitro', hy: 'Մրցավարը' }],
                [{ es: 'Receptor', hy: 'Ստացող' }, { es: 'El jugador', hy: 'Խաղացողը' }],
                [{ es: 'Mensaje', hy: 'Հաղորդագրություն' }, { es: 'El jugador debe abandonar el terreno de juego.', hy: 'Խաղացողը պետք է լքի խաղադաշտը։' }],
                [{ es: 'Código', hy: 'Կոդ' }, { es: 'Las señales y reglas del fútbol.', hy: 'Ֆուտբոլի նշաններն ու կանոնները։' }],
                [{ es: 'Canal', hy: 'Կապուղի' }, { es: 'Visual', hy: 'Տեսողական' }],
                [{ es: 'Contexto', hy: 'Համատեքստ' }, { es: 'Un partido de fútbol.', hy: 'Ֆուտբոլային խաղ։' }],
                [{ es: 'Tipo de comunicación', hy: 'Հաղորդակցության տեսակը' }, { es: 'No verbal', hy: 'Ոչ բառային' }]
              ]
            }
          },
          {
            q: {
              es: 'Situación 3: Una madre llama por teléfono a su hijo y le dice: «Ven a casa antes de las ocho».',
              hy: 'Իրավիճակ 3. Մայրը զանգահարում է որդուն և ասում. «Մինչև ժամը ութը տուն արի»։'
            },
            a: {
              es: 'Emisor: la madre. Receptor: el hijo. Mensaje: ven a casa antes de las ocho. Código: español oral. Canal: telefónico y auditivo. Contexto: una conversación familiar por teléfono.',
              hy: 'Ուղարկողը մայրն է, ստացողը՝ որդին, հաղորդագրությունը՝ մինչև ժամը ութը տուն վերադառնալու պահանջը։ Կոդը բանավոր իսպաներենն է, կապուղին՝ հեռախոսային և լսողական, իսկ համատեքստը՝ ընտանեկան հեռախոսազրույցը։'
            }
          }
        ]
      }
    ]
  },

  // 3. CATEGORÍAS GRAMATICALES
  {
    id: 'p2-s3',
    num: '03',
    title: { es: '3. Categorías gramaticales', hy: '3. Խոսքի մասերը' },
    blocks: [
      { type: 'h3', es: 'Cómo reconocer cada categoría', hy: 'Ինչպե՞ս ճանաչել յուրաքանչյուր խոսքի մասը' },
      {
        type: 'table',
        headers: [
          { es: 'Categoría', hy: 'Խոսքի մաս' },
          { es: 'Pregunta orientativa', hy: 'Ուղղորդող հարց' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'Sustantivo', hy: 'Գոյական' }, { es: '¿Qué persona, objeto o concepto se nombra?', hy: 'Ո՞ր անձն, առարկան կամ գաղափարն է անվանվում։' }, { es: 'Niño', hy: 'Տղա' }],
          [{ es: 'Adjetivo', hy: 'Ածական' }, { es: '¿Cómo es el sustantivo?', hy: 'Ինչպիսի՞ն է գոյականը։' }, { es: 'Inteligente', hy: 'Խելացի' }],
          [{ es: 'Verbo', hy: 'Բայ' }, { es: '¿Qué hace? ¿En qué estado está?', hy: 'Ի՞նչ է անում, ի՞նչ վիճակում է։' }, { es: 'Estudia', hy: 'Սովորում է' }],
          [{ es: 'Adverbio', hy: 'Մակբայ' }, { es: '¿Cómo, cuándo, dónde, cuánto?', hy: 'Ինչպե՞ս, ե՞րբ, որտե՞ղ, որքա՞ն։' }, { es: 'Bien', hy: 'Լավ' }],
          [{ es: 'Determinante', hy: 'Որոշիչ բառ' }, { es: '¿Qué palabra acompaña y delimita al sustantivo?', hy: 'Ո՞ր բառն է ուղեկցում և հստակեցնում գոյականը։' }, { es: 'Este libro', hy: 'Այս գիրքը' }],
          [{ es: 'Pronombre', hy: 'Դերանուն' }, { es: '¿Qué palabra se refiere a alguien o algo sin nombrarlo directamente?', hy: 'Ո՞ր բառն է մատնանշում անձ կամ առարկա՝ առանց ուղղակի անվանելու։' }, { es: 'Él', hy: 'Նա' }],
          [{ es: 'Preposición', hy: 'Նախդիր' }, { es: '¿Qué palabra introduce un complemento?', hy: 'Ո՞ր բառն է կապում լրացումը։' }, { es: 'Con', hy: 'Հետ / -ով' }],
          [{ es: 'Conjunción', hy: 'Շաղկապ' }, { es: '¿Qué palabra enlaza elementos u oraciones?', hy: 'Ո՞ր բառն է միացնում բառեր կամ նախադասություններ։' }, { es: 'Pero', hy: 'Բայց' }],
          [{ es: 'Interjección', hy: 'Ձայնարկություն' }, { es: '¿Qué palabra expresa una reacción o llamada?', hy: 'Ո՞ր բառն է արտահայտում արձագանք կամ կանչ։' }, { es: '¡Ay!', hy: 'Ա՜յ։' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Consejo', hy: 'Խորհուրդ' },
        es: 'Estas preguntas ayudan a reconocer las categorías gramaticales, pero también es necesario tener en cuenta la función de la palabra dentro de la oración.',
        hy: 'Այս հարցերը օգնում են ճանաչել խոսքի մասերը, բայց անհրաժեշտ է նաև հաշվի առնել բառի գործառույթը նախադասության մեջ։'
      },
      { type: 'h3', es: '3.1. Adjetivo o adverbio', hy: '3.1. Ածական թե՞ մակբայ' },
      {
        type: 'p',
        es: 'Esta es una de las confusiones más frecuentes en el examen.',
        hy: 'Սա քննության ժամանակ ամենահաճախ հանդիպող շփոթություններից է։'
      },
      {
        type: 'p',
        es: 'El adjetivo modifica al sustantivo y normalmente concuerda con él en género y número. El adverbio es invariable y puede modificar a un verbo, a un adjetivo o a otro adverbio.',
        hy: 'Ածականը բնութագրում է գոյականը և սովորաբար համաձայնում է դրա հետ սեռով ու թվով։ Մակբայը չի փոփոխվում և կարող է բնութագրել բայը, ածականը կամ մեկ այլ մակբայ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Adjetivo', hy: 'Ածական' },
          { es: 'Adverbio', hy: 'Մակբայ' }
        ],
        rows: [
          [{ es: 'El niño es rápido.', hy: 'Տղան արագ է։' }, { es: 'El niño corre rápido.', hy: 'Տղան արագ է վազում։' }],
          [{ es: 'Las niñas son rápidas.', hy: 'Աղջիկներն արագ են։' }, { es: 'Las niñas corren rápido.', hy: 'Աղջիկներն արագ են վազում։' }],
          [{ es: 'Tiene una voz clara.', hy: 'Նա հստակ ձայն ունի։' }, { es: 'Habla claramente.', hy: 'Նա հստակ է խոսում։' }],
          [{ es: 'Los ejercicios son fáciles.', hy: 'Վարժությունները հեշտ են։' }, { es: 'Resuelve los ejercicios fácilmente.', hy: 'Նա հեշտությամբ է լուծում վարժությունները։' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Explicación', hy: 'Բացատրություն' },
        es: '«Rápidas» cambia porque concuerda con «niñas». En cambio, «rápido» en «las niñas corren rápido» permanece invariable.',
        hy: '«Rápidas»-ը փոխվում է, քանի որ համաձայնում է «niñas» գոյականի հետ։ Իսկ «corren rápido» արտահայտության մեջ «rápido»-ն չի փոխվում։'
      },
      { type: 'h4', es: 'Ejercicio 3. Adjetivo o adverbio', hy: 'Վարժություն 3. Ածական թե՞ մակբայ' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. El alumno es inteligente. ¿Qué categoría tiene «inteligente»?', hy: '1. Աշակերտը խելացի է։ Ո՞ր խոսքի մասն է «inteligente»-ն։' },
            a: {
              es: 'Adjetivo calificativo, porque expresa una cualidad del sustantivo «alumno» y concuerda con él en número.',
              hy: 'Որակական ածական է, քանի որ արտահայտում է «alumno» գոյականի հատկանիշը և համաձայնում է դրա հետ թվով։'
            }
          },
          {
            q: { es: '2. Los alumnos estudian mucho. ¿Qué categoría tiene «mucho»?', hy: '2. Աշակերտները շատ են սովորում։ Ո՞ր խոսքի մասն է «mucho»-ն։' },
            a: {
              es: 'Adverbio de cantidad, porque es invariable y modifica al verbo «estudian».',
              hy: 'Քանակի մակբայ է, քանի որ անփոփոխ է և բնութագրում է «estudian» բայը։'
            }
          },
          {
            q: { es: '3. La niña canta bien. ¿Qué categoría tiene «bien»?', hy: '3. Աղջիկը լավ է երգում։ Ո՞ր խոսքի մասն է «bien»-ը։' },
            a: {
              es: 'Adverbio de modo, porque es invariable e indica cómo realiza la acción el verbo «canta».',
              hy: 'Ձևի մակբայ է, քանի որ անփոփոխ է և ցույց է տալիս, թե ինչպես է կատարվում «canta» բայի գործողությունը։'
            }
          },
          {
            q: { es: '4. Compramos una mochila pequeña. ¿Qué categoría tiene «pequeña»?', hy: '4. Մենք փոքր ուսապարկ գնեցինք։ Ո՞ր խոսքի մասն է «pequeña»-ն։' },
            a: {
              es: 'Adjetivo calificativo, porque modifica al sustantivo «mochila» y concuerda en femenino singular.',
              hy: 'Որակական ածական է, քանի որ բնութագրում է «mochila» գոյականը և համաձայնում է իգական եզակի ձևով։'
            }
          },
          {
            q: { es: '5. El tren llegará mañana. ¿Qué categoría tiene «mañana»?', hy: '5. Գնացքը կժամանի վաղը։ Ո՞ր խոսքի մասն է «mañana»-ն։' },
            a: {
              es: 'Adverbio de tiempo, porque indica cuándo ocurrirá la acción del verbo «llegará».',
              hy: 'Ժամանակի մակբայ է, քանի որ ցույց է տալիս, թե երբ տեղի կունենա «llegará» բայի գործողությունը։'
            }
          },
          {
            q: { es: '6. Las flores son hermosas. ¿Qué categoría tiene «hermosas»?', hy: '6. Ծաղիկները գեղեցիկ են։ Ո՞ր խոսքի մասն է «hermosas»-ը։' },
            a: {
              es: 'Adjetivo calificativo, porque expresa una cualidad de «flores» y concuerda en femenino plural.',
              hy: 'Որակական ածական է, քանի որ ցույց է տալիս «flores» գոյականի հատկանիշը և համաձայնում է իգական հոգնակի ձևով։'
            }
          }
        ]
      },
      { type: 'h3', es: '3.2. Determinante o pronombre', hy: '3.2. Որոշիչ բառ թե՞ դերանուն' },
      {
        type: 'p',
        es: 'Comparemos las siguientes oraciones:',
        hy: 'Համեմատենք հետևյալ նախադասությունները։'
      },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Este coche es rojo.', hy: 'Այս մեքենան կարմիր է։' },
            body: {
              es: '«Este» es un determinante demostrativo porque acompaña al sustantivo «coche».',
              hy: '«Este»-ն ցուցական որոշիչ է, քանի որ ուղեկցում է «coche» գոյականին։'
            }
          },
          {
            title: { es: 'Este es rojo.', hy: 'Սա կարմիր է։' },
            body: {
              es: '«Este» es un pronombre demostrativo porque se refiere a un elemento sin nombrarlo directamente.',
              hy: '«Este»-ն ցուցական դերանուն է, քանի որ օգտագործվում է առանց գոյականն անվանելու։'
            }
          }
        ]
      },
      { type: 'h4', es: 'Ejercicio 4. Clasifica las palabras destacadas', hy: 'Վարժություն 4. Դասակարգի՛ր ընդգծված բառերը' },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: '«Aquella» casa es grande.', hy: 'Այն տունը մեծ է։' }, { es: 'Determinante demostrativo', hy: 'Ցուցական որոշիչ' }],
          [{ es: '«Aquella» es grande.', hy: 'Այն մեծ է։' }, { es: 'Pronombre demostrativo', hy: 'Ցուցական դերանուն' }],
          [{ es: '«Algunos» niños juegan.', hy: 'Որոշ երեխաներ խաղում են։' }, { es: 'Determinante indefinido', hy: 'Անորոշ որոշիչ' }],
          [{ es: '«Algunos» juegan.', hy: 'Ոմանք խաղում են։' }, { es: 'Pronombre indefinido', hy: 'Անորոշ դերանուն' }],
          [{ es: 'Tengo «tres» hermanos.', hy: 'Երեք եղբայր ունեմ։' }, { es: 'Determinante numeral', hy: 'Թվային որոշիչ' }],
          [{ es: 'Tengo «tres».', hy: 'Երեքն ունեմ։' }, { es: 'Pronombre numeral (clasificación escolar)', hy: 'Թվային դերանուն (դպրոցական դասակարգմամբ)' }],
          [{ es: '«Mi» mochila está aquí.', hy: 'Իմ ուսապարկն այստեղ է։' }, { es: 'Determinante posesivo', hy: 'Ստացական որոշիչ' }],
          [{ es: '«Ella» está aquí.', hy: 'Նա այստեղ է։' }, { es: 'Pronombre personal', hy: 'Անձնական դերանուն' }],
          [{ es: '¿«Qué» libro estás leyendo?', hy: 'Ո՞ր գիրքն ես կարդում։' }, { es: 'Determinante interrogativo', hy: 'Հարցական որոշիչ' }],
          [{ es: '¿«Qué» estás leyendo?', hy: 'Ի՞նչ ես կարդում։' }, { es: 'Pronombre interrogativo', hy: 'Հարցական դերանուն' }]
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: {
              es: 'Pregunta típica de examen: Explica la diferencia entre «muchos» en «A. Muchos estudiantes aprobaron el examen» y «B. Muchos aprobaron el examen».',
              hy: 'Տիպիկ քննական հարց՝ Բացատրի՛ր «muchos» բառի տարբերությունը «A. Muchos estudiantes aprobaron el examen» և «B. Muchos aprobaron el examen» նախադասություններում։'
            },
            a: {
              es: 'En la primera oración, «muchos» es un determinante indefinido porque acompaña al sustantivo «estudiantes». En la segunda, funciona como pronombre indefinido porque se refiere a los estudiantes sin nombrarlos.',
              hy: 'Առաջին նախադասության մեջ «muchos»-ը անորոշ որոշիչ է, քանի որ ուղեկցում է գոյականին։ Երկրորդում՝ անորոշ դերանուն է, քանի որ գոյականը չի նշվում։'
            }
          }
        ]
      }
    ]
  },

  // 4. ANÁLISIS MORFOLÓGICO COMPLETO
  {
    id: 'p2-s4',
    num: '04',
    title: { es: '4. Análisis morfológico completo', hy: '4. Ամբողջական ձևաբանական վերլուծություն' },
    blocks: [
      { type: 'h3', es: 'Ejercicio 5. Analiza todas las palabras', hy: 'Վարժություն 5. Վերլուծի՛ր բոլոր բառերը' },
      {
        type: 'p',
        es: 'Oración: «Aquellos tres jugadores jóvenes entrenaban diariamente con su entrenador.»',
        hy: 'Այն երեք երիտասարդ խաղացողներն ամեն օր մարզվում էին իրենց մարզչի հետ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Análisis morfológico', hy: 'Ձևաբանական վերլուծություն' }
        ],
        rows: [
          [{ es: 'Aquellos', hy: 'Այն' }, { es: 'Determinante demostrativo, masculino, plural', hy: 'Ցուցական որոշիչ, արական սեռ, հոգնակի' }],
          [{ es: 'Tres', hy: 'Երեք' }, { es: 'Determinante numeral cardinal', hy: 'Քանակական որոշիչ' }],
          [{ es: 'Jugadores', hy: 'Խաղացողներ' }, { es: 'Sustantivo común, concreto, individual, contable, masculino, plural', hy: 'Հասարակ, կոնկրետ, անհատական, հաշվելի գոյական, արական սեռ, հոգնակի' }],
          [{ es: 'Jóvenes', hy: 'Երիտասարդ' }, { es: 'Adjetivo calificativo, plural, grado positivo', hy: 'Որակական ածական, հոգնակի, դրական աստիճան' }],
          [{ es: 'Entrenaban', hy: 'Մարզվում էին' }, { es: 'Verbo, 3.ª persona del plural, pretérito imperfecto de indicativo', hy: 'Բայ, երրորդ դեմք, հոգնակի, անցյալ անկատար, սահմանական' }],
          [{ es: 'Diariamente', hy: 'Ամեն օր' }, { es: 'Adverbio de tiempo', hy: 'Ժամանակի մակբայ' }],
          [{ es: 'Con', hy: 'Հետ' }, { es: 'Preposición', hy: 'Նախդիր' }],
          [{ es: 'Su', hy: 'Իրենց' }, { es: 'Determinante posesivo, singular', hy: 'Ստացական որոշիչ, եզակի' }],
          [{ es: 'Entrenador', hy: 'Մարզիչ' }, { es: 'Sustantivo común, concreto, individual, contable, masculino, singular', hy: 'Հասարակ գոյական, արական սեռ, եզակի' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 6. Analiza la siguiente oración', hy: 'Վարժություն 6. Վերլուծի՛ր հետևյալ նախադասությունը' },
      {
        type: 'p',
        es: 'Oración: «Mi hermana pequeña y yo hemos comprado dos libros muy interesantes.»',
        hy: 'Իմ փոքր քույրը և ես երկու շատ հետաքրքիր գիրք ենք գնել։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Categoría y características', hy: 'Խոսքի մաս և հատկանիշներ' }
        ],
        rows: [
          [{ es: 'Mi', hy: 'Իմ' }, { es: 'Determinante posesivo, singular', hy: 'Ստացական որոշիչ, եզակի' }],
          [{ es: 'Hermana', hy: 'Քույր' }, { es: 'Sustantivo común, concreto, individual, contable, femenino, singular', hy: 'Հասարակ, կոնկրետ, անհատական, հաշվելի գոյական, իգական, եզակի' }],
          [{ es: 'Pequeña', hy: 'Փոքր' }, { es: 'Adjetivo calificativo, femenino, singular, grado positivo', hy: 'Որակական ածական, իգական, եզակի, դրական աստիճան' }],
          [{ es: 'Y', hy: 'Եվ' }, { es: 'Conjunción copulativa', hy: 'Միավորող շաղկապ' }],
          [{ es: 'Yo', hy: 'Ես' }, { es: 'Pronombre personal, primera persona del singular', hy: 'Անձնական դերանուն, առաջին դեմք, եզակի' }],
          [{ es: 'Hemos comprado', hy: 'Գնել ենք' }, { es: 'Verbo comprar, primera persona del plural, pretérito perfecto compuesto de indicativo', hy: 'Comprar բայ, առաջին դեմք, հոգնակի, բաղադրյալ անցյալ, սահմանական' }],
          [{ es: 'Dos', hy: 'Երկու' }, { es: 'Determinante numeral cardinal', hy: 'Քանակական որոշիչ' }],
          [{ es: 'Libros', hy: 'Գրքեր' }, { es: 'Sustantivo común, concreto, individual, contable, masculino, plural', hy: 'Հասարակ, կոնկրետ, անհատական, հաշվելի գոյական, արական, հոգնակի' }],
          [{ es: 'Muy', hy: 'Շատ' }, { es: 'Adverbio de cantidad', hy: 'Քանակի մակբայ' }],
          [{ es: 'Interesantes', hy: 'Հետաքրքիր' }, { es: 'Adjetivo calificativo, plural, grado positivo', hy: 'Որակական ածական, հոգնակի, դրական աստիճան' }]
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: { es: '¿Por qué «muy» es un adverbio?', hy: 'Ինչո՞ւ է «muy»-ն մակբայ։' },
            a: {
              es: 'Porque modifica al adjetivo «interesantes» e indica intensidad.',
              hy: 'Քանի որ բնութագրում է «interesantes» ածականը և ցույց տալիս հատկանիշի ուժգնությունը։'
            }
          },
          {
            q: { es: '¿Por qué «hemos comprado» se analiza conjuntamente?', hy: 'Ինչո՞ւ է «hemos comprado»-ն վերլուծվում միասին։' },
            a: {
              es: 'Porque es un tiempo verbal compuesto, formado por el auxiliar haber y el participio comprado.',
              hy: 'Քանի որ այն բաղադրյալ բայական ժամանակ է՝ կազմված haber օժանդակ բայից և comprado անցյալ դերբայից։'
            }
          }
        ]
      }
    ]
  },

  // 5. ANÁLISIS MORFOLÓGICO DE LOS VERBOS
  {
    id: 'p2-s5',
    num: '05',
    title: { es: '5. Análisis morfológico de los verbos', hy: '5. Բայերի ձևաբանական վերլուծություն' },
    blocks: [
      { type: 'h3', es: '5.1. Diferencia entre raíz y desinencia', hy: '5.1. Արմատի և վերջավորության տարբերությունը' },
      {
        type: 'p',
        es: 'La raíz contiene el significado principal del verbo. La desinencia aporta información sobre la persona, el número, el tiempo y el modo.',
        hy: 'Արմատը պարունակում է բայի հիմնական իմաստը։ Վերջավորությունը քերականական տեղեկություն է տալիս դեմքի, թվի, ժամանակի և եղանակի վերաբերյալ։'
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Cant-', role: { es: 'Raíz', hy: 'Արմատ' } },
          { text: '-ábamos', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Com-', role: { es: 'Raíz', hy: 'Արմատ' } },
          { text: '-eremos', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Viv-', role: { es: 'Raíz', hy: 'Արմատ' } },
          { text: '-ían', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Estudi-', role: { es: 'Raíz', hy: 'Արմատ' } },
          { text: '-aste', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      {
        type: 'morph-box',
        parts: [
          { text: 'Trabaj-', role: { es: 'Raíz', hy: 'Արմատ' } },
          { text: '-áis', role: { es: 'Desinencia', hy: 'Վերջավորություն' } }
        ]
      },
      { type: 'h3', es: '5.2. Verbos regulares e irregulares', hy: '5.2. Կանոնավոր և անկանոն բայեր' },
      {
        type: 'p',
        es: 'Verbos regulares: siguen el modelo de conjugación correspondiente sin irregularidades en la raíz ni en las terminaciones.',
        hy: 'Կանոնավոր բայերը խոնարհվում են համապատասխան խոնարհման կանոններով՝ առանց արմատի կամ վերջավորությունների անկանոնությունների։'
      },
      {
        type: 'list',
        items: [
          { es: 'Hablar → hablo, hablas, hablamos.', hy: 'Խոսել → խոսում եմ, խոսում ես, խոսում ենք։' },
          { es: 'Comer → como, comes, comemos.', hy: 'Ուտել → ուտում եմ, ուտում ես, ուտում ենք։' },
          { es: 'Vivir → vivo, vives, vivimos.', hy: 'Ապրել → ապրում եմ, ապրում ես, ապրում ենք։' }
        ]
      },
      {
        type: 'p',
        es: 'Verbos irregulares: presentan cambios que no siguen completamente el modelo regular.',
        hy: 'Անկանոն բայերի խոնարհման ժամանակ տեղի են ունենում անկանոն փոփոխություններ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Infinitivo', hy: 'Անորոշ դերբայ' },
          { es: 'Presente', hy: 'Ներկա' },
          { es: 'Indefinido', hy: 'Անցյալ պարզ' },
          { es: 'Futuro', hy: 'Ապառնի' }
        ],
        rows: [
          [{ es: 'Tener', hy: 'Ունենալ' }, { es: 'Tengo', hy: 'Ունեմ' }, { es: 'Tuve', hy: 'Ունեցա' }, { es: 'Tendré', hy: 'Կունենամ' }],
          [{ es: 'Hacer', hy: 'Անել' }, { es: 'Hago', hy: 'Անում եմ' }, { es: 'Hice', hy: 'Արեցի' }, { es: 'Haré', hy: 'Կանեմ' }],
          [{ es: 'Poder', hy: 'Կարողանալ' }, { es: 'Puedo', hy: 'Կարող եմ' }, { es: 'Pude', hy: 'Կարողացա' }, { es: 'Podré', hy: 'Կկարողանամ' }],
          [{ es: 'Venir', hy: 'Գալ' }, { es: 'Vengo', hy: 'Գալիս եմ' }, { es: 'Vine', hy: 'Եկա' }, { es: 'Vendré', hy: 'Կգամ' }],
          [{ es: 'Decir', hy: 'Ասել' }, { es: 'Digo', hy: 'Ասում եմ' }, { es: 'Dije', hy: 'Ասացի' }, { es: 'Diré', hy: 'Կասեմ' }],
          [{ es: 'Salir', hy: 'Դուրս գալ' }, { es: 'Salgo', hy: 'Դուրս եմ գալիս' }, { es: 'Salí', hy: 'Դուրս եկա' }, { es: 'Saldré', hy: 'Դուրս կգամ' }],
          [{ es: 'Poner', hy: 'Դնել' }, { es: 'Pongo', hy: 'Դնում եմ' }, { es: 'Puse', hy: 'Դրեցի' }, { es: 'Pondré', hy: 'Կդնեմ' }],
          [{ es: 'Saber', hy: 'Իմանալ' }, { es: 'Sé', hy: 'Գիտեմ' }, { es: 'Supe', hy: 'Իմացա' }, { es: 'Sabré', hy: 'Կիմանամ' }]
        ]
      },
      { type: 'h3', es: '5.3. Cómo distinguir los tiempos verbales', hy: '5.3. Ինչպե՞ս տարբերակել բայական ժամանակները' },
      {
        type: 'table',
        headers: [
          { es: 'Verbo', hy: 'Բայ' },
          { es: 'Tiempo', hy: 'Ժամանակ' },
          { es: 'Cómo reconocerlo', hy: 'Ինչպե՞ս ճանաչել' }
        ],
        rows: [
          [{ es: 'Cantaba', hy: 'Երգում էի' }, { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Terminaciones -aba, -ía', hy: '-aba, -ía վերջավորություններ' }],
          [{ es: 'Canté', hy: 'Երգեցի' }, { es: 'Pretérito perfecto simple', hy: 'Անցյալ պարզ' }, { es: 'Acción pasada terminada', hy: 'Ավարտված անցյալ գործողություն' }],
          [{ es: 'He cantado', hy: 'Երգել եմ' }, { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' }, { es: 'he, has, ha + participio', hy: 'he, has, ha + անցյալ դերբայ' }],
          [{ es: 'Había cantado', hy: 'Երգել էի' }, { es: 'Pluscuamperfecto', hy: 'Անցյալ վաղակատար' }, { es: 'había, habías + participio', hy: 'había, habías + անցյալ դերբայ' }],
          [{ es: 'Cantaré', hy: 'Կերգեմ' }, { es: 'Futuro simple', hy: 'Ապառնի պարզ' }, { es: 'Infinitivo + -é, -ás, -á', hy: 'Անորոշ դերբայ + -é, -ás, -á' }],
          [{ es: 'Habré cantado', hy: 'Երգած կլինեմ' }, { es: 'Futuro compuesto', hy: 'Ապառնի բաղադրյալ' }, { es: 'habré, habrás + participio', hy: 'habré, habrás + անցյալ դերբայ' }],
          [{ es: 'Cantaría', hy: 'Կերգեի' }, { es: 'Condicional simple', hy: 'Պայմանական պարզ' }, { es: 'Infinitivo + -ía, -ías', hy: 'Անորոշ դերբայ + -ía, -ías' }],
          [{ es: 'Habría cantado', hy: 'Երգած կլինեի' }, { es: 'Condicional compuesto', hy: 'Պայմանական բաղադրյալ' }, { es: 'habría, habrías + participio', hy: 'habría, habrías + անցյալ դերբայ' }]
        ]
      },
      { type: 'h4', es: 'Diferencia entre los modos verbales', hy: 'Բայական եղանակների տարբերությունը' },
      {
        type: 'table',
        headers: [
          { es: 'Indicativo', hy: 'Սահմանական' },
          { es: 'Subjuntivo', hy: 'Ստորադասական' },
          { es: 'Imperativo', hy: 'Հրամայական' }
        ],
        rows: [
          [{ es: 'Marta estudia.', hy: 'Մարտան սովորում է։' }, { es: 'Espero que Marta estudie.', hy: 'Հուսով եմ՝ Մարտան կսովորի։' }, { es: 'Marta, estudia.', hy: 'Մարտա՛, սովորի՛ր։' }],
          [{ es: 'Pedro viene.', hy: 'Պեդրոն գալիս է։' }, { es: 'Ojalá Pedro venga.', hy: 'Երանի Պեդրոն գա։' }, { es: 'Pedro, ven.', hy: 'Պեդրո՛, արի՛։' }],
          [{ es: 'Carlos come.', hy: 'Կառլոսն ուտում է։' }, { es: 'Quiero que Carlos coma.', hy: 'Ուզում եմ, որ Կառլոսն ուտի։' }, { es: 'Carlos, come.', hy: 'Կառլո՛ս, կե՛ր։' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Clave de los modos', hy: 'Եղանակների բանալին' },
        es: 'El indicativo presenta normalmente información o una acción como hecho real. El subjuntivo se emplea con frecuencia para expresar deseo, duda, emoción o valoración. El imperativo se utiliza para dar órdenes o instrucciones directas.',
        hy: 'Indicativo-ն սովորաբար ներկայացնում է տեղեկություն կամ գործողությունը որպես փաստ։ Subjuntivo-ն հաճախ գործածվում է ցանկություն, կասկած, զգացմունք կամ գնահատական արտահայտելիս։ Imperativo-ն օգտագործվում է ուղղակի հրահանգների համար։'
      },
      { type: 'h3', es: 'Ejercicio 7. Analiza los verbos', hy: 'Վարժություն 7. Վերլուծի՛ր բայերը' },
      {
        type: 'p',
        es: 'Realiza el análisis morfológico completo de los siguientes verbos.',
        hy: 'Կատարի՛ր հետևյալ բայերի ամբողջական ձևաբանական վերլուծությունը։'
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. Estudiábamos', hy: '1. Սովորում էինք' },
            a: {
              es: 'Infinitivo: estudiar. Primera conjugación. Primera persona del plural. Pretérito imperfecto de indicativo. Forma simple. Verbo regular.',
              hy: 'Առաջին խոնարհում, առաջին դեմք, հոգնակի թիվ, անցյալ անկատար ժամանակ, սահմանական եղանակ, պարզ ձև, կանոնավոր բայ։'
            }
          },
          {
            q: { es: '2. Han llegado', hy: '2. Ժամանել են' },
            a: {
              es: 'Infinitivo: llegar. Primera conjugación. Tercera persona del plural. Pretérito perfecto compuesto de indicativo. Forma compuesta.',
              hy: 'Առաջին խոնարհում, երրորդ դեմք, հոգնակի թիվ, բաղադրյալ անցյալ ժամանակ, սահմանական եղանակ։'
            }
          },
          {
            q: { es: '3. Tendrás', hy: '3. Կունենաս' },
            a: {
              es: 'Infinitivo: tener. Segunda conjugación. Segunda persona del singular. Futuro simple de indicativo. Forma simple. Verbo irregular.',
              hy: 'Երկրորդ խոնարհում, երկրորդ դեմք, եզակի թիվ, ապառնի պարզ ժամանակ, սահմանական եղանակ, անկանոն բայ։'
            }
          },
          {
            q: { es: '4. Escribiste', hy: '4. Գրեցիր' },
            a: {
              es: 'Infinitivo: escribir. Tercera conjugación. Segunda persona del singular. Pretérito perfecto simple de indicativo.',
              hy: 'Երրորդ խոնարհում, երկրորդ դեմք, եզակի թիվ, անցյալ պարզ ժամանակ։'
            }
          },
          {
            q: { es: '5. Habíamos terminado', hy: '5. Ավարտել էինք' },
            a: {
              es: 'Infinitivo: terminar. Primera conjugación. Primera persona del plural. Pretérito pluscuamperfecto de indicativo. Forma compuesta.',
              hy: 'Առաջին խոնարհում, առաջին դեմք, հոգնակի թիվ, անցյալ վաղակատար ժամանակ, բաղադրյալ ձև։'
            }
          },
          {
            q: { es: '6. Comerías', hy: '6. Կուտեիր' },
            a: {
              es: 'Infinitivo: comer. Segunda conjugación. Segunda persona del singular. Condicional simple de indicativo. Forma simple.',
              hy: 'Երկրորդ խոնարհում, երկրորդ դեմք, եզակի թիվ, պայմանական պարզ ժամանակ։'
            }
          },
          {
            q: { es: '7. Vengan', hy: '7. Գան / Եկե՛ք (ustedes)' },
            a: {
              es: 'Infinitivo: venir. Tercera conjugación. Presente de subjuntivo, tercera persona del plural. También puede utilizarse como imperativo dirigido a ustedes.',
              hy: 'Երրորդ խոնարհում, ներկա ստորադասական եղանակ, երրորդ դեմք, հոգնակի թիվ։ Կարող է նաև օգտագործվել որպես ustedes դիմելաձևով հրամայական։'
            }
          },
          {
            q: { es: '8. Habréis leído', hy: '8. Կարդացած կլինեք' },
            a: {
              es: 'Infinitivo: leer. Segunda conjugación. Segunda persona del plural. Futuro compuesto de indicativo. Forma compuesta.',
              hy: 'Երկրորդ խոնարհում, երկրորդ դեմք, հոգնակի թիվ, ապառնի բաղադրյալ ժամանակ։'
            }
          },
          {
            q: { es: '9. Pudieron', hy: '9. Կարողացան' },
            a: {
              es: 'Infinitivo: poder. Segunda conjugación. Tercera persona del plural. Pretérito perfecto simple de indicativo. Verbo irregular.',
              hy: 'Երկրորդ խոնարհում, երրորդ դեմք, հոգնակի թիվ, անցյալ պարզ ժամանակ, անկանոն բայ։'
            }
          },
          {
            q: { es: '10. Trabajaré', hy: '10. Կաշխատեմ' },
            a: {
              es: 'Infinitivo: trabajar. Primera conjugación. Primera persona del singular. Futuro simple de indicativo. Verbo regular.',
              hy: 'Առաջին խոնարհում, առաջին դեմք, եզակի թիվ, ապառնի պարզ ժամանակ, կանոնավոր բայ։'
            }
          }
        ]
      }
    ]
  },

  // 6. PERÍFRASIS VERBALES
  {
    id: 'p2-s6',
    num: '06',
    title: { es: '6. Perífrasis verbales', hy: '6. Բայական կառույցներ' },
    blocks: [
      { type: 'h3', es: 'Cómo identificar una perífrasis verbal', hy: 'Ինչպե՞ս ճանաչել բայական կառույցը' },
      {
        type: 'p',
        es: 'Para reconocer una perífrasis verbal hay que prestar atención a tres características:',
        hy: 'Բայական կառույցը ճանաչելու համար պետք է ուշադրություն դարձնել երեք հատկանիշի։'
      },
      {
        type: 'list',
        items: [
          { es: 'Hay un verbo auxiliar conjugado.', hy: 'Կա խոնարհված օժանդակ բայ։' },
          { es: 'Hay un verbo en infinitivo, gerundio o participio.', hy: 'Կա բայի անդեմ ձև։' },
          { es: 'Los verbos funcionan conjuntamente como un solo núcleo verbal.', hy: 'Երկու բայերը միասին կազմում են մեկ բայական ամբողջություն։' }
        ]
      },
      { type: 'h4', es: 'Los tipos principales de perífrasis', hy: 'Բայական կառույցների հիմնական տեսակները' },
      {
        type: 'grid',
        cols: 2,
        items: [
          {
            title: { es: 'Modales', hy: 'Եղանակային' },
            list: [
              { es: 'Obligación', hy: 'Պարտականություն' },
              { es: 'Posibilidad', hy: 'Հնարավորություն' },
              { es: 'Probabilidad', hy: 'Հավանականություն' }
            ]
          },
          {
            title: { es: 'Aspectuales', hy: 'Գործողության փուլ' },
            list: [
              { es: 'Inicio', hy: 'Սկիզբ' },
              { es: 'Duración', hy: 'Ընթացք / տևողություն' },
              { es: 'Repetición', hy: 'Կրկնություն' },
              { es: 'Finalización', hy: 'Ավարտ' }
            ]
          }
        ]
      },
      { type: 'h3', es: 'Ejercicio 8. Encuentra y clasifica las perífrasis', hy: 'Վարժություն 8. Գտի՛ր և դասակարգի՛ր բայական կառույցները' },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Perífrasis', hy: 'Բայական կառույց' },
          { es: 'Clasificación', hy: 'Դասակարգում' }
        ],
        rows: [
          [{ es: 'Los niños empezaron a reír.', hy: 'Երեխաները սկսեցին ծիծաղել։' }, { es: 'Empezaron a reír', hy: 'Empezaron a reír' }, { es: 'Aspectual incoativa', hy: 'Սկիզբ արտահայտող' }],
          [{ es: 'Debes estudiar más.', hy: 'Պետք է ավելի շատ սովորես։' }, { es: 'Debes estudiar', hy: 'Debes estudiar' }, { es: 'Modal de obligación', hy: 'Պարտականության եղանակային' }],
          [{ es: 'Estoy preparando la cena.', hy: 'Ընթրիքն եմ պատրաստում։' }, { es: 'Estoy preparando', hy: 'Estoy preparando' }, { es: 'Aspectual durativa', hy: 'Ընթացք արտահայտող' }],
          [{ es: 'Volvió a perder las llaves.', hy: 'Նորից կորցրեց բանալիները։' }, { es: 'Volvió a perder', hy: 'Volvió a perder' }, { es: 'Aspectual reiterativa', hy: 'Կրկնություն արտահայտող' }],
          [{ es: 'Sigue lloviendo.', hy: 'Անձրևը շարունակվում է։' }, { es: 'Sigue lloviendo', hy: 'Sigue lloviendo' }, { es: 'Aspectual continuativa', hy: 'Շարունակություն արտահայտող' }],
          [{ es: 'Hay que respetar las normas.', hy: 'Պետք է հարգել կանոնները։' }, { es: 'Hay que respetar', hy: 'Hay que respetar' }, { es: 'Modal de obligación', hy: 'Պարտականության եղանակային' }],
          [{ es: 'Acabamos de llegar.', hy: 'Հենց նոր ժամանեցինք։' }, { es: 'Acabamos de llegar', hy: 'Acabamos de llegar' }, { es: 'Aspectual de acción reciente', hy: 'Հենց նոր ավարտված գործողություն' }],
          [{ es: 'Se puso a cantar.', hy: 'Սկսեց երգել։' }, { es: 'Se puso a cantar', hy: 'Se puso a cantar' }, { es: 'Aspectual incoativa', hy: 'Սկիզբ արտահայտող' }],
          [{ es: 'Llevo estudiando tres horas.', hy: 'Երեք ժամ է՝ սովորում եմ։' }, { es: 'Llevo estudiando', hy: 'Llevo estudiando' }, { es: 'Aspectual durativa', hy: 'Տևողություն արտահայտող' }],
          [{ es: 'Dejó de hablar.', hy: 'Դադարեց խոսել։' }, { es: 'Dejó de hablar', hy: 'Dejó de hablar' }, { es: 'Aspectual terminativa', hy: 'Ավարտ արտահայտող' }],
          [{ es: 'Debe de estar cansado.', hy: 'Հավանաբար հոգնած է։' }, { es: 'Debe de estar', hy: 'Debe de estar' }, { es: 'Modal de probabilidad', hy: 'Հավանականության եղանակային' }],
          [{ es: 'Suelo desayunar temprano.', hy: 'Սովորաբար վաղ եմ նախաճաշում։' }, { es: 'Suelo desayunar', hy: 'Suelo desayunar' }, { es: 'Aspectual habitual', hy: 'Սովորություն արտահայտող' }]
        ]
      },
      { type: 'h4', es: 'Explicaciones importantes', hy: 'Կարևոր բացատրություններ' },
      {
        type: 'list',
        items: [
          { es: 'Empezaron a reír: es incoativa porque indica el comienzo de la acción de reír.', hy: 'Ցույց է տալիս ծիծաղելու գործողության սկիզբը։' },
          { es: 'Volvió a perder las llaves: es reiterativa porque indica que una acción se repite.', hy: 'Ցույց է տալիս, որ բանալիները կորցնելու գործողությունը կրկնվել է։' },
          { es: 'Sigue lloviendo: es continuativa porque indica que una acción continúa.', hy: 'Ցույց է տալիս, որ անձրևը դեռ շարունակվում է։' },
          { es: 'Debe de estar cansado: es modal de probabilidad porque expresa una suposición.', hy: 'Հավանականություն արտահայտող կառույց է, քանի որ խոսողը ենթադրություն է անում։' }
        ]
      },
      { type: 'h3', es: 'Ejercicio 9. ¿Es una perífrasis verbal?', hy: 'Վարժություն 9. Բայական կառո՞ւյց է արդյոք' },
      {
        type: 'p',
        es: 'No todas las expresiones que contienen dos verbos son necesariamente perífrasis verbales.',
        hy: 'Բոլոր այն արտահայտությունները, որոնք ունեն երկու բայ, պարտադիր չէ, որ բայական կառույց լինեն։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: '¿Es perífrasis?', hy: 'Կառո՞ւյց է' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Voy a estudiar.', hy: 'Պատրաստվում եմ սովորել։' }, { es: 'Sí', hy: 'Այո' }, { es: 'Expresa una acción futura.', hy: 'Արտահայտում է ապագա գործողություն։' }],
          [{ es: 'Voy al colegio a estudiar.', hy: 'Գնում եմ դպրոց՝ սովորելու։' }, { es: 'No', hy: 'Ոչ' }, { es: '«Voy» expresa desplazamiento físico.', hy: '«Voy»-ը արտահայտում է ֆիզիկական տեղաշարժ։' }],
          [{ es: 'Estoy leyendo.', hy: 'Կարդում եմ։' }, { es: 'Sí', hy: 'Այո' }, { es: 'Expresa una acción en desarrollo.', hy: 'Արտահայտում է ընթացքի մեջ գտնվող գործողություն։' }],
          [{ es: 'He leído un libro.', hy: 'Մի գիրք եմ կարդացել։' }, { es: 'No', hy: 'Ոչ' }, { es: 'Es un tiempo verbal compuesto.', hy: 'Բաղադրյալ բայական ժամանակ է։' }],
          [{ es: 'Tengo que trabajar.', hy: 'Պետք է աշխատեմ։' }, { es: 'Sí', hy: 'Այո' }, { es: 'Expresa obligación.', hy: 'Արտահայտում է պարտականություն։' }],
          [{ es: 'Quiero comprar un libro.', hy: 'Ուզում եմ գիրք գնել։' }, { es: 'No (análisis escolar habitual)', hy: 'Ոչ (դպրոցական վերլուծությամբ)' }, { es: '«Quiero» conserva su significado de deseo.', hy: '«Quiero»-ն պահպանում է ցանկանալու իր իմաստը։' }],
          [{ es: 'Acabo de comer.', hy: 'Հենց նոր կերա։' }, { es: 'Sí', hy: 'Այո' }, { es: 'Expresa una acción recién terminada.', hy: 'Արտահայտում է հենց նոր ավարտված գործողություն։' }],
          [{ es: 'Espero aprobar el examen.', hy: 'Հուսով եմ հանձնել քննությունը։' }, { es: 'No', hy: 'Ոչ' }, { es: '«Aprobar el examen» complementa al verbo «espero».', hy: '«Aprobar el examen»-ը լրացնում է «espero» բայը։' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Diferencia clave', hy: 'Կարևոր տարբերություն' },
        es: 'En «Voy a estudiar», el verbo «ir» no significa desplazarse físicamente a ningún lugar: expresa una acción futura. En cambio, en «Voy al colegio a estudiar», el verbo «ir» conserva su significado principal de desplazamiento.',
        hy: '«Voy a estudiar» նախադասության մեջ ir բայը չի նշանակում ֆիզիկապես ինչ-որ տեղ գնալ։ Այն ցույց է տալիս ապագա գործողություն։ Իսկ «Voy al colegio a estudiar» նախադասության մեջ ir բայը պահպանել է գնալու իր հիմնական իմաստը։'
      }
    ]
  },

  // 7. LA COMUNICACIÓN Y LOS TEXTOS
  {
    id: 'p2-s7',
    num: '07',
    title: { es: '7. La comunicación y los textos', hy: '7. Հաղորդակցությունը և տեքստերը' },
    blocks: [
      { type: 'h3', es: 'Diferencia entre tema, resumen e idea principal', hy: 'Թեմայի, ամփոփման և հիմնական մտքի տարբերությունը' },
      {
        type: 'p',
        es: 'En el examen pueden pedir determinar el tema, la idea principal y escribir un resumen del texto. Son tareas diferentes.',
        hy: 'Քննության ժամանակ կարող են պահանջել որոշել տեքստի թեման, հիմնական միտքը և գրել ամփոփում։ Դրանք տարբեր առաջադրանքներ են։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Concepto', hy: 'Հասկացություն' },
          { es: 'Definición', hy: 'Սահմանում' }
        ],
        rows: [
          [{ es: 'Tema', hy: 'Թեմա' }, { es: 'Asunto general del texto.', hy: 'Ինչի մասին է տեքստը։' }],
          [{ es: 'Idea principal', hy: 'Հիմնական միտք' }, { es: 'Información esencial que transmite el texto.', hy: 'Տեքստի ամենակարևոր միտքը։' }],
          [{ es: 'Resumen', hy: 'Ամփոփում' }, { es: 'Exposición breve de las ideas principales.', hy: 'Հիմնական մտքերի կարճ շարադրանք։' }],
          [{ es: 'Intención comunicativa', hy: 'Հաղորդակցական նպատակ' }, { es: 'Objetivo que persigue el autor.', hy: 'Հեղինակի հաղորդակցական նպատակը։' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 10. Lee y analiza el texto', hy: 'Վարժություն 10. Կարդա՛ և վերլուծի՛ր տեքստը' },
      {
        type: 'reading-text',
        title: { es: 'La importancia de la lectura', hy: 'Ընթերցանության կարևորությունը' },
        paragraphs: [
          {
            es: 'Leer es una actividad fundamental para el desarrollo de las personas. La lectura permite ampliar el vocabulario, mejorar la expresión escrita y conocer diferentes culturas. Además, ayuda a desarrollar la imaginación y la capacidad de concentración.',
            hy: 'Ընթերցանությունը կարևոր գործունեություն է մարդկանց զարգացման համար։ Այն թույլ է տալիս հարստացնել բառապաշարը, բարելավել գրավոր խոսքը և ծանոթանալ տարբեր մշակույթների։ Բացի այդ, այն օգնում է զարգացնել երևակայությունը և կենտրոնանալու ունակությունը։'
          },
          {
            es: 'Por estas razones, es recomendable dedicar unos minutos al día a leer libros, revistas o cualquier texto que resulte interesante.',
            hy: 'Այս պատճառներով խորհուրդ է տրվում ամեն օր մի քանի րոպե հատկացնել գրքեր, ամսագրեր կամ այլ հետաքրքիր տեքստեր կարդալուն։'
          }
        ]
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. ¿Cuál es el tema del texto?', hy: '1. Ո՞րն է տեքստի թեման։' },
            a: { es: 'La importancia de la lectura.', hy: 'Ընթերցանության կարևորությունը։' }
          },
          {
            q: { es: '2. ¿Cuál es la idea principal?', hy: '2. Ո՞րն է հիմնական միտքը։' },
            a: {
              es: 'La lectura favorece el desarrollo de las capacidades lingüísticas, culturales y cognitivas.',
              hy: 'Ընթերցանությունը նպաստում է լեզվական, մշակութային և ճանաչողական կարողությունների զարգացմանը։'
            }
          },
          {
            q: { es: '3. ¿Qué tipo de texto predomina?', hy: '3. Ի՞նչ տեսակի տեքստ է գերակշռում։' },
            a: {
              es: 'Predomina el texto expositivo, porque explica los beneficios de la lectura, aunque también presenta una recomendación final.',
              hy: 'Գերակշռում է բացատրական տեքստը, քանի որ բացատրում է ընթերցանության առավելությունները, չնայած վերջում նաև խորհուրդ է տալիս։'
            }
          },
          {
            q: { es: '4. ¿Qué función del lenguaje predomina?', hy: '4. Լեզվի ո՞ր գործառույթն է գերակշռում։' },
            a: {
              es: 'La función referencial, porque transmite información sobre los beneficios de leer.',
              hy: 'Տեղեկատվական գործառույթը, քանի որ տեղեկություն է հաղորդում ընթերցանության առավելությունների մասին։'
            }
          },
          {
            q: { es: '5. ¿Qué función cumple el conector «además»?', hy: '5. Ի՞նչ գործառույթ է կատարում «además» կապակցող բառը։' },
            a: {
              es: 'Es un conector aditivo que añade información a lo explicado anteriormente.',
              hy: 'Հավելման կապակցող բառ է, որը նոր տեղեկություն է ավելացնում նախորդ մտքին։'
            }
          },
          {
            q: { es: '6. ¿Qué propiedad del texto se consigue mediante los conectores?', hy: '6. Տեքստի ո՞ր հատկությունն է ապահովվում կապակցող բառերի միջոցով։' },
            a: {
              es: 'La cohesión, porque los conectores relacionan las ideas y las oraciones.',
              hy: 'Կապակցվածությունը, քանի որ կապակցող բառերը միացնում են մտքերն ու նախադասությունները։'
            }
          }
        ]
      },
      { type: 'h3', es: 'Tipos de conectores textuales', hy: 'Տեքստային կապակցող բառերի տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Conectores', hy: 'Կապակցող բառեր' }
        ],
        rows: [
          [{ es: 'Adición', hy: 'Հավելում' }, { es: 'Además, también, asimismo', hy: 'Բացի այդ, նաև' }],
          [{ es: 'Contraste', hy: 'Հակադրություն' }, { es: 'Sin embargo, no obstante', hy: 'Սակայն, այնուամենայնիվ' }],
          [{ es: 'Causa', hy: 'Պատճառ' }, { es: 'Porque, ya que, puesto que', hy: 'Քանի որ, որովհետև' }],
          [{ es: 'Consecuencia', hy: 'Հետևանք' }, { es: 'Por eso, por lo tanto', hy: 'Այդ պատճառով, հետևաբար' }],
          [{ es: 'Orden', hy: 'Հաջորդականություն' }, { es: 'Primero, después, finalmente', hy: 'Սկզբում, հետո, վերջում' }],
          [{ es: 'Ejemplificación', hy: 'Օրինակ բերել' }, { es: 'Por ejemplo', hy: 'Օրինակ' }],
          [{ es: 'Explicación', hy: 'Բացատրություն' }, { es: 'Es decir, o sea', hy: 'Այսինքն' }],
          [{ es: 'Conclusión', hy: 'Եզրակացություն' }, { es: 'En conclusión, en resumen', hy: 'Եզրափակելով, ամփոփելով' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 11. Completa con el conector adecuado', hy: 'Վարժություն 11. Լրացրո՛ւ համապատասխան կապակցող բառով' },
      {
        type: 'connectors-exercise',
        id: 'ej11-conectores',
        bank: ['Además', 'Sin embargo', 'Por eso', 'Primero', 'Porque', 'Finalmente'],
        items: [
          {
            num: 1,
            before: 'Estudio mucho ',
            after: ' quiero aprobar.',
            answer: 'Porque',
            fullEs: 'Estudio mucho porque quiero aprobar.',
            hy: 'Շատ եմ սովորում, որովհետև ուզում եմ հանձնել քննությունը։'
          },
          {
            num: 2,
            before: 'Hacía mucho frío. ',
            after: ', salimos a pasear.',
            answer: 'Sin embargo',
            fullEs: 'Hacía mucho frío. Sin embargo, salimos a pasear.',
            hy: 'Շատ ցուրտ էր։ Սակայն դուրս եկանք զբոսնելու։'
          },
          {
            num: 3,
            before: 'No tenía dinero. ',
            after: ', no compró el libro.',
            answer: 'Por eso',
            fullEs: 'No tenía dinero. Por eso, no compró el libro.',
            hy: 'Գումար չուներ։ Այդ պատճառով չգնեց գիրքը։'
          },
          {
            num: 4,
            before: '',
            after: ', debemos leer las instrucciones.',
            answer: 'Primero',
            fullEs: 'Primero, debemos leer las instrucciones.',
            hy: 'Սկզբում պետք է կարդանք հրահանգները։'
          },
          {
            num: 5,
            before: 'Es una persona amable. ',
            after: ', siempre ayuda a los demás.',
            answer: 'Además',
            fullEs: 'Es una persona amable. Además, siempre ayuda a los demás.',
            hy: 'Նա բարի մարդ է։ Բացի այդ, միշտ օգնում է ուրիշներին։'
          },
          {
            num: 6,
            before: 'Después de varios intentos, ',
            after: ' conseguimos resolver el problema.',
            answer: 'Finalmente',
            fullEs: 'Después de varios intentos, finalmente conseguimos resolver el problema.',
            hy: 'Մի քանի փորձից հետո վերջապես կարողացանք լուծել խնդիրը։'
          }
        ]
      }
    ]
  },

  // 8. LA LENGUA COMO SISTEMA
  {
    id: 'p2-s8',
    num: '08',
    title: { es: '8. La lengua como sistema', hy: '8. Լեզուն որպես համակարգ' },
    blocks: [
      { type: 'h3', es: '8.1. Los niveles de la lengua', hy: '8.1. Լեզվի մակարդակները' },
      {
        type: 'p',
        es: 'La lengua es un sistema organizado en diferentes niveles. Cada nivel estudia determinadas unidades lingüísticas.',
        hy: 'Լեզուն համակարգ է, որը կազմված է տարբեր մակարդակներից։ Յուրաքանչյուր մակարդակ ուսումնասիրում է որոշակի լեզվական միավորներ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Nivel', hy: 'Մակարդակ' },
          { es: '¿Qué estudia?', hy: 'Ի՞նչ է ուսումնասիրում' }
        ],
        rows: [
          [{ es: 'Fónico', hy: 'Հնչյունաբանական' }, { es: 'Los sonidos y fonemas', hy: 'Հնչյուններն ու հնչույթները' }],
          [{ es: 'Morfológico', hy: 'Ձևաբանական' }, { es: 'La estructura de las palabras', hy: 'Բառերի կառուցվածքը' }],
          [{ es: 'Sintáctico', hy: 'Շարահյուսական' }, { es: 'La combinación de las palabras', hy: 'Բառերի կապակցությունը' }],
          [{ es: 'Léxico-semántico', hy: 'Բառագիտական-իմաստաբանական' }, { es: 'Las palabras y sus significados', hy: 'Բառերն ու դրանց իմաստները' }],
          [{ es: 'Textual', hy: 'Տեքստային' }, { es: 'La organización de los textos', hy: 'Տեքստերի կառուցվածքը' }]
        ]
      },
      {
        type: 'list',
        label: { es: 'Ejemplos', hy: 'Օրինակներ' },
        items: [
          { es: 'Nivel fónico: pala / bala. Al cambiar un solo fonema obtenemos una palabra distinta.', hy: 'Հնչյունաբանական մակարդակ՝ pala / bala։ Միայն մեկ հնչույթի փոփոխության արդյունքում ստանում ենք մեկ այլ բառ։' },
          { es: 'Nivel morfológico: niño / niñas. Estudiamos la estructura de las palabras, el género y el número.', hy: 'Ձևաբանական մակարդակ՝ niño / niñas։ Ուսումնասիրում ենք բառերի կառուցվածքը, սեռը և թիվը։' },
          { es: 'Nivel sintáctico: Los niños juegan en el parque. Estudiamos cómo se combinan las palabras en la oración.', hy: 'Շարահյուսական մակարդակ՝ Los niños juegan en el parque։ Ուսումնասիրում ենք, թե ինչպես են բառերը կապակցվում նախադասության մեջ։' },
          { es: 'Nivel semántico: feliz / contento. Estudiamos las relaciones de significado entre las palabras.', hy: 'Իմաստաբանական մակարդակ՝ feliz / contento։ Ուսումնասիրում ենք բառերի իմաստային կապերը։' }
        ]
      },
      { type: 'h3', es: '8.2. Morfemas flexivos y derivativos', hy: '8.2. Քերականական և բառակազմական ձևույթներ' },
      {
        type: 'p',
        es: 'Morfemas flexivos: modifican las características gramaticales de una palabra sin crear una palabra léxica nueva. Ejemplo: gato → gatos.',
        hy: 'Քերականական ձևույթները փոխում են բառի քերականական հատկանիշները՝ առանց նոր բառ ստեղծելու։ Օրինակ՝ gato → gatos։'
      },
      {
        type: 'p',
        es: 'Morfemas derivativos: permiten formar palabras nuevas mediante prefijos o sufijos. Ejemplo: gato → gatito.',
        hy: 'Բառակազմական ձևույթներն օգնում են կազմել նոր բառեր նախածանցների կամ վերջածանցների միջոցով։ Օրինակ՝ gato → gatito։'
      },
      {
        type: 'morph-box',
        title: { es: 'Descomposición de «gatitos»', hy: '«Gatitos» բառի բաժանումը' },
        parts: [
          { text: 'Gat-', role: { es: 'Lexema', hy: 'Արմատ' } },
          { text: '-it-', role: { es: 'Sufijo diminutivo', hy: 'Փոքրացուցիչ վերջածանց' } },
          { text: '-o-', role: { es: 'Género masculino', hy: 'Արական սեռ' } },
          { text: '-s', role: { es: 'Número plural', hy: 'Հոգնակի թիվ' } }
        ]
      },
      { type: 'h3', es: 'Ejercicio 12. Separa los lexemas y los morfemas', hy: 'Վարժություն 12. Առանձնացրո՛ւ արմատները և ձևույթները' },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Lexema', hy: 'Արմատ' },
          { es: 'Morfemas', hy: 'Ձևույթներ' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Niñitas', hy: 'Աղջնակներ' }, { es: 'Niñ-', hy: 'Niñ-' }, { es: '-it-, -a, -s', hy: '-it-, -a, -s' }, { es: 'Diminutivo, femenino, plural', hy: 'Փոքրացուցիչ, իգական սեռ, հոգնակի' }],
          [{ es: 'Desorden', hy: 'Անկարգություն' }, { es: 'Orden', hy: 'Orden' }, { es: 'Des-', hy: 'Des-' }, { es: 'Prefijo de negación o contrario', hy: 'Ժխտման կամ հակառակ իմաստի նախածանց' }],
          [{ es: 'Imposible', hy: 'Անհնար' }, { es: 'Posible', hy: 'Posible' }, { es: 'Im-', hy: 'Im-' }, { es: 'Prefijo negativo', hy: 'Ժխտական նախածանց' }],
          [{ es: 'Librero', hy: 'Գրավաճառ / գրադարակ' }, { es: 'Libr-', hy: 'Libr-' }, { es: '-ero', hy: '-ero' }, { es: 'Sufijo derivativo', hy: 'Բառակազմական վերջածանց' }],
          [{ es: 'Perritos', hy: 'Շնիկներ' }, { es: 'Perr-', hy: 'Perr-' }, { es: '-it-, -o, -s', hy: '-it-, -o, -s' }, { es: 'Diminutivo, masculino, plural', hy: 'Փոքրացուցիչ, արական սեռ, հոգնակի' }],
          [{ es: 'Releer', hy: 'Վերընթերցել' }, { es: 'Le-', hy: 'Le-' }, { es: 'Re-, -er', hy: 'Re-, -er' }, { es: 'Prefijo de repetición y terminación verbal', hy: 'Կրկնության նախածանց և բայական վերջավորություն' }],
          [{ es: 'Desigual', hy: 'Անհավասար' }, { es: 'Igual', hy: 'Igual' }, { es: 'Des-', hy: 'Des-' }, { es: 'Prefijo de significado contrario', hy: 'Հակառակ իմաստի նախածանց' }],
          [{ es: 'Felicidad', hy: 'Երջանկություն' }, { es: 'Felic-', hy: 'Felic-' }, { es: '-idad', hy: '-idad' }, { es: 'Sufijo formador de sustantivo abstracto', hy: 'Վերացական գոյական կազմող վերջածանց' }],
          [{ es: 'Casitas', hy: 'Տնակներ' }, { es: 'Cas-', hy: 'Cas-' }, { es: '-it-, -a, -s', hy: '-it-, -a, -s' }, { es: 'Diminutivo, femenino, plural', hy: 'Փոքրացուցիչ, իգական սեռ, հոգնակի' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Nota pedagógica', hy: 'Ուսումնական նշում' },
        es: 'Estos análisis morfológicos corresponden al nivel escolar. En estudios lingüísticos más detallados, la segmentación de algunas palabras puede variar.',
        hy: 'Սրանք դպրոցական մակարդակին համապատասխան ձևաբանական վերլուծություններ են։ Որոշ բառերի ավելի մանրամասն լեզվաբանական բաժանումը կարող է տարբեր լինել։'
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: { es: 'Pregunta de examen: ¿Qué diferencia hay entre un prefijo y un sufijo?', hy: 'Քննական հարց՝ Ի՞նչ տարբերություն կա նախածանցի և վերջածանցի միջև։' },
            a: {
              es: 'El prefijo se sitúa delante de la raíz, mientras que el sufijo se coloca detrás de la raíz o de la base léxica.',
              hy: 'Նախածանցը դրվում է արմատից առաջ, իսկ վերջածանցը՝ արմատից կամ բառային հիմքից հետո։'
            }
          }
        ]
      }
    ]
  },

  // 9. PALABRAS Y SIGNIFICADOS
  {
    id: 'p2-s9',
    num: '09',
    title: { es: '9. Palabras y significados', hy: '9. Բառերը և դրանց իմաստները' },
    blocks: [
      { type: 'h3', es: 'Ejercicio 13. Sinonimia, antonimia, polisemia y homonimia', hy: 'Վարժություն 13. Հոմանիշություն, հականիշություն, բազմիմաստություն և համանունություն' },
      {
        type: 'table',
        headers: [
          { es: 'Palabras', hy: 'Բառեր' },
          { es: 'Relación semántica', hy: 'Իմաստային կապ' }
        ],
        rows: [
          [{ es: 'Alegre – contento', hy: 'Ուրախ – գոհ' }, { es: 'Sinonimia', hy: 'Հոմանիշություն' }],
          [{ es: 'Generoso – egoísta', hy: 'Առատաձեռն – եսասեր' }, { es: 'Antonimia', hy: 'Հականիշություն' }],
          [{ es: 'Hola – ola', hy: 'Բարև – ալիք' }, { es: 'Homonimia: homófonas', hy: 'Համանունություն՝ համահունչեր' }],
          [{ es: 'Vino (bebida) – vino (venir)', hy: 'Գինի – եկավ' }, { es: 'Homonimia: homógrafas', hy: 'Համանունություն՝ համագիրներ' }],
          [{ es: 'Pie de una persona – pie de una montaña', hy: 'Մարդու ոտք – լեռան ստորոտ' }, { es: 'Polisemia', hy: 'Բազմիմաստություն' }],
          [{ es: 'Inteligente – listo', hy: 'Խելացի – խելամիտ' }, { es: 'Sinonimia', hy: 'Հոմանիշություն' }],
          [{ es: 'Comprar – vender', hy: 'Գնել – վաճառել' }, { es: 'Antonimia recíproca', hy: 'Փոխադարձ հականիշություն' }],
          [{ es: 'Vaca – baca', hy: 'Կով – մեքենայի տանիքի բեռնակիր' }, { es: 'Homonimia: homófonas', hy: 'Համանունություն՝ համահունչեր' }],
          [{ es: 'Cabeza de una persona – cabeza de un grupo', hy: 'Մարդու գլուխ – խմբի ղեկավար' }, { es: 'Polisemia', hy: 'Բազմիմաստություն' }],
          [{ es: 'Encender – apagar', hy: 'Վառել/միացնել – հանգցնել/անջատել' }, { es: 'Antonimia', hy: 'Հականիշություն' }]
        ]
      },
      { type: 'h3', es: 'Tipos de antónimos', hy: 'Հականիշների տեսակները' },
      {
        type: 'grid',
        cols: 3,
        items: [
          {
            title: { es: 'Antónimos graduales', hy: 'Աստիճանական հականիշներ' },
            body: {
              es: 'Entre las dos palabras pueden existir grados intermedios. Ejemplo: frío – templado – caliente.',
              hy: 'Երկու հակառակ հասկացությունների միջև կարող են լինել միջանկյալ աստիճաններ։ Օրինակ՝ ցուրտ – գոլ – տաք։'
            }
          },
          {
            title: { es: 'Antónimos complementarios', hy: 'Փոխբացառող հականիշներ' },
            body: {
              es: 'La afirmación de uno implica la negación del otro, dentro del contexto correspondiente. Ejemplo: vivo – muerto.',
              hy: 'Մեկի հաստատումը ենթադրում է մյուսի ժխտումը համապատասխան համատեքստում։ Օրինակ՝ ողջ – մահացած։'
            }
          },
          {
            title: { es: 'Antónimos recíprocos', hy: 'Փոխադարձ հականիշներ' },
            body: {
              es: 'Expresan relaciones en las que un término presupone el otro. Ejemplos: comprar – vender; dar – recibir.',
              hy: 'Արտահայտում են փոխադարձ հարաբերություններ, որոնցում մի հասկացությունը ենթադրում է մյուսի առկայությունը։ Օրինակ՝ գնել – վաճառել, տալ – ստանալ։'
            }
          }
        ]
      },
      { type: 'h3', es: 'Ejercicio 14. Campo semántico o familia léxica', hy: 'Վարժություն 14. Իմաստային դաշտ թե՞ բառակազմական ընտանիք' },
      {
        type: 'table',
        headers: [
          { es: 'Grupo de palabras', hy: 'Բառերի խումբ' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Pan, panadero, panadería', hy: 'Հաց, հացթուխ, հացի փուռ' }, { es: 'Familia léxica', hy: 'Բառակազմական ընտանիք' }],
          [{ es: 'Enero, febrero, marzo', hy: 'Հունվար, փետրվար, մարտ' }, { es: 'Campo semántico', hy: 'Իմաստային դաշտ' }],
          [{ es: 'Flor, florero, florista', hy: 'Ծաղիկ, ծաղկաման, ծաղկավաճառ' }, { es: 'Familia léxica', hy: 'Բառակազմական ընտանիք' }],
          [{ es: 'Rojo, azul, verde, amarillo', hy: 'Կարմիր, կապույտ, կանաչ, դեղին' }, { es: 'Campo semántico', hy: 'Իմաստային դաշտ' }],
          [{ es: 'Papel, papelera, papelería', hy: 'Թուղթ, աղբաման, գրենական խանութ' }, { es: 'Familia léxica', hy: 'Բառակազմական ընտանիք' }],
          [{ es: 'Fútbol, tenis, baloncesto', hy: 'Ֆուտբոլ, թենիս, բասկետբոլ' }, { es: 'Campo semántico', hy: 'Իմաստային դաշտ' }],
          [{ es: 'Zapato, zapatero, zapatería', hy: 'Կոշիկ, կոշկակար, կոշիկի խանութ' }, { es: 'Familia léxica', hy: 'Բառակազմական ընտանիք' }],
          [{ es: 'Perro, gato, caballo', hy: 'Շուն, կատու, ձի' }, { es: 'Campo semántico', hy: 'Իմաստային դաշտ' }]
        ]
      },
      {
        type: 'qa',
        collapsible: false,
        items: [
          {
            q: { es: 'Pregunta de examen: ¿Por qué «zapato, zapatero y zapatería» forman una familia léxica?', hy: 'Քննական հարց՝ Ինչո՞ւ են «zapato, zapatero y zapatería» բառերը կազմում բառակազմական ընտանիք։' },
            a: {
              es: 'Porque comparten la misma raíz, «zapat-», y sus significados están relacionados.',
              hy: 'Քանի որ ունեն նույն արմատը՝ «zapat-», և դրանց իմաստները փոխկապակցված են։'
            }
          }
        ]
      },
      { type: 'h3', es: 'Ejercicio 15. Palabras simples, derivadas y compuestas', hy: 'Վարժություն 15. Պարզ, ածանցավոր և բարդ բառեր' },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Sol', hy: 'Արև' }, { es: 'Simple', hy: 'Պարզ' }, { es: 'Una base léxica', hy: 'Մեկ բառային հիմք' }],
          [{ es: 'Panadero', hy: 'Հացթուխ' }, { es: 'Derivada', hy: 'Ածանցավոր' }, { es: 'Pan + sufijo', hy: 'Pan + վերջածանց' }],
          [{ es: 'Lavavajillas', hy: 'Աման լվացող մեքենա' }, { es: 'Compuesta', hy: 'Բարդ' }, { es: 'Lava + vajillas', hy: 'Lava + vajillas' }],
          [{ es: 'Deshacer', hy: 'Քանդել' }, { es: 'Derivada', hy: 'Ածանցավոր' }, { es: 'Prefijo des- + hacer', hy: 'Des- նախածանց + hacer' }],
          [{ es: 'Sacacorchos', hy: 'Խցանահան' }, { es: 'Compuesta', hy: 'Բարդ' }, { es: 'Saca + corchos', hy: 'Saca + corchos' }],
          [{ es: 'Mesa', hy: 'Սեղան' }, { es: 'Simple', hy: 'Պարզ' }, { es: 'Una base léxica', hy: 'Մեկ բառային հիմք' }],
          [{ es: 'Injusto', hy: 'Անարդար' }, { es: 'Derivada', hy: 'Ածանցավոր' }, { es: 'Prefijo in- + justo', hy: 'In- նախածանց + justo' }],
          [{ es: 'Girasol', hy: 'Արևածաղիկ' }, { es: 'Compuesta', hy: 'Բարդ' }, { es: 'Gira + sol', hy: 'Gira + sol' }],
          [{ es: 'Enrojecer', hy: 'Կարմրել' }, { es: 'Parasintética', hy: 'Պարասինթետիկ' }, { es: 'Formación simultánea con en- y -ecer', hy: 'Միաժամանակյա կազմություն en- և -ecer մասնիկներով' }],
          [{ es: 'Aterrizar', hy: 'Վայրէջք կատարել' }, { es: 'Parasintética', hy: 'Պարասինթետիկ' }, { es: 'Formación con a- y -izar a partir de tierra', hy: 'Կազմություն a- և -izar մասնիկներով՝ tierra բառից' }]
        ]
      },
      {
        type: 'note',
        label: { es: 'Importante', hy: 'Կարևոր է' },
        es: 'No todas las palabras que tienen prefijo y sufijo son parasintéticas. Hay que tener en cuenta también su proceso de formación.',
        hy: 'Ոչ բոլոր այն բառերը, որոնք ունեն նախածանց և վերջածանց, համարվում են պարասինթետիկ բառեր։ Պետք է հաշվի առնել նաև դրանց կազմավորման գործընթացը։'
      }
    ]
  },

  // 10. INTRODUCCIÓN A LA LITERATURA
  {
    id: 'p2-s10',
    num: '10',
    title: { es: '10. Introducción a la literatura', hy: '10. Գրականության ներածություն' },
    blocks: [
      { type: 'h3', es: '10.1. Género narrativo, lírico y dramático', hy: '10.1. Պատմողական, քնարական և դրամատիկական ժանրեր' },
      {
        type: 'p',
        es: 'Lee los tres textos siguientes e intenta determinar a qué género literario pertenece cada uno.',
        hy: 'Կարդա՛ երեք տեքստերը և փորձի՛ր որոշել դրանց գրական ժանրը։'
      },
      {
        type: 'reading-text',
        title: { es: 'Texto A', hy: 'Տեքստ Ա' },
        paragraphs: [
          {
            es: 'Una mañana de invierno, Lucas encontró una pequeña caja delante de su casa. La abrió con curiosidad y descubrió una carta que llevaba muchos años esperando ser leída.',
            hy: 'Ձմեռային մի առավոտ Լուկասն իր տան դիմաց փոքրիկ տուփ գտավ։ Հետաքրքրությամբ բացեց այն և հայտնաբերեց մի նամակ, որը տարիներ շարունակ սպասում էր, որ ինչ-որ մեկը կարդա իրեն։'
          }
        ]
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '¿A qué género pertenece el Texto A?', hy: 'Ո՞ր ժանրին է պատկանում Տեքստ Ա-ն։' },
            a: {
              es: 'Al género narrativo, porque hay un narrador que cuenta acontecimientos protagonizados por un personaje.',
              hy: 'Պատմողական ժանրին, քանի որ պատմողը ներկայացնում է հերոսի հետ տեղի ունեցող իրադարձությունները։'
            }
          }
        ]
      },
      {
        type: 'poem',
        title: { es: 'Texto B', hy: 'Տեքստ Բ' },
        lines: [
          { es: 'Brilla la luna en el cielo,', hy: 'Լուսինը փայլում է երկնքում,' },
          { es: 'duerme tranquilo el mar,', hy: 'հանգիստ քնած է ծովը,' },
          { es: 'y mientras llega la noche,', hy: 'և մինչ գիշերն է գալիս,' },
          { es: 'yo no dejo de soñar.', hy: 'ես շարունակում եմ երազել։' }
        ]
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '¿A qué género pertenece el Texto B?', hy: 'Ո՞ր ժանրին է պատկանում Տեքստ Բ-ն։' },
            a: {
              es: 'Al género lírico, porque expresa emociones y pensamientos mediante versos y una voz poética.',
              hy: 'Քնարական ժանրին, քանի որ բանաստեղծական տողերի միջոցով արտահայտում է զգացմունքներ և մտքեր։'
            }
          }
        ]
      },
      {
        type: 'theater',
        title: { es: 'Texto C', hy: 'Տեքստ Գ' },
        lines: [
          { speaker: 'LUCÍA', es: '¿Por qué has llegado tan tarde?', hy: 'Ինչո՞ւ ես այսքան ուշ եկել։' },
          { speaker: 'MARIO', es: 'He perdido el autobús.', hy: 'Բաց թողեցի ավտոբուսը։' },
          { isStage: true, es: '(Lucía se acerca a la ventana y mira hacia la calle.)', hy: '(Լուսիան մոտենում է պատուհանին և նայում փողոցին։)' },
          { speaker: 'LUCÍA', es: 'La próxima vez, sal antes de casa.', hy: 'Հաջորդ անգամ տնից ավելի շուտ դուրս արի։' }
        ]
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '¿A qué género pertenece el Texto C?', hy: 'Ո՞ր ժանրին է պատկանում Տեքստ Գ-ն։' },
            a: {
              es: 'Al género dramático, porque está formado por diálogos y acotaciones y puede representarse en un escenario.',
              hy: 'Թատերական ժանրին, քանի որ կազմված է երկխոսություններից և բեմական ցուցումներից և կարող է ներկայացվել բեմում։'
            }
          }
        ]
      }
    ]
  },

  // 11. MÉTRICA Y RIMA
  {
    id: 'p2-s11',
    num: '11',
    title: { es: '11. Métrica y rima', hy: '11. Բանաստեղծական չափ և հանգավորում' },
    blocks: [
      { type: 'h3', es: 'Cómo analizar un poema en el examen', hy: 'Ինչպե՞ս վերլուծել բանաստեղծությունը քննության ժամանակ' },
      {
        type: 'ordered-list',
        items: [
          { es: 'Contar las sílabas.', hy: 'Հաշվել վանկերը։' },
          { es: 'Identificar las sinalefas.', hy: 'Գտնել սինալեֆաները։' },
          { es: 'Comprobar la acentuación de la última palabra.', hy: 'Ստուգել վերջին բառի շեշտադրությունը։' },
          { es: 'Determinar si es de arte menor o mayor.', hy: 'Որոշել տողի չափային տեսակը։' },
          { es: 'Identificar la rima.', hy: 'Որոշել հանգը։' },
          { es: 'Escribir el esquema métrico.', hy: 'Գրել չափային սխեման։' }
        ]
      },
      { type: 'h3', es: 'Ejercicio 16. Cuenta las sílabas métricas', hy: 'Վարժություն 16. Հաշվի՛ր բանաստեղծական վանկերը' },
      {
        type: 'syllables',
        title: { es: '1. La luna brilla de noche', hy: '1. Լուսինը փայլում է գիշերը' },
        groups: [
          {
            label: { es: '8 sílabas métricas', hy: '8 բանաստեղծական վանկ' },
            chips: ['La', 'lu', 'na', 'bri', 'lla', 'de', 'no', 'che']
          }
        ],
        note: {
          es: 'La última palabra es llana. No se suma ni se resta.',
          hy: 'Վերջին բառի շեշտը նախավերջին վանկի վրա է (llana)։ Չի գումարվում և չի հանվում։'
        }
      },
      {
        type: 'syllables',
        title: { es: '2. Mi amigo canta', hy: '2. Իմ ընկերը երգում է' },
        groups: [
          {
            label: { es: '5 sílabas métricas', hy: '5 բանաստեղծական վանկ' },
            chips: ['Mi_a', 'mi', 'go', 'can', 'ta'],
            highlightIndex: 0
          }
        ],
        note: {
          es: 'Hay sinalefa entre «mi» y «amigo».',
          hy: 'Mi և amigo բառերի միջև կա սինալեֆա։'
        }
      },
      {
        type: 'syllables',
        title: { es: '3. Canta mi corazón', hy: '3. Երգում է իմ սիրտը' },
        groups: [
          {
            label: { es: '6 + 1 = 7 sílabas métricas', hy: '6 + 1 = 7 բանաստեղծական վանկ' },
            chips: ['Can', 'ta', 'mi', 'co', 'ra', 'zón', '+1'],
            highlightIndex: 6
          }
        ],
        note: {
          es: 'Tiene seis sílabas, pero se añade una porque termina en palabra aguda.',
          hy: 'Վեց վանկին ավելացնում ենք մեկ վանկ, քանի որ վերջին բառը վերջնաշեշտ է։'
        }
      },
      {
        type: 'syllables',
        title: { es: '4. Brilla la lámpara', hy: '4. Փայլում է լամպը' },
        groups: [
          {
            label: { es: '6 − 1 = 5 sílabas métricas', hy: '6 − 1 = 5 բանաստեղծական վանկ' },
            chips: ['Bri', 'lla', 'la', 'lám', 'pa', 'ra', '−1'],
            highlightIndex: 6
          }
        ],
        note: {
          es: 'Tiene seis sílabas, pero se resta una porque termina en palabra esdrújula.',
          hy: 'Վեց վանկից հանում ենք մեկը, քանի որ վերջին բառի շեշտը վերջից երրորդ վանկի վրա է։'
        }
      },
      { type: 'h3', es: 'Ejercicio 17. Identifica el tipo de rima', hy: 'Վարժություն 17. Որոշի՛ր հանգավորման տեսակը' },
      {
        type: 'table',
        headers: [
          { es: 'Palabras', hy: 'Բառեր' },
          { es: 'Tipo de rima', hy: 'Հանգի տեսակ' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Canción – corazón', hy: 'Երգ – սիրտ' }, { es: 'Consonante', hy: 'Բաղաձայնական' }, { es: 'Coincide -ón', hy: 'Համընկնում է -ón մասը' }],
          [{ es: 'Casa – rama', hy: 'Տուն – ճյուղ' }, { es: 'Asonante', hy: 'Ասոնանսային' }, { es: 'Coinciden a-a', hy: 'Համընկնում են a-a ձայնավորները' }],
          [{ es: 'Destino – camino', hy: 'Ճակատագիր – ճանապարհ' }, { es: 'Consonante', hy: 'Բաղաձայնական' }, { es: 'Coincide -ino', hy: 'Համընկնում է -ino մասը' }],
          [{ es: 'Luna – espuma', hy: 'Լուսին – փրփուր' }, { es: 'Asonante', hy: 'Ասոնանսային' }, { es: 'Coinciden u-a', hy: 'Համընկնում են u-a ձայնավորները' }],
          [{ es: 'Mar – cantar', hy: 'Ծով – երգել' }, { es: 'Consonante', hy: 'Բաղաձայնական' }, { es: 'Coincide -ar', hy: 'Համընկնում է -ar մասը' }],
          [{ es: 'Mesa – puerta', hy: 'Սեղան – դուռ' }, { es: 'Asonante', hy: 'Ասոնանսային' }, { es: 'Coinciden e-a', hy: 'Համընկնում են e-a ձայնավորները' }],
          [{ es: 'Hermosa – rosa', hy: 'Գեղեցիկ – վարդ' }, { es: 'Consonante', hy: 'Բաղաձայնական' }, { es: 'Coincide -osa', hy: 'Համընկնում է -osa մասը' }],
          [{ es: 'Viento – silencio', hy: 'Քամի – լռություն' }, { es: 'Asonante', hy: 'Ասոնանսային' }, { es: 'Coinciden e-o', hy: 'Համընկնում են e-o ձայնավորները' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 18. Análisis de un romance', hy: 'Վարժություն 18. Ռոմանսի վերլուծություն' },
      {
        type: 'poem',
        lines: [
          { es: 'Por los senderos del campo', hy: 'Դաշտի արահետներով', metric: '8–' },
          { es: 'van caminando despacio', hy: 'դանդաղ քայլում են', metric: '8a' },
          { es: 'los pequeños animales', hy: 'փոքրիկ կենդանիները', metric: '8–' },
          { es: 'bajo los cielos dorados.', hy: 'ոսկեգույն երկնքի տակ։', metric: '8a' }
        ],
        note: { es: 'Esquema métrico: 8–, 8a, 8–, 8a', hy: 'Չափային սխեմա՝ 8–, 8a, 8–, 8a' }
      },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. ¿Cuántos versos tiene el fragmento?', hy: '1. Քանի՞ բանաստեղծական տող ունի հատվածը։' },
            a: { es: 'Cuatro versos.', hy: 'Չորս տող։' }
          },
          {
            q: { es: '2. ¿Cuántas sílabas métricas tiene cada verso?', hy: '2. Քանի՞ բանաստեղծական վանկ ունի յուրաքանչյուր տող։' },
            a: { es: 'Ocho sílabas. Son versos octosílabos.', hy: 'Ութ վանկ։ Ութվանկանի տողեր են։' }
          },
          {
            q: { es: '3. ¿Son versos de arte mayor o menor?', hy: '3. Մե՞ծ, թե՞ փոքր չափի տողեր են։' },
            a: { es: 'De arte menor, porque tienen ocho sílabas.', hy: 'Փոքր չափի տողեր են, քանի որ ունեն ութ վանկ։' }
          },
          {
            q: { es: '4. ¿Qué tipo de rima aparece?', hy: '4. Ի՞նչ տեսակի հանգ է առկա։' },
            a: { es: 'Rima asonante en los versos pares: a-o en «despacio» y «dorados».', hy: 'Զույգ տողերն ունեն ասոնանսային հանգ՝ a-o։' }
          },
          {
            q: { es: '5. ¿Por qué presenta la estructura de un romance?', hy: '5. Ինչո՞ւ ունի ռոմանսի կառուցվածք։' },
            a: {
              es: 'Porque está formado por versos octosílabos con rima asonante en los pares y sin rima obligatoria en los impares.',
              hy: 'Քանի որ կազմված է ութվանկանի տողերից, զույգ տողերն ունեն ասոնանսային հանգ, իսկ կենտ տողերը պարտադիր հանգ չունեն։'
            }
          }
        ]
      }
    ]
  },

  // 12. FIGURAS LITERARIAS
  {
    id: 'p2-s12',
    num: '12',
    title: { es: '12. Figuras literarias', hy: '12. Գեղարվեստական արտահայտչամիջոցներ' },
    blocks: [
      { type: 'h3', es: 'Diferencias que debes recordar', hy: 'Տարբերություններ, որոնք պետք է հիշել' },
      {
        type: 'table',
        headers: [
          { es: 'Figura', hy: 'Արտահայտչամիջոց' },
          { es: 'Cómo reconocerla', hy: 'Ինչպե՞ս ճանաչել' }
        ],
        rows: [
          [{ es: 'Metáfora', hy: 'Փոխաբերություն' }, { es: 'Una realidad se identifica en sentido figurado con otra.', hy: 'Մի երևույթը փոխաբերական իմաստով նույնացվում է մեկ այլ երևույթի հետ։' }],
          [{ es: 'Símil', hy: 'Համեմատություն' }, { es: 'Es una comparación explícita, a menudo con la palabra «como».', hy: 'Ուղղակի համեմատություն է, հաճախ como բառով։' }],
          [{ es: 'Personificación', hy: 'Անձնավորում' }, { es: 'Se atribuye una cualidad humana a un objeto inanimado o fenómeno natural.', hy: 'Անշունչ առարկային կամ բնության երևույթին վերագրվում է մարդկային հատկանիշ։' }],
          [{ es: 'Hipérbole', hy: 'Չափազանցություն' }, { es: 'Se exagera la realidad.', hy: 'Չափազանցվում է իրականությունը։' }],
          [{ es: 'Anáfora', hy: 'Սկզբնաբառի կրկնություն' }, { es: 'Se repite la misma palabra al comienzo de versos o enunciados sucesivos.', hy: 'Նույն բառը կրկնվում է հաջորդական տողերի կամ արտահայտությունների սկզբում։' }],
          [{ es: 'Epanadiplosis', hy: 'Սկզբի և վերջի կրկնություն' }, { es: 'Se repite la misma palabra al principio y al final de la expresión.', hy: 'Նույն բառը կրկնվում է արտահայտության սկզբում և վերջում։' }],
          [{ es: 'Aliteración', hy: 'Հնչյունակրկնություն' }, { es: 'Se repiten determinados sonidos de forma expresiva.', hy: 'Կրկնվում են որոշակի հնչյուններ։' }],
          [{ es: 'Sinestesia', hy: 'Սինեսթեզիա' }, { es: 'Se combinan sensaciones de sentidos distintos.', hy: 'Միավորվում են տարբեր զգայություններ։' }],
          [{ es: 'Paradoja', hy: 'Պարադոքս' }, { es: 'Se unen ideas aparentemente contradictorias.', hy: 'Համադրվում են առաջին հայացքից հակասող մտքեր։' }],
          [{ es: 'Antítesis', hy: 'Հակադրություն' }, { es: 'Se contraponen ideas diferentes u opuestas.', hy: 'Հակադրվում են տարբեր գաղափարներ։' }],
          [{ es: 'Oxímoron', hy: 'Օքսիմորոն' }, { es: 'Se unen dos palabras de significados contradictorios en una misma expresión.', hy: 'Միավորվում են հակասական իմաստներով բառեր։' }]
        ]
      },
      { type: 'h3', es: 'Ejercicio 19. Identifica la figura literaria', hy: 'Վարժություն 19. Որոշի՛ր գեղարվեստական արտահայտչամիջոցը' },
      {
        type: 'qa',
        collapsible: true,
        items: [
          {
            q: { es: '1. «El cielo lloraba sobre la ciudad.» ¿Qué figura literaria aparece y por qué?', hy: '1. «Երկինքը լալիս էր քաղաքի վրա»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Personificación, porque se atribuye al cielo una acción humana: llorar.', hy: 'Անձնավորում, քանի որ երկնքին վերագրվում է մարդկային գործողություն՝ լալ։' }
          },
          {
            q: { es: '2. «Tus dientes son perlas.» ¿Qué figura literaria aparece y por qué?', hy: '2. «Քո ատամները մարգարիտներ են»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Metáfora, porque identifica de forma figurada los dientes con las perlas por su blancura y brillo.', hy: 'Փոխաբերություն, քանի որ ատամները փոխաբերաբար նույնացվում են մարգարիտների հետ։' }
          },
          {
            q: { es: '3. «Es rápido como un guepardo.» ¿Qué figura literaria aparece y por qué?', hy: '3. «Նա արագ է ինչպես հեպարդը»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Símil o comparación, porque compara explícitamente su rapidez con la de un guepardo usando «como».', hy: 'Համեմատություն, քանի որ «como» բառով ուղղակիորեն համեմատում է արագությունը հեպարդի հետ։' }
          },
          {
            q: { es: '4. «Tengo toneladas de deberes.» ¿Qué figura literaria aparece y por qué?', hy: '4. «Տոննաներով տնային աշխատանք ունեմ»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Hipérbole, porque exagera de manera intencionada la cantidad de deberes.', hy: 'Չափազանցություն, քանի որ միտումնավոր չափազանցնում է տնային աշխատանքների քանակը։' }
          },
          {
            q: { es: '5. «Sueño con el mar, sueño con el cielo, sueño con la libertad.» ¿Qué figura literaria aparece y por qué?', hy: '5. «Երազում եմ ծովի մասին, երազում եմ երկնքի մասին, երազում եմ ազատության մասին»։ Ի՞նչ արտահայտչամիջոց է և ինչո՞ւ։' },
            a: { es: 'Anáfora, porque se repite la expresión «sueño con» al principio de cada segmento.', hy: 'Սկզբնաբառի կրկնություն (անաֆորա), քանի որ «sueño con» արտահայտությունը կրկնվում է յուրաքանչյուր հատվածի սկզբում։' }
          },
          {
            q: { es: '6. «Amor, solo necesito amor.» ¿Qué figura literaria aparece y por qué?', hy: '6. «Սեր, ինձ միայն սեր է պետք»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Epanadiplosis, porque la palabra «amor» se repite al principio y al final del enunciado.', hy: 'Սկզբի և վերջի կրկնություն (էպանադիպլոզիս), քանի որ «amor» բառը կրկնվում է սկզբում և վերջում։' }
          },
          {
            q: { es: '7. «Su suave susurro sonaba en el silencio.» ¿Qué figura literaria aparece y por qué?', hy: '7. «Նրա նուրբ շշուկը հնչում էր լռության մեջ»։ Ի՞նչ արտահայտչամիջոց է և ինչո՞ւ։' },
            a: { es: 'Aliteración, porque repite el sonido /s/ para imitar la suavidad de un susurro.', hy: 'Հնչյունակրկնություն, քանի որ կրկնվում է /s/ հնչյունը՝ շշուկի նրբությունը փոխանցելու համար։' }
          },
          {
            q: { es: '8. «Escuché una voz cálida.» ¿Qué figura literaria aparece y por qué?', hy: '8. «Լսեցի ջերմ ձայն»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Sinestesia, porque une una sensación auditiva (voz) con una sensación táctil o térmica (cálida).', hy: 'Սինեսթեզիա, քանի որ միավորում է լսողական (ձայն) և շոշափելիքի/ջերմության (ջերմ) զգայությունները։' }
          },
          {
            q: { es: '9. «Vivo sin vivir en mí.» ¿Qué figura literaria aparece y por qué?', hy: '9. «Ապրում եմ՝ ինձանում չապրելով»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Paradoja, porque combina dos ideas aparentemente contradictorias que encierran un sentido profundo.', hy: 'Պարադոքս, քանի որ համադրում է առաջին հայացքից հակասական երկու մտքեր։' }
          },
          {
            q: { es: '10. «Un silencio ensordecedor.» ¿Qué figura literaria aparece y por qué?', hy: '10. «Խլացնող լռություն»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Oxímoron, porque une dos palabras de significado opuesto en un mismo sintagma (silencio + ensordecedor).', hy: 'Օքսիմորոն, քանի որ մեկ բառակապակցության մեջ միավորում է հակասական իմաստներով երկու բառ։' }
          },
          {
            q: { es: '11. «Unos ríen y otros lloran.» ¿Qué figura literaria aparece y por qué?', hy: '11. «Ոմանք ծիծաղում են, մյուսները՝ լալիս»։ Ի՞նչ արտահայտչամիջոց է և ինչո՞ւ։' },
            a: { es: 'Antítesis, porque contrapone dos acciones opuestas (reír y llorar).', hy: 'Հակադրություն (անտիթեզ), քանի որ հակադրում է երկու հակառակ գործողություն՝ ծիծաղել և լալ։' }
          },
          {
            q: { es: '12. «La verde hierba cubría el campo.» ¿Qué figura literaria aparece y por qué?', hy: '12. «Կանաչ խոտը ծածկում էր դաշտը»։ Ի՞նչ արտահայտչամիջոց է օգտագործված և ինչո՞ւ։' },
            a: { es: 'Epíteto, porque el adjetivo «verde» destaca una cualidad propia y característica de la hierba.', hy: 'Մակդիր (էպիտետ), քանի որ «verde» ածականն ընդգծում է խոտի բնորոշ հատկանիշը։' }
          }
        ]
      }
    ]
  },

  // 13. SIMULACRO FINAL DE EXAMEN
  {
    id: 'p2-s13',
    num: '13',
    title: { es: '13. Simulacro final de examen', hy: '13. Վերջնական փորձնական քննություն' },
    blocks: [
      {
        type: 'exam-timer',
        title: { es: 'Lengua Castellana y Literatura · 1.º de ESO · 10 puntos', hy: 'Իսպաներեն և գրականություն · 7-րդ դասարան · 10 միավոր' },
        minutes: 50
      },
      {
        type: 'reading-text',
        title: { es: 'Texto: Una oportunidad inesperada', hy: 'Տեքստ՝ Անսպասելի հնարավորություն' },
        paragraphs: [
          {
            es: 'El lunes por la mañana, Andrés llegó al colegio con una gran preocupación. Tenía que presentar un trabajo delante de sus compañeros y estaba muy nervioso.',
            hy: 'Երկուշաբթի առավոտյան Անդրեսը մեծ անհանգստությամբ եկավ դպրոց։ Նա պետք է ներկայացներ իր աշխատանքը դասընկերների առաջ և շատ հուզված էր։'
          },
          {
            es: '— ¡Ojalá todo salga bien! — pensó.',
            hy: '— Երանի ամեն ինչ լավ անցնի, — մտածեց նա։'
          },
          {
            es: 'Cuando entró en el aula, su profesora le sonrió y le dijo:',
            hy: 'Երբ մտավ դասարան, ուսուցչուհին ժպտաց նրան և ասաց.'
          },
          {
            es: '— No tengas miedo. Confía en ti.',
            hy: '— Մի՛ վախեցիր։ Վստահի՛ր ինքդ քեզ։'
          },
          {
            es: 'Andrés empezó a hablar lentamente. Al principio, su voz temblaba, pero después se sintió más tranquilo. Sus compañeros escuchaban atentamente.',
            hy: 'Անդրեսը սկսեց դանդաղ խոսել։ Սկզբում նրա ձայնը դողում էր, բայց հետո նա իրեն ավելի հանգիստ զգաց։ Դասընկերներն ուշադիր լսում էին։'
          },
          {
            es: 'Cuando terminó la presentación, todos aplaudieron. Andrés estaba tan feliz que parecía tocar el cielo con las manos.',
            hy: 'Երբ ավարտեց ներկայացումը, բոլորը ծափահարեցին։ Անդրեսն այնքան երջանիկ էր, որ թվում էր՝ ձեռքերով դիպչում է երկնքին։'
          },
          {
            es: 'Desde aquel día, comprendió que superar los miedos era una forma de crecer.',
            hy: 'Այդ օրվանից նա հասկացավ, որ վախերը հաղթահարելը զարգանալու միջոց է։'
          }
        ]
      },
      { type: 'h3', es: 'Preguntas del examen', hy: 'Քննական հարցեր' },
      {
        type: 'qa',
        collapsible: true,
        showAllLabel: { es: 'Ver todas las respuestas explicadas', hy: 'Տեսնել բոլոր բացատրված պատասխանները' },
        items: [
          {
            q: { es: '1. ¿Qué tipo de texto es? Justifica tu respuesta.', hy: '1. Ի՞նչ տեսակի տեքստ է։ Հիմնավորի՛ր։' },
            a: {
              es: 'Es un texto narrativo porque relata acontecimientos que le ocurren a un personaje (Andrés) en un tiempo y un espacio concretos.',
              hy: 'Պատմողական տեքստ է, քանի որ պատմում է հերոսի (Անդրեսի) հետ որոշակի ժամանակում և վայրում տեղի ունեցած իրադարձությունների մասին։'
            }
          },
          {
            q: { es: '2. ¿Cuál es el tema principal?', hy: '2. Ո՞րն է հիմնական թեման։' },
            a: {
              es: 'La superación del miedo y la importancia de confiar en uno mismo.',
              hy: 'Վախի հաղթահարումը և ինքնավստահության կարևորությունը։'
            }
          },
          {
            q: { es: '3. Identifica el tipo de narrador.', hy: '3. Որոշի՛ր պատմողի տեսակը։' },
            a: {
              es: 'Narrador omnisciente en tercera persona, porque conoce los pensamientos y sentimientos de Andrés («pensó», «estaba muy nervioso», «se sintió más tranquilo»).',
              hy: 'Երրորդ դեմքով ամենագետ պատմող է, քանի որ գիտի Անդրեսի մտքերն ու զգացմունքները։'
            }
          },
          {
            q: { es: '4. ¿Qué modalidad oracional tiene «¡Ojalá todo salga bien!»?', hy: '4. Ի՞նչ տեսակի նախադասություն է «¡Ojalá todo salga bien!»-ը։' },
            a: {
              es: 'Oración desiderativa (y exclamativa), porque expresa el deseo del hablante mediante la palabra «ojalá».',
              hy: 'Ցանկություն արտահայտող (և բացականչական) նախադասություն է, քանի որ «ojalá» բառով արտահայտում է խոսողի ցանկությունը։'
            }
          },
          {
            q: { es: '5. ¿Qué función del lenguaje predomina en «Confía en ti»?', hy: '5. Լեզվի ո՞ր գործառույթն է գերակշռում «Confía en ti» նախադասության մեջ։' },
            a: {
              es: 'Función apelativa o conativa, porque la profesora intenta animar e influir en el receptor mediante un consejo en imperativo.',
              hy: 'Ներգործող գործառույթն է, քանի որ ուսուցչուհին հրամայականով խորհուրդ է տալիս և քաջալերում է ստացողին։'
            }
          },
          {
            q: { es: '6. Identifica el emisor y el receptor de «No tengas miedo».', hy: '6. Որոշի՛ր «No tengas miedo» նախադասության ուղարկողին և ստացողին։' },
            a: {
              es: 'Emisor: la profesora. Receptor: Andrés.',
              hy: 'Ուղարկող՝ ուսուցչուհին։ Ստացող՝ Անդրեսը։'
            }
          },
          {
            q: { es: '7. Clasifica «preocupación» como sustantivo.', hy: '7. Դասակարգի՛ր «preocupación» գոյականը։' },
            a: {
              es: 'Sustantivo común, abstracto, individual, contable, femenino y singular.',
              hy: 'Հասարակ, վերացական, անհատական, հաշվելի գոյական, իգական սեռ, եզակի թիվ։'
            }
          },
          {
            q: { es: '8. ¿Qué categoría gramatical tiene «lentamente»?', hy: '8. Ո՞ր խոսքի մասին է պատկանում «lentamente» բառը։' },
            a: {
              es: 'Adverbio de modo, porque es invariable e indica cómo empezó a hablar Andrés.',
              hy: 'Ձևի մակբայ է, քանի որ անփոփոխ է և ցույց է տալիս, թե ինչպես սկսեց խոսել Անդրեսը։'
            }
          },
          {
            q: { es: '9. ¿Qué tipo de determinante es «sus» en «sus compañeros»?', hy: '9. Ի՞նչ տեսակի որոշիչ է «sus»-ը «sus compañeros» արտահայտության մեջ։' },
            a: {
              es: 'Determinante posesivo, porque acompaña al sustantivo «compañeros» e indica pertenencia o relación.',
              hy: 'Ստացական որոշիչ է, քանի որ ուղեկցում է «compañeros» գոյականին և ցույց է տալիս պատկանելություն։'
            }
          },
          {
            q: { es: '10. ¿Qué categoría gramatical tiene «pero»?', hy: '10. Ի՞նչ խոսքի մաս է «pero»-ն։' },
            a: {
              es: 'Conjunción adversativa (nexo), porque contrapone dos ideas.',
              hy: 'Հակադրական շաղկապ (կապակցող բառ), քանի որ հակադրում է երկու միտք։'
            }
          },
          {
            q: { es: '11. Analiza morfológicamente «escuchaban».', hy: '11. Վերլուծի՛ր «escuchaban» բայը։' },
            a: {
              es: 'Infinitivo: escuchar. Primera conjugación (-ar). Tercera persona del plural. Pretérito imperfecto de indicativo. Forma simple. Verbo regular.',
              hy: 'Escuchar բայ, առաջին խոնարհում, երրորդ դեմք, հոգնակի թիվ, անցյալ անկատար ժամանակ, սահմանական եղանակ, պարզ ձև, կանոնավոր բայ։'
            }
          },
          {
            q: { es: '12. Analiza morfológicamente «comprendió».', hy: '12. Վերլուծի՛ր «comprendió» բայը։' },
            a: {
              es: 'Infinitivo: comprender. Segunda conjugación (-er). Tercera persona del singular. Pretérito perfecto simple de indicativo. Forma simple. Verbo regular.',
              hy: 'Comprender բայ, երկրորդ խոնարհում, երրորդ դեմք, եզակի թիվ, անցյալ պարզ ժամանակ, սահմանական եղանակ, պարզ ձև, կանոնավոր բայ։'
            }
          },
          {
            q: { es: '13. ¿Qué tipo de perífrasis es «tenía que presentar»?', hy: '13. Ի՞նչ տեսակի բայական կառույց է «tenía que presentar»-ը։' },
            a: {
              es: 'Perífrasis modal de obligación (tener que + infinitivo), porque expresa un deber o necesidad.',
              hy: 'Պարտականություն արտահայտող եղանակային բայական կառույց է։'
            }
          },
          {
            q: { es: '14. ¿Qué tipo de perífrasis es «empezó a hablar»?', hy: '14. Ի՞նչ տեսակի բայական կառույց է «empezó a hablar»-ը։' },
            a: {
              es: 'Perífrasis aspectual incoativa (empezar a + infinitivo), porque señala el inicio de la acción.',
              hy: 'Սկիզբ արտահայտող (incoativa) բայական կառույց է, քանի որ ցույց է տալիս գործողության սկիզբը։'
            }
          },
          {
            q: { es: '15. Escribe un sinónimo de «feliz» y un antónimo de «tranquilo».', hy: '15. Գրի՛ր «feliz» բառի հոմանիշը և «tranquilo» բառի հականիշը։' },
            a: {
              es: 'Sinónimo de «feliz»: contento / alegre. Antónimo de «tranquilo»: nervioso / intranquilo.',
              hy: '«Feliz» բառի հոմանիշ՝ contento / alegre։ «Tranquilo» բառի հականիշ՝ nervioso / intranquilo։'
            }
          },
          {
            q: { es: '16. Separa la raíz y la desinencia de «escuchaban».', hy: '16. Առանձնացրո՛ւ «escuchaban» բառի արմատը և վերջավորությունը։' },
            a: {
              es: 'Raíz (lexema): escuch-. Desinencia: -aban.',
              hy: 'Արմատ՝ escuch-։ Վերջավորություն՝ -aban։'
            }
          },
          {
            q: { es: '17. ¿Qué figura literaria hay en «parecía tocar el cielo con las manos»?', hy: '17. Ի՞նչ արտահայտչամիջոց է օգտագործված «parecía tocar el cielo con las manos» արտահայտության մեջ։' },
            a: {
              es: 'Hipérbole, porque exagera la alegría de Andrés diciendo que parecía alcanzar el cielo con las manos.',
              hy: 'Չափազանցություն (հիպերբոլ), քանի որ չափազանցնում է Անդրեսի ուրախությունը։'
            }
          },
          {
            q: { es: '18. ¿En qué grado está «más tranquilo»?', hy: '18. Ո՞ր աստիճանում է «más tranquilo» ածականը։' },
            a: {
              es: 'Grado comparativo de superioridad (en comparación con cómo se sentía al principio).',
              hy: 'Գերազանցության համեմատական աստիճանում (համեմատած սկզբում իր ունեցած վիճակի հետ)։'
            }
          },
          {
            q: { es: '19. ¿Qué función cumple «después» en el texto?', hy: '19. Ի՞նչ գործառույթ ունի «después» բառը տեքստում։' },
            a: {
              es: 'Es un adverbio de tiempo que funciona como conector textual de orden y aporta cohesión al texto.',
              hy: 'Ժամանակի մակբայ է, որը հանդես է գալիս որպես հաջորդականության կապակցող բառ և ապահովում է տեքստի կապակցվածությունը։'
            }
          },
          {
            q: { es: '20. ¿Qué enseñanza transmite la historia?', hy: '20. Ի՞նչ դաս է տալիս պատմությունը։' },
            a: {
              es: 'Enseña que enfrentarse a los miedos con confianza y valentía nos ayuda a aprender y a crecer como personas.',
              hy: 'Սովորեցնում է, որ վստահությամբ վախերը հաղթահարելը օգնում է սովորել և զարգանալ որպես անհատ։'
            }
          }
        ]
      }
    ]
  },

  // 14. PREGUNTAS TEÓRICAS PARA MEMORIZAR
  {
    id: 'p2-s14',
    num: '14',
    title: { es: '14. Preguntas teóricas para memorizar', hy: '14. Տեսական հարցեր անգիր սովորելու համար' },
    blocks: [
      {
        type: 'p',
        es: 'Estas son las definiciones clave que el alumno debe poder decir o escribir en español.',
        hy: 'Սրանք այն սահմանումներն են, որոնք աշակերտը պետք է կարողանա արտասանել կամ գրել իսպաներենով։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Pregunta', hy: 'Հարց' },
          { es: 'Respuesta breve para el examen', hy: 'Հակիրճ պատասխան քննության համար' }
        ],
        rows: [
          [
            { es: '¿Qué es un sustantivo?', hy: 'Ի՞նչ է գոյականը։' },
            { es: 'Es una palabra que designa seres, objetos, lugares, ideas o sentimientos.', hy: 'Բառ է, որն անվանում է էակներ, առարկաներ, վայրեր, գաղափարներ կամ զգացմունքներ։' }
          ],
          [
            { es: '¿Qué es un adjetivo?', hy: 'Ի՞նչ է ածականը։' },
            { es: 'Es una palabra que expresa cualidades o propiedades del sustantivo.', hy: 'Բառ է, որն արտահայտում է գոյականի հատկանիշները կամ որակները։' }
          ],
          [
            { es: '¿Qué es un verbo?', hy: 'Ի՞նչ է բայը։' },
            { es: 'Es una palabra que expresa acciones, estados o procesos.', hy: 'Բառ է, որն արտահայտում է գործողություններ, վիճակներ կամ ընթացքներ։' }
          ],
          [
            { es: '¿Qué es un adverbio?', hy: 'Ի՞նչ է մակբայը։' },
            { es: 'Es una palabra invariable que modifica a un verbo, adjetivo, adverbio u oración.', hy: 'Անփոփոխ բառ է, որը բնութագրում է բայը, ածականը, մակբայը կամ նախադասությունը։' }
          ],
          [
            { es: '¿Qué es un pronombre?', hy: 'Ի՞նչ է դերանունը։' },
            { es: 'Es una palabra que permite referirse a seres, objetos o ideas sin nombrarlos directamente.', hy: 'Բառ է, որը թույլ է տալիս մատնանշել էակներ, առարկաներ կամ գաղափարներ՝ առանց դրանք ուղղակի անվանելու։' }
          ],
          [
            { es: '¿Qué es un determinante?', hy: 'Ի՞նչ է որոշիչ բառը։' },
            { es: 'Es una palabra que acompaña y delimita al sustantivo.', hy: 'Բառ է, որն ուղեկցում և հստակեցնում է գոյականը։' }
          ],
          [
            { es: '¿Qué es un lexema?', hy: 'Ի՞նչ է արմատը։' },
            { es: 'Es la parte que aporta el significado léxico principal de una palabra.', hy: 'Բառի այն մասն է, որը կրում է հիմնական բառային իմաստը։' }
          ],
          [
            { es: '¿Qué es un morfema?', hy: 'Ի՞նչ է ձևույթը։' },
            { es: 'Es la unidad mínima con significado léxico o gramatical.', hy: 'Բառային կամ քերականական իմաստ ունեցող փոքրագույն միավորն է։' }
          ],
          [
            { es: '¿Qué es una perífrasis verbal?', hy: 'Ի՞նչ է բայական կառույցը։' },
            { es: 'Es una construcción formada por un auxiliar y una forma verbal no personal que funcionan como un único núcleo verbal.', hy: 'Կառույց է՝ կազմված օժանդակ բայից և անդեմ բայաձևից, որոնք միասին գործում են որպես մեկ բայական կորիզ։' }
          ],
          [
            { es: '¿Qué es la polisemia?', hy: 'Ի՞նչ է բազմիմաստությունը։' },
            { es: 'Es la existencia de varios significados relacionados en una misma palabra.', hy: 'Մեկ բառի մեջ մի քանի փոխկապակցված իմաստների առկայությունն է։' }
          ],
          [
            { es: '¿Qué es una metáfora?', hy: 'Ի՞նչ է փոխաբերությունը։' },
            { es: 'Es una identificación figurada entre dos realidades.', hy: 'Երկու երևույթների փոխաբերական նույնացումն է։' }
          ],
          [
            { es: '¿Qué es una sinalefa?', hy: 'Ի՞նչ է սինալեֆան։' },
            { es: 'Es la unión métrica de la vocal final de una palabra con la inicial de la siguiente.', hy: 'Մեկ բառի վերջին ձայնավորի և հաջորդ բառի առաջին ձայնավորի միացումն է մեկ բանաստեղծական վանկի մեջ։' }
          ],
          [
            { es: '¿Qué es una acotación?', hy: 'Ի՞նչ է բեմական ցուցումը։' },
            { es: 'Es una indicación del autor sobre la representación teatral.', hy: 'Հեղինակի ցուցումն է թատերական բեմադրության վերաբերյալ։' }
          ],
          [
            { es: '¿Qué es un romance?', hy: 'Ի՞նչ է ռոմանսը։' },
            { es: 'Es una composición tradicional de versos generalmente octosílabos, con rima asonante en los pares.', hy: 'Ավանդական բանաստեղծական ստեղծագործություն է՝ սովորաբար ութվանկանի տողերով և զույգ տողերում ասոնանսային հանգով։' }
          ]
        ]
      },
      { type: 'h3', es: 'Las palabras más importantes de las instrucciones del examen', hy: 'Քննական առաջադրանքներում օգտագործվող կարևոր բառերը' },
      {
        type: 'grid',
        cols: 4,
        compact: true,
        items: [
          { title: { es: 'Identifica', hy: 'Որոշի՛ր' } },
          { title: { es: 'Justifica', hy: 'Հիմնավորի՛ր' } },
          { title: { es: 'Clasifica', hy: 'Դասակարգի՛ր' } },
          { title: { es: 'Analiza', hy: 'Վերլուծի՛ր' } },
          { title: { es: 'Define', hy: 'Սահմանի՛ր' } },
          { title: { es: 'Explica', hy: 'Բացատրի՛ր' } },
          { title: { es: 'Señala', hy: 'Նշի՛ր' } },
          { title: { es: 'Subraya', hy: 'Ընդգծի՛ր' } },
          { title: { es: 'Distingue', hy: 'Տարբերակի՛ր' } },
          { title: { es: 'Compara', hy: 'Համեմատի՛ր' } },
          { title: { es: 'Localiza', hy: 'Գտի՛ր' } },
          { title: { es: 'Resume', hy: 'Ամփոփի՛ր' } },
          { title: { es: 'Completa', hy: 'Լրացրո՛ւ' } },
          { title: { es: 'Relaciona', hy: 'Համապատասխանեցրո՛ւ' } },
          { title: { es: 'Deduce', hy: 'Եզրակացրո՛ւ' } },
          { title: { es: 'Pon un ejemplo', hy: 'Օրինա՛կ բեր' } }
        ]
      },
      {
        type: 'note',
        label: { es: 'El consejo más importante para el examen', hy: 'Քննության համար ամենակարևոր խորհուրդը' },
        es: 'Después de cada respuesta, el alumno debe saber utilizar la palabra «porque» y explicar su elección. Responder con esta estructura resulta especialmente útil en el examen escrito, porque demuestra no solo la respuesta correcta, sino también la comprensión completa del tema.',
        hy: 'Աշակերտը յուրաքանչյուր պատասխանից հետո պետք է կարողանա օգտագործել porque բառը և բացատրել իր ընտրությունը։ Այս կառուցվածքով պատասխանելը հատկապես օգտակար է գրավոր քննության ժամանակ, քանի որ աշակերտը ցույց է տալիս ոչ միայն ճիշտ պատասխանը, այլև թեմայի լիարժեք ըմբռնումը։'
      },
      {
        type: 'list',
        label: { es: 'Modelos de justificación con «porque»', hy: '«Porque»-ով հիմնավորման օրինակներ' },
        items: [
          { es: 'Es un adverbio porque modifica al verbo.', hy: 'Մակբայ է, քանի որ բնութագրում է բայը։' },
          { es: 'Es una metáfora porque identifica dos realidades de forma figurada.', hy: 'Փոխաբերություն է, քանի որ փոխաբերական իմաստով նույնացնում է երկու երևույթ։' },
          { es: 'Es un texto narrativo porque cuenta acontecimientos.', hy: 'Պատմողական տեքստ է, քանի որ պատմում է իրադարձություններ։' },
          { es: 'Es una perífrasis de obligación porque expresa una necesidad.', hy: 'Պարտականության բայական կառույց է, քանի որ արտահայտում է անհրաժեշտություն։' },
          { es: 'Es un determinante porque acompaña al sustantivo.', hy: 'Որոշիչ բառ է, քանի որ ուղեկցում է գոյականին։' }
        ]
      }
    ]
  }
];
