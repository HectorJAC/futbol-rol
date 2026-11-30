import type { MatchMoment } from './matchTypes'

/** v0.19 · Jugadas de partido importante nuevas: 22 normales y 5 de balón parado. */
export const MORE_MOMENTS: readonly MatchMoment[] = [
  // -------------------------------------------------------------------------
  // Inicio
  // -------------------------------------------------------------------------
  {
    id: 'inicio-regalo-del-central',
    title: 'El regalo del central',
    text: 'Minuto 3. El central de {rival} controla mal un pase atrás y el balón se le escapa un metro. Has visto mil regalos así en tu carrera y estás justo a su lado.',
    youngText:
      'Minuto 3. El central de {rival} controla mal un pase atrás y el balón se le escapa un metro. Todavía te tiemblan las piernas por los nervios, pero estás justo a su lado.',
    phase: 'inicio',
    options: [
      {
        label: 'Robarla y disparar de primeras',
        check: {
          attribute: 'finishing',
          difficulty: 11,
          success: {
            text: 'Le pisas el balón y, sin pensarlo, la cruzas raso. Gol antes de que medio estadio se haya sentado.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Te precipitas y el disparo se estrella en el lateral de la red. El central respira.',
            effects: {}
          }
        }
      },
      {
        label: 'Robarla y servírsela al extremo, que entra solo',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Levantas la cabeza y se la pones al extremo en bandeja. Solo tiene que empujarla.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'El pase se te va largo y el portero de {rival} lo atrapa en su salida.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Plantarte ante el portero y regatearlo',
        check: {
          attribute: 'dribbling',
          difficulty: 13,
          success: {
            text: 'Te plantas solo, amagas, sientas al portero y entras con el balón hasta la red. La grada de {club} enloquece.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El central se rehace, te alcanza y te la quita por detrás. {rival} sale a la contra y marca.',
            effects: { opponentGoals: 1, trust: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'inicio-cesion-corta',
    title: 'Cesión corta',
    text: 'Minuto 8. Una cesión blandita obliga al portero de {rival} a salir del área a por el balón. El míster os ha pedido no saltar a presionar tan pronto, pero lo tienes a diez metros.',
    phase: 'inicio',
    options: [
      {
        label: 'Saltar a por él y tapar el despeje',
        check: {
          attribute: 'pace',
          difficulty: 12,
          success: {
            text: 'Llegas en el momento justo: el despeje te rebota en la espinilla y entra mansamente en la portería vacía.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Llegas tarde, el portero te deja atrás con un amago y {rival} sale jugando con tu equipo descolocado. El míster no dice nada; no hace falta.',
            effects: { trust: -4 }
          }
        }
      },
      {
        label: 'Correr en curva y obligarle a usar la pierna mala',
        check: {
          attribute: 'offTheBall',
          difficulty: 11,
          success: {
            text: 'Le cierras el pie bueno y su despeje con la otra pierna sale mordido. Lo caza tu mediocentro y la cuela desde lejos.',
            effects: { teamGoals: 1, trust: 3 }
          },
          failure: {
            text: 'Te ve venir, cambia de pie y la manda a cuarenta metros. Has corrido para nada.',
            effects: {}
          }
        }
      },
      {
        label: 'Hacer caso al míster y mantener la posición',
        outcome: {
          text: 'Te quedas en tu sitio. {rival} sale en largo y el bloque de {club} sigue intacto. El míster asiente.',
          effects: { trust: 3 }
        }
      }
    ]
  },
  {
    id: 'inicio-pared-en-la-frontal',
    title: 'Pared en la frontal',
    text: 'Minuto 11. Recibes en la frontal con dos centrales de {rival} delante. El mediapunta se ofrece a tu derecha y el mediocentro llega lanzado desde atrás.',
    phase: 'inicio',
    options: [
      {
        label: 'Tirar la pared con el mediapunta',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'Toque, devolución al hueco y definición por bajo ante la salida del portero. Pared de manual.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El central adivina la devolución y corta el balón con la punta de la bota.',
            effects: {}
          }
        }
      },
      {
        label: 'Disparar de primeras desde la frontal',
        check: {
          attribute: 'finishing',
          difficulty: 13,
          success: {
            text: 'No le das tiempo a nadie: disparo seco, raso, junto al poste. Gol.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El disparo rebota en un central y se pierde por la línea de fondo. Saque de puerta.',
            effects: {}
          }
        }
      },
      {
        label: 'Dejarla pasar para el mediocentro',
        check: {
          attribute: 'offTheBall',
          difficulty: 10,
          success: {
            text: 'Abres las piernas, los dos centrales se van contigo y el balón le llega limpio al mediocentro, que la clava.',
            effects: { teamGoals: 1, trust: 5 }
          },
          failure: {
            text: 'Tu compañero no esperaba el dejado y el balón se le escapa. La grada murmura.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'inicio-cabezazo-en-plancha',
    title: 'En plancha',
    text: 'Minuto 15. El extremo se va de su par y mete un centro tenso, a la altura de la rodilla, justo entre el portero y los centrales de {rival}.',
    phase: 'inicio',
    options: [
      {
        label: 'Lanzarte en plancha de cabeza',
        check: {
          attribute: 'heading',
          difficulty: 12,
          success: {
            text: 'Te tiras en plancha y la cabeceas a un palmo del césped. Gol de los que duelen... y se celebran.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Llegas un palmo tarde y acabas comiendo césped. El central despeja con el pie.',
            effects: {}
          }
        }
      },
      {
        label: 'Esperar a que baje y rematar con el pie',
        check: {
          attribute: 'finishing',
          difficulty: 11,
          success: {
            text: 'Ajustas la carrera y la empalas con el interior. A la red.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Mientras esperas, el central se anticipa y te la saca de debajo de las botas.',
            effects: {}
          }
        }
      },
      {
        label: 'Arrastrar al central y dejarla al segundo palo',
        check: {
          attribute: 'offTheBall',
          difficulty: 11,
          success: {
            text: 'Tu carrera se lleva al central y el balón cruza hasta el segundo palo, donde el otro extremo empuja a gol.',
            effects: { teamGoals: 1, trust: 5 }
          },
          failure: {
            text: 'Nadie llega al segundo palo y el balón se pierde por la banda.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'inicio-saque-rapido',
    title: 'Saque de banda rápido',
    text: 'Minuto 19. El balón sale por la banda cerca del córner y los defensas de {rival} se quedan protestando al árbitro. Lo tienes a tus pies.',
    phase: 'inicio',
    options: [
      {
        label: 'Sacar rápido tú mismo y buscar la devolución',
        check: {
          attribute: 'offTheBall',
          difficulty: 11,
          success: {
            text: 'Sacas al extremo antes de que nadie reaccione, te la devuelve dentro del área y la cruzas por bajo. Gol mientras siguen protestando.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Sacas tan deprisa que el árbitro pita saque mal hecho. Banda para {rival}.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Dársela al lateral y entrar al área a rematar',
        check: {
          attribute: 'heading',
          difficulty: 11,
          success: {
            text: 'El lateral la lanza larga al primer palo y la peinas hacia atrás. Tu compañero la empuja a placer.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El portero de {rival} sale por alto y atrapa el balón con autoridad.',
            effects: {}
          }
        }
      },
      {
        label: 'Esperar a que tu equipo se coloque',
        outcome: {
          text: 'Dejas pasar el momento. {rival} se ordena y la jugada muere en un pase atrás.',
          effects: { trust: 2 }
        }
      }
    ]
  },
  {
    id: 'inicio-taconazo',
    title: 'El taconazo',
    text: 'Minuto 24. Un centro raso te llega por detrás justo cuando entras al área pequeña de espaldas a la portería. Un compañero entra solo por el otro lado.',
    phase: 'inicio',
    options: [
      {
        label: 'Taconazo a la red',
        check: {
          attribute: 'finishing',
          difficulty: 13,
          success: {
            text: 'Un toque de tacón y el balón se cuela entre las piernas del portero. Gol de los que salen en todos los resúmenes.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El tacón sale mordido y muere en las manos del portero. Tu compañero, solo, te mira con los brazos abiertos.',
            effects: { trust: -3 }
          }
        }
      },
      {
        label: 'Frenar, girarte y disparar',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Paras el balón con la suela, te giras con calma y la colocas junto al palo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Mientras te giras, el central de {rival} se echa encima y bloquea el disparo.',
            effects: {}
          }
        }
      },
      {
        label: 'Cederla de primeras al compañero solo',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Un toque de primeras, suave, a su carrera. Tu compañero la empuja a puerta vacía y te señala.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La cesión se queda corta y un defensa la despeja sobre la línea.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'inicio-pelotazo-del-portero',
    title: 'El pelotazo',
    text: 'Minuto 29. El portero de {club} saca en largo y el balón bota entre tú y el último central de {rival}. El portero rival duda si salir.',
    phase: 'inicio',
    options: [
      {
        label: 'Ganar el bote y picarla por encima del portero',
        check: {
          attribute: 'composure',
          difficulty: 13,
          success: {
            text: 'Te anticipas al central, dejas que bote una vez y la picas por encima del portero, que se queda a medio camino. Gol.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'La vaselina sale demasiado larga y se marcha por encima del larguero.',
            effects: {}
          }
        }
      },
      {
        label: 'Meter el cuerpo, aguantar y esperar a los tuyos',
        check: {
          attribute: 'physique',
          difficulty: 11,
          success: {
            text: 'Le ganas la posición al central, aguantas de espaldas y se la dejas al mediapunta, que la coloca junto al palo.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El central te empuja con todo su peso y se queda con el balón. Saca jugando {rival}.',
            effects: {}
          }
        }
      },
      {
        label: 'Pelearla de cabeza antes de que bote',
        check: {
          attribute: 'heading',
          difficulty: 12,
          success: {
            text: 'Saltas antes que nadie y la peinas por encima del portero, que había salido a por ella. Gol de cabeza desde fuera del área.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Chocáis cabeza con cabeza y te llevas la peor parte. Te levantas mareado.',
            effects: {}
          }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Medio
  // -------------------------------------------------------------------------
  {
    id: 'medio-marcar-al-pivote',
    title: 'La sombra del cerebro',
    text: 'Minuto 31. El mediocentro de {rival} lo está moviendo todo. El míster te hace un gesto: quiere que te olvides un rato del área y le hagas la sombra.',
    phase: 'medio',
    options: [
      {
        label: 'Obedecer y pegarte a él como una lapa',
        check: {
          attribute: 'stamina',
          difficulty: 11,
          success: {
            text: 'Le persigues por todo el campo. {rival} se queda sin ideas y el míster te aplaude desde la banda.',
            effects: { trust: 6 }
          },
          failure: {
            text: 'A los diez minutos te falta el aire. Se te escapa una sola vez y su pase acaba en gol de {rival}.',
            effects: { opponentGoals: 1, trust: -3 }
          }
        }
      },
      {
        label: 'Quedarte arriba a esperar tu balón',
        check: {
          attribute: 'offTheBall',
          difficulty: 12,
          success: {
            text: 'Desobedeces, pero cuando llega el balón estás donde tienes que estar. Gol. El míster lo celebra... con la boca pequeña.',
            effects: { playerGoals: 1, trust: -2 }
          },
          failure: {
            text: 'El balón no llega nunca y el mediocentro de {rival} campa a sus anchas. El míster te señala con el dedo.',
            effects: { trust: -6 }
          }
        }
      },
      {
        label: 'Saltar a robarle en cuanto reciba',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Le llegas por la espalda en el primer control y se la quitas limpia. Conduces y das el pase de gol.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'Llegas tarde y te lo llevas por delante. Amarilla para ti y falta peligrosa para {rival}.',
            effects: { trust: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'medio-rechace-del-palo',
    title: 'Al palo',
    text: 'Minuto 36. Tu disparo cruzado se estrella en el poste y el balón vuelve hacia el área pequeña. El portero de {rival} está en el suelo y un central corre a por el rechace.',
    phase: 'medio',
    options: [
      {
        label: 'Lanzarte a por el rechace',
        check: {
          attribute: 'pace',
          difficulty: 11,
          success: {
            text: 'Llegas un instante antes que el central y la empujas con la puntera. Esta vez sí.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El central llega primero y la revienta fuera del estadio. Te quedas mirando el poste.',
            effects: {}
          }
        }
      },
      {
        label: 'Cargar al central y forzar su error',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Le cargas con el hombro justo cuando va a despejar y el balón le rebota en la espinilla hacia su propia portería. Autogol, pero el mérito es tuyo.',
            effects: { teamGoals: 1, trust: 3 }
          },
          failure: {
            text: 'El árbitro ve la carga y pita falta. Encima te ganas una bronca.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Ceder atrás para el extremo, mejor colocado',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'Le ganas la posición al central y tocas atrás para el extremo, que la mete a placer.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La cesión le llega al central, que despeja sin problemas.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'medio-rosca-o-pase',
    title: 'Rosca o pase',
    text: 'Minuto 40. Recortas hacia dentro en la frontal y se te abre el palo largo para el disparo con rosca. Por el otro lado, el lateral de {club} llega solo pidiendo el balón.',
    phase: 'medio',
    options: [
      {
        label: 'Rosca al palo largo',
        check: {
          attribute: 'finishing',
          difficulty: 13,
          success: {
            text: 'El balón sale con efecto, rodea al central y se cuela por el palo largo. El portero ni se mueve.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'La rosca no cierra y se marcha lamiendo el poste. El lateral se lleva las manos a la cabeza.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Abrirla al lateral',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Le pones el balón al lateral, que da dos zancadas y la cruza al palo largo.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'El pase se te va por detrás del lateral y el balón se pierde por la banda.',
            effects: {}
          }
        }
      },
      {
        label: 'Amagar el disparo y recortar otra vez',
        check: {
          attribute: 'dribbling',
          difficulty: 12,
          success: {
            text: 'Amagas, el central se tira al suelo y, con todo el tiempo del mundo, la colocas junto al palo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Un recorte de más y te la quitan. {rival} sale a la contra y marca.',
            effects: { opponentGoals: 1, trust: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'medio-tentacion-de-tirarse',
    title: 'La tentación',
    text: 'Minuto 47. Entras en el área y el central de {rival} te roza la pierna. Llevas años en esto: sabes que si te dejas caer, el árbitro puede picar. También podrías seguir de pie.',
    youngText:
      'Minuto 47. Entras en el área y el central de {rival} te roza la pierna. Un veterano del vestuario te dijo una vez que en estos casos hay que dejarse caer. También podrías seguir de pie.',
    phase: 'medio',
    options: [
      {
        label: 'Seguir de pie y disparar',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Aguantas el contacto, recuperas el equilibrio y la cruzas raso. Gol limpio, y el central se queda pidiendo perdón a su portero.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El roce te desequilibra y el disparo sale flojo, a las manos del portero.',
            effects: {}
          }
        }
      },
      {
        label: 'Dejarte caer y pedir penalti',
        check: {
          attribute: 'composure',
          difficulty: 13,
          success: {
            text: 'Caes con todo el teatro del mundo y el árbitro señala el punto. Penalti y gol de {club}, aunque la grada de {rival} te dedica de todo.',
            effects: { teamGoals: 1 }
          },
          failure: {
            text: 'El árbitro no se lo traga: amarilla por simular, y la grada de {rival} se acuerda de ti el resto de la tarde.',
            effects: { trust: -4 }
          }
        }
      },
      {
        label: 'Aguantar y ceder atrás al que llega',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'Te mantienes en pie, levantas la cabeza y cedes al mediapunta, que la coloca junto al palo.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El central se rehace y corta la cesión.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'medio-contra-con-el-central-encima',
    title: 'Solo con el central detrás',
    text: 'Minuto 53. Arrancas desde el centro del campo con el balón y cuarenta metros por delante. El central de {rival} te persigue y te gana terreno a cada zancada.',
    phase: 'medio',
    options: [
      {
        label: 'Disparar ya, antes de que te alcance',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'Le pegas desde fuera del área sin dejar que se acerque. Entra por el palo corto: el portero no se lo esperaba.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Disparas con prisa y el balón sale desviado. Te quedas con la duda de si había tiempo.',
            effects: {}
          }
        }
      },
      {
        label: 'Frenar en seco y dejar que se pase',
        check: {
          attribute: 'dribbling',
          difficulty: 12,
          success: {
            text: 'Frenas en seco, el central se pasa de frenada y te quedas solo ante el portero. La pones donde quieres.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Frenas, pero él también. Te roba el balón y {rival} sale lanzado.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Cruzarte en su carrera y provocar la falta',
        check: {
          attribute: 'physique',
          difficulty: 11,
          success: {
            text: 'Te cruzas por delante y te derriba. Era el último hombre: roja directa para el central de {rival}.',
            effects: { trust: 4 }
          },
          failure: {
            text: 'Te cruzas, pero el central frena a tiempo y se queda con el balón. El árbitro ni mira.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'medio-portero-adelantado',
    title: 'Portero adelantado',
    text: 'Minuto 57. Un despeje de cabeza te cae a treinta metros de la portería. El portero de {rival} se ha quedado fuera, en el borde de su área.',
    phase: 'medio',
    options: [
      {
        label: 'Vaselina de primeras',
        check: {
          attribute: 'composure',
          difficulty: 13,
          success: {
            text: 'Golpeas por debajo del balón, que sube y sube... y baja justo bajo el larguero. El portero corre de espaldas y no llega.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'La vaselina se queda corta y el portero la atrapa caminando hacia atrás. Risas en la grada de {rival}.',
            effects: {}
          }
        }
      },
      {
        label: 'Controlar y disparar con potencia',
        check: {
          attribute: 'strength',
          difficulty: 12,
          success: {
            text: 'Controlas, levantas la cabeza y le pegas con el empeine antes de que el portero vuelva. A la red.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El control se te va un metro y, cuando disparas, el portero ya está en su sitio.',
            effects: {}
          }
        }
      },
      {
        label: 'Bajarla y jugar con tu equipo',
        outcome: {
          text: 'Bajas el balón y se lo das al mediocentro. {club} sigue con la posesión; la ocasión, ya no.',
          effects: { trust: 2 }
        }
      }
    ]
  },
  {
    id: 'medio-debut-del-canterano',
    title: 'El debut del chaval',
    text: 'Minuto 63. El míster mete a un chaval de diecisiete años de la cantera. Su primer balón te lo da a ti, y te lo da temblando. Ahora vuelve a pedirla.',
    phase: 'medio',
    options: [
      {
        label: 'Devolvérsela y que se suelte',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Se la devuelves, se va de su par y la coloca junto al palo. Su primer gol, y el pase es tuyo.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'Se la devuelves, pero los nervios le pueden: le roban el balón y {rival} sale a la contra. Al chaval se le cae el mundo.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Jugártela tú: no es momento de experimentos',
        check: {
          attribute: 'dribbling',
          difficulty: 12,
          success: {
            text: 'Encaras, te vas de dos y la clavas. El chaval es el primero en llegar a abrazarte.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Pierdes el balón en el regate y el chaval se queda mirando, con la mano todavía levantada.',
            effects: { trust: -2 }
          }
        }
      },
      {
        label: 'Pedirle al capitán que hable con él',
        asCaptain: {
          label: 'Como capitán, hablar con él',
          success:
            'Le pasas el brazo por el hombro y le dices que se olvide de la grada. Diez minutos después, juega como un veterano.',
          failure: 'Le hablas, pero apenas te escucha: tiene la cabeza en otra parte.'
        },
        check: {
          attribute: 'leadership',
          difficulty: 10,
          success: {
            text: 'El capitán le dice cuatro cosas al oído. Diez minutos después, el chaval juega como un veterano y {club} se adueña del balón.',
            effects: { trust: 5 }
          },
          failure: {
            text: 'Da igual quién le hable: el chaval tiene la cabeza en otra parte.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'medio-companero-sin-marcar',
    title: 'Su gol o el tuyo',
    text: 'Minuto 69. El portero de {rival} sale a por ti y te deja medio hueco junto al palo. A tu lado, solo, llega tu compañero de ataque, que lleva once partidos sin marcar.',
    phase: 'medio',
    options: [
      {
        label: 'Disparar tú por el hueco',
        check: {
          attribute: 'finishing',
          difficulty: 13,
          success: {
            text: 'Abres el pie y la cuelas por el hueco. Gol tuyo... y tu compañero aplaude con la boca pequeña.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El portero llega a tocarla con la punta de los dedos. Tu compañero se da la vuelta sin decir nada.',
            effects: { trust: -3 }
          }
        }
      },
      {
        label: 'Regalarle el gol',
        check: {
          attribute: 'shortPassing',
          difficulty: 10,
          success: {
            text: 'Un toque suave hacia él y la empuja a puerta vacía. Se acabó la sequía, y te abraza como si le hubieras salvado la vida.',
            effects: { playerAssists: 1, trust: 6 }
          },
          failure: {
            text: 'El portero se estira, corta el pase y se queda con el balón.',
            effects: {}
          }
        }
      },
      {
        label: 'Amagar el pase y regatear al portero',
        check: {
          attribute: 'dribbling',
          difficulty: 13,
          success: {
            text: 'El portero se va a por la cesión que nunca llega y entras solo hasta la red.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El portero no compra el amago y te quita el balón de los pies.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Final
  // -------------------------------------------------------------------------
  {
    id: 'final-chilena',
    title: 'La chilena',
    text: 'Minuto 71. Un centro desde la derecha se queda atrás, a tu espalda, a la altura perfecta para una chilena. El central de {rival} duda.',
    phase: 'final',
    options: [
      {
        label: 'Intentar la chilena',
        check: {
          attribute: 'finishing',
          difficulty: 14,
          success: {
            text: 'Te elevas de espaldas, conectas la tijera y el balón entra por la escuadra. El estadio tarda un segundo en creérselo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Le das con la espinilla y el balón sale hacia la banda. Aterrizas de espaldas y la grada de {rival} se ríe.',
            effects: {}
          }
        }
      },
      {
        label: 'Bajarla con el pecho y girarte',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'La bajas con el pecho, te giras sin prisa y la colocas lejos del portero.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El control se te va y el central de {rival} se anticipa.',
            effects: {}
          }
        }
      },
      {
        label: 'Devolverla de cabeza hacia el punto de penalti',
        check: {
          attribute: 'heading',
          difficulty: 10,
          success: {
            text: 'La peinas hacia atrás y tu compañero entra al remate de volea. Gol.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La peinada no encuentra a nadie y el portero la atrapa.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'final-eslalon',
    title: 'La jugada de tu vida',
    text: 'Minuto 74. El empate no se mueve. Recibes en tu campo, te giras y ves un pasillo entre los jugadores de {rival}. El extremo te pide el balón en largo por la banda.',
    phase: 'final',
    situations: ['empatando'],
    options: [
      {
        label: 'Arrancar en eslalon hasta el área',
        check: {
          attribute: 'dribbling',
          difficulty: 14,
          success: {
            text: 'Te vas de uno, de dos, de tres. Cuando sale el portero, se la pasas por debajo. Un gol para contarlo durante años.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Te vas de dos, pero el tercero te barre limpiamente y {rival} sale a la contra con tu equipo desordenado. Gol en contra.',
            effects: { opponentGoals: 1, trust: -4 }
          }
        }
      },
      {
        label: 'Lanzar al extremo en largo',
        check: {
          attribute: 'longPassing',
          difficulty: 11,
          success: {
            text: 'Un pase de cuarenta metros a la carrera del extremo, que entra en el área y la cruza. Se rompe el empate.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'El pase sale demasiado largo y se pierde por la línea de fondo.',
            effects: {}
          }
        }
      },
      {
        label: 'Conducir y esperar a que suba el equipo',
        outcome: {
          text: 'Conduces diez metros y abres a banda. {club} sigue con el balón, y el marcador, igual.',
          effects: { trust: 2 }
        }
      }
    ]
  },
  {
    id: 'final-balon-en-la-linea',
    title: 'Sobre la línea',
    text: 'Minuto 77. Has bajado a defender un córner de {rival}. El rechace le cae a su delantero y el remate va hacia la portería vacía. Estás en el palo.',
    phase: 'final',
    options: [
      {
        label: 'Sacarla de cabeza sobre la línea',
        check: {
          attribute: 'heading',
          difficulty: 11,
          success: {
            text: 'Te estiras y la sacas de cabeza justo sobre la línea. El banquillo de {club} lo celebra como un gol.',
            effects: { trust: 6 }
          },
          failure: {
            text: 'La rozas con la coronilla, pero no basta: el balón entra.',
            effects: { opponentGoals: 1 }
          }
        }
      },
      {
        label: 'Lanzarte al suelo con la pierna por delante',
        check: {
          attribute: 'pace',
          difficulty: 12,
          success: {
            text: 'Te tiras al suelo y la sacas con la puntera a un palmo de la línea. Ni tú sabes cómo has llegado.',
            effects: { trust: 7 }
          },
          failure: {
            text: 'Llegas, pero la desvías hacia tu propia portería. Gol en contra, y te llevas las manos a la cara.',
            effects: { opponentGoals: 1, trust: -2 }
          }
        }
      },
      {
        label: 'Plantarte en la línea y taparla con el cuerpo',
        check: {
          attribute: 'physique',
          difficulty: 10,
          success: {
            text: 'Te plantas en la línea y el balón te da en el pecho. Despejado.',
            effects: { trust: 5 }
          },
          failure: {
            text: 'El remate te pega en la rodilla y se cuela por el otro lado.',
            effects: { opponentGoals: 1 }
          }
        }
      }
    ]
  },
  {
    id: 'final-volea-en-la-frontal',
    title: 'Volea',
    text: 'Minuto 80. Un despeje de la defensa de {rival} sube al cielo y cae en la frontal, justo donde estás tú.',
    phase: 'final',
    options: [
      {
        label: 'Volea de primeras',
        check: {
          attribute: 'finishing',
          difficulty: 13,
          success: {
            text: 'Le pegas en el aire, con el empeine, sin dejarla caer. El balón entra como un obús por la escuadra.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'La volea sale a las nubes. Un aficionado de la última fila se queda con el balón de recuerdo.',
            effects: {}
          }
        }
      },
      {
        label: 'Controlar con el pecho y disparar',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'La amortiguas con el pecho, la dejas botar y la colocas raso junto al palo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Mientras la controlas, te cierran entre dos y te la quitan.',
            effects: {}
          }
        }
      },
      {
        label: 'Dejarla de cara para el mediocentro',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'La dejas muerta de un toque para el mediocentro, que llega lanzado y la revienta. Gol.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La dejada se queda corta y un rival la despeja.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'final-esquina-dos-contra-uno',
    title: 'Dos contra ti en la esquina',
    text: 'Minuto 84. {club} gana y te llega un balón junto al banderín del campo rival. El lateral y un central de {rival} se te echan encima a la vez.',
    phase: 'final',
    situations: ['ganando'],
    options: [
      {
        label: 'Proteger el balón y dejar correr el reloj',
        check: {
          attribute: 'physique',
          difficulty: 12,
          success: {
            text: 'Te pegas al banderín, abres los brazos y aguantas a los dos durante una eternidad. Al final el balón les rebota a ellos: saque de banda para {club}.',
            effects: { trust: 6 }
          },
          failure: {
            text: 'Entre los dos te encierran y te la roban. Salen lanzados y {rival} marca a la contra.',
            effects: { opponentGoals: 1, trust: -4 }
          }
        }
      },
      {
        label: 'Buscar el córner rebotándola en sus piernas',
        check: {
          attribute: 'composure',
          difficulty: 11,
          success: {
            text: 'Esperas el momento y le estrellas el balón en la espinilla al lateral. Córner para {club} y otros treinta segundos gastados.',
            effects: { trust: 5 }
          },
          failure: {
            text: 'El balón te rebota a ti y sale por la línea. Saque de puerta para {rival}.',
            effects: {}
          }
        }
      },
      {
        label: 'Escaparte entre los dos hacia el área',
        check: {
          attribute: 'dribbling',
          difficulty: 13,
          success: {
            text: 'Te cuelas por el hueco entre los dos, entras en el área y la cruzas lejos del portero. Partido sentenciado.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El hueco se cierra y te quedas sin balón. {rival} sale a la carrera; tu equipo llega justo a tiempo de cortar.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'final-barullo-en-el-area',
    title: 'Barullo en el área pequeña',
    text: 'Minuto 86. Un centro cae en el área pequeña de {rival} y el balón empieza a rebotar entre piernas, botas y cuerpos tirados. Nadie sabe dónde está, menos tú.',
    phase: 'final',
    options: [
      {
        label: 'Meter la pierna como sea',
        check: {
          attribute: 'physique',
          difficulty: 11,
          success: {
            text: 'Metes la puntera entre dos defensas y el balón cruza la línea pasito a pasito. Feo, pero vale lo mismo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Le das a la pierna de un central y el balón sale a córner.',
            effects: {}
          }
        }
      },
      {
        label: 'Esperar a que salga y rematar limpio',
        check: {
          attribute: 'finishing',
          difficulty: 12,
          success: {
            text: 'No te metes en el barullo. El balón sale rebotado hacia ti y lo empalas sin dejarlo caer.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Esperas y esperas... y el portero de {rival} acaba atrapando el balón entre la maraña.',
            effects: {}
          }
        }
      },
      {
        label: 'Ponerte delante del portero para que no pueda blocar',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Te interpones sin tocarlo y el portero no llega a blocar. Un compañero la empuja a la red.',
            effects: { teamGoals: 1, trust: 3 }
          },
          failure: {
            text: 'Le chocas y el árbitro pita falta sobre el portero. Amarilla y bronca.',
            effects: { trust: -3 }
          }
        }
      }
    ]
  },
  {
    id: 'final-contra-en-el-descuento',
    title: 'La última bala',
    text: 'Minuto 91. {club} pierde y todo el equipo está volcado. {rival} falla un pase en tu campo y sales a la contra con un compañero: delante solo queda un defensa.',
    phase: 'final',
    situations: ['perdiendo'],
    options: [
      {
        label: 'Conducir hasta el final y disparar tú',
        check: {
          attribute: 'pace',
          difficulty: 12,
          success: {
            text: 'Llegas al área con el último aliento y la cruzas lejos del portero. Gol en el descuento, y el estadio se viene abajo.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El defensa te alcanza en la frontal y te la quita. El árbitro mira el reloj.',
            effects: {}
          }
        }
      },
      {
        label: 'Fijar al defensa y soltársela al compañero',
        check: {
          attribute: 'shortPassing',
          difficulty: 12,
          success: {
            text: 'Fijas al defensa, esperas lo justo y se la sueltas a tu compañero. Gol en el descuento.',
            effects: { playerAssists: 1, trust: 6 }
          },
          failure: {
            text: 'La sueltas tarde y el defensa la corta con la punta de la bota.',
            effects: {}
          }
        }
      },
      {
        label: 'Disparar desde lejos, con el portero adelantado',
        check: {
          attribute: 'strength',
          difficulty: 13,
          success: {
            text: 'El portero de {rival} está a mitad de camino. Le pegas desde cuarenta metros y el balón entra botando.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El balón se marcha desviado y, con él, casi seguro, el partido.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },

  // -------------------------------------------------------------------------
  // Balón parado (solo si eres el lanzador)
  // -------------------------------------------------------------------------
  {
    id: 'medio-falta-lejana',
    title: 'Falta lejana',
    text: 'Minuto 42. Falta a favor de {club} a treinta metros, centrada. Eres el lanzador. La barrera de {rival} se coloca y el portero no deja de dar órdenes.',
    phase: 'medio',
    setPiece: 'freeKicks',
    options: [
      {
        label: 'Disparo directo con potencia',
        check: {
          attribute: 'freeKicks',
          difficulty: 14,
          success: {
            text: 'Le pegas con el empeine, el balón coge un efecto extraño y bota justo delante del portero. Se le escurre y entra.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El zapatazo se marcha por encima del larguero. Saque de puerta.',
            effects: {}
          }
        }
      },
      {
        label: 'Centro colgado al segundo palo',
        check: {
          attribute: 'freeKicks',
          difficulty: 11,
          success: {
            text: 'La cuelgas al segundo palo y tu central gana el salto para meterla de cabeza.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El centro va directo a las manos del portero, que saca rápido. Contra de {rival} y gol.',
            effects: { opponentGoals: 1, trust: -3 }
          }
        }
      },
      {
        label: 'Sacarla rápido, antes de que se forme la barrera',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'Mientras la barrera discute, tocas en corto para el mediapunta, que se planta solo y marca.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El árbitro te hace repetirla: no había dado la orden. Y ahora la barrera sí está colocada.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'medio-penalti-antes-del-descanso',
    title: 'Penalti antes del descanso',
    text: 'Minuto 45. Penalti a favor de {club} en la última jugada antes del descanso. Eres el lanzador. El portero de {rival} te mira, sonríe y señala un lado: dice que sabe dónde lo vas a tirar.',
    phase: 'medio',
    setPiece: 'penalties',
    options: [
      {
        label: 'Tirarlo a tu lado de siempre',
        check: {
          attribute: 'penalties',
          difficulty: 12,
          success: {
            text: 'Tu lado de siempre, fuerte y abajo. Él se tira al otro. Al descanso con gol.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'No era un farol: te tenía estudiado. Vuela a tu lado de siempre y lo saca.',
            effects: {}
          }
        }
      },
      {
        label: 'Cambiar de lado por si acaso',
        check: {
          attribute: 'composure',
          difficulty: 12,
          success: {
            text: 'Cambias de lado en el último momento. El portero se tira a tu lado de siempre y el balón entra por el otro.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'Cambias de idea a mitad de carrera y le pegas mordido. El portero ni tiene que estirarse.',
            effects: {}
          }
        }
      },
      {
        label: 'A lo Panenka, por el centro',
        check: {
          attribute: 'penalties',
          difficulty: 14,
          success: {
            text: 'Carrerilla, el portero se lanza... y el balón entra flotando por el centro. La grada de {rival} se queda muda.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El portero se queda quieto en el centro y atrapa tu vaselina como quien recoge un regalo. Te vas al vestuario en silencio.',
            effects: {}
          }
        }
      }
    ]
  },
  {
    id: 'medio-corner-ensayado',
    title: 'Córner de pizarra',
    text: 'Minuto 52. Córner a favor de {club}. Eres el lanzador. {rival} defiende en zona y deja libre la frontal del área.',
    phase: 'medio',
    setPiece: 'corners',
    options: [
      {
        label: 'Raso y atrás, a la frontal, para el mediocentro',
        check: {
          attribute: 'corners',
          difficulty: 11,
          success: {
            text: 'Sacas raso hacia la frontal y el mediocentro la empala de primeras. Gol de pizarra.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'El pase raso se queda corto y {rival} sale a la contra con tu equipo dentro del área. Gol en contra.',
            effects: { opponentGoals: 1, trust: -3 }
          }
        }
      },
      {
        label: 'Tenso al primer palo',
        check: {
          attribute: 'corners',
          difficulty: 12,
          success: {
            text: 'El balón sale como una bala al primer palo, un compañero lo peina y entra por el segundo.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'El primer defensa la despeja sin apuros.',
            effects: {}
          }
        }
      },
      {
        label: 'Buscar el gol olímpico',
        check: {
          attribute: 'corners',
          difficulty: 14,
          success: {
            text: 'Le das tanto efecto que el balón se cierra y entra directo por el segundo palo. Gol olímpico.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El balón se cierra demasiado y el portero lo atrapa sin moverse. Tus compañeros te miran raro.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  },
  {
    id: 'final-falta-lateral',
    title: 'Falta lateral',
    text: 'Minuto 79. Falta lateral a favor de {club}, cerca del área. Eres el lanzador. La defensa de {rival} se ha adelantado mucho para dejar a tus compañeros en fuera de juego.',
    phase: 'final',
    setPiece: 'freeKicks',
    options: [
      {
        label: 'Rosca envenenada entre el portero y los centrales',
        check: {
          attribute: 'freeKicks',
          difficulty: 12,
          success: {
            text: 'La pones en tierra de nadie, entre el portero y los centrales. Un compañero la toca lo justo y entra.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La rosca se va larga y el portero de {rival} la atrapa sin problemas.',
            effects: {}
          }
        }
      },
      {
        label: 'Disparo directo al primer palo',
        check: {
          attribute: 'freeKicks',
          difficulty: 14,
          success: {
            text: 'Todos esperan el centro. Tú le pegas al primer palo, el portero está mal colocado y el balón entra.',
            effects: { playerGoals: 1 }
          },
          failure: {
            text: 'El portero se esperaba la jugada y la manda a córner con una mano.',
            effects: {}
          }
        }
      },
      {
        label: 'Sacar en corto y conservar el balón',
        outcome: {
          text: 'Tocas en corto y {club} se queda con el balón. Nadie se arriesga y nadie gana nada.',
          effects: { trust: 2 }
        }
      }
    ]
  },
  {
    id: 'final-corner-portero-flojo',
    title: 'A por el portero',
    text: 'Minuto 82. Córner para {club}. Eres el lanzador. El portero de {rival} lleva toda la tarde saliendo mal por alto y tus compañeros se amontonan a su alrededor.',
    phase: 'final',
    setPiece: 'corners',
    options: [
      {
        label: 'Cerrado y envenenado, hacia el portero',
        check: {
          attribute: 'corners',
          difficulty: 13,
          success: {
            text: 'El balón se cierra hacia la portería, el portero sale entre la marabunta, no llega y un compañero lo empuja sobre la línea.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'Esta vez el portero acierta: la atrapa con las dos manos y despeja en largo.',
            effects: {}
          }
        }
      },
      {
        label: 'Abierto, al punto de penalti',
        check: {
          attribute: 'corners',
          difficulty: 11,
          success: {
            text: 'La pones lejos del portero, en el punto de penalti. Tu central gana el salto y cabecea a la red.',
            effects: { playerAssists: 1, trust: 4 }
          },
          failure: {
            text: 'Un defensa de {rival} gana la posición y despeja de cabeza.',
            effects: {}
          }
        }
      },
      {
        label: 'En corto y centro desde la línea de fondo',
        check: {
          attribute: 'shortPassing',
          difficulty: 11,
          success: {
            text: 'Toque en corto, devolución y centro desde la línea de fondo. El portero no se atreve a salir y tu compañero cabecea solo.',
            effects: { playerAssists: 1, trust: 5 }
          },
          failure: {
            text: 'La jugada se enreda en la esquina y {rival} se queda con el balón.',
            effects: { trust: -2 }
          }
        }
      }
    ]
  }
]
