import type { GameEvent } from '../events'

/** v0.19 · Consecuencias de decisiones anteriores (8). */
export const CONSEQUENCE_EVENTS: readonly GameEvent[] = [
  {
    // Viene de 'academia-companero': "Prometerle que lo mirarás y no hacer nada".
    id: 'cons-promesa-cantera',
    category: 'consecuencia',
    requiresFlags: { brokeAcademyPromise: true },
    title: 'Los que se quedaron por el camino',
    text: 'Tu amigo de la cantera, al que prometiste mirar lo de la prueba y nunca volviste a llamar, presenta ahora un pódcast de fútbol con miles de oyentes. Prepara un episodio sobre "los que no llegaron" y quiere entrevistarte.',
    options: [
      {
        label: 'Ir y reconocer delante del micro que le fallaste',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Le pides perdón en directo, sin excusas. El episodio arrasa y, al apagar los micros, te invita a una caña como en los viejos tiempos.',
            effects: { reputation: 10, morale: 8 }
          },
          failure: {
            text: 'Te pones a la defensiva y acabas hablando de lo dura que es la vida del profesional. Los oyentes te destrozan en los comentarios.',
            effects: { reputation: -15, morale: -4 }
          }
        }
      },
      {
        label: 'Pedirle que te deje fuera del episodio',
        outcome: {
          text: 'Lo respeta, pero cuenta la historia igual, sin decir tu nombre. Todo el mundo sabe que eres tú. En el club, al menos, agradecen que no entres al trapo.',
          effects: { reputation: -4, morale: -2, trust: 2 }
        }
      },
      {
        label: 'Patrocinar su pódcast para compensarle ({dinero:20000})',
        outcome: {
          text: '"Esto no es lo que te pedí", te dice, pero acepta. Con tu dinero ficha a dos colaboradores y el pódcast despega. Algo, al menos, has arreglado.',
          effects: { money: -20000, morale: 4, reputation: 2 }
        }
      }
    ]
  },
  {
    // Viene de 'pupilo': "Que se lo gane solo, como tuviste que hacer tú". El chaval es de aquel club.
    id: 'cons-relevo-frio',
    category: 'consecuencia',
    requiresFlags: { coldToProtege: true },
    sameClub: true,
    minAge: 31,
    title: 'El chaval no olvida',
    text: 'Aquel chaval del filial al que le diste la espalda ya es titular. En una entrevista le preguntan por ti: "Me enseñó mucho... sobre todo lo que no quiero ser". Mañana os toca compartir ataque.',
    options: [
      {
        label: 'Hablar con él a solas y reconocer tu error',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Le cuentas que a ti también te dieron la espalda y que no supiste hacerlo mejor. Al día siguiente te busca en la primera jugada.',
            effects: { trust: 4, morale: 6, teammates: { todos: 5 } }
          },
          failure: {
            text: 'Te escucha con los brazos cruzados: "Ahora es fácil, ¿no?". Salís de la charla igual de fríos que entrasteis.',
            effects: { morale: -5 }
          }
        }
      },
      {
        label: 'Contestarle en el campo: que se note quién manda',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Gol y ni una mirada al chaval. El míster te mantiene en el once, pero el vestuario toma nota de tu frialdad.',
            effects: { goals: 1, trust: 6, teammates: { todos: -5 } }
          },
          failure: {
            text: 'Te obcecas, fallas lo que no se puede fallar y el chaval marca el gol de la victoria. El míster ya sabe quién es su nueve.',
            effects: { trust: -8, morale: -6 }
          }
        }
      },
      {
        label: 'Responderle en la prensa',
        outcome: {
          text: '"Yo me lo gané solo, y él también puede". El titular incendia el vestuario y divide a la grada.',
          effects: { reputation: 3, teammates: { todos: -8 }, fans: -5 }
        }
      }
    ]
  },
  {
    // Viene de 'nomina-grande': "Comprar una casa enorme y un coche de lujo". La casa está en la ciudad de aquel club.
    id: 'cons-casa-revista',
    category: 'consecuencia',
    requiresFlags: { showedOffMansion: true },
    sameClub: true,
    title: 'La casa de la revista',
    text: 'La casa enorme que compraste al llegar al club, la que salió en aquella revista, era demasiado fácil de encontrar. Mientras jugabas fuera, han entrado a robar: relojes, trofeos y la camiseta de tu debut.',
    options: [
      {
        label: 'Blindarla con seguridad privada ({dinero:40000})',
        outcome: {
          text: 'Cámaras, alarmas y un vigilante en la puerta. Vuelves a dormir tranquilo, aunque tu casa parece ahora un búnker.',
          effects: { money: -40000, morale: 4 }
        }
      },
      {
        label: 'Venderla y mudarte a un piso discreto',
        outcome: {
          text: 'La malvendes por bastante menos de lo que pagaste. Vuelves a vivir como antes y, curiosamente, entrenas mejor que nunca.',
          effects: { money: -60000, morale: 2, trust: 5 }
        }
      },
      {
        label: 'Pedir en redes que devuelvan la camiseta del debut',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Tu mensaje, sincero y sin rabia, se comparte por todo el país. A la semana, la camiseta aparece en una bolsa en la puerta del estadio.',
            effects: { reputation: 6, morale: 6, fans: 5 }
          },
          failure: {
            text: 'Te puede la rabia y acabas insultando a medio mundo. Los ladrones no aparecen; los memes, sí.',
            effects: { reputation: -5, morale: -4 }
          }
        }
      }
    ]
  },
  {
    // Viene de 'balon-parado': "Pedir que el remate sea para el central". El central es de aquel club.
    id: 'cons-central-favor',
    category: 'consecuencia',
    requiresFlags: { gaveCornerHeader: true },
    sameClub: true,
    title: 'El central devuelve el favor',
    text: 'Último minuto, empate y córner a favor. Aquel central al que le cediste el remate de la jugada ensayada se acerca y te susurra al oído: "Hoy bloqueo yo. Este es tuyo".',
    options: [
      {
        label: 'Atacar el primer palo con todo',
        check: {
          attribute: 'heading',
          difficulty: 11,
          success: {
            text: 'Él se lleva a dos defensas por delante y tú llegas solo. Cabezazo a la red, y el central es el primero en tirarse encima de ti.',
            effects: { goals: 1, morale: 8, trust: 4, teammates: { todos: 5 } }
          },
          failure: {
            text: 'El balón te pasa por encima por un palmo. El central te da una palmada en la nuca: "La próxima entra".',
            effects: { morale: -4 }
          }
        }
      },
      {
        label: 'Devolverle el regalo: "Remata tú, que saltas más"',
        outcome: {
          text: 'Arrastras a tu marcador al segundo palo y él gana el salto. Gol, y en el vestuario ya os llaman "la sociedad".',
          effects: { teammates: { todos: 8 }, trust: 3, morale: 3, assists: 1 }
        }
      },
      {
        label: 'Salir del área y pedir que la jueguen en corto',
        check: {
          attribute: 'shortPassing',
          difficulty: 12,
          success: {
            text: 'Pared con el lanzador, centro tenso al área y un defensa rival la mete en su propia portería. Nadie lo esperaba, tampoco el rival.',
            effects: { trust: 5, reputation: 2 }
          },
          failure: {
            text: 'La pared se queda corta, os pillan a la contra y casi perdéis el partido. El central te mira sin entender nada.',
            effects: { trust: -5, teammates: { todos: -3 } }
          }
        }
      }
    ]
  },
  {
    // Viene de 'hospital-infantil': "Volver cada mes, sin cámaras".
    id: 'cons-visitas-hospital',
    category: 'consecuencia',
    requiresFlags: { secretHospitalVisits: true },
    title: 'Las visitas que nadie veía',
    text: 'Desde aquella Navidad vuelves cada mes al hospital infantil, sin cámaras. Ahora una enfermera lo ha contado en redes con una foto tuya leyendo cuentos, y todos los periódicos quieren el reportaje.',
    options: [
      {
        label: 'Confirmarlo y pedir donaciones para la planta',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Hablas poco y bien: "Esto no va de mí, va de ellos". En una semana se recauda lo suficiente para reformar la planta entera.',
            effects: { reputation: 10, morale: 6 }
          },
          failure: {
            text: 'Te trabas delante de las cámaras y parece que estás vendiendo tu buena obra. Hay quien habla de postureo.',
            effects: { reputation: -3, morale: -4 }
          }
        }
      },
      {
        label: 'No dar ni una entrevista y seguir yendo igual',
        outcome: {
          text: 'Las enfermeras te lo agradecen y los niños ni se enteran del lío. La prensa, que se queda sin reportaje, te acusa de esquivo.',
          effects: { morale: 6, reputation: -5 }
        }
      },
      {
        label: 'Llevar a todo el equipo en la próxima visita',
        check: {
          attribute: 'leadership',
          difficulty: 10,
          success: {
            text: 'Veinte futbolistas disfrazados de superhéroes por los pasillos. Los niños no olvidarán esa tarde, y tus compañeros tampoco.',
            effects: { teammates: { todos: 8 }, reputation: 4, morale: 4 }
          },
          failure: {
            text: 'Solo se apuntan tres compañeros, y uno se pasa la visita mirando el móvil. Te sabe a poco.',
            effects: { morale: -3, teammates: { todos: -3 } }
          }
        }
      }
    ]
  },
  {
    // Viene de 'tardio-base-fisica': "Has llegado hasta aquí con este cuerpo: seguir igual".
    id: 'cons-cuerpo-tardio',
    category: 'consecuencia',
    requiresFlags: { skippedPrevention: true },
    title: 'El cuerpo pasa factura',
    text: 'Cuando los fisios te avisaron de que a tu cuerpo le faltaba la base de una academia, decidiste seguir igual. Hoy te levantas y la espalda no responde: lumbares bloqueadas a dos días del partido.',
    options: [
      {
        label: 'Parar y hacer por fin el programa que te saltaste',
        outcome: {
          text: 'Tres semanas de camilla y ejercicios que nadie ve. Vuelves con la espalda blindada y la lección aprendida.',
          effects: {
            morale: -4,
            attributes: { physique: 1 },
            injury: { matches: 3, zone: 'espalda', attributeLoss: false }
          }
        }
      },
      {
        label: 'Jugar a base de calmantes',
        check: {
          attribute: 'physique',
          difficulty: 13,
          success: {
            text: 'Aguantas los noventa minutos con pastillas y orgullo. Ganáis, aunque esa noche no puedes ni agacharte a atarte los cordones.',
            effects: { trust: 4, morale: 2, attributes: { physique: -1 } }
          },
          failure: {
            text: 'En el primer sprint, la espalda dice basta. Sales en camilla, y ahora la lesión va en serio.',
            effects: {
              morale: -8,
              trust: -4,
              injury: { matches: 5, zone: 'espalda' },
              attributes: { physique: -2 }
            }
          }
        }
      },
      {
        label: 'Pagar un osteópata privado ({dinero:15000})',
        outcome: {
          text: 'Tres sesiones de manos milagrosas. Te pierdes un partido, pero vuelves sin dolor... de momento.',
          effects: {
            money: -15000,
            morale: 2,
            injury: { matches: 1, zone: 'espalda', attributeLoss: false }
          }
        }
      }
    ]
  },
  {
    // Viene de 'comp-vestuario-dividido': "Ponerte del lado del entrenador". Pasa en aquel vestuario.
    id: 'cons-vacio-vestuario',
    category: 'consecuencia',
    requiresFlags: { sidedWithCoach: true },
    sameClub: true,
    captain: false,
    title: 'La cena sin ti',
    text: 'Desde que te pusiste del lado del míster cuando el vestuario se partió en dos, el grupo del capitán te hace el vacío. Esta noche cenan todos juntos, y te has enterado por una foto en redes.',
    options: [
      {
        label: 'Presentarte en el restaurante como si nada',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Te sientas, pides lo mismo que todos y aguantas las bromas. A los postres, el capitán te sirve una copa: "Vale. Pero la próxima vez, con nosotros".',
            effects: { teammates: { todos: 12 }, morale: 6 }
          },
          failure: {
            text: 'Se hace un silencio que se corta con cuchillo. Te vas antes del segundo plato.',
            effects: { teammates: { todos: -5 }, morale: -6 }
          }
        }
      },
      {
        label: 'Pedirle al míster que medie',
        outcome: {
          text: 'El míster os reúne a todos y habla de "unidad". El vestuario lo entiende como lo que es: que eres su protegido.',
          effects: { trust: 6, teammates: { todos: -8 } }
        }
      },
      {
        label: 'Invitar tú a la próxima cena ({dinero:12000})',
        outcome: {
          text: 'Reservas el mejor asador de la ciudad para toda la plantilla. Vienen todos, más por la carne que por ti. Pero es un comienzo.',
          effects: { money: -12000, teammates: { todos: 6 }, morale: 2 }
        }
      }
    ]
  },
  {
    // Viene de 'patrocinador': "Aceptar: es tu momento".
    id: 'cons-botas-campana',
    category: 'consecuencia',
    requiresFlags: { bootCampaignFace: true },
    title: 'Las botas del anuncio',
    text: 'La marca de botas que te hizo la cara de su campaña te exige estrenar su nuevo modelo en el próximo partido, que se ve en medio país. Las has probado en el entrenamiento: te destrozan los pies.',
    options: [
      {
        label: 'Jugar con ellas y apretar los dientes',
        check: {
          attribute: 'dribbling',
          difficulty: 12,
          success: {
            text: 'Te duelen los pies cada vez que tocas el balón, pero haces un partidazo. El modelo se agota en una semana y la marca te sube la prima.',
            effects: { money: 30000, reputation: 4, morale: 2 }
          },
          failure: {
            text: 'A la media hora no sientes los dedos. Resbalas en un mano a mano y tu anuncio se convierte en meme.',
            effects: { reputation: -5, morale: -5, attributes: { stamina: -1 } }
          }
        }
      },
      {
        label: 'Pintar el logo nuevo en tus botas de siempre',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Nadie nota el truco. Juegas cómodo y la marca, encantada con las fotos, ni se entera.',
            effects: { morale: 4, reputation: 2 }
          },
          failure: {
            text: 'Un aficionado hace zoom en la repetición y descubre el apaño. La marca te multa con {dinero:20000} por incumplir el contrato.',
            effects: { money: -20000, reputation: -3 }
          }
        }
      },
      {
        label: 'Romper con la marca ({dinero:40000} de penalización)',
        outcome: {
          text: 'Pagas, vuelves a tus botas de siempre y te quitas un peso de encima. El míster lo valora; tu agente, bastante menos.',
          effects: { money: -40000, trust: 5, morale: 3 }
        }
      }
    ]
  }
]
