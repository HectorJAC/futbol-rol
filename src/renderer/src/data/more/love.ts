import type { FlagCondition, GameEvent } from '../events'

/** Al menos una temporada en la etapa actual de la relación. */
const ONE_SEASON_IN_STAGE: FlagCondition = { flag: 'partnerStageSince', seasonsSince: 1 }

/** v0.19 · Amorosa (9) y vida personal y familia (3). */
export const LOVE_EVENTS: readonly GameEvent[] = [
  // -------------------------------------------------------------------------
  // Amorosa: os estáis conociendo.
  // -------------------------------------------------------------------------
  {
    id: 'amor-primer-viaje',
    category: 'amorosa',
    title: 'Vuestro primer viaje',
    text: 'Llega el parón de verano y {pareja} y tú tenéis por fin tres semanas sin entrenamientos. Es vuestro primer viaje juntos y cada uno tiene un plan: ella quiere mochila y carretera; tu agente, un hotel de lujo con fotógrafo incluido.',
    story: { id: 'pareja' },
    conditions: [
      { flag: 'partner', oneOf: ['conociendo', 'pareja'] },
      { flag: 'livingTogether', oneOf: [null, false] }
    ],
    options: [
      {
        label: 'Mochila, coche de alquiler y nada reservado',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Se os pincha una rueda en mitad de la nada y acabáis cenando con los dueños de una granja. Es el mejor viaje de tu vida, y {pareja} lo sabe.',
            effects: { partner: 14, morale: 8, money: -2500 }
          },
          failure: {
            text: 'Calor, mapas equivocados y broncas por quién conduce. Volvéis una semana antes de lo previsto, cada uno mirando por su ventanilla.',
            effects: { partner: -8, morale: -4, money: -2500 }
          }
        }
      },
      {
        label: 'Un hotel de lujo en una isla, todo incluido',
        outcome: {
          text: 'Hamacas, cócteles y una suite con vistas al mar. Un paparazzi os pilla en bañador y salís en todas las revistas, pero {pareja} vuelve morena y feliz.',
          effects: { partner: 10, morale: 8, reputation: 2, money: -9000 }
        }
      },
      {
        label: 'Llevarla a casa de tu familia',
        alt: {
          when: { childhoodPartner: true },
          option: {
            label: 'Reunir a las dos familias',
            outcome: {
              text: 'Tus padres y los suyos se reúnen después de mucho tiempo. Entre fotos viejas y sobremesas eternas, ella y tú recordáis todos los momentos que pasabais juntos de niños.',
              effects: { partner: 10, morale: 5 }
            }
          }
        },
        outcome: {
          text: 'Tu madre saca los álbumes de cuando eras pequeño y tu abuela le enseña su receta secreta. {pareja} vuelve encantada; tú, con dos kilos de más.',
          effects: { partner: 8, morale: 4, trust: -5 }
        }
      },
      {
        label: 'Dejarlo en una semana y hacer la pretemporada por tu cuenta',
        outcome: {
          text: 'Siete días de playa y vuelta a correr por el monte. Llegas a la pretemporada como un tiro; {pareja} deshace la maleta sin decir nada.',
          effects: { trust: 5, partner: -8, morale: -2 }
        }
      }
    ]
  },
  {
    id: 'amor-paparazzi',
    category: 'amorosa',
    title: 'Ya no es un secreto',
    text: 'Todavía no se lo habéis contado ni a vuestros amigos. Esta noche, al salir de cenar, un fotógrafo os dispara una ráfaga de flashes. Mañana {pareja} será "la chica misteriosa" en todos los programas de cotilleo.',
    story: { id: 'pareja' },
    conditions: [{ flag: 'partner', oneOf: ['conociendo'] }],
    options: [
      {
        label: 'Adelantarte y presentarla tú en tus redes',
        outcome: {
          text: 'Una foto de los dos riéndoos y una frase: "Sí, es ella". Los cotilleos se desinflan en un día. {pareja} no tanto: "La próxima vez, pregúntame".',
          effects: { reputation: 4, morale: 2, partner: -5 }
        }
      },
      {
        label: 'Pedir al jefe de prensa del club que pare la foto',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Dos llamadas y la foto no sale. {pareja} respira: lo vuestro sigue siendo solo vuestro un tiempo más.',
            effects: { partner: 10, morale: 4 }
          },
          failure: {
            text: 'La agencia huele negocio y la foto sale igual, ahora con titular: "El delantero que quiso esconder a su novia".',
            effects: { partner: -6, reputation: -3, morale: -4 }
          }
        }
      },
      {
        label: 'No decir nada y esperar a que pase',
        outcome: {
          text: 'Ni confirmas ni desmientes. Se habla de vosotros dos días, hasta que llega otra noticia. Eso sí, en su trabajo ya la llaman "la del futbolista".',
          effects: { partner: 5, morale: -3 }
        }
      }
    ]
  },
  {
    id: 'amor-amiga',
    category: 'amorosa',
    title: 'Su mejor amiga',
    text: 'La mejor amiga de {pareja} no te soporta. Dice que los futbolistas sois todos iguales y no pierde ocasión de recordarlo delante de ti. El sábado cumple años y estáis invitados.',
    story: { id: 'pareja' },
    conditions: [{ flag: 'partner', oneOf: ['conociendo', 'pareja'] }],
    options: [
      {
        label: 'Ir al cumpleaños y ganártela poco a poco',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Aguantas las pullas, le preguntas por su trabajo y acabáis cantando juntos en el karaoke. Al despedirse te suelta: "Vale. Igual no eres como los demás".',
            effects: { partner: 12, morale: 6 }
          },
          failure: {
            text: 'A la tercera indirecta contestas con otra peor. La fiesta se queda en silencio y {pareja} no te dirige la palabra hasta el lunes.',
            effects: { partner: -10, morale: -5 }
          }
        }
      },
      {
        label: 'Invitarla a un café a solas para hablar claro',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Le preguntas qué le pasa contigo de verdad. Resulta que su ex era futbolista y la dejó por mensaje. A la segunda taza ya os reís de él.',
            effects: { partner: 10, morale: 4 }
          },
          failure: {
            text: 'El café es un interrogatorio y alguien os hace una foto. Ahora corre el rumor de que sales con la amiga de tu novia.',
            effects: { partner: -12, reputation: -3, morale: -4 }
          }
        }
      },
      {
        label: 'Quedarte en casa y que {pareja} vaya sola',
        outcome: {
          text: 'Te ahorras la noche y te acuestas pronto. {pareja} vuelve tarde y sin ganas de contarte nada: la que ha hablado toda la noche ha sido su amiga.',
          effects: { partner: -6, morale: -2, trust: 2 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Amorosa: novios.
  // -------------------------------------------------------------------------
  {
    id: 'amor-primera-bronca',
    category: 'amorosa',
    title: 'La primera gran bronca',
    text: 'Llegas a casa tras una derrota, con la cabeza todavía en el partido. {pareja} te cuenta su día y tú contestas con monosílabos. Una cosa lleva a la otra y acabáis gritando. Ella coge el abrigo y se va a casa de su hermana.',
    story: { id: 'pareja' },
    conditions: [{ flag: 'partner', oneOf: ['pareja'] }, ONE_SEASON_IN_STAGE],
    options: [
      {
        label: 'Ir a buscarla ahora mismo',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Llamas al timbre a medianoche, sin discurso preparado. Habláis en el portal hasta las tres. Es la bronca que más os ha unido.',
            effects: { partner: 12, morale: 4 }
          },
          failure: {
            text: 'Te presentas con la cabeza aún caliente y volvéis a empezar, ahora con su hermana de testigo. Te cierran la puerta en las narices.',
            effects: { partner: -20, morale: -6, trust: -2 }
          }
        }
      },
      {
        label: 'Darle espacio y hablarlo mañana con calma',
        outcome: {
          text: 'Duermes fatal, pero al día siguiente lo habláis sin gritos. Os prometéis una cosa: el fútbol se queda en la puerta de casa.',
          effects: { partner: 5, morale: -4 }
        }
      },
      {
        label: 'Mandarle un mensaje y centrarte en el partido del domingo',
        outcome: {
          text: '"Ya hablaremos", le escribes, y te vas a dormir. El domingo juegas con la cabeza despejada; al volver, {pareja} sigue en casa de su hermana.',
          effects: { partner: -15, trust: 4, morale: -2 }
        }
      }
    ]
  },
  {
    id: 'amor-cena-parejas',
    altText: {
      when: [{ childhoodPartner: true }, { partnerNeverHurt: true }],
      text: 'La mujer de {capitan} organiza cada temporada una cena con las parejas de la plantilla. {pareja} lleva días con el vestido elegido: está encantada de ir y de presumir de lo increíble que eres.'
    },
    category: 'amorosa',
    title: 'La cena de las parejas',
    text: 'La mujer de {capitan} organiza cada temporada una cena con las parejas de la plantilla. {pareja} no quiere ir: "No pienso convertirme en la pareja del futbolista". Pero en el vestuario se nota quién falta.',
    story: { id: 'pareja', repeatable: true },
    conditions: [{ flag: 'partner', oneOf: ['pareja', 'casados'] }],
    options: [
      {
        label: 'Convencerla de ir, aunque sea un rato',
        alt: {
          when: [{ childhoodPartner: true }, { partnerNeverHurt: true }],
          option: {
            label: 'Ir juntos y dejar que ella sea la estrella de la noche',
            check: {
              attribute: 'leadership',
              difficulty: 10,
              success: {
                text: '{pareja} se mete a todas en el bolsillo contando tus goles mejor que tú. A las dos sigue en la terraza y ya tiene su propio grupo de mensajes.',
                effects: { partner: 8, morale: 4, teammates: { todos: 5 } }
              },
              failure: {
                text: 'Te pasas la noche hablando de fútbol con los compañeros y la dejas sola en la mesa. En el coche, {pareja} te dice que la próxima vez se sienta con {capitan}.',
                effects: { partner: -6, morale: -2, teammates: { todos: 3 } }
              }
            }
          }
        },
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Va con la condición de irse a las doce. A las dos sigue en la terraza riéndose con las demás y ya tiene su propio grupo de mensajes.',
            effects: { partner: 8, morale: 4, teammates: { todos: 5 } }
          },
          failure: {
            text: 'Va a regañadientes y se nota. Se pasa la cena mirando el móvil y en el coche te dice que no vuelve a pisar una de esas.',
            effects: { partner: -8, morale: -3, teammates: { todos: 2 } }
          }
        }
      },
      {
        label: 'Ir tú solo y disculparla',
        alt: {
          when: [{ childhoodPartner: true }, { partnerNeverHurt: true }],
          option: {
            label: 'Ir tú solo: mañana madrugas para entrenar',
            outcome: {
              text: '{pareja} se queda en casa con el vestido puesto. Quedas bien con el vestuario; en casa, el silencio pesa.',
              effects: { partner: -10, teammates: { todos: 4 } }
            }
          }
        },
        outcome: {
          text: 'Te sientas entre dos parejas que no paran de preguntar por ella. Quedas bien con el vestuario; en casa, {pareja} ni pregunta qué tal.',
          effects: { partner: -6, teammates: { todos: 4 } }
        }
      },
      {
        label: 'Quedarte en casa con ella',
        alt: {
          when: [{ childhoodPartner: true }, { partnerNeverHurt: true }],
          option: {
            label: 'Proponerle cambiar la cena por una noche solos',
            outcome: {
              text: '{pareja} acepta, aunque se le escapa una mirada al vestido. El lunes, {capitan} te saluda con un "¿Qué, no os gustamos?" que no suena del todo a broma.',
              effects: { partner: 4, teammates: { capitan: -6, todos: -2 } }
            }
          }
        },
        outcome: {
          text: 'Pizza, sofá y una película malísima. {pareja} te lo agradece. El lunes, {capitan} te saluda con un "¿Qué, no os gustamos?" que no suena del todo a broma.',
          effects: { partner: 8, teammates: { capitan: -6, todos: -2 } }
        }
      }
    ]
  },
  {
    id: 'amor-oferta-ciudad',
    category: 'amorosa',
    title: 'Una oferta lejos de aquí',
    text: 'A {pareja} le ofrecen el trabajo que llevaba años esperando, pero está a quinientos kilómetros. "Si digo que no, me pasaré la vida preguntándome qué habría pasado", te dice. Tú tienes contrato aquí.',
    story: { id: 'pareja' },
    minAge: 20,
    conditions: [{ flag: 'partner', oneOf: ['pareja'] }, ONE_SEASON_IN_STAGE],
    options: [
      {
        label: 'Animarla a aceptar y probar a distancia',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Vuelos los lunes, videollamadas eternas y fines de semana robados. Cuesta, pero cada reencuentro parece una primera cita.',
            effects: { partner: 10, morale: 2, money: -6000 }
          },
          failure: {
            text: 'Los horarios no cuadran nunca y las llamadas se acortan. Una noche te das cuenta de que lleváis una semana sin hablar.',
            effects: { partner: -15, morale: -6, money: -6000 }
          }
        }
      },
      {
        label: 'Pedirle que se quede',
        outcome: {
          text: 'Se queda. Te lo dice con una sonrisa, pero cada vez que alguien le pregunta por el trabajo, cambia de tema.',
          effects: { partner: -8, morale: 3 }
        }
      },
      {
        label: 'Pedirle a tu agente que te busque club en su ciudad',
        outcome: {
          text: 'Tu agente resopla, pero se pone a llamar. En el club se enteran en dos días y el míster te pregunta, delante de todos, si tienes la cabeza aquí.',
          effects: { partner: 15, trust: -10, fans: -20 }
        }
      }
    ]
  },
  {
    id: 'amor-perro',
    category: 'amorosa',
    title: 'Uno más en casa',
    text: '{pareja} vuelve de la protectora con los ojos brillantes y una foto en el móvil: un perro enorme, con una oreja caída y cara de no haber roto un plato. "Se llama Trueno. Solo tienes que venir a conocerlo".',
    story: { id: 'pareja' },
    conditions: [
      { flag: 'partner', oneOf: ['pareja', 'casados'] },
      { flag: 'livingTogether', oneOf: [true] }
    ],
    options: [
      {
        label: 'Adoptarlo y sacarlo tú a correr cada mañana',
        check: {
          attribute: 'stamina',
          difficulty: 5,
          success: {
            text: 'Trueno te arrastra cinco kilómetros cada mañana y llegas a entrenar más fresco que nunca. {pareja} dice que ahora tiene dos perros.',
            effects: { partner: 10, morale: 6, attributes: { stamina: 1 } }
          },
          failure: {
            text: 'Trueno se come un sofá, dos pares de botas y la correa. Llegas tarde a entrenar dos días seguidos por perseguirlo por el parque.',
            effects: { partner: 6, morale: 2, trust: -4, money: -2500 }
          }
        }
      },
      {
        label: 'Adoptarlo, pero contratar a un paseador',
        outcome: {
          text: 'Trueno está feliz con su paseador y tú también. {pareja} no tanto: "Íbamos a cuidarlo nosotros".',
          effects: { partner: 5, morale: 4, money: -4000 }
        }
      },
      {
        label: 'Decirle que no: con tantos viajes no sería justo para él',
        outcome: {
          text: '{pareja} sabe que tienes razón, y eso es lo que más le fastidia. La foto de Trueno se queda de fondo de pantalla en su móvil.',
          effects: { partner: -8, morale: -2 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Amorosa: casados y con hijos.
  // -------------------------------------------------------------------------
  {
    id: 'amor-renovar-votos',
    category: 'amorosa',
    title: 'Otra vez, sí',
    text: 'Lleváis años casados y, entre partidos, viajes y mudanzas, unas veces parece que fue ayer y otras que fue en otra vida. Una noche, medio en broma, {pareja} lo suelta: "¿Y si nos volvemos a casar?"',
    story: { id: 'pareja' },
    conditions: [
      { flag: 'partner', oneOf: ['casados'] },
      { flag: 'partnerStageSince', seasonsSince: 3 },
      { flag: 'partnerRelation', min: 60 }
    ],
    options: [
      {
        label: 'Renovar los votos en el estadio, con la plantilla de invitada',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lees tus votos sin que te tiemble la voz delante de todo el vestuario. Hasta el utillero llora. El vídeo da la vuelta a las redes.',
            effects: { partner: 15, morale: 8, reputation: 4, money: -20000 }
          },
          failure: {
            text: 'Te bloqueas en la segunda frase y acabas leyendo el papel como si fuera el parte médico. {pareja} se ríe; en las redes se ríen más.',
            effects: { partner: 10, morale: -4, reputation: -3, money: -20000 }
          }
        }
      },
      {
        label: 'Una escapada a solas, sin cámaras ni invitados',
        outcome: {
          text: 'Un pueblo pequeño, una jueza de paz y dos testigos que acabáis de conocer en el bar. Más que una boda parece una travesura, y por eso es perfecta.',
          effects: { partner: 10, morale: 6, money: -5000 }
        }
      },
      {
        label: 'Decirle que no hace falta: lo vuestro no necesita papeles',
        outcome: {
          text: '"Ya, ya lo sé", dice, y cambia de tema. Tienes razón, pero no era eso lo que quería oír.',
          effects: { partner: -5, morale: -2 }
        }
      }
    ]
  },
  {
    id: 'amor-vacaciones-familia',
    category: 'amorosa',
    title: 'Las vacaciones de la familia',
    text: 'La casa en la playa lleva meses reservada: dos semanas en familia, sin fútbol. Siete días antes, el club anuncia una gira de pretemporada por el extranjero y te quiere en todas las fotos con los patrocinadores.',
    story: { id: 'pareja', repeatable: true },
    conditions: [
      { flag: 'partner', oneOf: ['casados'] },
      { flag: 'children', min: 1 }
    ],
    options: [
      {
        label: 'Ir a la gira: es tu trabajo',
        outcome: {
          text: 'Hoteles, entrenamientos a cuarenta grados y fotos con patrocinadores. Por videollamada, {pareja} te enseña los castillos de arena que no has visto construir.',
          effects: { trust: 6, reputation: 3, partner: -10, morale: -4 }
        }
      },
      {
        label: 'Pedir al club que te libere de la gira',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'El director deportivo acepta, con la condición de que vuelvas en forma. Dos semanas de arena, siestas y helados.',
            effects: { partner: 8, morale: 8, trust: -2 }
          },
          failure: {
            text: '"Aquí no hay excepciones". Vas a la gira de mala gana y el míster lo nota en cada entrenamiento.',
            effects: { partner: -8, morale: -6, trust: -3 }
          }
        }
      },
      {
        label: 'Llevarte a la familia a la gira, pagando tú',
        outcome: {
          text: '{pareja} recorre ciudades que no conoce mientras tú entrenas, pero por las noches cenáis todos juntos. No son unas vacaciones, aunque se le parecen.',
          effects: { partner: 5, morale: 3, trust: 2, money: -14000 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Vida personal y familia.
  // -------------------------------------------------------------------------
  {
    id: 'vida-abuelo',
    category: 'personal',
    once: true,
    // Con más edad, lo normal es que el abuelo ya no esté (v0.19).
    maxAge: 26,
    title: 'El abuelo',
    text: 'Tu abuelo, el que te llevaba a todos los partidos de pequeño con un bocadillo en cada bolsillo, está ingresado. Tu madre dice que está estable, pero que no deja de preguntar por ti. El domingo hay partido.',
    options: [
      {
        label: 'Coger el primer vuelo y pasar dos días con él',
        outcome: {
          text: 'Le llevas la camiseta del último partido y se la pone encima del pijama. Te pierdes el domingo, pero esas dos tardes no las cambias por nada.',
          effects: { morale: 8, trust: -15, randomAttribute: 2 }
        }
      },
      {
        label: 'Jugar el domingo y dedicarle un gol',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Marcas y repites el gesto que él hacía en la grada. Las enfermeras le enseñan el vídeo y, según tu madre, ya se lo ha puesto a toda la planta.',
            effects: { goals: 1, morale: 10, reputation: 2 }
          },
          failure: {
            text: 'No llega el gol. Esa noche lo llamas y es él quien te consuela: "Ya marcarás el siguiente, como siempre".',
            effects: { morale: -4 }
          }
        }
      },
      {
        label: 'Pagarle el mejor especialista y una habitación privada',
        outcome: {
          text: 'El mejor cardiólogo de la ciudad lleva su caso y tu abuelo se queja de que la habitación es demasiado grande. Tu madre te da las gracias y te pregunta cuándo vas a ir.',
          effects: { money: -15000, morale: 4 }
        }
      }
    ]
  },
  {
    id: 'vida-amigo-infancia',
    category: 'personal',
    once: true,
    minAge: 21,
    title: 'Podría haber sido yo',
    text: 'Tu amigo de la infancia, el que era mejor que tú hasta que se rompió la rodilla con dieciséis años, viene a verte jugar. Después, con unas cervezas, se le escapa: "Cada domingo te veo en la tele y pienso que podría haber sido yo".',
    options: [
      {
        label: 'Decirle la verdad: tampoco sabes por qué tú sí y él no',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Os quedáis callados un rato y luego os reís como cuando teníais diez años. Al despedirse te abraza: "Marca uno por mí".',
            effects: { morale: 8 }
          },
          failure: {
            text: 'Te sale una frase de manual que suena a lástima. Paga su cerveza, se va y deja de contestarte los mensajes.',
            effects: { morale: -6 }
          }
        }
      },
      {
        label: 'Ofrecerle trabajo contigo: que lleve tu agenda y tus redes',
        outcome: {
          text: 'Se entrega como nadie, aunque la primera semana sube una foto del vestuario que no debía. Al míster no le hace gracia; tu amigo, en cambio, vuelve a sonreír.',
          effects: { money: -18000, morale: 6, trust: -3 }
        }
      },
      {
        label: 'Moverte para que entrene a los niños de la cantera de tu club',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'El coordinador le da un equipo de benjamines a prueba. A los dos meses los críos le adoran y él te manda una foto después de cada victoria.',
            effects: { morale: 6, reputation: 3 }
          },
          failure: {
            text: 'El coordinador le da largas y tu amigo se siente un favor que nadie quería hacer. "No hacía falta", te dice, y se nota que le ha dolido.',
            effects: { morale: -5 }
          }
        }
      }
    ]
  },
  {
    id: 'vida-campo-barrio',
    category: 'personal',
    once: true,
    minAge: 23,
    title: 'Tu nombre en el campo',
    text: 'El ayuntamiento de tu ciudad natal quiere poner tu nombre al campo donde diste tus primeras patadas. Solo hay un problema: está en ruinas, y el alcalde insinúa que la reforma sería el mejor homenaje.',
    options: [
      {
        label: 'Pagar la reforma de tu bolsillo ({dinero:60000})',
        outcome: {
          text: 'Césped nuevo, focos y vestuarios con agua caliente. El día de la inauguración hay más críos que nunca y tu nombre, en letras enormes, sobre la puerta.',
          effects: { money: -60000, reputation: 5, morale: 8 }
        }
      },
      {
        label: 'Organizar un partido benéfico con tus compañeros',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Convences a medio vestuario y el campo se llena hasta las vallas. La recaudación paga la reforma y la foto de todos con los críos del barrio sale en todas partes.',
            effects: { reputation: 6, morale: 6, teammates: { todos: 4 } }
          },
          failure: {
            text: 'Solo se apuntan tres compañeros y llueve a mares. Recaudáis lo justo para pintar las porterías.',
            effects: { reputation: -2, morale: -4 }
          }
        }
      },
      {
        label: 'Rechazar el homenaje: que lleve el nombre de tu primer entrenador',
        outcome: {
          text: 'Tu primer entrenador, con ochenta años, llora al descubrir la placa en un campo que sigue igual de roto. En el barrio se habla bien de ti; en el ayuntamiento, no tanto.',
          effects: { morale: 5, reputation: 2 }
        }
      }
    ]
  }
]
