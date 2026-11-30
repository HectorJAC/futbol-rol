import type { GameEvent } from '../events'

/** v0.19 · En el campo (17). */
export const PITCH_EVENTS: readonly GameEvent[] = [
  {
    id: 'campo-tanda',
    category: 'campo',
    title: 'La tanda de penaltis',
    text: 'Eliminatoria de copa, empate tras la prórroga. El míster reúne al equipo en el círculo central y pide cinco nombres para la tanda. Nadie levanta la mano.',
    options: [
      {
        label: 'Pedir el quinto, el que lo decide todo',
        check: {
          attribute: 'penalties',
          difficulty: 13,
          success: {
            text: 'Carrerilla corta, portero a un lado y balón al otro. Pasáis de ronda y tus compañeros te sepultan bajo una montaña de abrazos.',
            effects: {
              reputation: 8,
              morale: 10,
              fans: 8,
              trust: 4,
              attributes: { composure: 1, penalties: 1 }
            }
          },
          failure: {
            text: 'El portero se estira y la saca con una mano. Eliminados. Te quedas sentado en el césped mientras el rival lo celebra a tu lado.',
            effects: { morale: -10, reputation: -5, fans: -5 }
          }
        }
      },
      {
        label: 'Tirar el primero, para abrir camino',
        check: {
          attribute: 'penalties',
          difficulty: 10,
          success: {
            text: 'Fuerte y arriba, sin dudar. Tu gol quita los nervios al resto y el equipo pasa sin sufrir.',
            effects: { morale: 6, trust: 5, attributes: { leadership: 1, penalties: 1 } }
          },
          failure: {
            text: 'La mandas al larguero. Tus compañeros te rescatan y el equipo pasa, pero esa noche apenas pegas ojo.',
            effects: { morale: -5, trust: -2 }
          }
        }
      },
      {
        label: 'Reconocer que hoy no estás para tirar',
        outcome: {
          text: 'El míster asiente y apunta otro nombre. El equipo pasa, pero en la foto de la celebración sales en segunda fila.',
          effects: { trust: 2, morale: -4, reputation: -3 }
        }
      }
    ]
  },
  {
    id: 'campo-falta-lejana',
    category: 'campo',
    // La tira el lanzador de faltas.
    setPieceTaker: 'freeKicks',
    title: 'Treinta metros',
    text: 'Último minuto y el marcador no se mueve. Falta a favor, pero a treinta metros: lejísimos. Desde la banda, el segundo entrenador grita que la toquéis en corto para la jugada ensayada.',
    options: [
      {
        label: 'Ignorar la pizarra y buscar la escuadra',
        check: {
          attribute: 'freeKicks',
          difficulty: 14,
          success: {
            text: 'El balón sobrevuela la barrera, cae de golpe y besa la escuadra. El portero ni se mueve. Un gol de los que se repiten durante años.',
            effects: { goals: 1, reputation: 10, morale: 8, fans: 8 }
          },
          failure: {
            text: 'Se estrella en la barrera y el contragolpe casi os cuesta el partido. El segundo entrenador no te dirige la palabra en el vestuario.',
            effects: { trust: -6, morale: -4 }
          }
        }
      },
      {
        label: 'Hacer la jugada ensayada',
        check: {
          attribute: 'freeKicks',
          difficulty: 10,
          success: {
            text: 'Toque en corto, pared y centro tenso al segundo palo. El central la empuja de cabeza. Gol de pizarra, y el cuerpo técnico lo celebra como si fuera suyo.',
            effects: { trust: 7, morale: 4 }
          },
          failure: {
            text: 'La jugada sale torcida y tu centro acaba en las manos del portero. Nadie te culpa, pero tampoco se acuerda nadie de ti.',
            effects: { trust: 2, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'campo-var',
    category: 'campo',
    title: 'El VAR te lo quita',
    text: 'Marcas el gol de la victoria y te vuelves loco celebrándolo. Tres minutos después, el VAR lo anula por una falta previa que nadie en el estadio ha visto.',
    options: [
      {
        label: 'Rodear al árbitro con tus compañeros hasta que vaya al monitor',
        check: {
          attribute: 'leadership',
          difficulty: 13,
          success: {
            text: 'Lo pides sin gritar, con argumentos, y el árbitro acaba yendo a la pantalla. Vuelve señalando el centro del campo: el gol sube al marcador.',
            effects: { goals: 1, reputation: 5, morale: 8, fans: 5 }
          },
          failure: {
            text: 'Se te va la mano con los aspavientos y te ganas una amarilla. El gol sigue anulado y el míster te cambia diez minutos después.',
            effects: { trust: -6, morale: -6 }
          }
        }
      },
      {
        label: 'Tragarte la rabia y seguir jugando',
        outcome: {
          text: 'Te muerdes la lengua y vuelves a tu sitio. No llega otro gol, pero el míster destaca tu cabeza fría en la rueda de prensa.',
          effects: { trust: 6, morale: -4 }
        }
      },
      {
        label: 'Cargar contra el VAR en la entrevista de después',
        outcome: {
          text: '"Nos han robado." Tu frase arrasa en las redes y la afición te adora, pero la federación te abre expediente y el míster te pide que no vuelva a pasar.',
          effects: { reputation: 4, fans: 8, trust: -5 }
        }
      }
    ]
  },
  {
    id: 'campo-portero',
    category: 'campo',
    title: 'Los guantes',
    text: 'Expulsan a vuestro portero en el minuto 70 y ya no quedan cambios. Ganáis por la mínima. El míster mira a su alrededor y se detiene en ti: "¿Te atreves?"',
    options: [
      {
        label: 'Ponerte los guantes',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Te tiras a un disparo raso que iba dentro y blocas dos centros con el corazón en la boca. Aguantáis el resultado y el vestuario te lleva a hombros hasta la ducha.',
            effects: { trust: 8, morale: 8, fans: 8, reputation: 4 }
          },
          failure: {
            text: 'Un disparo flojito se te escurre entre las piernas. Empate. La toma se repite en todos los programas de humor de la semana.',
            effects: { morale: -6, reputation: -4, trust: 2 }
          }
        }
      },
      {
        label: 'Proponer que se ponga el central y quedarte arriba para sentenciar',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Con el central bajo palos, os encerráis atrás. En la única contra que tenéis te plantas solo y la cruzas. Partido sentenciado.',
            effects: { goals: 1, trust: 4, morale: 6 }
          },
          failure: {
            text: 'Te quedas arriba, solo y sin balón. Os empatan en el descuento y en el vestuario alguien murmura que te escondiste.',
            effects: { trust: -5, morale: -5, teammates: { todos: -3 } }
          }
        }
      }
    ]
  },
  {
    id: 'campo-banda',
    category: 'campo',
    // "Por fin te toca ser titular": no si ya juegas siempre.
    notRegularStarter: true,
    title: 'Pegado a la cal',
    text: 'Por fin eres titular, pero no donde esperabas: con dos extremos lesionados, el míster te pone pegado a la banda derecha. "Arriba y abajo los noventa minutos."',
    options: [
      {
        label: 'Cumplir como un extremo más',
        check: {
          attribute: 'stamina',
          difficulty: 11,
          success: {
            text: 'Desdobles, ayudas atrás y un centro medido que acaba en gol. El míster te pone de ejemplo en la charla del lunes: "Así se gana uno el puesto".',
            effects: { trust: 8, morale: 4 }
          },
          failure: {
            text: 'En el 60 ya no puedes con tu alma. Te pasan dos veces por tu banda y te cambian antes de que llegue la tercera.',
            effects: { trust: -3, morale: -5 }
          }
        }
      },
      {
        label: 'Irte hacia dentro a la mínima para buscar portería',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Arrancas desde la banda, recortas hacia el centro y la clavas con la izquierda. El míster aplaude con media sonrisa... y te recuerda dónde tenías que estar.',
            effects: { goals: 1, morale: 6, reputation: 4, trust: -2 }
          },
          failure: {
            text: 'Cada vez que te metes por dentro dejas un pasillo a tu espalda. Por ahí llega el gol rival, y el míster no te lo perdona.',
            effects: { trust: -8, morale: -3 }
          }
        }
      },
      {
        label: 'Pedirle al míster que te ponga de nueve',
        outcome: {
          text: 'Te escucha y, a regañadientes, te deja arriba. Juegas cómodo, pero notas que te ha apuntado en la lista de los que no se adaptan.',
          effects: { morale: 4, trust: -6 }
        }
      }
    ]
  },
  {
    id: 'campo-juego-limpio',
    category: 'campo',
    title: 'Balón fuera',
    text: 'Contragolpe vuestro, tres contra uno. Pero a tu espalda, un rival se retuerce en el suelo tras un choque fortuito. El árbitro no para y el balón te llega en la frontal.',
    options: [
      {
        label: 'Echarla fuera para que lo atiendan',
        outcome: {
          text: 'Mandas el balón a la grada. El rival se levanta y te da la mano, el estadio aplaude y los periódicos destacan el gesto. El míster, en cambio, resopla: era vuestra mejor ocasión.',
          effects: { reputation: 6, fans: 5, trust: -3, attributes: { leadership: 1 } }
        }
      },
      {
        label: 'Seguir la jugada: el árbitro no ha pitado',
        check: {
          attribute: 'finishing',
          difficulty: 11,
          success: {
            text: 'Definición limpia al primer toque. Gol válido, pero la grada rival te dedica una pitada monumental y en las redes te llueven críticas.',
            effects: { goals: 1, trust: 4, morale: 2, reputation: -4, attributes: { composure: 1 } }
          },
          failure: {
            text: 'Dudas entre parar y seguir, y el disparo sale mordido. Ni gol ni gesto: te quedas con lo peor de los dos mundos.',
            effects: { morale: -4, reputation: -3, attributes: { composure: -1 } }
          }
        }
      }
    ]
  },
  {
    id: 'campo-piscina',
    category: 'campo',
    title: 'La mano en el hombro',
    text: 'Entras en el área a la carrera y el central te pone la mano en el hombro. Es poco, casi nada. Pero si te dejas caer, puede que el árbitro pite penalti.',
    options: [
      {
        label: 'Dejarte caer',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Caes con oficio y el árbitro señala el punto. El penalti entra y os lleváis los tres puntos, aunque la jugada se discute toda la semana en las tertulias.',
            effects: { trust: 4, morale: 4, reputation: -2 }
          },
          failure: {
            text: 'El árbitro no se lo traga: amarilla por simular y pitos cada vez que tocas el balón. Tu caída circula por las redes con música de natación sincronizada.',
            effects: { reputation: -6, morale: -4, trust: -3 }
          }
        }
      },
      {
        label: 'Aguantar de pie y buscar el disparo',
        check: {
          attribute: 'strength',
          difficulty: 12,
          success: {
            text: 'Te sacudes el brazo del central, mantienes el equilibrio y la cruzas al palo largo. Un gol de delantero de los de antes.',
            effects: { goals: 1, reputation: 5, morale: 6, trust: 3 }
          },
          failure: {
            text: 'El agarrón te desequilibra lo justo y el disparo se va a las nubes. Nadie te reprocha nada, pero la ocasión se ha esfumado.',
            effects: { morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'campo-volea',
    category: 'campo',
    title: 'La volea imposible',
    text: 'Un despeje cae del cielo en la frontal, justo a tu altura. Podrías engancharla de volea, de las que salen en todos los resúmenes... o bajarla y regalársela a {amigo}, solo en el segundo palo.',
    options: [
      {
        label: 'Enganchar la volea',
        check: {
          attribute: 'finishing',
          difficulty: 14,
          success: {
            text: 'Le pegas con el empeine, sin dejarla caer, y el balón entra por la escuadra como un misil. Gol de la temporada, y lo sabes antes de que toque la red.',
            effects: { goals: 1, reputation: 10, morale: 10 }
          },
          failure: {
            text: 'La volea acaba en la tercera grada, con {amigo} llevándose las manos a la cabeza y el banquillo entero suspirando a la vez.',
            effects: { trust: -5, morale: -3, teammates: { amigo: -5 } }
          }
        }
      },
      {
        label: 'Bajarla y servírsela a {amigo}',
        outcome: {
          text: 'Control, pase atrás y {amigo} solo tiene que empujarla. Viene corriendo a abrazarte: "Este te lo debo".',
          effects: { trust: 5, morale: 3, teammates: { amigo: 8 }, assists: 1 }
        }
      }
    ]
  },
  {
    id: 'campo-derbi',
    context: { lastRivalry: true },
    category: 'campo',
    title: 'Delante de su grada',
    text: 'Derbi en el campo del eterno rival. En el 85 marcas el gol de la victoria justo delante de su fondo, el que lleva toda la tarde insultándote. Tienes un segundo para decidir cómo celebrarlo.',
    options: [
      {
        label: 'Mandarles callar con el dedo en los labios',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Te plantas frente a ellos, dedo en los labios, y te das la vuelta sin más. La foto abre las portadas y tu afición la convierte en pancarta.',
            effects: { goals: 1, fans: 10, reputation: 5, morale: 6 }
          },
          failure: {
            text: 'Se te calienta la boca, te encaras con la grada y empiezan a llover mecheros. El árbitro te enseña la segunda amarilla y el club tiene que dar explicaciones.',
            effects: { goals: 1, fans: 4, trust: -8, reputation: -4 }
          }
        }
      },
      {
        label: 'Correr a abrazarte con los tuyos en el banquillo',
        outcome: {
          text: 'Te lanzas sobre el banquillo y desapareces entre suplentes y utilleros. Sin polémicas: solo un gol que vale un derbi.',
          effects: { goals: 1, trust: 5, morale: 6, teammates: { todos: 3 } }
        }
      },
      {
        label: 'Besarte el escudo de rodillas, mirando a tu afición',
        outcome: {
          text: 'Te arrodillas, besas el escudo y señalas la esquina donde se apiñan los tuyos. Esa imagen te gana un sitio en el corazón de la grada.',
          effects: { goals: 1, fans: 8, reputation: 3 }
        }
      }
    ]
  },
  {
    id: 'campo-diluvio',
    category: 'campo',
    title: 'Bajo el diluvio',
    text: 'Llueve como no se recuerda. El balón se frena en los charcos, nadie se tiene en pie y el árbitro ha decidido que se juega hasta el final. Hoy gana el que antes se adapte.',
    options: [
      {
        label: 'Probar desde lejos: con el campo así, el portero puede fallar',
        check: {
          attribute: 'finishing',
          difficulty: 11,
          success: {
            text: 'Le pegas con todo desde fuera del área. El balón bota en un charco justo delante del portero, se le escurre y entra. Feo, pero vale lo mismo.',
            effects: { goals: 1, morale: 6, trust: 3 }
          },
          failure: {
            text: 'Tres disparos lejanos, tres balones que mueren en el barro. El míster te pide a gritos que dejes de regalar la posesión.',
            effects: { trust: -4, morale: -3 }
          }
        }
      },
      {
        label: 'Jugártela por arriba: balones largos y a pelear de cabeza',
        check: {
          attribute: 'heading',
          difficulty: 12,
          success: {
            text: 'Pides balones largos y ganas cada duelo aéreo. En un córner te elevas sobre todos y la cabeceas a la red.',
            effects: { goals: 1, trust: 5, reputation: 3 }
          },
          failure: {
            text: 'El central es un muro y el balón empapado pesa como una piedra. Acabas con dolor de cuello y sin un solo remate entre los tres palos.',
            effects: { morale: -4, trust: -2 }
          }
        }
      },
      {
        label: 'Fajarte en el barro y hacer jugar al equipo',
        outcome: {
          text: 'No pisas el área, pero no pierdes ni un duelo. Acabas negro de barro de pies a cabeza y el míster te pone de ejemplo en el vestuario.',
          effects: { trust: 6, morale: 2, fans: 3 }
        }
      }
    ]
  },
  {
    id: 'campo-portero-bocazas',
    category: 'campo',
    minSeason: 2,
    title: 'El portero bocazas',
    text: 'El portero rival se ha pasado la semana diciendo en la prensa que eres "un delantero de anuncio" y que contigo no va a encajar. En el partido, cada vez que atrapa un balón tuyo, te guiña un ojo.',
    options: [
      {
        label: 'Esperar tu ocasión y picársela',
        check: {
          attribute: 'composure',
          difficulty: 13,
          success: {
            text: 'Te plantas delante de él, amagas el disparo y se la picas por encima mientras se tira. Le guiñas un ojo de camino a la celebración.',
            effects: { goals: 1, reputation: 8, morale: 8, fans: 5 }
          },
          failure: {
            text: 'La vaselina se queda corta y el portero la atrapa sin saltar siquiera. Se ríe en tu cara y el vídeo circula antes del pitido final.',
            effects: { reputation: -5, morale: -6 }
          }
        }
      },
      {
        label: 'Pegarle fuerte y sin adornos cuando llegue la ocasión',
        check: {
          attribute: 'finishing',
          difficulty: 11,
          success: {
            text: 'Ni caños ni vaselinas: un zapatazo al primer palo que no ve llegar. Le das la espalda sin decirle nada.',
            effects: { goals: 1, morale: 5, trust: 3 }
          },
          failure: {
            text: 'Le pegas con toda la rabia acumulada y el balón se va a la grada. Él te aplaude con toda la ironía del mundo.',
            effects: { morale: -4, reputation: -2 }
          }
        }
      },
      {
        label: 'No entrar al trapo y jugar para el equipo',
        outcome: {
          text: 'Ni le miras. Te dedicas a fijar centrales y a repartir pases de gol, y el bocazas acaba encajando dos. Que hable otro.',
          effects: { trust: 6, morale: 2 }
        }
      }
    ]
  },
  {
    id: 'campo-brecha',
    category: 'campo',
    title: 'La ceja abierta',
    text: 'Un choque de cabezas en un balón dividido te abre una brecha en la ceja. El médico te da tres puntos en la banda y te pone un vendaje que te tapa medio ojo. "Tú decides si sigues."',
    options: [
      {
        label: 'Seguir y pelear todos los balones aéreos',
        check: {
          attribute: 'heading',
          difficulty: 12,
          success: {
            text: 'Con el vendaje empapado de sangre, ganas un balón en el área y lo cabeceas a la red. La foto de tu celebración ya es historia del club.',
            effects: { goals: 1, fans: 8, reputation: 6, morale: 6 }
          },
          failure: {
            text: 'En el siguiente salto se te abre la herida y la sangre te ciega. Te retiran a la fuerza y acabas con doce puntos en vez de tres.',
            effects: { morale: -5, trust: -3 }
          }
        }
      },
      {
        label: 'Seguir, pero jugando al pie y lejos de los choques',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Bajas a recibir, combinas al primer toque y das el pase del segundo gol. Nadie diría que juegas con medio ojo.',
            effects: { trust: 5, morale: 4 }
          },
          failure: {
            text: 'Con medio ojo tapado calculas mal las distancias y pierdes balones fáciles. El míster te cambia en el 70.',
            effects: { trust: -3, morale: -3 }
          }
        }
      },
      {
        label: 'Pedir el cambio',
        outcome: {
          text: 'Te vas al vestuario entre aplausos. El médico lo agradece; parte de la grada habría preferido verte seguir.',
          effects: { trust: 2, morale: -2, fans: -3 }
        }
      }
    ]
  },
  {
    id: 'campo-sin-piedad',
    category: 'campo',
    title: 'Los códigos',
    text: 'Copa contra un modesto de categoría regional. Al descanso ganáis 5-0 y su capitán se te acerca en el túnel: "Venga, un poco de respeto, que aquí mañana se madruga para ir a currar."',
    options: [
      {
        label: 'Seguir apretando: los goles no se regalan',
        check: {
          attribute: 'finishing',
          difficulty: 10,
          success: {
            text: 'Sales igual de hambriento y marcas dos más. Al final, su capitán ni te da la mano, pero tus números te lo agradecen.',
            effects: { goals: 2, trust: 3, reputation: -3 }
          },
          failure: {
            text: 'Lo intentas con tantas ganas que lo fallas todo, y encima la grada visitante te pita por abusón.',
            effects: { morale: -3, reputation: -4 }
          }
        }
      },
      {
        label: 'Lucirte: taconazos, rabonas y caños para la galería',
        check: {
          attribute: 'dribbling',
          difficulty: 12,
          success: {
            text: 'Una rabona acaba en la escuadra y medio mundo comparte el vídeo. Tu nombre es tendencia; en el vestuario rival, una palabrota.',
            effects: { goals: 1, reputation: 6, morale: 5, trust: -4 }
          },
          failure: {
            text: 'Un caño fallado, un taconazo al pie del rival y una entrada a destiempo de un chaval cabreado. Te vas cojeando, con el míster mirándote de reojo.',
            effects: { trust: -5, morale: -4, injury: { matches: 1, zone: 'tobillo' } }
          }
        }
      },
      {
        label: 'Levantar el pie y respetar al rival',
        outcome: {
          text: 'Juegas al toque, sin hacer sangre. Al acabar te piden la camiseta y en su pueblo hablarán de ti durante años. El míster habría querido algún gol más.',
          effects: { reputation: 4, morale: 3, trust: -2 }
        }
      }
    ]
  },
  {
    id: 'campo-penalti-companero',
    category: 'campo',
    // "Eres el lanzador": solo si lo eres.
    setPieceTaker: 'penalties',
    title: 'Mi penalti',
    text: 'Penalti a favor con el partido encarrilado. El lanzador eres tú, pero {rivalPuesto}, que lleva dos meses sin marcar, ya tiene el balón entre las manos: "Déjamelo, lo necesito".',
    options: [
      {
        label: 'Quitarle el balón: el lanzador eres tú',
        check: {
          attribute: 'penalties',
          difficulty: 10,
          success: {
            text: 'Le quitas el balón sin discutir y lo clavas abajo, a la izquierda. Gol, y {rivalPuesto} aplaude por compromiso antes de volver a su sitio sin mirarte.',
            effects: { goals: 1, morale: 4, teammates: { rival: -6 } }
          },
          failure: {
            text: 'Se lo quitas, lo tiras... y el portero te lo para, con {rivalPuesto} mirándote desde la frontal sin decir nada. No hace falta.',
            effects: { morale: -6, trust: -3, teammates: { rival: -8 } }
          }
        }
      },
      {
        label: 'Dejárselo y darle ánimos',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Le das una palmada y le dices hacia dónde suele tirarse el portero. Lo marca, se te abraza y por primera vez parece que jugáis en el mismo equipo.',
            effects: { trust: 4, morale: 2, teammates: { rival: 10, todos: 2 } }
          },
          failure: {
            text: 'Lo tira fatal y el portero lo detiene. En el vestuario, el míster te pregunta desde cuándo se negocian los penaltis.',
            effects: { trust: -5, morale: -2, teammates: { rival: 4 } }
          }
        }
      }
    ]
  },
  {
    id: 'campo-espontaneo',
    requiresAny: [{ minReputation: 75 }, { minSeasonsAtClub: 2 }],
    category: 'campo',
    // Hace falta algo de fama para que un niño salte al campo por ti.
    minSeason: 2,
    title: 'El espontáneo',
    text: 'Un niño salta la valla, esquiva a dos guardias de seguridad y cruza medio campo corriendo hacia ti con tu camiseta puesta. El partido se para y el estadio entero mira.',
    options: [
      {
        label: 'Pedir que no lo toquen y acompañarlo tú hasta la banda',
        outcome: {
          text: 'Le chocas la mano y lo llevas de vuelta tú mismo. El árbitro te saca una amarilla por perder tiempo, pero el vídeo da la vuelta al país y el club invita al niño al siguiente partido.',
          effects: { reputation: 6, fans: 8, morale: 3, trust: -2 }
        }
      },
      {
        label: 'Hacerte un selfi con él',
        outcome: {
          text: 'El selfi más famoso de la jornada. Las redes se derriten; el míster, no: el parón os corta el ritmo y acabáis empatando.',
          effects: { reputation: 8, fans: 5, trust: -5 }
        }
      },
      {
        label: 'Dejar que se encargue seguridad y no perder la concentración',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'En la siguiente jugada marcas y, en la celebración, señalas la grada donde ya está sentado el niño. Te has salvado por los pelos.',
            effects: { goals: 1, trust: 4, morale: 3 }
          },
          failure: {
            text: 'La imagen del niño placado por seguridad mientras tú miras hacia otro lado es portada al día siguiente. Y encima no la tocas en todo el partido.',
            effects: { reputation: -6, fans: -5, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'campo-calmar',
    category: 'campo',
    // El árbitro habla con el capitán.
    captain: true,
    title: 'Habla con los tuyos',
    text: 'Dos expulsiones dudosas y el partido se os ha ido de las manos. El árbitro te llama aparte: "Capitán, o calmas a los tuyos o esto acaba peor. Tú verás."',
    options: [
      {
        label: 'Reunir al equipo y bajar las pulsaciones',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Juntas a los tuyos en un corro, levantas la voz lo justo y el equipo vuelve a jugar al fútbol. Con nueve, aguantáis el empate.',
            effects: { trust: 7, morale: 4, teammates: { todos: 5 } }
          },
          failure: {
            text: 'Nadie te escucha. Un compañero te aparta de un empujón y acaba siendo el tercer expulsado. Derrota y bronca en el vestuario.',
            effects: { trust: -5, morale: -6, teammates: { todos: -3 } }
          }
        }
      },
      {
        label: 'Ponerte del lado de tus compañeros y plantarle cara al árbitro',
        outcome: {
          text: 'Te encaras con él delante de todos. Amarilla para ti, pero el vestuario siente que su capitán da la cara por ellos y la grada ruge.',
          effects: { fans: 6, trust: -4, teammates: { todos: 6 } }
        }
      },
      {
        label: 'Pedirle al árbitro que mida igual al rival',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Se lo dices sin levantar la voz y el árbitro asiente. A partir de ahí, las faltas del rival también se pitan y el partido se calma solo.',
            effects: { trust: 4, morale: 3, reputation: 3 }
          },
          failure: {
            text: 'El árbitro se lo toma como una amenaza y te enseña la amarilla: "Una más y te vas a la ducha".',
            effects: { trust: -3, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'campo-mano',
    category: 'campo',
    title: 'La mano que nadie vio',
    text: 'Copa en un campo pequeño, sin VAR. En un barullo en el área, el balón te rebota en la mano y entra. El árbitro da el gol. Los rivales se vuelven locos y su capitán te mira: "Tú sabes que ha sido mano".',
    options: [
      {
        label: 'Reconocérselo al árbitro',
        outcome: {
          text: 'Te acercas al árbitro y se lo cuentas. Gol anulado. El rival te aplaude y la prensa habla de premio al juego limpio... pero en tu vestuario más de uno no te habla en una semana.',
          effects: { reputation: 8, trust: -4, teammates: { todos: -4 } }
        }
      },
      {
        label: 'Callarte y volver a tu campo',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Pones cara de póquer y vuelves trotando al centro del campo. El gol sube al marcador y ninguna cámara lo enfoca bien.',
            effects: { goals: 1, morale: 3, trust: 2 }
          },
          failure: {
            text: 'Esa misma noche, un aficionado sube a las redes el vídeo grabado desde la grada. Se ve clarísimo. El gol cuenta, pero tu nombre queda manchado.',
            effects: { goals: 1, reputation: -8, morale: -3 }
          }
        }
      }
    ]
  }
]
