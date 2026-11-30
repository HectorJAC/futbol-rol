import type { GameEvent } from '../events'

/** v0.19 · Vestuario y compañeros (4), capitanía (2) y lesiones (2). */
export const SQUAD_EVENTS: readonly GameEvent[] = [
  // -------------------------------------------------------------------------
  // Vestuario y compañeros
  // -------------------------------------------------------------------------
  {
    id: 'vest-coartada',
    category: 'vestuario',
    teammate: { role: 'amigo', min: 50 },
    title: 'La coartada',
    text: 'Anoche hubo una pelea en una discoteca y un periódico dice que había "un jugador del club" en medio. {amigo} te llama a primera hora: "Si el míster pregunta, cené en tu casa y me quedé a dormir".',
    options: [
      {
        label: 'Cubrirle: "Estuvo conmigo toda la noche"',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo dices sin pestañear y el míster no insiste. En el aparcamiento, {amigo} te da un abrazo de oso: "Te debo una, y de las gordas".',
            effects: { teammates: { amigo: 15 }, morale: -2, flags: { coveredForFriend: true } }
          },
          failure: {
            text: 'El míster te escucha y luego te enseña en el móvil las imágenes de la cámara de seguridad. Sales del despacho con una multa y su confianza por los suelos.',
            effects: { teammates: { amigo: 6 }, trust: -10, reputation: -3 }
          }
        }
      },
      {
        label: 'Contarle la verdad al míster',
        outcome: {
          text: 'Al míster le basta una frase. {amigo} se come la sanción y medio vestuario empieza a bajar la voz cuando entras.',
          effects: { teammates: { amigo: -18, todos: -4 }, trust: 6 }
        }
      },
      {
        label: 'Negarte a mentir, pero exigirle que confiese él',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: '"O se lo cuentas tú o se lo cuento yo". {amigo} se traga el orgullo y llama a la puerta del despacho. Le cae una multa, pero el míster valora que dé la cara.',
            effects: { teammates: { amigo: 6 }, trust: 4 }
          },
          failure: {
            text: '{amigo} se niega, te llama chivato antes de que hayas abierto la boca y deja de hablarte. El lunes, el míster se entera igualmente por otro lado.',
            effects: { teammates: { amigo: -12 }, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'vest-bronca-descanso',
    category: 'vestuario',
    teammate: { role: 'veterano', max: 70 },
    captain: false,
    title: 'Bronca en el descanso',
    text: 'Descanso, y el partido se os escapa. Antes de que hable el míster, {veterano} revienta delante de todos: "¡Tú! ¡Llevas cuarenta y cinco minutos sin presionar a nadie!". El vestuario entero se gira hacia ti.',
    options: [
      {
        label: 'Tragártelo y contestar en el campo',
        check: {
          attribute: 'stamina',
          difficulty: 12,
          success: {
            text: 'Sales a morder. Persigues cada pase atrás, robas uno en la frontal y de ese robo llega el empate. {veterano} te señala desde su posición: eso era.',
            effects: { teammates: { veterano: 12 }, trust: 5, morale: 3 }
          },
          failure: {
            text: 'Te vacías en diez minutos de carreras sin sentido. En el 60 levantan tu dorsal en la banda y {veterano} ni te mira.',
            effects: { teammates: { veterano: -4 }, trust: -4, morale: -4 }
          }
        }
      },
      {
        label: 'Plantarle cara: "Mírate tú, que no llegas ni a la línea de fondo"',
        outcome: {
          text: 'Se hace un silencio de funeral y el míster tiene que meterse en medio. Vuelves al campo con ganas de comerte el mundo; {veterano}, con ganas de comerte a ti.',
          effects: { teammates: { veterano: -15, todos: -3 }, morale: 5, trust: -3 }
        }
      },
      {
        label: 'Darle la razón y pedir a todo el equipo que apriete contigo',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: '"Tiene razón. Y no solo conmigo: con todos". Diez cabezas asienten a la vez. Salís a presionar como un bloque y {veterano} te choca la mano en el túnel.',
            effects: { teammates: { veterano: 8, todos: 5 }, trust: 3 }
          },
          failure: {
            text: 'Suena a querer repartir la culpa. {veterano} resopla: "Lo que faltaba". Alguien se ríe al fondo del vestuario.',
            effects: { teammates: { veterano: -6 }, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'vest-video-pizarra',
    category: 'vestuario',
    minAge: 21,
    teammate: { role: 'joven' },
    title: 'La pizarra al fondo',
    text: '{joven} sube a sus redes un vídeo bailando en el vestuario. Al fondo, perfectamente legible, la pizarra con todas las jugadas de estrategia del domingo. El míster entra con el móvil en la mano: "¿Quién ha sido?".',
    options: [
      {
        label: 'Cargar tú con la culpa: "Lo grabé yo, míster"',
        outcome: {
          text: 'Te comes la multa y la mirada del míster durante toda la semana. {joven} no sabe cómo darte las gracias, y el resto del vestuario toma nota de lo que has hecho.',
          effects: { teammates: { joven: 18, todos: 4 }, trust: -8 }
        }
      },
      {
        label: 'Callar y dejar que el chaval dé la cara',
        outcome: {
          text: '{joven} confiesa con la voz temblorosa y ve el partido desde la grada. Nadie te reprocha nada, pero él esperaba que alguien le echara un cable.',
          effects: { teammates: { joven: -8 }, trust: 3 }
        }
      },
      {
        label:
          'Proponer al míster darle la vuelta: cambiar las jugadas y que el rival se trague el vídeo',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Al míster se le escapa media sonrisa: "Si ya se saben esas, les enseñamos otras". El domingo, el rival defiende jugadas que nunca llegan. {joven} sale del lío con un aviso.',
            effects: { teammates: { joven: 12 }, trust: 4, attributes: { leadership: 1 } }
          },
          failure: {
            text: '"Tú preocúpate de marcar, que de la pizarra me encargo yo". El míster castiga a {joven} igualmente y a ti te mira como a un listillo.',
            effects: { teammates: { joven: 4 }, trust: -5 }
          }
        }
      }
    ]
  },
  {
    id: 'vest-capitan-se-borra',
    category: 'vestuario',
    captain: false,
    teammate: { role: 'capitan' },
    title: 'El capitán se borra',
    text: '{capitan} lleva dos semanas de baja por unas molestias que ningún médico encuentra, justo cuando empiezan a sonar ofertas por él. Esta mañana le has visto solo en el gimnasio, esprintando en la cinta como un chaval.',
    options: [
      {
        label: 'Decírselo a la cara, en privado',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'No le acusas: le recuerdas lo que significa el brazalete. No es capaz de sostenerte la mirada y el domingo vuelve a estar convocado. Nadie sabe por qué, salvo vosotros dos.',
            effects: {
              teammates: { capitan: 10, todos: 4 },
              trust: 3,
              attributes: { leadership: 1 }
            }
          },
          failure: {
            text: '"¿Ahora me vas a dar lecciones tú?". Te deja con la palabra en la boca y sigue "lesionado". Desde entonces te mira por encima del hombro en el vestuario.',
            effects: { teammates: { capitan: -12 }, morale: -3 }
          }
        }
      },
      {
        label: 'Contárselo al míster',
        outcome: {
          text: 'El míster le aparta del grupo hasta que se aclare todo. {capitan} sabe perfectamente de dónde ha salido el chivatazo, y medio vestuario también.',
          effects: { teammates: { capitan: -18, todos: -4 }, trust: 7 }
        }
      },
      {
        label: 'Mirar hacia otro lado: cada uno sabe lo suyo',
        outcome: {
          text: '{capitan} sabe que le viste y te lo agradece con un gesto. Sin él, el equipo pierde dos partidos seguidos, y te preguntas si deberías haber hablado.',
          effects: { teammates: { capitan: 5 }, morale: -4 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Capitanía
  // -------------------------------------------------------------------------
  {
    id: 'capi-juez-y-parte',
    category: 'capitania',
    captain: true,
    requires: { notStarter: true },
    title: 'Juez y parte',
    text: '{rivalPuesto} se salta la sesión de recuperación y esa misma tarde aparece en redes en la inauguración de un restaurante. Las normas del vestuario dicen que la sanción la pone el capitán. Y todos saben que, si a él le cae un castigo, el nueve es tuyo sin discusión.',
    options: [
      {
        label: 'Aplicarle la norma como a cualquiera: multa doble',
        outcome: {
          text: 'Nadie puede decir que te lo hayas inventado: está escrito en las normas. Aun así, cuando el míster le deja en el banquillo y tú marcas, alguno sonríe con malicia. {rivalPuesto} no vuelve a darte la mano.',
          effects: { teammates: { rival: -15, todos: 3 }, trust: 4 }
        }
      },
      {
        label: 'Perdonarle en privado: "Que no se repita"',
        outcome: {
          text: '{rivalPuesto} no se lo esperaba y te da las gracias de corazón. Los demás no tardan en enterarse, y la próxima vez que multes a alguien te lo van a echar en cara.',
          effects: { teammates: { rival: 12, todos: -6 } }
        }
      },
      {
        label: 'Apartarte y que decidan los veteranos: "No puedo ser juez y parte"',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Reúnes a los pesos pesados, explicas por qué no te toca a ti y sales de la sala. Le multan igual, pero nadie puede decir que fuera cosa tuya. Hasta {rivalPuesto} lo reconoce.',
            effects: { teammates: { todos: 6, rival: 3 }, attributes: { leadership: 1 } }
          },
          failure: {
            text: 'Lo que querías que pareciera honestidad suena a lavarte las manos. "Para eso no queremos un capitán", murmura alguien al fondo.',
            effects: { teammates: { todos: -6 }, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'capi-despacho-presidente',
    category: 'capitania',
    captain: true,
    context: { winlessStreak: 3 },
    title: 'Una pregunta del presidente',
    text: 'Hace semanas que en el vestuario se murmura contra el míster. El presidente te cita en su despacho sin que él lo sepa, cierra la puerta y va al grano: "Tú eres el capitán. Dime la verdad: ¿el vestuario sigue con él?".',
    options: [
      {
        label: 'Defender al míster sin dudar: "Estamos todos con él"',
        outcome: {
          text: 'El presidente asiente y, días después, le cuenta al míster quién le ha salvado el puesto. El míster te lo agradece con un abrazo; los que querían un cambio, con miradas torcidas.',
          effects: { trust: 10, teammates: { todos: -6 } }
        }
      },
      {
        label: 'Contarle la verdad: el grupo ya no cree en él',
        outcome: {
          text: 'El presidente le da al míster un ultimátum de tres partidos. El vestuario siente que por fin alguien le escucha; el míster sospecha de dónde ha salido todo.',
          effects: { teammates: { todos: 8 }, trust: -10 }
        }
      },
      {
        label: 'Negarte a hablar a sus espaldas y contárselo al míster',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le dices al presidente que eso se habla con el míster delante, y esa misma tarde se lo cuentas. Te ganas el respeto de los dos: el de uno por leal y el del otro por valiente.',
            effects: { trust: 8, reputation: 3 }
          },
          failure: {
            text: 'El presidente se toma tu negativa como una afrenta y en la prensa empiezan a salir cosas feas sobre ti. El míster, al menos, sabe que no le has traicionado.',
            effects: { trust: 4, reputation: -5, morale: -3 }
          }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Lesiones
  // -------------------------------------------------------------------------
  {
    id: 'les-menisco',
    category: 'lesion',
    once: true,
    title: 'El menisco',
    text: 'La rodilla lleva semanas haciendo clic y la resonancia lo confirma: menisco roto. El cirujano no te lo endulza: "Si te opero ya, son dos meses fuera. Si aguantas hasta el verano, puede que la rodilla resista... o puede que no".',
    options: [
      {
        label: 'Operarte ya y hacer las cosas bien',
        outcome: {
          text: 'Quirófano el lunes y rehabilitación de manual. Te pierdes un buen trozo de temporada, pero la rodilla vuelve sin un rasguño.',
          effects: {
            attributes: { physique: 1 },
            injury: { matches: 8, zone: 'rodilla', attributeLoss: false },
            morale: -6,
            trust: 2
          }
        }
      },
      {
        label: 'Aguantar a base de fisio y antiinflamatorios hasta el verano',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Hielo, vendaje y dientes apretados. La rodilla aguanta hasta el último partido y el míster no olvidará que no te borraste.',
            effects: { trust: 6, reputation: 2, goals: 1 }
          },
          failure: {
            text: 'En un cambio de ritmo la rodilla se bloquea y caes al césped. Ahora la operación es más complicada y la baja, más larga.',
            effects: {
              injury: { matches: 10, zone: 'rodilla' },
              morale: -8,
              trust: -3,
              attributes: { physique: -1 }
            }
          }
        }
      },
      {
        label: 'Probar sin quirófano: fortalecer el cuádriceps hasta que la rodilla no lo note',
        check: {
          attribute: 'strength',
          difficulty: 11,
          success: {
            text: 'Tres semanas de gimnasio a solas y sin pasar por el quirófano. El cuádriceps hace el trabajo del menisco y vuelves con una pierna de hierro.',
            effects: {
              injury: { matches: 3, zone: 'rodilla', attributeLoss: false },
              attributes: { strength: 2 },
              morale: 3
            }
          },
          failure: {
            text: 'El músculo no basta. Después de un mes perdido en el gimnasio acabas en el quirófano igualmente, y la rodilla ya no es la misma.',
            effects: {
              injury: { matches: 9, zone: 'rodilla' },
              morale: -6,
              attributes: { strength: -1 }
            }
          }
        }
      }
    ]
  },
  {
    id: 'les-padel',
    category: 'lesion',
    once: true,
    title: 'El día libre',
    text: 'Día libre, partido de pádel con unos amigos y un mal apoyo junto a la pared de cristal. El tobillo se te hincha al momento. Tu contrato prohíbe las actividades de riesgo sin permiso del club, y mañana a las diez hay entrenamiento.',
    options: [
      {
        label: 'Contárselo al club tal cual',
        outcome: {
          text: 'Multa, bronca del míster y un comunicado que te deja en mal lugar. Pero los médicos te tratan desde el primer minuto y el tobillo se cura sin secuelas.',
          effects: {
            attributes: { composure: 1, physique: -1 },
            injury: { matches: 3, zone: 'tobillo', attributeLoss: false },
            money: -15000,
            trust: -6,
            reputation: -2
          }
        }
      },
      {
        label: 'Decir que te lo torciste bajando las escaleras de casa',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo cuentas con la cara justa de fastidio y nadie hace preguntas. Los médicos te tratan bien y el tobillo vuelve como nuevo.',
            effects: { injury: { matches: 3, zone: 'tobillo', attributeLoss: false }, morale: -2 }
          },
          failure: {
            text: 'A media mañana, uno de tus amigos cuelga en redes una foto del partido de pádel. El club te multa por la lesión y, sobre todo, por la mentira.',
            effects: {
              injury: { matches: 3, zone: 'tobillo', attributeLoss: false },
              money: -15000,
              trust: -10,
              reputation: -4
            }
          }
        }
      },
      {
        label: 'Callarte y tratarlo a escondidas con tu fisio de confianza',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Hielo toda la noche, vendaje funcional y una cojera bien disimulada durante dos días. En el club nadie llega a enterarse.',
            effects: { trust: 2, morale: -3 }
          },
          failure: {
            text: 'Al segundo día el tobillo no aguanta ni el calentamiento. Ahora el esguince es peor, y el médico del club quiere saber por qué no le avisaste.',
            effects: { injury: { matches: 6, zone: 'tobillo' }, trust: -10, morale: -5 }
          }
        }
      }
    ]
  }
]
