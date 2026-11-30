import type { GameEvent } from '../events'

/** v0.19 · Entrenamiento y táctica (4), dinero, patrocinios y agentes (6) y prensa, fama y redes (7). */
export const CAREER_EVENTS: readonly GameEvent[] = [
  // -------------------------------------------------------------------------
  // Entrenamiento y táctica
  // -------------------------------------------------------------------------
  {
    id: 'entr-dos-delanteros',
    context: { winlessStreak: 3 },
    category: 'entreno',
    title: 'Con pareja arriba',
    text: 'El míster cambia el sistema: dos puntas. A tu lado juega un nueve enorme que lo gana todo por arriba, y quiere que vivas de sus prolongaciones.',
    options: [
      {
        label: 'Atacar cada balón que él peine',
        check: {
          attribute: 'offTheBall',
          difficulty: 11,
          success: {
            text: 'Él la baja de cabeza y tú ya estás en carrera. En un mes sois la pareja de moda de la liga.',
            effects: { trust: 6, attributes: { offTheBall: 1 }, goals: 1 }
          },
          failure: {
            text: 'Llegas siempre un paso tarde a la segunda jugada. El míster empieza a probar a otro a su lado.',
            effects: { trust: -4, morale: -3 }
          }
        }
      },
      {
        label: 'Pelearle el juego aéreo: el nueve de referencia eres tú',
        check: {
          attribute: 'heading',
          difficulty: 12,
          success: {
            text: 'Le ganas el sitio salto a salto. El míster invierte los papeles y ahora es él quien vive de tus prolongaciones.',
            effects: { trust: 5, morale: 3, attributes: { heading: 1 } }
          },
          failure: {
            text: 'Pierdes todos los balones divididos y él te mira sin entender nada. El míster, tampoco.',
            effects: { trust: -6, morale: -2 }
          }
        }
      },
      {
        label: 'Caer a la banda y dejarle el área para él',
        outcome: {
          text: 'Juegas abierto, arrastras laterales y repartes asistencias. Marcas menos, pero el míster te pone de ejemplo.',
          effects: { trust: 6, morale: -4, assists: 1 }
        }
      }
    ]
  },
  {
    id: 'entr-pierna-mala',
    category: 'entreno',
    once: true,
    title: 'La pierna mala',
    text: 'El analista lo ha visto y los rivales también: siempre te perfilas hacia tu pierna buena. Los centrales ya te cierran ese lado antes de que recibas.',
    options: [
      {
        label: 'Pasar un mes entrenando solo con la mala',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Las primeras semanas das pena. La cuarta, la cuelgas en la escuadra con la mala y el analista se levanta de la silla.',
            effects: { trust: 4, attributes: { finishing: 1 } }
          },
          failure: {
            text: 'Un mes de remates a la grada y pases al rival. Llegas al domingo sin confianza en ninguna de las dos.',
            effects: { morale: -5, trust: -2 }
          }
        }
      },
      {
        label: 'Afinar el recorte para volver siempre a la buena',
        check: {
          attribute: 'dribbling',
          difficulty: 11,
          success: {
            text: 'Amagas hacia la mala, el central se lo traga y vuelves a la buena. Si te cierran un lado, te inventas otro.',
            effects: { morale: 3, attributes: { dribbling: 1 } }
          },
          failure: {
            text: 'El recorte es tan previsible que el central te espera sentado. El analista pone el vídeo delante de todos.',
            effects: { trust: -4, morale: -2 }
          }
        }
      },
      {
        label: '"Los mejores también tienen una sola pierna"',
        outcome: {
          text: 'Al míster no le hace gracia la comparación. Tú sigues con lo tuyo, y los centrales, con lo suyo.',
          effects: { trust: -5, morale: 3 }
        }
      }
    ]
  },
  {
    id: 'entr-nutricionista',
    requiresAny: [
      { maxAttributes: { physique: 15 } },
      { maxAttributes: { stamina: 20 } },
      { maxAttributes: { pace: 20 } }
    ],
    category: 'entreno',
    title: 'El lunes, a la báscula',
    text: 'Llega una nutricionista nueva y cuelga en el vestuario una tabla con el peso y la grasa de cada jugador. Tu nombre sale en rojo.',
    options: [
      {
        label: 'Seguir su plan al pie de la letra',
        outcome: {
          text: 'Adiós a los postres y a las cenas de tu madre. Pierdes dos kilos, ganas aire en cada sprint y vas de mal humor todo el mes.',
          effects: { trust: 3, morale: -5, attributes: { stamina: 1 } }
        }
      },
      {
        label: 'Negociar un día libre a la semana',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Te concede el domingo si cumples el resto. Bajas de peso sin volverte loco y arrancas más ligero.',
            effects: { morale: 2, attributes: { pace: 1 } }
          },
          failure: {
            text: 'Le parece que no te lo tomas en serio y se lo cuenta al míster con todo lujo de detalles.',
            effects: { trust: -4, morale: -2 }
          }
        }
      },
      {
        label: 'Comer como siempre: los goles no pesan',
        outcome: {
          text: 'Sigues en rojo y el míster pasa por delante de la tabla cada mañana. Eso sí, tú comes feliz.',
          effects: { trust: -10, morale: 4, attributes: { composure: 3 } }
        }
      }
    ]
  },
  {
    id: 'entr-psicologo',
    category: 'entreno',
    title: 'Cita con el psicólogo',
    text: 'El club ficha a un psicólogo deportivo y el míster quiere que los delanteros pasen por su consulta. En el vestuario ya lo llaman "el brujo".',
    options: [
      {
        label: 'Ir y contarlo sin complejos en el vestuario',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Explicas que te ayuda a olvidar el fallo anterior. A la semana, media plantilla ha pedido cita.',
            effects: { trust: 4, attributes: { leadership: 1 } }
          },
          failure: {
            text: 'Las bromas no paran. Te cuelgan un péndulo en la taquilla y el apodo del brujo te lo quedas tú.',
            effects: { morale: -5 }
          }
        }
      },
      {
        label: 'Ir a escondidas, sin decírselo a nadie',
        outcome: {
          text: 'Visualizas cada remate antes de dormir. Delante del portero ya no te tiembla el pulso, aunque guardar el secreto cansa.',
          effects: { morale: -2, attributes: { composure: 1 } }
        }
      },
      {
        label: 'Decirle al míster que tu cabeza está perfectamente',
        outcome: {
          text: 'No insiste, pero toma nota. Y la próxima vez que falles solo delante del portero, te acordarás de esta conversación.',
          effects: { trust: -4, morale: 2 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Dinero, patrocinios y agentes
  // -------------------------------------------------------------------------
  {
    id: 'din-moneda-digital',
    category: 'dinero',
    once: true,
    showEffects: true,
    lockUnaffordable: true,
    title: 'La moneda del futuro',
    text: 'Un chaval con gafas de sol bajo techo te enseña su moneda digital en el móvil: "En seis meses vale diez veces más". Quiere tu dinero o, mejor aún, tu cara.',
    options: [
      {
        label: 'Meter {dinero:30000} y vender en cuanto suba',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'La moneda se dispara una semana y vendes sin pestañear. Al mes siguiente no vale nada, pero tú ya no estás dentro.',
            effects: { money: 45000, morale: 3 }
          },
          failure: {
            text: 'Esperas un poco más, por si acaso. Una mañana la web ya no existe, y tus {dinero:30000} tampoco.',
            effects: { money: -30000, morale: -6 }
          }
        }
      },
      {
        label: 'Poner tu cara en la campaña por {dinero:60000}',
        outcome: {
          text: 'Cobras por adelantado. Tres meses después la moneda se hunde y miles de seguidores que la compraron por ti piden explicaciones.',
          effects: { money: 60000, reputation: -7, fans: -6 }
        }
      },
      {
        label: 'Decir que no y avisar al vestuario',
        outcome: {
          text: 'Dos compañeros estaban a punto de entrar. Cuando la moneda se esfuma, te invitan a cenar.',
          effects: { morale: 3, teammates: { todos: 4 } }
        }
      }
    ]
  },
  {
    id: 'din-reloj',
    category: 'dinero',
    once: true,
    minSeason: 3,
    showEffects: true,
    lockUnaffordable: true,
    title: 'El club de los relojes',
    text: 'Los veteranos del vestuario llevan todos el mismo reloj de edición limitada. El joyero que se los vendió te ofrece el último que queda: {dinero:120000}.',
    options: [
      {
        label: 'Comprarlo y entrar en el club',
        outcome: {
          text: 'Te lo abrochas en el vestuario y los veteranos te hacen sitio en su mesa. La primera foto con él, tras una derrota, no gusta nada en la grada.',
          effects: { money: -120000, morale: 5, fans: -4, teammates: { veterano: 10, capitan: 5 } }
        }
      },
      {
        label: 'Regatear con el joyero',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le recuerdas lo que gana si lo luce un delantero de moda. Te lo deja en {dinero:80000} y encima te invita al café.',
            effects: { money: -80000, morale: 5, teammates: { veterano: 8 } }
          },
          failure: {
            text: 'No baja ni un euro y, por no quedar mal, acabas pagando el precio completo.',
            effects: { money: -120000, morale: 2, teammates: { veterano: 6 } }
          }
        }
      },
      {
        label: 'Tomarles el pelo por gastarse eso en saber la hora',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Lo dices con tanta gracia que acaban riéndose ellos. "El chaval tiene razón", admite el veterano.',
            effects: { morale: 3, teammates: { todos: 4 } }
          },
          failure: {
            text: 'No les hace ni pizca de gracia. Desde ese día, en su mesa no hay sitio para ti.',
            effects: { morale: -3, teammates: { veterano: -8, capitan: -4 } }
          }
        }
      }
    ]
  },
  {
    id: 'din-prestamo-amigo',
    category: 'dinero',
    once: true,
    showEffects: true,
    lockUnaffordable: true,
    title: 'Un favor de los de antes',
    text: 'Tu mejor amigo del colegio quiere abrir un taller mecánico y el banco le ha cerrado la puerta. Te pide {dinero:30000}: "Te lo devuelvo en un año, palabra".',
    options: [
      {
        label: 'Prestárselo sin papeles: es tu amigo',
        outcome: {
          text: 'Te abraza en mitad de la calle. Lo que todavía no sabes es cuándo volverás a ver ese dinero.',
          effects: { money: -30000, morale: 5, flags: { friendLoan: 'palabra' } }
        }
      },
      {
        label: 'Prestárselo, pero con un contrato firmado',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Se lo planteas con tanto tacto que hasta te da las gracias por cuidar de los dos. Firmáis en la mesa de su cocina.',
            effects: { money: -30000, morale: 3, flags: { friendLoan: 'contrato' } }
          },
          failure: {
            text: '"¿Un contrato? ¿A mí?" Se ofende, rechaza el dinero y lleváis semanas sin hablaros.',
            effects: { morale: -6 }
          }
        }
      },
      {
        label: 'Pagarle el primer año de alquiler, sin devolución',
        outcome: {
          text: 'No es lo que pedía, pero el taller abre con una placa con tu nombre junto a la puerta. Es un regalo, y los dos lo sabéis.',
          effects: { money: -18000, morale: 4, reputation: 2, attributes: { composure: 1 } }
        }
      },
      {
        label: 'Decirle que no: el dinero y la amistad no se mezclan',
        outcome: {
          text: 'Te dice que lo entiende. Pero en la boda de su hermana, por primera vez, no os sentáis juntos.',
          effects: { morale: -5 }
        }
      }
    ]
  },
  {
    id: 'din-subasta-benefica',
    category: 'dinero',
    minSeason: 2,
    showEffects: true,
    lockUnaffordable: true,
    title: 'Subasta benéfica',
    text: 'Gala para el comedor social de la ciudad. Último lote: la camiseta de la final que el club ganó hace treinta años. Solo quedáis tú y un empresario que quiere colgarla en su restaurante.',
    options: [
      {
        label: 'Pujar hasta llevártela: {dinero:40000}',
        outcome: {
          text: 'Martillazo y aplausos. Al día siguiente la cedes al museo del club, y la grada se entera.',
          effects: { money: -40000, reputation: 5, fans: 8, morale: 3 }
        }
      },
      {
        label: 'Inflar la puja para que él pague más y retirarte a tiempo',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le haces sudar cada mil euros y te bajas justo a tiempo. Paga el doble de lo previsto y el comedor tiene para todo el año.',
            effects: { reputation: 4, morale: 4 }
          },
          failure: {
            text: 'El empresario se planta antes que tú. Te quedas con la camiseta y con una factura de {dinero:70000}.',
            effects: { money: -70000, reputation: 3, fans: 4, morale: -4 }
          }
        }
      },
      {
        label: 'Donar las botas de tu último gol para otro lote',
        outcome: {
          text: 'Las botas se venden por bastante menos que la camiseta, pero el gesto sale en las noticias locales.',
          effects: { reputation: 2, fans: 3 }
        }
      }
    ]
  },
  {
    id: 'din-prima-goles',
    category: 'dinero',
    title: 'Cobrar por goles',
    text: 'Tu agente vuelve de hablar con el presidente: el club te bajaría el fijo a cambio de una prima por cada gol. "Si marcas, te forras. Si no..."',
    options: [
      {
        label: 'Aceptar: apostar por tus goles',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Cada gol es una nómina extra. A final de temporada cobras más que nunca y el presidente se arrepiente de la idea.',
            effects: { money: 45000, morale: 4 }
          },
          failure: {
            text: 'La pelota no quiere entrar. Cada partido sin marcar es dinero que pierdes, y se nota en cada remate.',
            effects: { money: -20000, morale: -5 }
          }
        }
      },
      {
        label: 'Pedir que cuenten también las asistencias',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'El presidente acepta, convencido de que no darás ni una. Acabas la temporada repartiendo goles y cobrando por ellos.',
            effects: { money: 30000, trust: 4 }
          },
          failure: {
            text: 'Te obsesionas con el último pase y dejas de tirar a puerta. Ni goles, ni asistencias, ni prima.',
            effects: { money: -10000, trust: -3 }
          }
        }
      },
      {
        label: 'Quedarte con el fijo de siempre',
        outcome: {
          text: 'Tu agente se encoge de hombros: "Tú sabrás". Cobras lo de siempre y duermes tranquilo.',
          effects: { morale: 2 }
        }
      }
    ]
  },
  {
    id: 'din-casa-apuestas',
    category: 'dinero',
    title: 'La casa de apuestas',
    text: 'Una casa de apuestas en línea te ofrece {dinero:90000} por ser su imagen esta temporada. Tu agente ya ha calculado su comisión; tu madre no quiere ni oír hablar del tema.',
    options: [
      {
        label: 'Firmar: el dinero es dinero',
        outcome: {
          text: 'Tu cara sale en cada descanso de la tele. Una asociación de padres pide al club que te llame la atención.',
          effects: { money: 90000, reputation: -5, fans: -6 }
        }
      },
      {
        label: 'Firmar y donar la mitad a la lucha contra la ludopatía',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo explicas en rueda de prensa sin titubear. Hasta tus críticos reconocen el gesto.',
            effects: { money: 45000, reputation: 3 }
          },
          failure: {
            text: 'Te lías al explicarlo y acabas pareciendo un hipócrita con buena publicidad.',
            effects: { money: 45000, reputation: -5, fans: -4 }
          }
        }
      },
      {
        label: 'Rechazarlo y explicar por qué',
        outcome: {
          text: 'Tu madre te manda un audio de cinco minutos. Tu agente, uno de cinco segundos.',
          effects: { reputation: 3, fans: 4, morale: 2 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Prensa, fama y redes
  // -------------------------------------------------------------------------
  {
    id: 'pren-documental',
    category: 'prensa',
    once: true,
    title: 'Las cámaras entran',
    text: 'Una plataforma de series ha comprado la temporada del club y te quiere de protagonista. Cámaras en el vestuario, en el coche y, si te dejas, en tu casa.',
    options: [
      {
        label: 'Abrirles todas las puertas, también la de casa',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Te ven reír, sufrir y llorar tras una derrota. La serie arrasa y por la calle te paran hasta las abuelas.',
            effects: { reputation: 9, fans: 6, morale: 3, randomAttribute: 1, partner: -5 }
          },
          failure: {
            text: 'El tercer episodio te enseña en el descanso gritando a un compañero. El montaje no perdona, y el vestuario tampoco.',
            effects: { reputation: -5, trust: -5, teammates: { todos: -4 }, partner: -10 }
          }
        }
      },
      {
        label: 'Solo fútbol: tu vida privada no sale',
        outcome: {
          text: 'Apareces lo justo: goles, entrenamientos y alguna frase seria. Nadie habla de ti, pero nadie te critica.',
          effects: { reputation: 3, trust: 2 }
        }
      },
      {
        label: 'Negarte a participar',
        outcome: {
          text: 'En el club no gusta: has dejado a la productora sin protagonista. El míster, en cambio, te guiña un ojo.',
          effects: { trust: 4, reputation: -3, fans: -2 }
        }
      }
    ]
  },
  {
    id: 'pren-podcast',
    category: 'prensa',
    title: 'Micrófono abierto',
    text: 'Dos exfutbolistas tienen el pódcast más escuchado del país. Te invitan con una condición: nada de respuestas de manual. "Aquí se viene a contar cosas".',
    options: [
      {
        label: 'Seguirles el juego y contar anécdotas del vestuario',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Cuentas lo justo y con gracia. El episodio bate récords y en el vestuario hasta se ríen de sí mismos.',
            effects: { reputation: 6, fans: 4, morale: 3 }
          },
          failure: {
            text: 'Entre risa y risa se te escapa el mote que le tenéis al míster. Al día siguiente lo sabe todo el país, y él también.',
            effects: { reputation: 2, trust: -8 }
          }
        }
      },
      {
        label: 'Hablar en serio de lo que te costó llegar',
        outcome: {
          text: 'Sin chistes ni poses: los descartes, los madrugones, las dudas. Esa noche te escriben cientos de chavales, y tú tardas días en quitártelo de la cabeza.',
          effects: { reputation: 4, fans: 5, morale: -2 }
        }
      },
      {
        label: 'Pedir las preguntas por escrito antes de ir',
        outcome: {
          text: 'Los presentadores leen tu petición en antena y se parten de risa. Vas igual, pero ya eres "el del cuestionario".',
          effects: { reputation: -3, trust: 2 }
        }
      }
    ]
  },
  {
    id: 'pren-portada-revista',
    requires: { minSquadRelation: 75 },
    category: 'prensa',
    minSeason: 2,
    // "El capitán todavía no lo ha visto": no si el capitán eres tú.
    captain: false,
    title: 'El nuevo rey',
    text: 'Una revista de moda quiere sacarte en portada con un titular que no deja lugar a dudas: "El nuevo rey del vestuario". El capitán todavía no lo ha visto.',
    options: [
      {
        label: 'Posar y disfrutarlo: te lo has ganado',
        outcome: {
          text: 'La portada está en todos los quioscos y en la taquilla del capitán, recortada y con un bigote pintado.',
          effects: { reputation: 7, morale: 4, teammates: { capitan: -10, todos: -3 } }
        }
      },
      {
        label: 'Posar, pero exigir que cambien el titular',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Consigues que el titular hable del equipo y no de ti. El capitán la cuelga en el vestuario, esta vez sin bigote.',
            effects: { reputation: 4, trust: 3, teammates: { capitan: 6 } }
          },
          failure: {
            text: 'El editor asiente, te da las gracias y publica el titular original. Ahora, encima, parece que mientes.',
            effects: { reputation: 3, morale: -4, teammates: { capitan: -8 } }
          }
        }
      },
      {
        label: 'Rechazar la portada',
        outcome: {
          text: 'La revista saca a un tenista en tu lugar. Semanas después, el capitán se entera por el editor y te invita a cenar.',
          effects: { reputation: -2, teammates: { capitan: 6 } }
        }
      }
    ]
  },
  {
    id: 'pren-mensaje-antiguo',
    category: 'prensa',
    once: true,
    minSeason: 2,
    title: 'Lo que escribiste a los catorce',
    text: 'Alguien ha desenterrado un mensaje que publicaste con catorce años sobre tu entrenador actual, cuando dirigía a otro equipo: "Ese no sabe ni atarse las botas". Ya es tendencia.',
    options: [
      {
        label: 'Pedirle perdón en persona antes de que hable la prensa',
        outcome: {
          text: 'Llamas a su despacho y te disculpas. Lo acepta, pero la foto saliendo de allí acaba en las portadas: "A los pies del míster".',
          effects: { trust: 5, reputation: -3 }
        }
      },
      {
        label: 'Reírte de ti mismo en redes',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Con su permiso, subes una foto atándole las botas al míster en el entrenamiento. La afición se rinde y él se ríe.',
            effects: { reputation: 5, fans: 6, trust: 2 }
          },
          failure: {
            text: 'El chiste llega antes que la disculpa, y al míster le sienta como una patada.',
            effects: { reputation: -3, trust: -7 }
          }
        }
      },
      {
        label: '"Tenía catorce años... y tenía razón"',
        outcome: {
          text: 'La frase te convierte en el ídolo de los que no tragan al míster. Él, en cambio, la apunta en su libreta.',
          effects: { reputation: 5, fans: 3, trust: -9 }
        }
      }
    ]
  },
  {
    id: 'pren-mano',
    category: 'prensa',
    title: 'La mano que nadie vio',
    text: 'Las cámaras lo confirman: tu gol del domingo fue con la mano. El árbitro no lo vio y los tres puntos ya están en la tabla. Mañana tienes rueda de prensa.',
    options: [
      {
        label: 'Reconocerlo: "Sí, fue con la mano"',
        outcome: {
          text: 'Medio mundo aplaude tu honestidad. En tu ciudad, no tanto: esos tres puntos valían mucho.',
          effects: { reputation: 6, fans: -6, trust: -2 }
        }
      },
      {
        label: '"Yo noté el balón en la cabeza"',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Lo dices tan serio que algunos hasta te creen. Tu afición te adora; las demás, bastante menos.',
            effects: { fans: 5, reputation: -2 }
          },
          failure: {
            text: 'Te tiembla la voz y se te escapa media sonrisa. El vídeo de la rueda de prensa da más vergüenza que el de la mano.',
            effects: { reputation: -7, morale: -4 }
          }
        }
      },
      {
        label: 'Esquivar la pregunta y llamar en privado al capitán rival',
        outcome: {
          text: 'En la sala no sacan nada de ti. Días después, el capitán rival lo cuenta en una entrevista: "Me llamó para pedir perdón. Eso dice mucho".',
          effects: { reputation: 3, morale: 2 }
        }
      }
    ]
  },
  {
    id: 'pren-acoso-redes',
    category: 'prensa',
    title: 'El que escribe cada noche',
    text: 'Una cuenta anónima te insulta por mensaje privado después de cada partido. Esta noche ha metido a tu familia por medio.',
    options: [
      {
        label: 'Publicar los mensajes y señalarlo',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Lo haces sin perder las formas. Llueven los apoyos, el club lo denuncia y la cuenta desaparece.',
            effects: { reputation: 5, fans: 5, morale: 4 }
          },
          failure: {
            text: 'Detrás de la cuenta hay un chaval de dieciséis años. La conversación pasa de él a ti, y no para bien.',
            effects: { reputation: -4, morale: -5 }
          }
        }
      },
      {
        label: 'Denunciarlo en silencio con los abogados del club',
        outcome: {
          text: 'Tarda semanas, pero la cuenta acaba cerrada. Nadie se entera y tú tampoco lo vas contando.',
          effects: { morale: 3, trust: 2 }
        }
      },
      {
        label: 'Dejar tus redes en manos de una agencia',
        outcome: {
          text: 'Ya no lees nada y duermes de un tirón. Lo que publicas suena a anuncio, y tus seguidores lo notan.',
          effects: { morale: 5, fans: -4, reputation: -2 }
        }
      }
    ]
  },
  {
    id: 'pren-programa-humor',
    category: 'prensa',
    title: 'Invitado en el plató',
    text: 'El programa de humor más visto de la tele te invita esta semana. El guion incluye un sketch en el que imitas al míster delante de dos millones de personas.',
    options: [
      {
        label: 'Imitarlo con todo el cariño del mundo',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Clavas sus gestos, su chándal y su forma de mascar chicle. Al día siguiente, el míster te recibe imitándote a ti.',
            effects: { reputation: 7, fans: 5, trust: 2 }
          },
          failure: {
            text: 'Te pasas de frenada con lo del chicle. El lunes, el míster te da los buenos días con una voz que hiela la sangre.',
            effects: { reputation: 3, trust: -7 }
          }
        }
      },
      {
        label: 'Cambiar el sketch: imitarte a ti mismo fallando goles',
        outcome: {
          text: 'Te ríes de tus peores fallos y el público se ríe contigo. Eso sí, cada vez que fallas uno, la grada te lo recuerda.',
          effects: { reputation: 4, fans: 3, morale: -3 }
        }
      },
      {
        label: 'Decir que no: eres futbolista, no humorista',
        outcome: {
          text: 'El programa llama a otro jugador. El míster se entera de lo que querían hacer y te lo agradece con un gesto.',
          effects: { trust: 3, reputation: -2 }
        }
      }
    ]
  }
]
