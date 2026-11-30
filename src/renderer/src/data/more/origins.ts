import type { GameEvent } from '../events'

/** v0.19 · De tu origen (23). */
export const ORIGIN_EVENTS: readonly GameEvent[] = [
  // ─── Barrio ──────────────────────────────────────────────────────────────
  {
    id: 'orig-barrio-picardia',
    category: 'origen',
    archetypes: ['barrio'],
    once: true,
    maxAge: 23,
    title: 'Lo que enseña la calle',
    text: 'Un central veterano te lleva todo el partido agarrado de la camiseta y te suelta cosas de tu barrio al oído. En la plaza esto se arreglaba con un sombrero y una sonrisa. Desde la banda, el míster te pide calma.',
    options: [
      {
        label: 'Hacerle un sombrero y dejarlo sentado',
        check: {
          attribute: 'dribbling',
          difficulty: 11,
          success: {
            text: 'Sombrero, recorte y el central por los suelos. La grada se levanta y el vídeo corre por las redes. Hasta el míster disimula una sonrisa.',
            effects: { reputation: 6, morale: 6, fans: 5, trust: 1 }
          },
          failure: {
            text: 'Te la quita a la primera y arranca la contra que acaba en gol. En el vestuario nadie te dice nada, y eso es peor.',
            effects: { trust: -6, morale: -4 }
          }
        }
      },
      {
        label: 'Devolverle las palabras, a lo barrio',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le dices dos frases que aprendiste en la plaza y pierde los papeles. Lo expulsan antes del descanso.',
            effects: { trust: 5, morale: 4 }
          },
          failure: {
            text: 'Te calientas tú más que él. Amarilla, bronca del árbitro y cambio en el minuto sesenta.',
            effects: { trust: -5, reputation: -3 }
          }
        }
      },
      {
        label: 'Tragártelo y jugar a uno o dos toques',
        outcome: {
          text: 'No entras al trapo. Te cuesta más que cualquier regate, pero el míster te lo apunta en la libreta.',
          effects: { trust: 4, morale: -4 }
        }
      }
    ]
  },
  {
    id: 'orig-barrio-colega',
    category: 'origen',
    archetypes: ['barrio'],
    once: true,
    minAge: 19,
    title: 'El colega de siempre',
    text: 'Tu amigo de la infancia, el que te pasaba el balón en la plaza, lleva meses sin curro. Te pide que lo contrates de chófer o de lo que sea: "Tú ya estás arriba, tío. Tira de mí".',
    options: [
      {
        label: 'Contratarlo como chófer y hombre de confianza',
        outcome: {
          text: 'Te lleva a cada entrenamiento con la música a tope. Tener a alguien del barrio cerca te asienta, aunque en el club ya hay quien lo mira raro.',
          effects: { money: -25000, morale: 8, trust: -3, flags: { barrioFriendHired: true } }
        }
      },
      {
        label: 'Mover tus contactos para que encuentre algo',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Un patrocinador del club lo entrevista y lo cogen en su almacén. Te manda una foto con el uniforme: "Esta te la debo".',
            effects: { morale: 6, reputation: 2 }
          },
          failure: {
            text: 'Nadie lo llama. Él cree que no lo has intentado de verdad y deja de contestarte.',
            effects: { morale: -5 }
          }
        }
      },
      {
        label: 'Decirle que no: amistad y trabajo, por separado',
        outcome: {
          text: 'Lo encaja mal. En el barrio corre que se te ha subido a la cabeza, pero tú sigues con la cabeza en el fútbol.',
          effects: { morale: -5, trust: 3 }
        }
      }
    ]
  },
  {
    id: 'orig-barrio-copa',
    category: 'origen',
    archetypes: ['barrio'],
    once: true,
    minSeason: 2,
    title: 'Sorteo de Copa',
    text: 'La Copa os empareja con el equipo de regional de tu barrio, el del campo de tierra donde jugabas de juvenil. Medio barrio ya tiene entrada para verte, aunque esta vez juegues en contra.',
    options: [
      {
        label: 'Ir a tope: regalarles algo sería faltarles al respeto',
        check: {
          attribute: 'finishing',
          difficulty: 10,
          success: {
            text: 'Marcas dos y no celebras ninguno. Al pitido final, sus jugadores te mantean en el centro del campo.',
            effects: { goals: 2, trust: 5, morale: 6 }
          },
          failure: {
            text: 'Fallas tres mano a mano. Su portero, el panadero del barrio, es el héroe de la noche y te lo recordará cada verano.',
            effects: { morale: -6, trust: -3, reputation: -2 }
          }
        }
      },
      {
        label: 'Pedirle al míster que no te convoque',
        outcome: {
          text: 'El míster lo respeta, pero no lo entiende. El barrio sí: ves el partido en su banquillo con una bufanda de cada equipo.',
          effects: { trust: -6, morale: 6, fans: -4 }
        }
      },
      {
        label: 'Donar tu prima de Copa al club del barrio',
        outcome: {
          text: 'Juegas un partido serio y anuncias la donación al acabar. Con eso y la taquilla, el club del barrio salva la temporada.',
          effects: { money: -20000, reputation: 5, morale: 4, fans: 4 }
        }
      }
    ]
  },
  {
    id: 'orig-barrio-mural',
    category: 'origen',
    archetypes: ['barrio'],
    once: true,
    minSeason: 3,
    title: 'El mural',
    text: 'Los vecinos han pintado tu cara en la fachada más grande del barrio. El alcalde quiere inaugurarlo contigo en plena campaña electoral, con fotógrafos y discurso incluidos.',
    options: [
      {
        label: 'Ir a la inauguración con el alcalde',
        outcome: {
          text: 'Tu foto con el candidato sale en todo el país. Media afición te aplaude; la otra media te llena las redes de insultos.',
          effects: { reputation: 6, morale: 2, fans: -5 }
        }
      },
      {
        label: 'Ir de noche, solo con los vecinos que lo pintaron',
        outcome: {
          text: 'Bocadillos, latas y el mural iluminado con las linternas de los móviles. El alcalde se queja en la radio de tu desplante, pero esa noche no la cambias por nada.',
          effects: { morale: 8, reputation: -3 }
        }
      },
      {
        label: 'Pedir que pinten a los chavales del barrio en tu lugar',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Los convences a todos: el mural se repinta con los críos del barrio jugando al fútbol. La prensa lo llama "el gesto del año".',
            effects: { reputation: 8, morale: 4 }
          },
          failure: {
            text: 'Los vecinos se lo toman como un desprecio a su regalo. El mural se queda, pero ya no te miran igual.',
            effects: { morale: -6, reputation: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'orig-barrio-chaval',
    category: 'origen',
    archetypes: ['barrio'],
    once: true,
    minAge: 27,
    title: 'El chaval de tu plaza',
    text: 'En tu antigua plaza hay un crío de catorce años que regatea como tú a su edad. Su madre te llama: un agente con reloj de oro les ofrece dinero por firmar ya un contrato de representación de diez años.',
    options: [
      {
        label: 'Recomendarlo a la cantera de tu club',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'El director de la cantera va a verlo y vuelve con la ficha firmada. El chaval entrenará con el escudo y sin intermediarios.',
            effects: { reputation: 4, morale: 6, trust: 3 }
          },
          failure: {
            text: '"Si fuéramos a ver a todos los críos que nos recomiendan…". No le hacen ni caso, y el agente vuelve a la carga.',
            effects: { morale: -4, trust: -2 }
          }
        }
      },
      {
        label: 'Ir a ver al agente y pararle los pies',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Le explicas, muy despacio, lo que pasará si vuelve por el barrio. Desaparece. La madre te abraza en el portal.',
            effects: { morale: 6, reputation: 3 }
          },
          failure: {
            text: 'Pierdes las formas y el agente graba la discusión. "Futbolista amenaza a un agente" llena las tertulias toda la semana.',
            effects: { reputation: -6, trust: -3 }
          }
        }
      },
      {
        label: 'Darle a la familia {dinero:20000} para que no firme nada',
        outcome: {
          text: 'La familia respira y el chaval puede elegir sin prisas. Te sientes el hermano mayor que a ti te faltó.',
          effects: { money: -20000, morale: 6, reputation: 2 }
        }
      }
    ]
  },

  // ─── Academia ────────────────────────────────────────────────────────────
  {
    id: 'orig-academia-algodones',
    category: 'origen',
    archetypes: ['academia'],
    once: true,
    maxAge: 21,
    tiers: ['modesto', 'medio'],
    title: 'Sin algodones',
    text: 'En tu cantera había nutricionista, psicólogo y un fisio para cada tres chavales. Aquí la comida del hotel es pasta pasada, las duchas salen frías y el fisio atiende él solo a veinticinco jugadores.',
    options: [
      {
        label: 'Pagarte tu propio nutricionista y un fisio',
        outcome: {
          text: 'Tu cuerpo lo nota en un mes. En el vestuario, alguno ya te llama "el señorito" a tus espaldas.',
          effects: { money: -18000, attributes: { physique: 1 }, teammates: { todos: -4 } }
        }
      },
      {
        label: 'Comer lo que come el equipo y no quejarte',
        check: {
          attribute: 'stamina',
          difficulty: 10,
          success: {
            text: 'Te acostumbras a la pasta pasada y a las duchas heladas. El vestuario te adopta: "El niño de cantera tiene estómago".',
            effects: { morale: 4, trust: 2, teammates: { todos: 6 }, attributes: { stamina: 1 } }
          },
          failure: {
            text: 'Tu cuerpo no lo lleva bien: llegas fundido a los partidos y el míster lo nota.',
            effects: { trust: -4, morale: -4, attributes: { stamina: -1 } }
          }
        }
      },
      {
        label: 'Proponer al club mejoras para toda la plantilla',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'El presidente acepta contratar a un nutricionista a media jornada. El vestuario sabe a quién se lo debe.',
            effects: { trust: 4, morale: 3, teammates: { todos: 8 } }
          },
          failure: {
            text: 'El director deportivo te recuerda que esto no es la cantera de un grande: "Si no te gusta, ya sabes dónde está la puerta".',
            effects: { trust: -6, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'orig-academia-tecnico',
    category: 'origen',
    archetypes: ['academia'],
    once: true,
    minSeason: 2,
    title: 'Tu entrenador de alevines',
    text: 'El hombre que te enseñó a perfilarte con diez años llega a tu club como segundo entrenador. Te sigue corrigiendo delante de todos, como si aún llevaras el peto de alevín.',
    options: [
      {
        label: 'Hablar con él a solas: ya no eres aquel niño',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Lo entiende a la primera y hasta se ríe de sí mismo. Desde entonces te habla como a un profesional, y sus consejos valen oro.',
            effects: { morale: 6, trust: 4, randomAttribute: 1 }
          },
          failure: {
            text: 'Se lo toma como una traición: "Yo te até las botas cuando no sabías". Ahora te corrige el doble.',
            effects: { morale: -5, trust: -3, randomAttribute: -1 }
          }
        }
      },
      {
        label: 'Escucharle como siempre y callar',
        outcome: {
          text: 'Aguantas las correcciones en público. Algunas sobran; otras te hacen mejor delantero.',
          effects: { attributes: { offTheBall: 1 }, morale: -4 }
        }
      },
      {
        label: 'Pedirle al míster que te entrene otro',
        outcome: {
          text: 'El míster accede, pero tu viejo técnico se entera. Pasa a tu lado sin mirarte y el cuerpo técnico toma nota.',
          effects: { morale: 3, trust: -5 }
        }
      }
    ]
  },
  {
    id: 'orig-academia-quinta',
    category: 'origen',
    archetypes: ['academia'],
    once: true,
    minAge: 22,
    maxAge: 28,
    requires: { withoutTrophy: 'continental' },
    title: 'La otra joya de tu quinta',
    text: 'En la cantera erais dos: tú y el extremo con el que compartías habitación. Hoy él brilla en un grande y un periódico publica a doble página quién de los dos ha llegado más lejos. Sales perdiendo.',
    options: [
      {
        label: 'Felicitarle en público: os criasteis juntos',
        outcome: {
          text: 'Le dedicas un mensaje precioso y él te responde con una foto de la residencia con trece años. La gente se enternece; a ti, por dentro, te escuece.',
          effects: { reputation: 5, morale: -2 }
        }
      },
      {
        label: '"La carrera es larga. Hablamos al final"',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo dices sin una gota de arrogancia y la frase se hace titular. Cada gol tuyo de este año sale con su recorte al lado.',
            effects: { reputation: 6, morale: 6 }
          },
          failure: {
            text: 'Suena a envidia. Su afición te convierte en meme durante semanas.',
            effects: { reputation: -5, morale: -4 }
          }
        }
      },
      {
        label: 'Pasar las vacaciones entrenando con él',
        outcome: {
          text: 'Una semana de paredes como en la residencia. Ves de cerca lo que os separa: vuelves mejor jugador y con el orgullo tocado.',
          effects: { money: -8000, attributes: { shortPassing: 1 }, morale: -2 }
        }
      }
    ]
  },
  {
    id: 'orig-academia-charla',
    category: 'origen',
    archetypes: ['academia'],
    once: true,
    minAge: 24,
    title: 'Charla en la residencia',
    text: 'Tu cantera te invita a hablar a los chavales de la residencia, los mismos pasillos donde dormías a los doce. El director te pide que les hables de sueños. Tú sabes que de cada veinte llegará uno.',
    options: [
      {
        label: 'Contarles la verdad, con números',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Les hablas de los que no llegaron y de qué hacer si les pasa. Al acabar, tres chavales te esperan con preguntas que nadie les había respondido.',
            effects: { morale: 6, reputation: 5 }
          },
          failure: {
            text: 'Los críos salen cabizbajos y el director no te lo perdona. No te volverán a invitar.',
            effects: { reputation: -4, morale: -4 }
          }
        }
      },
      {
        label: 'Darles la charla de sueños que te piden',
        outcome: {
          text: 'Aplausos, selfis y un vídeo precioso en las redes del club. En el coche de vuelta no te sientes del todo bien.',
          effects: { reputation: 5, morale: -3 }
        }
      },
      {
        label: 'Saltarte la charla y entrenar con ellos',
        outcome: {
          text: 'Ni discursos ni pizarra: rondos, risas y un partidillo. Los chavales no lo olvidarán, y el director tampoco: te había pedido otra cosa.',
          effects: { morale: 7, reputation: -2 }
        }
      }
    ]
  },
  {
    id: 'orig-academia-metodo',
    category: 'origen',
    archetypes: ['academia'],
    once: true,
    minAge: 29,
    title: 'Tu cantera cambia de idea',
    text: 'El nuevo director de tu antigua cantera quiere fichar niños por altura y potencia y olvidarse del toque que te formó. Tus viejos entrenadores te llaman: eres el canterano más famoso y tu voz pesa.',
    options: [
      {
        label: 'Decirlo en público, en rueda de prensa',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo dices con calma y argumentos. La polémica obliga a mantener el método, y tus viejos técnicos te mandan un mensaje que guardarás siempre.',
            effects: { reputation: 7, morale: 6 }
          },
          failure: {
            text: 'Te lías y parece que criticas también a tu club actual. El presidente te cita en su despacho.',
            effects: { trust: -6, reputation: -3 }
          }
        }
      },
      {
        label: 'Hablarlo en privado con el presidente de la cantera',
        check: {
          attribute: 'leadership',
          difficulty: 13,
          success: {
            text: 'Una comida larga y el presidente cambia de idea sin que se entere nadie. El toque se queda.',
            effects: { morale: 8, reputation: 2 }
          },
          failure: {
            text: 'Te escucha, te agradece la visita y hace lo que iba a hacer. Te enteras por la prensa.',
            effects: { morale: -5 }
          }
        }
      },
      {
        label: 'No meterte: ya no es tu casa',
        outcome: {
          text: 'Tus viejos técnicos dicen que lo entienden. Tú te centras en tu temporada y en tu club.',
          effects: { trust: 4, morale: -4 }
        }
      }
    ]
  },

  // ─── Herencia ────────────────────────────────────────────────────────────
  {
    id: 'orig-herencia-dorsal',
    category: 'origen',
    archetypes: ['herencia'],
    once: true,
    requires: { atFatherClub: true },
    title: 'El dorsal de tu padre',
    text: 'El club te ofrece el dorsal que tu padre convirtió en leyenda. Nadie lo ha llevado desde que se retiró. Si lo aceptas, cada fallo tuyo se medirá contra sus goles.',
    options: [
      {
        label: 'Aceptarlo y llevarlo con orgullo',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'La grada se pone en pie cuando sales con su número a la espalda. Marcas en el estreno y el dorsal empieza a ser también tuyo.',
            effects: { goals: 1, reputation: 6, morale: 6, fans: 5 }
          },
          failure: {
            text: 'El número te pesa como una mochila de piedras. Tres partidos sin marcar y ya hay pancartas pidiendo que lo devuelvas.',
            effects: { morale: -6, fans: -4 }
          }
        }
      },
      {
        label: 'Elegir otro número y empezar tu propia historia',
        outcome: {
          text: 'Los nostálgicos lo ven como un desplante. Tú duermes tranquilo: el único peso que llevas es el tuyo.',
          effects: { morale: 5, fans: -4 }
        }
      },
      {
        label: 'Preguntarle a tu padre qué hacer',
        outcome: {
          text: 'Se emociona tanto que lo anuncia él en la tele antes que el club. El presidente no está nada contento, pero tu padre no te había abrazado así en años.',
          effects: { morale: 4, trust: -3, flags: { fatherRelation: 'buena' } }
        }
      }
    ]
  },
  {
    id: 'orig-herencia-apellido',
    category: 'origen',
    archetypes: ['herencia'],
    once: true,
    maxAge: 24,
    title: 'El nombre en la espalda',
    text: 'El utillero te pregunta qué quieres en la camiseta. Tu apellido abre puertas y vende camisetas, pero allá donde vas solo ven al "hijo de".',
    options: [
      {
        label: 'Tu apellido, con todo lo que pesa',
        outcome: {
          text: 'Tu camiseta vuela en la tienda del club. Los aficionados veteranos te miran con ternura… y con lupa.',
          effects: { reputation: 5, morale: -3 }
        }
      },
      {
        label: 'Tu nombre de pila, nada más',
        outcome: {
          text: 'Tu padre se entera por la tele y no te dirige la palabra en dos semanas. Pero en el campo, por primera vez, te sientes solo tú.',
          effects: { morale: 6, reputation: -2, flags: { fatherRelation: 'tensa' } }
        }
      },
      {
        label: 'El apellido de tu madre',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Explicas en una entrevista por qué lo haces y medio país se emociona. Tu madre llora; tu padre, a su manera, lo entiende.',
            effects: { morale: 6, reputation: 4 }
          },
          failure: {
            text: 'La prensa lo vende como una guerra familiar y te preguntan por tu padre en cada rueda de prensa.',
            effects: { morale: -4, reputation: -2, flags: { fatherRelation: 'tensa' } }
          }
        }
      }
    ]
  },
  {
    id: 'orig-herencia-despacho',
    category: 'origen',
    archetypes: ['herencia'],
    once: true,
    minSeason: 3,
    title: 'Tu padre, en los despachos',
    text: 'Tu padre suena como nuevo director deportivo de tu club. El presidente te llama antes de decidir: quiere saber si te incomoda que sea él quien firme tu próxima renovación.',
    options: [
      {
        label: 'Apoyarle: nadie sabe más de fútbol que él',
        outcome: {
          text: 'Tu padre llega al despacho. En el vestuario empiezan a callarse cuando entras y cada minuto que juegas parece un favor.',
          effects: { morale: 4, teammates: { todos: -6 }, flags: { fatherRelation: 'buena' } }
        }
      },
      {
        label: 'Decirle al presidente que prefieres que no',
        outcome: {
          text: 'Eligen a otro. Tu padre tarda poco en enterarse de por qué, y deja de llamarte.',
          effects: { trust: 4, morale: -4, flags: { fatherRelation: 'tensa' } }
        }
      },
      {
        label: 'Hablarlo antes con tu padre',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Un café largo y lo decidís juntos: esperará a que tú salgas del club. Te levantas de la mesa más unido a él que nunca.',
            effects: { morale: 6, flags: { fatherRelation: 'buena' } }
          },
          failure: {
            text: 'La conversación acaba a gritos. Se presenta igualmente, no lo eligen y está convencido de que es culpa tuya.',
            effects: { morale: -5, flags: { fatherRelation: 'tensa' } }
          }
        }
      }
    ]
  },
  {
    id: 'orig-herencia-homenaje',
    category: 'origen',
    archetypes: ['herencia'],
    once: true,
    minSeason: 2,
    conditions: [{ flag: 'fatherRelation', oneOf: ['tensa'] }],
    title: 'El homenaje',
    text: 'Se cumplen veinticinco años del gol más famoso de tu padre y el club le organiza un partido homenaje. La lista de invitados la hace él. Tu nombre va el primero, aunque lleváis meses sin hablaros.',
    options: [
      {
        label: 'Jugar y buscarlo al final del partido',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Le das el último pase de su vida delante de un estadio lleno. Gol, abrazo y treinta segundos sin decir nada. Ya no hace falta.',
            effects: { morale: 10, reputation: 4, flags: { fatherRelation: 'buena' } }
          },
          failure: {
            text: 'Os cruzáis en el túnel y ninguno da el paso. Juegas, sonríes para las fotos y vuelves a casa con un nudo en el estómago.',
            effects: { morale: -4 }
          }
        }
      },
      {
        label: 'Jugar, pero sin acercarte a él',
        outcome: {
          text: 'Cumples con la grada y te marchas antes de la cena. Tu padre lo nota, y la prensa también.',
          effects: { reputation: 2, morale: -3 }
        }
      },
      {
        label: 'No ir: no vas a fingir delante de un estadio entero',
        outcome: {
          text: 'Tu asiento vacío en el palco sale en todas las portadas. Algunos lo entienden; la mayoría, no.',
          effects: { reputation: -6, fans: -5, morale: 3 }
        }
      }
    ]
  },
  {
    id: 'orig-herencia-pregunta',
    category: 'origen',
    archetypes: ['herencia'],
    once: true,
    minAge: 30,
    title: 'La pregunta de siempre',
    text: 'Entrevista larga en televisión, con la carrera ya hecha. El presentador se guarda la pregunta para el final: "Sinceramente, ¿quién ha sido mejor, tu padre o tú?".',
    options: [
      {
        label: '"Él. Yo solo intenté parecerme"',
        outcome: {
          text: 'La humildad gusta, aunque no te la creas del todo. Tu padre te llama al acabar el programa y le notas la voz rota por primera vez en años.',
          effects: { reputation: 3, morale: -2, flags: { fatherRelation: 'buena' } }
        }
      },
      {
        label: '"Yo. Los números están ahí"',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Lo dices con una sonrisa y sin rastro de soberbia. Al día siguiente tu padre lo comenta en la radio: "Tiene razón, y me encanta".',
            effects: { reputation: 7, morale: 8 }
          },
          failure: {
            text: 'Suena a ajuste de cuentas. Las tertulias se pasan la semana con el tema y tu padre no se pone al teléfono.',
            effects: { reputation: -4, morale: -3, flags: { fatherRelation: 'tensa' } }
          }
        }
      },
      {
        label: 'Salir con una broma: "Mi madre, que nos aguantó a los dos"',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'El plató se viene abajo. La frase acaba estampada en camisetas y tu madre se convierte en la más famosa de la familia.',
            effects: { reputation: 5, morale: 5 }
          },
          failure: {
            text: 'La broma no cuela y parece que esquivas la pregunta. El presentador insiste y acabas balbuceando.',
            effects: { reputation: -3, morale: -3 }
          }
        }
      }
    ]
  },

  // ─── Tardío ──────────────────────────────────────────────────────────────
  {
    id: 'orig-tardio-red',
    category: 'origen',
    archetypes: ['tardio'],
    once: true,
    maxAge: 23,
    title: 'Tu puesto, por si acaso',
    text: 'Tu antiguo jefe te llama: te guarda el puesto de trabajo una temporada más, "por si esto del fútbol no sale". Lo dice con cariño, pero escuece.',
    options: [
      {
        label: 'Darle las gracias y pedirle que se lo dé a otro',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Cuelgas con vértigo, pero sin dudas. Ya no hay plan B, y entrenas como si te fuera la vida en ello.',
            effects: { morale: 6, trust: 4 }
          },
          failure: {
            text: 'Esa noche no pegas ojo. Las dudas te acompañan a cada entrenamiento y el míster te ve con la cabeza en otra parte.',
            effects: { morale: -5, trust: -3 }
          }
        }
      },
      {
        label: 'Aceptar: nunca se sabe',
        outcome: {
          text: 'Saber que hay red te quita presión, pero también algo de hambre. En los entrenamientos te notan menos fiero.',
          effects: { morale: 4, trust: -3, flags: { tardioPlanB: true } }
        }
      },
      {
        label: 'Ofrecerte a echar una mano en verano',
        outcome: {
          text: 'Pasas las vacaciones con el mono de trabajo y los compañeros de siempre. Vuelves a la pretemporada con los pies en el suelo y las piernas cargadas.',
          effects: { attributes: { strength: 1 }, morale: 3, trust: -4 }
        }
      }
    ]
  },
  {
    id: 'orig-tardio-joven',
    category: 'origen',
    archetypes: ['tardio'],
    once: true,
    minAge: 24,
    title: 'Las quejas del niño',
    text: 'En pleno estiramiento, {joven}, que lleva en el fútbol desde los ocho años, se queja en voz alta de la doble sesión: "Esto es una explotación". Tú hacías turnos de diez horas antes de que nadie te pagara por jugar.',
    options: [
      {
        label: 'Contarle lo que es un turno de noche de verdad',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Se lo cuentas sin sermones y con detalles. Se calla, y al día siguiente es el primero en llegar.',
            effects: { trust: 3, morale: 3, teammates: { joven: 8 } }
          },
          failure: {
            text: 'Suenas a abuelo cebolleta. Medio vestuario se ríe y el chaval te bautiza como "el currante".',
            effects: { morale: -4, teammates: { joven: -6 } }
          }
        }
      },
      {
        label: 'No decir nada y doblarle en la siguiente serie',
        check: {
          attribute: 'stamina',
          difficulty: 11,
          success: {
            text: 'Le sacas veinte metros en cada serie sin abrir la boca. El preparador físico apunta algo en su libreta.',
            effects: { trust: 5, morale: 4 }
          },
          failure: {
            text: 'Te vacías en la primera serie y acabas la sesión arrastrándote. El chaval sonríe.',
            effects: { trust: -2, morale: -4 }
          }
        }
      },
      {
        label: 'Dejarlo estar: cada uno ha tenido su camino',
        outcome: {
          text: 'Te muerdes la lengua y sigues estirando. El chaval ni se entera de lo que piensas, y tú te lo comes entero.',
          effects: { morale: -3, teammates: { joven: 3 } }
        }
      }
    ]
  },
  {
    id: 'orig-tardio-empresa',
    category: 'origen',
    archetypes: ['tardio'],
    once: true,
    minSeason: 3,
    title: 'Cierra tu antigua empresa',
    text: 'La empresa donde trabajabas antes del fútbol cierra y deja a doscientas familias en la calle. Tus excompañeros te piden que salgas a calentar con una camiseta de apoyo en el próximo partido.',
    options: [
      {
        label: 'Calentar con la camiseta, pase lo que pase',
        outcome: {
          text: 'La imagen abre los informativos. El club te multa por llevar mensajes no autorizados; tus excompañeros cuelgan la foto enmarcada en la puerta de la nave.',
          effects: { reputation: 6, morale: 6, trust: -6, money: -10000 }
        }
      },
      {
        label: 'Pedirle permiso al club antes',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'El club no solo te deja: calienta toda la plantilla con la camiseta. La foto del equipo da la vuelta al país.',
            effects: { reputation: 6, trust: 3, fans: 5 }
          },
          failure: {
            text: 'El club dice que no "por neutralidad". Tus excompañeros no entienden que no lo hagas igualmente.',
            effects: { morale: -6 }
          }
        }
      },
      {
        label: 'Ayudar sin focos: {dinero:25000} para la caja de resistencia',
        outcome: {
          text: 'Pides que no se sepa. No sale en ninguna portada, pero doscientas familias aguantan un mes más.',
          effects: { money: -25000, morale: 5 }
        }
      }
    ]
  },
  {
    id: 'orig-tardio-kilometros',
    category: 'origen',
    archetypes: ['tardio'],
    once: true,
    minAge: 30,
    title: 'Piernas con menos kilómetros',
    text: 'Los datos dicen que tus piernas son más jóvenes que tu DNI: llegaste tarde y has jugado la mitad de partidos que cualquiera de tu edad. El míster quiere dosificarte igual. Tú sientes que el fútbol aún te debe los años que llegaste tarde.',
    options: [
      {
        label: 'Pedirle jugarlo todo',
        check: {
          attribute: 'stamina',
          difficulty: 12,
          success: {
            text: 'Juegas cada minuto del primer mes sin bajar el ritmo. El míster tira la hoja de rotaciones a la papelera.',
            effects: { trust: 6, morale: 6, attributes: { stamina: 1 } }
          },
          failure: {
            text: 'A la cuarta semana el cuerpo te pasa factura: sobrecarga y dos partidos fuera.',
            effects: {
              injury: { matches: 2, zone: 'muscular' },
              morale: -5,
              attributes: { stamina: -1 }
            }
          }
        }
      },
      {
        label: 'Aceptar las rotaciones',
        outcome: {
          text: 'Juegas menos, pero llegas fresco a los partidos que importan. Los demás se te hacen eternos desde el banquillo.',
          effects: { trust: 4, morale: -5 }
        }
      },
      {
        label: 'Pagar a un científico deportivo para demostrarlo',
        check: {
          attribute: 'physique',
          difficulty: 11,
          success: {
            text: 'Llegas al despacho con un informe de cuarenta páginas. El míster lo lee, se ríe y te da un cuarto de hora más por partido.',
            effects: { money: -20000, trust: 4, morale: 4 }
          },
          failure: {
            text: 'El informe dice justo lo contrario: tus tendones sí tienen tu edad. El míster lo pega en el tablón del vestuario.',
            effects: { money: -20000, morale: -4 }
          }
        }
      }
    ]
  },

  // ─── Singular ────────────────────────────────────────────────────────────
  {
    id: 'orig-singular-camino',
    category: 'origen',
    archetypes: ['singular'],
    once: true,
    maxAge: 21,
    title: 'No has hecho el camino',
    text: 'En tu primer vestuario te lo dicen sin rodeos: aquí todos se han tragado diez años de categorías inferiores y tú llegas por un camino que nadie entiende. Se nota en los rondos.',
    options: [
      {
        label: 'Contarles tu historia en la cena de equipo',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Les cuentas de dónde vienes, sin adornos. Al acabar, el capitán levanta la copa por ti: "Cada uno llega como puede".',
            effects: { morale: 5, teammates: { todos: 8 }, attributes: { leadership: 2 } }
          },
          failure: {
            text: 'Te enrollas, se aburren y alguien suelta una broma que te persigue toda la temporada.',
            effects: {
              morale: -4,
              teammates: { todos: -4 },
              attributes: { leadership: -2, composure: -2 }
            }
          }
        }
      },
      {
        label: 'Callar y ganártelos en el campo',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'No pierdes un balón en toda la semana. El viernes ya te la piden en el rondo.',
            effects: { trust: 5, teammates: { todos: 5 }, attributes: { composure: 1 } }
          },
          failure: {
            text: 'Te obsesionas con no fallar y juegas agarrotado. El míster te ve más pendiente de los demás que del balón.',
            effects: { trust: -4, morale: -3, attributes: { composure: -1 } }
          }
        }
      },
      {
        label: 'Asumir que eres distinto y no buscar su aprobación',
        outcome: {
          text: 'Vas a lo tuyo. No te invitan a los planes del grupo, pero aprendes a jugar con la cabeza fría.',
          effects: { attributes: { composure: 1 }, teammates: { todos: -6 } }
        }
      }
    ]
  },
  {
    id: 'orig-singular-documental',
    category: 'origen',
    archetypes: ['singular'],
    once: true,
    minSeason: 2,
    title: 'Tu historia, en serie',
    text: 'Una plataforma de streaming quiere hacer una serie documental sobre tu historia, porque no hay otra igual en el fútbol. Pagan bien, pero quieren cámaras en tu casa y en el vestuario toda la temporada.',
    options: [
      {
        label: 'Aceptar con acceso total',
        outcome: {
          text: 'La serie arrasa y tu cara está en todas partes. En el vestuario, en cambio, empiezan a bajar la voz cuando hay una cámara cerca.',
          effects: {
            money: 80000,
            reputation: 8,
            trust: -3,
            teammates: { todos: -6 },
            flags: { documentary: true }
          }
        }
      },
      {
        label: 'Aceptar, pero sin cámaras en el vestuario',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Negocias tú mismo y sacas casi el mismo dinero. La serie cuenta tu vida sin tocar el vestuario.',
            effects: { money: 50000, reputation: 5, flags: { documentary: true } }
          },
          failure: {
            text: 'La plataforma acepta, pero monta los capítulos a su manera: en pantalla eres un personaje que no reconoces.',
            effects: { money: 50000, reputation: -4, morale: -4, flags: { documentary: true } }
          }
        }
      },
      {
        label: 'Decir que no: tu historia la cuentas en el campo',
        outcome: {
          text: 'Los productores se van a por otro. El míster, que se había enterado, te lo agradece con una palmada en la espalda.',
          effects: { trust: 4, morale: -2 }
        }
      }
    ]
  },
  {
    id: 'orig-singular-moda',
    category: 'origen',
    archetypes: ['singular'],
    once: true,
    minSeason: 2,
    title: 'Flor de un día',
    text: 'Un tertuliano de la radio sentencia que eres "una historia bonita con poco fútbol" y que en dos temporadas nadie se acordará de ti. El clip lleva un millón de reproducciones.',
    options: [
      {
        label: 'Contestar con goles',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Doblete el domingo, y al celebrarlo señalas la cabina de la radio. El tertuliano tiene que decir tu nombre en antena.',
            effects: { goals: 2, reputation: 6, morale: 6 }
          },
          failure: {
            text: 'No ves puerta en todo el mes, y cada fallo tuyo se monta en vídeo con su frase de fondo.',
            effects: { morale: -6, reputation: -3 }
          }
        }
      },
      {
        label: 'Ir a su programa y discutirlo en directo',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le escuchas, le respondes con datos y acabas haciéndole reír. Al final del programa te invita a volver cuando quieras.',
            effects: { reputation: 7, morale: 3 }
          },
          failure: {
            text: 'Te pilla con dos preguntas trampa y sales del estudio dándole la razón sin querer.',
            effects: { reputation: -5, morale: -4 }
          }
        }
      },
      {
        label: 'No escucharle y desaparecer de las redes un mes',
        outcome: {
          text: 'Silencio total. Entrenas mejor que nunca, aunque la frase sigue dando vueltas sin respuesta.',
          effects: { trust: 8, reputation: -3, morale: -5 }
        }
      }
    ]
  },
  {
    id: 'orig-singular-atipicos',
    category: 'origen',
    archetypes: ['singular'],
    once: true,
    minAge: 27,
    title: 'Los que no encajan',
    text: 'Una fundación quiere crear un programa para chavales con talento que no encajan en ninguna cantera, como te pasó a ti. Te ofrecen ser la cara del proyecto o poner el dinero para que exista.',
    options: [
      {
        label: 'Poner {dinero:60000} para el primer año',
        outcome: {
          text: 'El programa arranca con veinte chavales que nadie quería. No sales en el cartel, pero recibes una foto de cada uno.',
          effects: { money: -60000, morale: 8, reputation: 3, flags: { atypicalProgram: true } }
        }
      },
      {
        label: 'Ser la cara del proyecto',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Tus visitas llenan las pistas y los patrocinadores hacen cola. Hasta tu club se suma.',
            effects: { reputation: 8, morale: 4, flags: { atypicalProgram: true } }
          },
          failure: {
            text: 'Te comprometes a más de lo que puedes. Faltas a dos sesiones y la prensa dice que solo ibas por la foto.',
            effects: { reputation: -5, morale: -3 }
          }
        }
      },
      {
        label: 'No es el momento: tu carrera te necesita entero',
        outcome: {
          text: 'Les deseas suerte y les pasas contactos. Te centras en el campo, aunque te acuerdas de ellos cada vez que ves a un chaval raro con talento.',
          effects: { trust: 4, morale: -3 }
        }
      }
    ]
  }
]
