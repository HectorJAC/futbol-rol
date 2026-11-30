import type { GameEvent } from '../events'

/** v0.19 · Etapa juvenil (6), etapa veterana (6) y fichajes y club nuevo (7). */
export const STAGE_EVENTS: readonly GameEvent[] = [
  // -------------------------------------------------------------------------
  // Etapa juvenil (hasta 21 años)
  // -------------------------------------------------------------------------
  {
    id: 'juv-examenes',
    category: 'juvenil',
    once: true,
    maxAge: 19,
    title: 'Exámenes en semana de copa',
    text: 'Los exámenes finales del instituto caen la misma semana que una eliminatoria de copa. Le prometiste a tu madre que acabarías los estudios, y el míster cuenta contigo para el miércoles.',
    options: [
      {
        label: 'Estudiar de madrugada en la concentración',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Apuntes en el autobús, café en el hotel y un tema entre sesión y sesión. Apruebas todo y juegas el miércoles. Tu madre enmarca las notas.',
            effects: { morale: 8, trust: 3, attributes: { composure: 1 } }
          },
          failure: {
            text: 'Llegas al examen sin dormir y al partido sin piernas. Suspendes dos asignaturas y el míster te cambia al descanso.',
            effects: { morale: -6, trust: -4, attributes: { composure: -1 } }
          }
        }
      },
      {
        label: 'Pedir permiso al club para centrarte en los exámenes',
        outcome: {
          text: 'El club te deja quedarte en casa estudiando. Apruebas, pero el chaval que juega en tu lugar marca el gol de la eliminatoria.',
          effects: { morale: 5, trust: -5 }
        }
      },
      {
        label: 'Dejar los estudios: ahora eres futbolista',
        outcome: {
          text: 'Cierras los libros para siempre. Tu madre no te habla en una semana; el cuerpo técnico nota la diferencia.',
          effects: { trust: 5, morale: -6, attributes: { physique: 1 } }
        }
      }
    ]
  },
  {
    id: 'juv-residencia',
    category: 'juvenil',
    once: true,
    maxAge: 20,
    title: 'La residencia del club',
    text: 'Vives en la residencia del club con otros veinte chavales: toque de queda a las once, comida medida al gramo y un compañero de cuarto que ronca. Tu agente dice que ya puedes permitirte un piso propio.',
    options: [
      {
        label: 'Aguantar un año más en la residencia',
        outcome: {
          text: 'Rutina de cuartel: dormir, comer y entrenar. Tu cuerpo lo agradece; tu vida social, no tanto.',
          effects: { attributes: { physique: 1 }, trust: 3, morale: -4 }
        }
      },
      {
        label: 'Alquilar un piso con un compañero del filial',
        check: {
          attribute: 'composure',
          difficulty: 10,
          success: {
            text: 'Os organizáis como dos veteranos: compra los lunes y a la cama a las once. Ganas libertad sin perder el rumbo.',
            effects: { money: -12000, morale: 8 }
          },
          failure: {
            text: 'El piso se convierte en el punto de reunión de medio filial. Un martes a la una de la mañana, el delegado del club llama a la puerta.',
            effects: { money: -12000, morale: 2, trust: -6 }
          }
        }
      },
      {
        label: 'Que tu madre se mude contigo unos meses',
        outcome: {
          text: 'Comida casera, ropa planchada y alguien que te espera al volver. En el vestuario te llaman "el niño de mamá", pero comes mejor que nadie.',
          effects: { money: -15000, morale: 7, attributes: { physique: 2 } }
        }
      }
    ]
  },
  {
    id: 'juv-morrina',
    category: 'juvenil',
    once: true,
    maxAge: 20,
    teammate: { role: 'veterano' },
    title: 'Lejos de casa',
    text: 'Es tu primer año lejos de los tuyos y se nota. Por las noches repasas fotos del barrio, y el lunes tienes dos días libres: justo lo que tardas en ir y volver.',
    options: [
      {
        label: 'Coger el autobús nocturno y pasar un día en casa',
        check: {
          attribute: 'stamina',
          difficulty: 10,
          success: {
            text: 'Comida de tu madre, abrazos y vuelta de madrugada. Llegas al entrenamiento con las pilas cargadas.',
            effects: { morale: 10 }
          },
          failure: {
            text: 'El autobús se avería a medio camino y llegas tarde y sin dormir. Multa y cara larga del míster.',
            effects: { money: -3000, morale: 3, trust: -6 }
          }
        }
      },
      {
        label: 'Preguntarle a {veterano} cómo lo superó él',
        outcome: {
          text: '{veterano} te lleva a cenar y te confiesa que su primer año lloraba cada noche. Sales del restaurante sintiéndote menos solo.',
          effects: { morale: 6, teammates: { veterano: 8 } }
        }
      },
      {
        label: 'Volcarte en el fútbol hasta caer rendido',
        outcome: {
          text: 'Entrenas doble cada tarde para no pensar. El balón entra cada vez mejor, pero la tristeza no se va.',
          effects: { attributes: { finishing: 1 }, trust: 2, morale: -6 }
        }
      }
    ]
  },
  {
    id: 'juv-filial',
    category: 'juvenil',
    maxAge: 21,
    // Bajar al filial para coger minutos: no si ya juegas siempre.
    notRegularStarter: true,
    title: 'Partido con el filial',
    text: 'Entrenas toda la semana con el primer equipo, pero apenas juegas. El míster te propone bajar el domingo con el filial para coger ritmo: "Allí vas a tener noventa minutos".',
    options: [
      {
        label: 'Bajar y comerte el partido',
        check: {
          attribute: 'finishing',
          difficulty: 10,
          success: {
            text: 'Dos goles y una asistencia en un campo de césped artificial. El lunes, el míster te nombra en la charla.',
            effects: { trust: 7, morale: 5 }
          },
          failure: {
            text: 'Te desesperas en un campo embarrado y te expulsan por protestar. El informe llega al despacho del míster.',
            effects: { trust: -5, morale: -5 }
          }
        }
      },
      {
        label: 'Negarte: tu sitio está en el primer equipo',
        outcome: {
          text: 'El míster asiente sin decir nada. Pasas el domingo en la grada y unas cuantas semanas en su lista negra.',
          effects: { trust: -7, morale: 3 }
        }
      },
      {
        label: 'Bajar, pero sin dejar de entrenar con los mayores',
        check: {
          attribute: 'stamina',
          difficulty: 11,
          success: {
            text: 'Doble ración de fútbol: sesiones con los mayores y partido con el filial. Acabas la semana reventado y con más fondo que nunca.',
            effects: { attributes: { stamina: 1 }, trust: 3 }
          },
          failure: {
            text: 'A la tercera semana el cuerpo dice basta. Una sobrecarga te deja unos días en la camilla.',
            effects: { injury: { matches: 1, zone: 'muscular', attributeLoss: false }, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'juv-redes',
    category: 'juvenil',
    once: true,
    maxAge: 21,
    title: 'El club quiere tus redes',
    text: 'Desde que saliste en la tele te paran por la calle, y tus redes han pasado de doscientos seguidores a medio millón. Tras el escándalo de un chaval del filial, el club quiere llevar tus cuentas.',
    options: [
      {
        label: 'Dejar tus redes en manos del club',
        outcome: {
          text: 'Publicaciones correctas, sin una falta de ortografía y sin alma. Tus seguidores se aburren; el director de comunicación duerme tranquilo.',
          effects: { trust: 5, reputation: -3 }
        }
      },
      {
        label: 'Seguir llevándolas tú, tras un curso de medios',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Aprendes qué decir y qué callar. Tus vídeos del día a día se convierten en los más vistos del club.',
            effects: { reputation: 6, morale: 4, trust: 2 }
          },
          failure: {
            text: 'A las dos semanas contestas a un troll a las tres de la mañana. Capturas, polémica y una charla larga con el director de comunicación.',
            effects: { reputation: -4, trust: -5 }
          }
        }
      },
      {
        label: 'Cerrar las cuentas y desaparecer',
        outcome: {
          text: 'Lo borras todo. La prensa habla de un chico "misterioso" y tú vuelves a dormir ocho horas.',
          effects: { morale: 6, reputation: -5, trust: 2 }
        }
      }
    ]
  },
  {
    id: 'juv-padre-agente',
    category: 'juvenil',
    once: true,
    maxAge: 21,
    title: 'Papá, agente',
    text: 'Tu padre ha dejado su trabajo para "llevar tu carrera". Llama cada semana al director deportivo para pedir más minutos para ti, y en el club ya hacen chistes.',
    options: [
      {
        label: 'Dejarle hacer: nadie te cuida como él',
        outcome: {
          text: 'Tu padre sigue llamando a los despachos. En casa todo es felicidad; en el club, cada vez que suena el teléfono, alguien suspira.',
          effects: { morale: 6, trust: -6 }
        }
      },
      {
        label: 'Fichar a un agente profesional y hablar con él',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Se lo explicas con cariño en la cocina de casa: necesitas un padre, no un agente. Te abraza, y el lunes llama un profesional.',
            effects: { morale: 4, trust: 5 }
          },
          failure: {
            text: 'Se lo toma como una traición. La cena acaba en silencio y tu padre deja de ir a verte durante una temporada.',
            effects: { morale: -8, trust: 4 }
          }
        }
      },
      {
        label: 'Que él lleve tu dinero y un agente, los despachos',
        outcome: {
          text: 'Tu padre controla las cuentas al céntimo y el agente habla con el club. Todos contentos, hasta que llega la factura del agente.',
          effects: { money: -15000, morale: 3, trust: 3 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Etapa veterana (desde 30 años)
  // -------------------------------------------------------------------------
  {
    id: 'vet-segundo-entrenador',
    category: 'veterano',
    once: true,
    minAge: 31,
    title: 'Medio jugador, medio técnico',
    text: 'El míster te pide algo más que goles: que corrijas a los delanteros jóvenes en los entrenamientos y que le cuentes cómo está el vestuario. "Tú ya piensas como un entrenador".',
    options: [
      {
        label: 'Aceptar los dos encargos',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Corriges sin humillar y escuchas sin chivarte. Los jóvenes te buscan y el míster te consulta antes de cada partido.',
            effects: { trust: 8, attributes: { leadership: 1 }, teammates: { joven: 6 } }
          },
          failure: {
            text: 'En el vestuario se corre la voz: eres "el topo del míster". Las conversaciones se cortan cuando entras.',
            effects: { trust: 3, morale: -5, teammates: { todos: -6 } }
          }
        }
      },
      {
        label: 'Ayudar en el campo, pero sin contarle nada del vestuario',
        outcome: {
          text: 'Le dejas claro dónde está la línea. Al míster no le hace gracia, pero los jóvenes mejoran y el grupo te respeta.',
          effects: { trust: -2, morale: 3, teammates: { todos: 5 } }
        }
      },
      {
        label: '"Todavía soy jugador, míster"',
        outcome: {
          text: 'Te centras en tus goles. El míster lo acepta, aunque deja de pedirte opinión.',
          effects: { trust: -4, morale: 4 }
        }
      }
    ]
  },
  {
    id: 'vet-rotaciones',
    category: 'veterano',
    once: true,
    minAge: 31,
    title: 'Setenta y dos horas',
    text: 'Antes te recuperabas en una noche; ahora necesitas tres días. Los médicos proponen que descanses en los partidos entre semana. Nunca has visto un partido desde el banquillo por gusto.',
    options: [
      {
        label: 'Aceptar las rotaciones',
        outcome: {
          text: 'Juegas menos y llegas mejor. Te duele ver al chaval en tu sitio los miércoles, pero el domingo vuelas.',
          effects: { trust: 4, morale: -4, attributes: { physique: 1 } }
        }
      },
      {
        label: 'Jugarlo todo, como siempre',
        check: {
          attribute: 'stamina',
          difficulty: 13,
          success: {
            text: 'Partido tras partido, tu cuerpo aguanta. Los preparadores revisan los datos dos veces: no se lo explican.',
            effects: { trust: 6, morale: 6, reputation: 3, attributes: { physique: 1 } }
          },
          failure: {
            text: 'En el tercer partido en siete días se te rompe el isquiotibial. Los médicos ni siquiera te dicen "te lo dijimos".',
            effects: {
              injury: { matches: 4, zone: 'muscular' },
              trust: -4,
              morale: -6,
              attributes: { physique: -1, stamina: -1 }
            }
          }
        }
      },
      {
        label: 'Montarte un centro de recuperación en casa',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Crioterapia, botas de presoterapia y un fisio a domicilio. Te recuperas como a los veinticinco.',
            effects: { money: -45000, morale: 5, trust: 3 }
          },
          failure: {
            text: 'Mucha máquina y poca paciencia. Al mes sigues igual de cargado y con la cuenta bastante más vacía.',
            effects: { money: -45000, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'vet-ultima-oportunidad',
    category: 'veterano',
    once: true,
    minAge: 32,
    tiers: ['grande', 'medio'],
    title: 'Quizá la última',
    text: 'Esta temporada el equipo sueña con un título. A tu edad sabes que quizá no haya otra oportunidad, pero el míster duda entre tú y el delantero joven que llega en racha.',
    options: [
      {
        label: 'Ir al despacho del míster a pedirle la titularidad',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'Le hablas de las finales que has jugado y de las que perdiste. Te escucha, asiente y escribe tu nombre en la pizarra.',
            effects: { trust: 5, morale: 8 }
          },
          failure: {
            text: 'Te escucha con educación y te pide que respetes sus decisiones. Sales del despacho sintiéndote viejo.',
            effects: { trust: -5, morale: -6 }
          }
        }
      },
      {
        label: 'Aceptar el banquillo y preparar al chaval',
        outcome: {
          text: 'Le cuentas cómo se mueven los centrales rivales y cómo se respira en un partido grande. En la previa, el chaval te dedica el partido.',
          effects: { trust: 5, morale: -3, reputation: 3, teammates: { joven: 10 } }
        }
      },
      {
        label: 'Ensayar penaltis cada tarde por si hay tanda',
        check: {
          attribute: 'penalties',
          difficulty: 11,
          success: {
            text: 'Cien penaltis cada tarde. El míster te ve y te pone el primero de la lista: "Si llegamos a la tanda, empiezas tú".',
            effects: { trust: 4, morale: 5, attributes: { penalties: 1 } }
          },
          failure: {
            text: 'Fallas más de los que metes y el portero suplente no para de reírse. El míster toma nota, y no para bien.',
            effects: { trust: -3, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'vet-memorias',
    category: 'veterano',
    once: true,
    minAge: 32,
    title: 'Tus memorias',
    text: 'Una editorial te ofrece {dinero:150000} por tus memorias. Solo pone una condición: que cuentes lo que pasa de verdad en los vestuarios. "Sin secretos no hay libro".',
    options: [
      {
        label: 'Contarlo todo',
        outcome: {
          text: 'El libro arrasa y las tertulias no hablan de otra cosa. Medio vestuario, el de ahora y el de antes, deja de cogerte el teléfono.',
          effects: { money: 300000, reputation: 6, trust: -20, teammates: { todos: -10 } }
        }
      },
      {
        label: 'Escribir una versión limpia por menos dinero',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'La editorial acepta un libro sobre esfuerzo y familia. Vende menos, pero nadie te retira el saludo.',
            effects: { money: 60000, reputation: 3, morale: 4 }
          },
          failure: {
            text: 'La editorial rompe el trato y filtra que "no tenías nada interesante que contar".',
            effects: { reputation: -3, morale: -4 }
          }
        }
      },
      {
        label: 'Rechazarlo: lo del vestuario se queda en el vestuario',
        outcome: {
          text: 'Tus compañeros se enteran de la oferta que has rechazado. En la siguiente cena de equipo, toda la mesa brinda por ti.',
          effects: {
            morale: 2,
            teammates: { todos: 6 },
            trust: 5,
            attributes: { composure: 1, leadership: 1 }
          }
        }
      }
    ]
  },
  {
    id: 'vet-jugador-del-pasado',
    category: 'veterano',
    once: true,
    minAge: 31,
    title: '"Un jugador del pasado"',
    text: 'El joven delantero de moda de un rival dice en una entrevista que eres "un jugador del pasado" y que el fútbol de ahora "va demasiado rápido para algunos". Os enfrentáis el domingo.',
    options: [
      {
        label: 'Responderle en el campo',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Gol y celebración tranquila, señalándote las canas. El vídeo da la vuelta al país.',
            effects: { goals: 1, reputation: 7, morale: 6 }
          },
          failure: {
            text: 'Él marca y tú no. Al acabar se te acerca a pedirte la camiseta con una sonrisa que duele.',
            effects: { reputation: -4, morale: -6 }
          }
        }
      },
      {
        label: 'Contestarle con humor en la previa',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: '"Yo también iba rápido a su edad. Luego aprendí a llegar antes". La frase se queda para siempre.',
            effects: { reputation: 6, morale: 3 }
          },
          failure: {
            text: 'El chiste suena a rencor de viejo. Las redes se ponen de su lado.',
            effects: { reputation: -4, morale: -2 }
          }
        }
      },
      {
        label: 'Escribirle en privado para invitarle a un café',
        outcome: {
          text: 'Te contesta avergonzado: la frase estaba sacada de contexto. Le das un par de consejos y te ganas un admirador, aunque la prensa dice que no te has atrevido a responder.',
          effects: { morale: 4, reputation: -2, attributes: { leadership: 1 } }
        }
      }
    ]
  },
  {
    id: 'vet-elecciones',
    category: 'veterano',
    once: true,
    minAge: 31,
    title: 'Elecciones en el club',
    text: 'El presidente se presenta a la reelección y quiere que salgas en su vídeo de campaña. A cambio, te promete la dirección deportiva cuando te retires. Media afición quiere echarlo.',
    options: [
      {
        label: 'Salir en el vídeo',
        outcome: {
          text: 'El presidente te abraza delante de las cámaras. La mitad de la grada te aplaude; la otra mitad te pita en el siguiente partido en casa.',
          effects: { morale: 4, fans: -8, flags: { futureDirector: true } }
        }
      },
      {
        label: 'Pedir la promesa por escrito antes de nada',
        check: {
          attribute: 'composure',
          difficulty: 13,
          success: {
            text: 'El presidente firma un documento privado. Sales en el vídeo con una sonrisa sincera y el futuro asegurado.',
            effects: { morale: 6, fans: -5, flags: { futureDirector: true } }
          },
          failure: {
            text: 'Al presidente no le gusta que desconfíen de él. Retira la oferta y elige a otro veterano para el vídeo.',
            effects: { morale: -4 }
          }
        }
      },
      {
        label: 'Mantenerte neutral: tú juegas para la afición',
        outcome: {
          text: 'Dices en rueda de prensa que el club es de los socios. La grada lo celebra; el presidente deja de saludarte.',
          effects: { fans: 8, reputation: 3, morale: -2 }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Fichajes y club nuevo
  // -------------------------------------------------------------------------
  {
    id: 'fich-presentacion',
    category: 'fichaje',
    context: { newClub: true },
    title: 'Tu presentación',
    text: 'Día de tu presentación. Unos miles de aficionados han venido al estadio a verte con la camiseta nueva, y el jefe de prensa te susurra al oído: "Bésate el escudo, les encanta".',
    options: [
      {
        label: 'Besar el escudo',
        outcome: {
          text: 'La grada ruge y la foto abre las portadas. En las redes, alguien rescata otra de hace un año besando un escudo distinto.',
          effects: { fans: 8, reputation: -3, morale: 3 }
        }
      },
      {
        label: 'Hacer una exhibición de toques',
        check: {
          attribute: 'dribbling',
          difficulty: 10,
          success: {
            text: 'Toques, una rabona y el balón a la grada. El vídeo se comparte más que el comunicado oficial del fichaje.',
            effects: { fans: 6, reputation: 4, morale: 4 }
          },
          failure: {
            text: 'Se te escapa al tercer toque y rueda hasta las vallas publicitarias. Las risas se oyen hasta en la tele.',
            effects: { fans: -3, reputation: -3, morale: -4 }
          }
        }
      },
      {
        label: 'Unas palabras sencillas: "Vengo a trabajar"',
        outcome: {
          text: 'Ni besos ni toques. A la grada le sabe a poco, pero el míster lo ve desde el palco y sonríe.',
          effects: { trust: 5, fans: -3 }
        }
      }
    ]
  },
  {
    id: 'fich-dorsal',
    category: 'fichaje',
    once: true,
    context: { newClub: true },
    teammate: { role: 'veterano' },
    title: 'El número de siempre',
    text: 'Tu dorsal de toda la vida lo lleva {veterano}, que lleva años en el club. El utillero te enseña los que quedan libres: el 27 o el 34.',
    options: [
      {
        label: 'Pedirle el número a {veterano}',
        check: {
          attribute: 'leadership',
          difficulty: 11,
          success: {
            text: 'Se lo pides con respeto delante del grupo. Se quita la camiseta y te la da: "Hónralo".',
            effects: { morale: 6, trust: 2, teammates: { veterano: 6 } }
          },
          failure: {
            text: 'Te mira como si le hubieras pedido las llaves de su casa: "Gánatelo primero". El vestuario toma nota.',
            effects: { morale: -4, trust: -2, teammates: { veterano: -10 } }
          }
        }
      },
      {
        label: 'Ofrecerle una donación a la causa que él elija',
        outcome: {
          text: '{dinero:10000} para la fundación de su pueblo. Te da el número y un abrazo, y la historia llega a la prensa.',
          effects: { money: -10000, morale: 4, reputation: 2, teammates: { veterano: 6 } }
        }
      },
      {
        label: 'Coger el 27 y hacerlo tuyo',
        outcome: {
          text: 'Un número sin historia. Te prometes que dentro de unos años los niños lo llevarán a la espalda.',
          effects: { trust: 3, morale: -2, fans: 3 }
        }
      }
    ]
  },
  {
    id: 'fich-ciudad-nueva',
    category: 'fichaje',
    once: true,
    context: { newClub: true },
    title: 'Una casa en la ciudad nueva',
    text: 'Primera semana en la ciudad. Tu agente te enseña tres opciones: un ático en pleno centro, una casa tranquila junto a la ciudad deportiva o seguir en el hotel hasta conocer los barrios.',
    options: [
      {
        label: 'El ático del centro',
        outcome: {
          text: 'Restaurantes, ambiente y aficionados en el portal. Te sientes de la ciudad desde el primer día, aunque duermes menos de lo que deberías.',
          effects: { money: -40000, fans: 5, morale: 4, trust: -3 }
        }
      },
      {
        label: 'La casa junto a la ciudad deportiva',
        outcome: {
          text: 'Diez minutos al entrenamiento y silencio absoluto. Rindes, pero la ciudad sigue siendo una desconocida.',
          effects: { money: -30000, trust: 5, morale: -3 }
        }
      },
      {
        label: 'Seguir en el hotel y patearte los barrios',
        check: {
          attribute: 'leadership',
          difficulty: 10,
          success: {
            text: 'Comes en los bares de la afición y charlas con todo el mundo. Al mes, te paran por la calle para invitarte a un café.',
            effects: { money: -8000, fans: 7, morale: 4 }
          },
          failure: {
            text: 'Hotel, entrenamiento y hotel. Al mes, la soledad de la habitación pesa más que cualquier partido.',
            effects: { money: -8000, morale: -6 }
          }
        }
      }
    ]
  },
  {
    id: 'fich-llamada-director',
    category: 'fichaje',
    once: true,
    minSeason: 2,
    title: 'Una llamada que no debería existir',
    text: 'Medianoche. Te llama el director deportivo de un rival directo: "No me cuelgues. Sé lo que cobras y sé lo que vales". Hablar con un jugador con contrato sin permiso de su club está prohibido.',
    options: [
      {
        label: 'Colgar y contárselo a tu presidente',
        outcome: {
          text: 'El presidente lo denuncia ante la liga. La historia se filtra y la afición te canta en el siguiente partido, pero en los despachos ya saben que contigo no se negocia.',
          effects: { trust: 4, fans: 7, reputation: -2 }
        }
      },
      {
        label: 'Quedar con él en secreto',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Cena discreta en un pueblo de la costa. Nadie os ve, y tu agente ya tiene un as en la manga para la próxima negociación.',
            effects: { reputation: 5, morale: 4 }
          },
          failure: {
            text: 'Un aficionado os fotografía en el restaurante. La foto ocupa todas las portadas a la mañana siguiente.',
            effects: { fans: -10, trust: -6, reputation: 2 }
          }
        }
      },
      {
        label: 'Usar la llamada para pedirle una mejora a tu club',
        check: {
          attribute: 'leadership',
          difficulty: 13,
          success: {
            text: 'Le cuentas la llamada al presidente sin dar nombres. Al día siguiente tienes sobre la mesa una prima de {dinero:60000}.',
            effects: { money: 60000, trust: -2 }
          },
          failure: {
            text: 'El presidente se huele el farol: "Si te quieres ir, que paguen la cláusula". El ambiente se enfría.',
            effects: { trust: -6, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'fich-clausula',
    category: 'fichaje',
    once: true,
    minSeason: 2,
    tiers: ['medio', 'modesto'],
    title: 'Tu cláusula, en portada',
    text: 'Un periódico asegura que uno de los grandes del país pagará tu cláusula en verano. El presidente te cita en su despacho: te ofrece una prima de fidelidad si dices en público que te quedas.',
    options: [
      {
        label: 'Aceptar la prima y desmentirlo',
        outcome: {
          text: 'Dices que aquí eres feliz y cobras la prima. La afición respira; el grande, según la prensa, mira hacia otro lado.',
          effects: { money: 50000, fans: 7, trust: 3, reputation: -4 }
        }
      },
      {
        label: 'No decir nada y dejar que hablen',
        outcome: {
          text: 'Tu silencio llena tertulias y tu valor de mercado no para de subir. En la grada empiezan a mirarte como a alguien de paso.',
          effects: { reputation: 6, fans: -7, trust: -3 }
        }
      },
      {
        label: 'Pedir la prima sin prometer que te quedas',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Le sostienes la mirada al presidente hasta que cede: la prima a cambio de un simple "estoy centrado aquí".',
            effects: { money: 30000, reputation: 3, morale: 3 }
          },
          failure: {
            text: 'El presidente entiende que ya tienes las maletas hechas y retira la oferta.',
            effects: { trust: -5, fans: -4, morale: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'fich-mercado-invierno',
    shelved: 'Sin cesiones todavía: vuelve cuando las cesiones estén en el juego.',
    category: 'fichaje',
    minSeason: 2,
    // Te quieren cedido para que juegues: no si ya eres titular.
    notRegularStarter: true,
    title: 'Último día de mercado',
    text: 'Último día del mercado de invierno. Tu agente te llama: un club de la parte baja te quiere cedido hasta junio para que juegues. Tu club no te dejará salir sin fichar antes un sustituto, y el plazo cierra a medianoche.',
    options: [
      {
        label: 'Presionar al club para que te deje salir',
        check: {
          attribute: 'leadership',
          difficulty: 12,
          success: {
            text: 'El club busca un sustituto contrarreloj y la operación muere a las doce menos dos. Pero el míster ha entendido el mensaje y te promete minutos.',
            effects: { trust: 3, morale: 4 }
          },
          failure: {
            text: 'El club se niega en redondo y todo el vestuario se entera de que querías irte.',
            effects: { trust: -7, morale: -4, teammates: { todos: -3 } }
          }
        }
      },
      {
        label: 'Quedarte y pelear por tu sitio',
        outcome: {
          text: 'Cuelgas a tu agente y te vas al gimnasio. A la mañana siguiente, el míster ya sabe lo que has rechazado.',
          effects: { trust: 6, morale: -3 }
        }
      },
      {
        label: 'Pedirle al míster una explicación sincera',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Te lo explica con datos: estás más cerca de lo que crees. Sales del despacho con un plan y ganas de verdad.',
            effects: { trust: 4, morale: 5 }
          },
          failure: {
            text: 'La charla acaba en reproches y el sábado no entras ni en la convocatoria.',
            effects: { trust: -5, morale: -4 }
          }
        }
      }
    ]
  },
  {
    id: 'fich-vuelta-casa',
    category: 'fichaje',
    once: true,
    minSeason: 3,
    context: { abroad: true },
    title: 'La llamada de casa',
    text: 'El club del que eras socio de niño, en tu país, quiere repatriarte. Su presidente lo ha dicho en la radio: "Le esperamos con los brazos abiertos". En tu club actual no ha sentado nada bien.',
    options: [
      {
        label: 'Decir que algún día volverás',
        outcome: {
          text: 'En tu país lo celebran como un fichaje. Aquí, en la grada, alguien cuelga una pancarta: "Pues vete ya".',
          effects: { morale: 6, reputation: 3, fans: -8 }
        }
      },
      {
        label: 'Dejar claro que tu sitio está aquí',
        outcome: {
          text: 'Lo dices a pie de campo, con el escudo en el pecho. La grada te lo agradece; en tu país, alguno te llama desagradecido.',
          effects: { fans: 8, trust: 3, morale: -3 }
        }
      },
      {
        label: 'Llamar a su presidente y pedirle discreción',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Quedáis en no volver a hablar en público. La puerta sigue abierta y aquí nadie se entera.',
            effects: { morale: 4, trust: 2 }
          },
          failure: {
            text: 'La llamada se filtra y en tu club creen que ya estás negociando tu vuelta.',
            effects: { trust: -6, fans: -6 }
          }
        }
      }
    ]
  }
]
