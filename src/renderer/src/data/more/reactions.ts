import type { GameEvent } from '../events'

/** v0.19 · Reacción al último partido (15). */
export const REACTION_EVENTS: readonly GameEvent[] = [
  {
    id: 'reac-tumbar-gigante',
    category: 'reaccion',
    // Victoria ante uno de los 3 grandes de tu liga, desde un club que no es grande.
    context: { lastResult: ['victoria'], lastVsBig: true },
    tiers: ['medio', 'modesto'],
    title: 'Tumbar a un gigante',
    text: 'Ganasteis {marcador} a {rival}, uno de los grandes. La ciudad lo celebra como un título y, en el túnel, su estrella te mira de arriba abajo antes de meterse en el vestuario.',
    options: [
      {
        label: 'Ir a la fuente con la afición a celebrarlo',
        outcome: {
          text: 'Acabas subido a la fuente con una bufanda al cuello y la foto da la vuelta a la ciudad. Al míster no le hace gracia verte en todas partes la víspera del entrenamiento.',
          effects: { fans: 8, morale: 5, trust: -4 }
        }
      },
      {
        label: '"No le tenemos miedo a nadie", ante las cámaras',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Lo dices con una sonrisa y sin faltar a nadie. La frase acaba en una pancarta de la grada ese mismo fin de semana.',
            effects: { reputation: 6, fans: 4 }
          },
          failure: {
            text: 'Suena a chulería. La afición de {rival} guarda el vídeo para el partido de vuelta.',
            effects: { reputation: -4, morale: -2 }
          }
        }
      },
      {
        label: 'Pedirle la camiseta a su estrella',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Te la da y, de paso, un consejo: "No tengas prisa delante del portero. Tienes más tiempo del que crees". Te lo apuntas.',
            effects: { attributes: { composure: 1 }, morale: 4 }
          },
          failure: {
            text: 'Pasa de largo sin mirarte. Alguien lo graba y medio país se ríe de tu mano tendida.',
            effects: { reputation: -3, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-leccion-grande',
    category: 'reaccion',
    // Derrota liguera ante un grande en la que jugaste; solo para los jóvenes.
    context: {
      lastResult: ['derrota'],
      lastVsBig: true,
      lastCompetition: ['liga'],
      lastSquad: ['titular', 'suplente']
    },
    maxAge: 23,
    title: 'Bienvenido a la élite',
    text: '{rival} os ganó {marcador} y su central te tuvo en el bolsillo toda la noche. Al final te dio una palmadita en la cara: "Bienvenido a la élite, chaval".',
    options: [
      {
        label: 'Contestarle en la prensa: "En la vuelta hablamos"',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo dices sin perder la sonrisa. La grada se queda con la frase y él, con tu nombre.',
            effects: { reputation: 5, fans: 4, morale: 3 }
          },
          failure: {
            text: 'Te calientas y acabas diciendo más de la cuenta. Los titulares hablan de un niño picado.',
            effects: { reputation: -4, trust: -3 }
          }
        }
      },
      {
        label: 'Pasarte la semana estudiando el vídeo de cómo te anuló',
        outcome: {
          text: 'Cada duelo perdido, cada anticipación. Al tercer visionado empiezas a ver por dónde se le gana la espalda.',
          effects: { attributes: { offTheBall: 1 }, trust: 4, morale: -2 }
        }
      },
      {
        label: 'Admitirlo ante los micrófonos: "Hoy me han dado una lección"',
        outcome: {
          text: 'La humildad gusta en el club y al míster. Parte de la grada, en cambio, esperaba algo más de rabia.',
          effects: { trust: 6, reputation: 2, fans: -5 }
        }
      }
    ]
  },
  {
    id: 'reac-adios-copa',
    category: 'reaccion',
    // Eliminados de la copa (también en los penaltis).
    context: { lastCompetition: ['copa'], lastResult: ['derrota'] },
    title: 'Adiós a la Copa',
    text: 'Eliminados. {rival} os deja fuera de la Copa ({marcador}) y el sueño de la final se acaba antes de tiempo. Aun así, la grada no deja de cantar.',
    options: [
      {
        label: 'Ir a aplaudir a la grada con los ojos vidriosos',
        outcome: {
          text: 'Te quedas el último sobre el césped, aplaudiendo. La foto abre la portada del día siguiente.',
          effects: {
            fans: 7,
            reputation: 3,
            morale: -3,
            attributes: { leadership: 1, composure: 1 }
          }
        }
      },
      {
        label: 'Hablar en el vestuario: "Nos queda la liga, y la vamos a pelear"',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Nadie esperaba que hablaras tú, y por eso te escuchan. El vestuario sale de allí con otra cara.',
            effects: { teammates: { todos: 8 }, trust: 4 }
          },
          failure: {
            text: 'Las palabras te salen a trompicones y alguien suelta un "ahora no". Silencio incómodo.',
            effects: { teammates: { todos: -4 }, morale: -4 }
          }
        }
      },
      {
        label: 'Irte directo a casa sin hablar con nadie',
        outcome: {
          text: 'Apagas el móvil y no te levantas del sofá en todo el día. Duele, pero el lunes llegas con la cabeza despejada.',
          effects: { morale: 4, fans: -3 }
        }
      }
    ]
  },
  {
    id: 'reac-gol-internacional',
    category: 'reaccion',
    // Gol tuyo en la competición internacional.
    context: { lastCompetition: ['continental'], minPlayerGoals: 1 },
    maxAge: 24,
    title: 'Tu nombre cruza fronteras',
    text: 'Marcaste ante {rival} en la competición internacional ({marcador}). Medio continente ha visto tu gol y el teléfono de tu agente no para de sonar.',
    options: [
      {
        label: 'Pedirle a tu agente que escuche todas las ofertas',
        outcome: {
          text: 'En una semana hay tres clubes extranjeros preguntando por ti. En tu club, en cambio, empiezan a mirarte como a alguien de paso.',
          effects: { reputation: 7, trust: -5, fans: -4 }
        }
      },
      {
        label: 'Atender a todos los medios extranjeros que te piden entrevista',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Respondes con calma y sin una frase de más. Fuera de tu país empiezan a saber quién eres.',
            effects: { reputation: 8, morale: 3 }
          },
          failure: {
            text: 'Una traducción desafortunada convierte un elogio a tu club en una queja. Toca dar explicaciones en los despachos.',
            effects: { reputation: -3, trust: -4 }
          }
        }
      },
      {
        label: '"Mi cabeza está aquí": cortar los rumores de raíz',
        outcome: {
          text: 'La grada te lo agradece con una pancarta en el siguiente partido. Tu agente, bastante menos: dice que estás dejando dinero encima de la mesa.',
          effects: { fans: 7, trust: 5, reputation: -2 }
        }
      }
    ]
  },
  {
    id: 'reac-delantero-generoso',
    category: 'reaccion',
    // Dos asistencias o más en el último partido.
    context: { minPlayerAssists: 2 },
    title: 'Delantero generoso',
    text: 'Repartiste asistencias ante {rival} ({marcador}) como si fueras un diez. Al día siguiente, el míster te enseña la pizarra con tu nombre un poco más atrás: quiere probarte de mediapunta.',
    options: [
      {
        label: 'Aceptar el cambio de posición',
        outcome: {
          text: 'Pierdes metros de área, pero tocas mucho más balón. El míster valora que pienses en el equipo antes que en tus goles.',
          effects: { attributes: { shortPassing: 1 }, trust: 7, morale: -4 }
        }
      },
      {
        label: '"Soy un nueve, míster. Mi sitio está arriba"',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Lo dices con respeto y con argumentos. El míster se lo piensa y te deja donde estabas.',
            effects: { morale: 5, trust: 2 }
          },
          failure: {
            text: 'Suena a capricho. El míster borra la pizarra sin decir nada y ese fin de semana empiezas en el banquillo.',
            effects: { trust: -7, morale: -3 }
          }
        }
      },
      {
        label: 'Proponer una mezcla: arriba, pero bajando a recibir',
        check: {
          attribute: 'shortPassing',
          difficulty: 12,
          success: {
            text: 'Te pasas la semana bajando a recibir y girándote. En el siguiente partido ya no sabes si eres nueve o diez, pero funciona.',
            effects: { attributes: { offTheBall: 1 }, trust: 4, morale: 3 }
          },
          failure: {
            text: 'Ni una cosa ni la otra. Te pierdes entre líneas y el míster acaba decidiendo por ti.',
            effects: { trust: -3, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-partido-olvidar',
    category: 'reaccion',
    // Nota de 5,5 o menos en el último partido.
    context: { maxLastRating: 5.5 },
    title: 'Un partido para olvidar',
    text: 'Ante {rival} no te salió nada. Los periódicos te despedazan en las notas y en las redes circula un vídeo con todos tus fallos y música de circo.',
    options: [
      {
        label: 'Ver el partido entero con el analista, fallo a fallo',
        outcome: {
          text: 'Duele verlo, pero sacas tres cosas en claro. A la semana siguiente ya no repites ninguna.',
          effects: { attributes: { finishing: 1 }, trust: 4, morale: -4 }
        }
      },
      {
        label: 'Tomártelo con humor y compartir tú mismo el vídeo',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: '"Por lo menos la música es buena", escribes. Hasta los rivales se ríen contigo y no de ti.',
            effects: { reputation: 6, morale: 4 }
          },
          failure: {
            text: 'Nadie está para bromas después de un partido así. "Encima se ríe", te contestan miles.',
            effects: { reputation: -5, fans: -4 }
          }
        }
      },
      {
        label: 'Apagar el móvil y pasar el día con tu familia',
        outcome: {
          text: 'Comida en casa de tus padres y nadie habla de fútbol. Vuelves al entrenamiento como nuevo, sin haber leído una sola crítica.',
          effects: { morale: 6, reputation: -2, attributes: { finishing: -1 } }
        }
      }
    ]
  },
  {
    id: 'reac-mejor-sin-sitio',
    category: 'reaccion',
    // Nota de 8 o más sin ser titular habitual.
    context: { minLastRating: 8 },
    notRegularStarter: true,
    title: 'El mejor, pero sin sitio',
    text: 'Los periódicos te ponen por las nubes tras el partido ante {rival}: el mejor del partido. Y aun así, sabes que el domingo te puede volver a tocar banquillo.',
    options: [
      {
        label: 'Llamar a la puerta del míster y pedir la titularidad',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Le hablas claro, sin exigir y sin suplicar. "Te lo has ganado", te dice. El domingo sales de inicio.',
            effects: { trust: 8, morale: 6 }
          },
          failure: {
            text: 'El míster te corta a mitad de frase: "Las alineaciones las hago yo". Sales del despacho más pequeño de lo que entraste.',
            effects: { trust: -6, morale: -4 }
          }
        }
      },
      {
        label: 'No decir nada y dejar que hable el fútbol',
        outcome: {
          text: 'Sigues entrenando como siempre. El míster lo nota, aunque el domingo vuelves a empezar en el banquillo.',
          effects: { trust: 5, morale: -3 }
        }
      },
      {
        label: 'Dejar que tu agente lo deje caer a la prensa',
        outcome: {
          text: 'Al día siguiente, todas las tertulias debaten si mereces ser titular. La afición está contigo; el míster sabe perfectamente de dónde ha salido.',
          effects: { reputation: 5, fans: 5, trust: -7 }
        }
      }
    ]
  },
  {
    id: 'reac-noventa-chandal',
    category: 'reaccion',
    // Derrota en la que te quedaste en el banquillo sin salir.
    context: { lastSquad: ['banca'], lastResult: ['derrota'] },
    title: 'Noventa minutos de chándal',
    text: 'Perdisteis {marcador} ante {rival} y tú no saliste ni un minuto. Calentaste tres veces en la banda para nada.',
    options: [
      {
        label: 'Preguntarle al míster, a solas, por qué no saliste',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Te explica su plan sin rodeos y te dice qué necesita de ti. Por fin sabes a qué atenerte.',
            effects: { trust: 6, morale: 3 }
          },
          failure: {
            text: 'La pregunta te sale con más rabia de la que querías. "Si tienes un problema, dilo claro", te responde. Mal asunto.',
            effects: { trust: -6, morale: -3 }
          }
        }
      },
      {
        label: 'Quedarte a entrenar con los suplentes en el estadio vacío',
        outcome: {
          text: 'Series y remates con la mitad de los focos apagados. El preparador físico lo apunta en su libreta.',
          effects: { attributes: { stamina: 1 }, trust: 4, morale: -2 }
        }
      },
      {
        label: 'Colgar una indirecta en redes: una foto tuya en el banquillo',
        outcome: {
          text: 'Parte de la afición te da la razón y pide que juegues. En el vestuario, a nadie le gusta ver los trapos sucios en internet.',
          effects: { fans: 4, reputation: 2, trust: -6, teammates: { todos: -4 } }
        }
      }
    ]
  },
  {
    id: 'reac-fuera-lista',
    category: 'reaccion',
    // No convocado (no por lesión), sin ser titular habitual.
    context: { lastSquad: ['fuera'] },
    notRegularStarter: true,
    title: 'Fuera de la lista',
    text: 'Ni siquiera entraste en la convocatoria para jugar contra {rival}. Viste el partido ({marcador}) desde la grada, con la capucha puesta para que nadie te reconociera.',
    options: [
      {
        label: 'Entrenar solo en la ciudad deportiva el día del partido',
        check: {
          attribute: 'stamina',
          difficulty: 10,
          success: {
            text: 'Mientras los demás juegan, tú haces doble sesión. El lunes el míster ya sabe lo que has hecho.',
            effects: { attributes: { stamina: 1 }, trust: 6 }
          },
          failure: {
            text: 'Te pasas de carga y acabas con el isquio tocado. Y encima, nadie se enteró de que fuiste.',
            effects: { morale: -5 }
          }
        }
      },
      {
        label: 'Pedirle a tu agente que busque un cambio de aires',
        outcome: {
          text: 'Tu agente se pone a ello esa misma tarde. Tener un plan te sienta bien, pero el club se entera antes de lo que querías.',
          effects: { morale: 5, trust: -7 }
        }
      },
      {
        label: 'Bajar a animar con la grada más ruidosa',
        check: {
          attribute: 'leadership',
          difficulty: 10,
          success: {
            text: 'Cantas los noventa minutos con la grada. Tu foto con la bufanda sale en todas partes y la afición te adopta.',
            effects: { fans: 8, reputation: 3 }
          },
          failure: {
            text: 'Alguien lo interpreta como un gesto contra el míster: "El descartado se va con la grada". La foto no ayuda.',
            effects: { fans: 3, trust: -6 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-gol-revulsivo',
    category: 'reaccion',
    // Saliste desde el banquillo y marcaste, sin ser titular habitual.
    context: { lastSquad: ['suplente'], minPlayerGoals: 1 },
    notRegularStarter: true,
    title: 'Gol desde el banquillo',
    text: 'Saliste desde el banquillo ante {rival} y marcaste. En la zona mixta todos los micrófonos te hacen la misma pregunta: ¿mereces ser titular?',
    options: [
      {
        label: '"Yo juego donde el míster diga"',
        outcome: {
          text: 'Respuesta de manual. Nadie saca un titular, pero en el cuerpo técnico toman nota.',
          effects: { trust: 7, reputation: -2 }
        }
      },
      {
        label: '"Sí. Creo que me lo he ganado"',
        outcome: {
          text: 'La afición se suma a la campaña y tu nombre aparece en el once de todos los periódicos. El once del míster es otra historia.',
          effects: { reputation: 5, fans: 5, trust: -5 }
        }
      },
      {
        label: 'Bromear: "Igual soy mejor revulsivo que titular"',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Risas en la sala y buen rollo con todos. El míster sonríe al verlo por la tele.',
            effects: { reputation: 4, morale: 4, trust: 3 }
          },
          failure: {
            text: 'La prensa te bautiza como "el revulsivo" y el míster parece tomárselo al pie de la letra.',
            effects: { trust: -4, morale: -5 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-racha-supersticion',
    category: 'reaccion',
    // Al menos 4 victorias seguidas de tu club.
    context: { lastResult: ['victoria'], winningStreak: 4 },
    title: 'Que nadie cambie nada',
    text: 'Lleváis una racha de victorias de las que no se olvidan, la última {marcador} ante {rival}. El vestuario ha decretado una norma: nadie cambia nada. Mismo asiento en el autobús, misma música… y tú tienes cita en la peluquería.',
    options: [
      {
        label: 'Cumplir las supersticiones al pie de la letra',
        outcome: {
          text: 'Cancelas la peluquería y repites hasta los calcetines. Las fotos de tus pelos dan la vuelta a las redes y el vestuario te adora.',
          effects: { teammates: { todos: 7 }, fans: 4, morale: 2 }
        }
      },
      {
        label: 'Pedir calma: "Todavía no hemos ganado nada"',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Lo dices en el momento justo. El míster te guiña un ojo y el equipo sigue con los pies en el suelo.',
            effects: { trust: 6, teammates: { todos: 4 } }
          },
          failure: {
            text: 'Te llaman aguafiestas y alguien cambia la música del autobús solo por fastidiarte.',
            effects: { teammates: { todos: -5 }, morale: -3 }
          }
        }
      },
      {
        label: 'Ir al programa de televisión de moda a hablar de la racha',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Simpático, humilde y con un par de anécdotas del vestuario. El programa bate su récord de audiencia.',
            effects: { reputation: 7, morale: 3 }
          },
          failure: {
            text: 'Se te escapa la palabra "título" en directo. Si la racha se rompe, en el vestuario ya saben a quién culpar del gafe.',
            effects: { teammates: { todos: -6 }, reputation: 2, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-racha-autobus',
    category: 'reaccion',
    // Al menos 4 derrotas seguidas y no eres el capitán (para el capitán está "capitania-portavoz").
    context: { lastResult: ['derrota'], losingStreak: 4 },
    captain: false,
    title: 'Esperando junto al autobús',
    text: 'Otra derrota, {marcador} ante {rival}, y la racha ya es de las que asustan. A la salida del estadio, un grupo de aficionados espera a la plantilla junto al autobús. No vienen a pedir autógrafos.',
    options: [
      {
        label: 'Bajar y hablar con ellos cara a cara',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Escuchas, no te escondes y das tu palabra. Se marchan más tranquilos y alguno hasta te da la mano.',
            effects: { fans: 8, reputation: 4 }
          },
          failure: {
            text: 'Nadie quiere escuchar a un delantero que no marca. Vuelves al autobús entre insultos.',
            effects: { morale: -6, fans: -3 }
          }
        }
      },
      {
        label: 'Quedarte en el autobús con los cascos puestos',
        outcome: {
          text: 'Ves la escena a través del cristal. Nadie te reprocha nada, pero la grada se queda con quién bajó y quién no.',
          effects: { morale: -2, fans: -4 }
        }
      },
      {
        label: 'Proponer una comida solo de jugadores para hablar claro',
        outcome: {
          text: 'Sin cuerpo técnico, sin móviles y sin excusas. Salís de allí más unidos, aunque al míster no le hace gracia que lo dejéis fuera.',
          effects: { teammates: { todos: 9 }, trust: -4 }
        }
      }
    ]
  },
  {
    id: 'reac-gol-inutil',
    category: 'reaccion',
    // Marcaste, pero tu club perdió.
    context: { lastResult: ['derrota'], minPlayerGoals: 1 },
    title: 'Un gol que no sirve de nada',
    text: 'Marcaste ante {rival}, pero perdisteis {marcador}. En la zona mixta te felicitan por el gol y, acto seguido, te preguntan si la defensa os ha dejado tirados.',
    options: [
      {
        label: '"Mi gol no vale nada si perdemos. Perdemos todos"',
        outcome: {
          text: 'Los defensas lo leen al día siguiente. Más de uno te da una palmada en la espalda en el entrenamiento.',
          effects: { teammates: { todos: 7 }, trust: 3 }
        }
      },
      {
        label: '"Arriba hemos hecho nuestro trabajo"',
        outcome: {
          text: 'La frase arde en las tertulias y parte de la grada te da la razón. En el vestuario, la defensa no te dirige la palabra.',
          effects: { reputation: 4, fans: 3, teammates: { todos: -9 } }
        }
      },
      {
        label: 'Darle la vuelta: "Lo que me preocupa son las ocasiones que fallé"',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Asumir tu parte desarma a todo el mundo. La prensa alaba tu madurez y el vestuario te lo agradece.',
            effects: { reputation: 5, teammates: { todos: 4 } }
          },
          failure: {
            text: 'Suena a falsa modestia y un periodista te recuerda que sí, fallaste dos clarísimas. Ahora el titular eres tú.',
            effects: { reputation: -4, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'reac-pitada-empate',
    category: 'reaccion',
    // Empate en un club grande, habiendo jugado.
    context: { lastResult: ['empate'], lastSquad: ['titular', 'suplente'] },
    tiers: ['grande'],
    title: 'Pitada tras el empate',
    text: 'Empate ante {rival} ({marcador}). En un club como el tuyo eso es casi una derrota, y al pitido final la grada despide al equipo con una pitada sonora.',
    options: [
      {
        label: 'Ir hacia la grada a aplaudir igualmente',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Aguantas los pitos de pie y aplaudiendo. Poco a poco, los silbidos se convierten en aplausos.',
            effects: { fans: 7, reputation: 3, attributes: { composure: 1 } }
          },
          failure: {
            text: 'Te llueven los insultos y se te escapa un gesto feo hacia la grada. La imagen abre todos los informativos.',
            effects: { fans: -6, reputation: -4, attributes: { composure: -1 } }
          }
        }
      },
      {
        label: 'Meterte en el túnel sin mirar atrás',
        outcome: {
          text: 'Te ahorras el mal trago. La grada lo apunta: cuando las cosas van mal, tú desapareces.',
          effects: { fans: -5, morale: 2 }
        }
      },
      {
        label: 'Defender el punto ante la prensa: "Un empate no es un drama"',
        outcome: {
          text: 'El míster agradece que no le pongas a los pies de los caballos. La afición, que esperaba autocrítica, bastante menos.',
          effects: { trust: 6, fans: -4 }
        }
      }
    ]
  },
  {
    id: 'reac-portero-lagrimas',
    category: 'reaccion',
    // Victoria por cuatro goles o más.
    context: { lastResult: ['victoria'], minGoalDiff: 4 },
    title: 'El otro lado de la goleada',
    text: 'Ganasteis {marcador} a {rival}. Mientras tus compañeros lo celebran, su portero, un veterano en su última temporada, sigue sentado en el césped con la cara entre las manos.',
    options: [
      {
        label: 'Acercarte a consolarlo y darle tu camiseta',
        outcome: {
          text: 'Le tiendes la mano y tu camiseta. La imagen da la vuelta al país como ejemplo de deportividad.',
          effects: { reputation: 7, morale: 3 }
        }
      },
      {
        label: 'Celebrarlo con tu grada: es vuestra noche',
        outcome: {
          text: 'Bailas y cantas con tu gente hasta que apagan los focos. Algún periodista, eso sí, critica que lo hicierais delante del portero rival.',
          effects: { fans: 7, morale: 4, reputation: -2 }
        }
      },
      {
        label: 'Pedirle a la grada un aplauso para él',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Levantas los brazos hacia la grada y el estadio entero se pone en pie para aplaudirle. Se marcha llorando, pero de otra manera.',
            effects: { reputation: 8, fans: 4 }
          },
          failure: {
            text: 'Nadie te sigue. Cuatro aplausos y bastantes silbidos: no era el momento.',
            effects: { reputation: -2, fans: -4, morale: -3 }
          }
        }
      }
    ]
  }
]
