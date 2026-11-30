import type { MomentText } from '../packs'

/** English text · v0.19 match moments (22 open play, 5 set pieces). */
export const MORE_MOMENTS_EN: Record<string, MomentText> = {
  // ---------------------------------------------------------------------------
  // Early
  // ---------------------------------------------------------------------------
  'inicio-regalo-del-central': {
    title: 'A Gift at the Back',
    text: "Minute 3. The {rival} centre-back makes a hash of a back pass and the ball gets away from him by a yard. You've seen gifts like this a hundred times in your career, and you're right on his shoulder.",
    youngText:
      "Minute 3. The {rival} centre-back makes a hash of a back pass and the ball gets away from him by a yard. Your legs are still jelly from the nerves, but you're right on his shoulder.",
    options: [
      {
        label: 'Nick it and hit it first time',
        success:
          "You nip in and sweep it low across the keeper without a second thought. Goal, and half the ground haven't even sat down yet.",
        failure:
          'You snatch at it and the shot thuds into the side-netting. The centre-back breathes again.'
      },
      {
        label: 'Nick it and square it for the unmarked winger',
        success: 'You look up and roll it across on a plate. The winger just has to tap it in.',
        failure: 'Your pass runs away from everyone and the {rival} keeper comes out to gather.'
      },
      {
        label: 'Go one-on-one and take it round the keeper',
        success:
          'Clean through, you drop a shoulder, put the keeper on his backside and walk it in. The {club} fans go berserk.',
        failure:
          'The centre-back recovers, catches you up and hooks it away from behind. {rival} break and score.'
      }
    ]
  },

  'inicio-cesion-corta': {
    title: 'Short Back Pass',
    text: "Minute 8. A limp back pass drags the {rival} keeper out of his box to fetch it. The gaffer told you not to press this early, but he's only ten yards away.",
    options: [
      {
        label: 'Charge him down',
        success:
          'You time it to perfection: his clearance cannons off your shin and trickles into the empty net.',
        failure:
          "You're late, he sells you a dummy and {rival} play out with your side all over the place. The gaffer says nothing. He doesn't need to."
      },
      {
        label: 'Curve your run and show him onto his weaker foot',
        success:
          'You shut off his stronger side and the clearance off his other foot is a shank. Your holding midfielder pounces and lashes it in from distance.',
        failure:
          'He sees you coming, switches feet and launches it forty yards. All that running for nothing.'
      },
      {
        label: 'Do as the gaffer says and hold your position',
        outcome:
          'You stay put. {rival} go long and the {club} shape holds firm. The gaffer gives you a nod.'
      }
    ]
  },

  'inicio-pared-en-la-frontal': {
    title: 'One-Two on the Edge',
    text: 'Minute 11. You pick it up on the edge of the box with two {rival} centre-backs in front of you. Your number ten is showing to your right, and a midfielder is bursting forward from deep.',
    options: [
      {
        label: 'Play the one-two with the number ten',
        success:
          'Give and go, the return is weighted to perfection and you slide it under the onrushing keeper. Straight out of the coaching manual.',
        failure: 'The centre-back reads the return ball and pokes it away with the tip of his boot.'
      },
      {
        label: 'Shoot first time from the edge',
        success: 'You give nobody a chance: low, hard and right inside the post. Goal.',
        failure: 'It cannons off a centre-back and spins behind for a goal kick.'
      },
      {
        label: 'Dummy it for the runner',
        success:
          'You step over it, both centre-backs go with you and the ball runs clean to the midfielder, who buries it.',
        failure:
          "Your teammate wasn't expecting the dummy and it gets away from him. The crowd groans."
      }
    ]
  },

  'inicio-cabezazo-en-plancha': {
    title: 'Diving Header',
    text: 'Minute 15. The winger skins his man and fizzes in a knee-high cross, right into the corridor between the {rival} keeper and his centre-backs.',
    options: [
      {
        label: 'Throw yourself at it',
        success:
          "You launch yourself full length and head it in from an inch off the turf. You'll feel that one on Monday, and you won't care.",
        failure:
          "You're a fraction late and end up with a mouthful of grass. The centre-back hacks it clear."
      },
      {
        label: 'Let it drop and side-foot it',
        success: 'You adjust your stride and sweep it home with the inside of your foot.',
        failure: 'While you wait for it, the centre-back nips in and takes it off your toes.'
      },
      {
        label: 'Drag the centre-back away and leave it for the far post',
        success:
          'Your run takes the centre-back with you, the ball flashes across and the other winger turns it in at the far post.',
        failure: "There's nobody at the far post and the ball skids out for a throw-in."
      }
    ]
  },

  'inicio-saque-rapido': {
    title: 'Quick Throw',
    text: "Minute 19. The ball goes out near the corner flag and the {rival} defenders are too busy moaning at the referee. It's right at your feet.",
    options: [
      {
        label: 'Take it quickly yourself and go for the return',
        success:
          "You find the winger before anyone's switched on, he slips it back into the box and you drill it across the keeper. They're still complaining as it hits the net.",
        failure: "You're in such a hurry that the ref gives a foul throw. {rival}'s ball."
      },
      {
        label: 'Give it to the full-back and get into the box',
        success:
          'The full-back hurls it to the near post, you flick it on and a teammate nods in from close range.',
        failure: 'The {rival} keeper comes and claims it with real authority.'
      },
      {
        label: 'Wait for your side to get set',
        outcome:
          'You let the moment go. {rival} get themselves organised and the move fizzles out with a pass back.'
      }
    ]
  },

  'inicio-taconazo': {
    title: 'The Back-Heel',
    text: 'Minute 24. A low cross arrives behind you just as you reach the six-yard box with your back to goal. A teammate is arriving unmarked on the other side.',
    options: [
      {
        label: 'Back-heel it in',
        success:
          "A flick of the heel and it squirms through the keeper's legs. That one will be on every highlights reel.",
        failure:
          "The flick comes off the side of your boot and dribbles into the keeper's arms. Your teammate, completely free, throws his arms out."
      },
      {
        label: 'Stop it, turn and shoot',
        success: 'You trap it under your sole, turn without fuss and tuck it inside the post.',
        failure: 'As you turn, the {rival} centre-back throws himself in front of it and blocks.'
      },
      {
        label: 'Lay it off first time to the free man',
        success:
          'A soft first-time pass into his stride. He rolls it into an empty net and points straight at you.',
        failure: 'The lay-off is short and a defender hooks it off the line.'
      }
    ]
  },

  'inicio-pelotazo-del-portero': {
    title: 'Route One',
    text: 'Minute 29. The {club} keeper goes long and the ball bounces between you and the last {rival} defender. Their keeper is in two minds about coming out.',
    options: [
      {
        label: 'Win the bounce and lob the keeper',
        success:
          "You get there before the centre-back, let it bounce once and loft it over the keeper, who's stranded halfway. Goal.",
        failure: 'The lob has far too much on it and sails over the bar.'
      },
      {
        label: 'Get your body in, hold it up and wait for support',
        success:
          'You get across the centre-back, shield it with your back to goal and tee up the number ten, who places it inside the post.',
        failure:
          'The centre-back leans into you with all his weight and comes away with it. {rival} play out from the back.'
      },
      {
        label: 'Attack it in the air before it bounces',
        success:
          "You rise before anyone else and loop a header over the keeper, who'd come charging out. A headed goal from outside the box.",
        failure: 'You clash heads and come off worse. You get up seeing stars.'
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Middle
  // ---------------------------------------------------------------------------
  'medio-marcar-al-pivote': {
    title: 'Shadowing the Playmaker',
    text: 'Minute 31. The {rival} holding midfielder is running the whole show. The gaffer catches your eye: forget the box for a bit, he wants you sitting on their number six.',
    options: [
      {
        label: "Do as you're told and stick to him like glue",
        success:
          'You follow him everywhere he goes. {rival} run out of ideas and the gaffer applauds from the touchline.',
        failure:
          'Ten minutes in, your lungs are burning. He gives you the slip just once, and his pass ends with {rival} scoring.'
      },
      {
        label: 'Stay up top and wait for your ball',
        success:
          "You've ignored orders, but when the ball comes you're exactly where you need to be. Goal. The gaffer celebrates, through slightly gritted teeth.",
        failure:
          'The ball never arrives and the {rival} midfielder runs riot. The gaffer jabs a finger in your direction.'
      },
      {
        label: 'Jump on him the moment he receives',
        success:
          'You arrive from behind on his first touch and win it clean. You drive forward and slip a teammate in to score.',
        failure:
          "You're late and go straight through him. Yellow card for you and a dangerous free kick to {rival}."
      }
    ]
  },

  'medio-rechace-del-palo': {
    title: 'Off the Post',
    text: 'Minute 36. Your angled drive smacks against the post and bounces back towards the six-yard box. The {rival} keeper is on the deck and a centre-back is racing for the rebound.',
    options: [
      {
        label: 'Dive in for the rebound',
        success:
          "You get there a split second before the centre-back and toe-poke it home. That's more like it.",
        failure:
          "The centre-back wins the race and smashes it out of the ground. You're left staring at the post."
      },
      {
        label: 'Barge into the centre-back and force the error',
        success:
          'You shoulder him just as he shapes to clear and it cannons off his shin into his own net. An own goal, but that was all your doing.',
        failure:
          'The ref spots the barge and gives the free kick. You get an earful into the bargain.'
      },
      {
        label: 'Pull it back for the better-placed winger',
        success:
          'You get goal-side of the centre-back and cut it back for the winger, who tucks it away.',
        failure: 'The pull-back goes straight to the centre-back, who clears without fuss.'
      }
    ]
  },

  'medio-rosca-o-pase': {
    title: 'Bend It or Pass It',
    text: 'Minute 40. You cut inside on the edge of the box and the far corner opens up for the curler. On the other side, the {club} full-back is free and screaming for it.',
    options: [
      {
        label: 'Curl it into the far corner',
        success:
          "It comes off your instep with real whip, bends round the centre-back and nestles in the far corner. The keeper doesn't even move.",
        failure:
          "The curler doesn't come back in and skims past the post. The full-back holds his head in his hands."
      },
      {
        label: 'Slip it out to the full-back',
        success:
          'You find the full-back, he takes two strides and drills it across into the far corner.',
        failure: 'Your pass runs behind him and out for a throw.'
      },
      {
        label: 'Shape to shoot and cut back again',
        success:
          "You shape to shoot, the centre-back goes to ground and you've got all the time in the world to pick your spot.",
        failure: 'One cut too many and they take it off you. {rival} break and score.'
      }
    ]
  },

  'medio-tentacion-de-tirarse': {
    title: 'The Temptation',
    text: "Minute 47. You get into the box and the {rival} centre-back brushes your leg. You've been around long enough to know that if you go down, the ref might bite. You could also stay on your feet.",
    youngText:
      'Minute 47. You get into the box and the {rival} centre-back brushes your leg. One of the old pros in the dressing room once told you to go down in moments like this. You could also stay on your feet.',
    options: [
      {
        label: 'Stay on your feet and shoot',
        success:
          'You ride the contact, get your balance back and drill it low across the keeper. A clean goal, and the centre-back is left apologising to his keeper.',
        failure:
          'The clip knocks you off balance and the shot is a tame one, straight at the keeper.'
      },
      {
        label: 'Go down and appeal for a penalty',
        success:
          "You go down as if you've been shot and the ref points to the spot. Penalty, and {club} score, though the {rival} fans give you dog's abuse.",
        failure:
          "The ref isn't having it: yellow card for diving, and the {rival} end remind you of it for the rest of the afternoon."
      },
      {
        label: 'Stay up and cut it back for the runner',
        success:
          'You stay upright, look up and pull it back for the number ten, who side-foots it inside the post.',
        failure: 'The centre-back recovers and cuts out the pull-back.'
      }
    ]
  },

  'medio-contra-con-el-central-encima': {
    title: 'Breakaway',
    text: 'Minute 53. You set off from the halfway line with the ball and forty yards of grass ahead of you. The {rival} centre-back is chasing you down and gaining with every stride.',
    options: [
      {
        label: 'Shoot now, before he catches you',
        success:
          'You let fly from outside the box before he can get near. It flies in at the near post and the keeper never saw it coming.',
        failure: "You rush it and drag it wide. You'll always wonder whether you had time."
      },
      {
        label: 'Stop dead and let him overrun',
        success:
          "You stop on a sixpence, the centre-back goes flying past and you're clean through. You put it wherever you like.",
        failure: 'You stop, but so does he. He nicks it off you and {rival} are away.'
      },
      {
        label: 'Step across him and draw the foul',
        success:
          'You step into his path and he brings you down. Last man: straight red for the {rival} centre-back.',
        failure:
          'You step across, but he checks his run in time and comes away with the ball. The ref waves play on.'
      }
    ]
  },

  'medio-portero-adelantado': {
    title: 'Keeper off His Line',
    text: 'Minute 57. A headed clearance drops to you thirty yards out. The {rival} keeper has wandered out to the edge of his area.',
    options: [
      {
        label: 'Lob him first time',
        success:
          'You get right underneath it and it climbs and climbs... then drops just beneath the crossbar. The keeper back-pedals and gets nowhere near.',
        failure:
          'The lob drops short and the keeper catches it walking backwards. Smirks all round the {rival} end.'
      },
      {
        label: 'Take a touch and lash it',
        success:
          'You control it, look up and leather it with your laces before the keeper can scramble back. In it goes.',
        failure:
          "Your first touch gets away from you by a yard and by the time you shoot, the keeper's back on his line."
      },
      {
        label: 'Bring it down and keep it simple',
        outcome:
          'You kill it and give it to the midfielder. {club} keep the ball; the chance, though, has gone.'
      }
    ]
  },

  'medio-debut-del-canterano': {
    title: "The Kid's Debut",
    text: "Minute 63. The gaffer throws on a seventeen-year-old from the academy. His first pass is to you, and his legs are visibly shaking. Now he's calling for it again.",
    options: [
      {
        label: 'Give it back and let him find his feet',
        success:
          'You give it back, he skips past his man and slots it inside the post. His first goal, and you laid it on.',
        failure:
          'You give it back, but the nerves get the better of him: he gets caught in possession and {rival} break. The kid looks like his world has caved in.'
      },
      {
        label: "Go it alone: this isn't the time for experiments",
        success: 'You run at them, beat two and bury it. The kid is the first to reach you.',
        failure:
          'You lose it trying to beat your man, and the kid is left standing there with his hand still up.'
      },
      {
        label: 'Ask the skipper to have a word with him',
        asCaptain: {
          label: 'As captain, have a word with him',
          success:
            "You put an arm round him and tell him to forget the crowd. Ten minutes later he's playing like a seasoned pro.",
          failure: "You talk to him, but he barely hears a word: his head's somewhere else."
        },
        success:
          "The skipper has a quiet word in his ear. Ten minutes later the kid's playing like a seasoned pro and {club} have taken control of the ball.",
        failure: "It doesn't matter who talks to him: the kid's head is somewhere else entirely."
      }
    ]
  },

  'medio-companero-sin-marcar': {
    title: 'His Goal or Yours',
    text: "Minute 69. The {rival} keeper comes rushing out and leaves you half a gap at the near post. Arriving alongside you, unmarked, is your strike partner, who hasn't scored in eleven games.",
    options: [
      {
        label: 'Go for the gap yourself',
        success:
          "You open your body and slot it through the gap. Your goal... and your strike partner's applause is a little half-hearted.",
        failure: 'The keeper gets a fingertip to it. Your strike partner turns away without a word.'
      },
      {
        label: 'Gift him the goal',
        success:
          "A gentle nudge across and he rolls it into an empty net. Drought over, and he hugs you like you've just saved his life.",
        failure: 'The keeper stretches out a hand, cuts out the pass and smothers it.'
      },
      {
        label: 'Dummy the pass and round the keeper',
        success:
          'The keeper goes for the square ball that never comes and you walk it in on your own.',
        failure: "The keeper doesn't buy it and takes the ball off your toes."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Late
  // ---------------------------------------------------------------------------
  'final-chilena': {
    title: 'The Bicycle Kick',
    text: 'Minute 71. A cross from the right drifts in behind you, sitting up at the perfect height for an overhead kick. The {rival} centre-back hesitates.',
    options: [
      {
        label: 'Go for the overhead kick',
        success:
          'You throw yourself up backwards, connect with the scissor kick and it flies into the top corner. It takes the whole ground a second to believe it.',
        failure:
          'You catch it with your shin and it skews off towards the touchline. You land flat on your back to laughter from the {rival} end.'
      },
      {
        label: 'Chest it down and turn',
        success:
          'You cushion it on your chest, turn without rushing and pass it into the far corner.',
        failure: 'Your touch gets away from you and the {rival} centre-back nips in.'
      },
      {
        label: 'Head it back towards the penalty spot',
        success: 'You nod it back into the path of a teammate, who volleys it in. Goal.',
        failure: 'The knock-down finds nobody and the keeper gathers.'
      }
    ]
  },

  'final-eslalon': {
    title: 'The Run of Your Life',
    text: 'Minute 74. Still level. You pick it up in your own half, turn and spot a corridor through the {rival} players. The winger is calling for it long, down the line.',
    options: [
      {
        label: 'Slalom your way to the box',
        success:
          "You go past one, two, three. When the keeper comes out, you slip it under him. A goal you'll be telling people about for years.",
        failure:
          'You beat two, but the third takes you out cleanly and {rival} break with your side all over the shop. Goal to them.'
      },
      {
        label: 'Send the winger away with a long ball',
        success:
          "A forty-yard pass into the winger's stride; he cuts into the box and drills it across the keeper. Deadlock broken.",
        failure: 'The pass is overhit and runs out for a goal kick.'
      },
      {
        label: 'Carry it forward and wait for support',
        outcome:
          'You carry it ten yards and spread it wide. {club} keep the ball, and the scoreline stays exactly where it was.'
      }
    ]
  },

  'final-balon-en-la-linea': {
    title: 'Off the Line',
    text: "Minute 77. You've dropped back to defend a {rival} corner. The loose ball falls to their striker and his shot is heading for an unguarded net. You're on the post.",
    options: [
      {
        label: 'Head it off the line',
        success:
          "You stretch and head it clear right off the line. The {club} bench celebrate like it's a goal.",
        failure:
          "You get the faintest touch with the top of your head, but it's not enough: in it goes."
      },
      {
        label: 'Slide in and hook it away',
        success:
          "You throw yourself in and hook it away with your toe, inches from the line. Even you don't know how you got there.",
        failure:
          'You get there, but you divert it into your own net. Goal to them, and your head drops into your hands.'
      },
      {
        label: 'Plant yourself on the line and block it',
        success: 'You stand your ground on the line and it smacks you in the chest. Cleared.',
        failure: 'The shot clips your knee and squirms in at the other side.'
      }
    ]
  },

  'final-volea-en-la-frontal': {
    title: 'On the Volley',
    text: "Minute 80. A {rival} clearance goes sky-high and drops on the edge of the box, right where you're standing.",
    options: [
      {
        label: 'Volley it first time',
        success:
          'You meet it on the full with your laces, never letting it drop. It screams into the top corner like a rocket.',
        failure: 'The volley ends up in orbit. Someone in the back row gets a souvenir.'
      },
      {
        label: 'Chest it and shoot',
        success: 'You cushion it on your chest, let it bounce and roll it low inside the post.',
        failure: 'While you bring it under control, two of them close you down and nick it.'
      },
      {
        label: 'Knock it down for the onrushing midfielder',
        success:
          'You cushion it dead into the path of the midfielder, who arrives at pace and smashes it in. Goal.',
        failure: 'The knock-down falls short and an opponent clears.'
      }
    ]
  },

  'final-esquina-dos-contra-uno': {
    title: 'Double-Teamed in the Corner',
    text: 'Minute 84. {club} are winning and the ball comes to you by the corner flag in the opposition half. The {rival} full-back and a centre-back close you down together.',
    options: [
      {
        label: 'Shield it and run the clock down',
        success:
          'You back into the corner flag, arms out, and hold off the pair of them for an eternity. In the end it comes off one of them: throw-in to {club}.',
        failure:
          "The two of them hem you in and win it. They're away, and {rival} score on the break."
      },
      {
        label: 'Win a corner off their shins',
        success:
          "You bide your time and smack it against the full-back's shin. Corner to {club}, and another thirty seconds gone.",
        failure: 'It cannons back off you and out of play. Goal kick to {rival}.'
      },
      {
        label: 'Squeeze between them and into the box',
        success:
          'You slip through the gap between the two, get into the box and finish across the keeper. Game over.',
        failure:
          "The gap closes and you're dispossessed. {rival} break at speed; your side get back just in time to snuff it out."
      }
    ]
  },

  'final-barullo-en-el-area': {
    title: 'Goalmouth Scramble',
    text: 'Minute 86. A cross drops into the {rival} six-yard box and the ball starts pinballing between legs, boots and bodies on the floor. Nobody knows where it is, except you.',
    options: [
      {
        label: 'Stick a leg in, whatever it takes',
        success:
          'You poke a toe between two defenders and it trickles over the line inch by inch. Ugly, but they all count.',
        failure: "You catch a centre-back's leg and it's deflected behind for a corner."
      },
      {
        label: 'Wait for it to spill out and hit it clean',
        success:
          'You stay out of the melee. It spills out towards you and you smash it in without letting it drop.',
        failure:
          'You wait and wait... and the {rival} keeper ends up smothering it in the tangle of bodies.'
      },
      {
        label: "Get in the keeper's way so he can't gather",
        success:
          "You get between him and the ball without touching him and he can't hold it. A teammate prods it in.",
        failure:
          'You clatter into him and the ref gives a foul on the keeper. Yellow card and a telling-off.'
      }
    ]
  },

  'final-contra-en-el-descuento': {
    title: 'Last Throw of the Dice',
    text: "Minute 91. {club} are behind and everyone has piled forward. {rival} misplace a pass in your half and you break with a teammate alongside you: there's only one defender left.",
    options: [
      {
        label: 'Carry it all the way and shoot',
        success:
          'You reach the box on your last legs and fire it across the keeper. A goal in stoppage time, and the place goes up.',
        failure:
          'The defender catches you on the edge of the box and takes it off you. The ref checks his watch.'
      },
      {
        label: 'Commit the defender and slip it to your teammate',
        success:
          'You draw the defender, wait just long enough and slide it across to your teammate. Goal in stoppage time.',
        failure: 'You release it too late and the defender gets a toe to it.'
      },
      {
        label: 'Shoot from distance with the keeper off his line',
        success:
          'The {rival} keeper is halfway up the pitch. You hit it from forty yards and it bounces into the net.',
        failure: 'It drifts wide, and with it, almost certainly, the game.'
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Set pieces (only if you're the taker)
  // ---------------------------------------------------------------------------
  'medio-falta-lejana': {
    title: 'Long-Range Free Kick',
    text: "Minute 42. Free kick to {club}, thirty yards out and dead central. You're the taker. The {rival} wall lines up and their keeper won't stop barking orders.",
    options: [
      {
        label: 'Leather it straight at goal',
        success:
          'You strike it with your laces, it wobbles all over the place and dips just in front of the keeper. It squirms through his hands and in.',
        failure: 'The thunderbolt flies over the bar. Goal kick.'
      },
      {
        label: 'Float it to the back post',
        success:
          'You hang it up at the back post and your centre-back wins the header and nods it in.',
        failure:
          "The delivery drops straight into the keeper's arms and he throws it out quickly. {rival} break and score."
      },
      {
        label: 'Take it quickly before the wall is set',
        success:
          "While the wall is still arguing, you slide it short to the number ten, who's through on his own and scores.",
        failure: "The ref makes you take it again: he hadn't blown. And now the wall really is set."
      }
    ]
  },

  'medio-penalti-antes-del-descanso': {
    title: 'Penalty on the Stroke of Half-Time',
    text: "Minute 45. Penalty to {club} with the last kick before the break. You're the taker. The {rival} keeper looks at you, grins and points to one side: he reckons he knows where you're putting it.",
    options: [
      {
        label: 'Go to your usual side',
        success:
          'Your usual side, low and hard. He dives the other way. A goal to take into the break.',
        failure:
          "He wasn't bluffing: he'd done his homework. He flings himself to your usual side and keeps it out."
      },
      {
        label: 'Switch sides, just in case',
        success:
          'You change your mind at the last moment. The keeper goes to your usual side and the ball goes in the other.',
        failure:
          "You change your mind halfway through your run-up and scuff it. The keeper doesn't even have to dive."
      },
      {
        label: 'Chip it down the middle',
        success:
          'Run-up, the keeper dives... and the ball floats gently into the middle of the net. The {rival} end fall silent.',
        failure:
          'The keeper stands his ground and catches your chip as if it were gift-wrapped. You trudge off at half-time in silence.'
      }
    ]
  },

  'medio-corner-ensayado': {
    title: 'Off the Training Ground',
    text: "Minute 52. Corner to {club}. You're the taker. {rival} are defending zonally and leaving the edge of the box empty.",
    options: [
      {
        label: 'Play it low to the edge of the box for the midfielder',
        success:
          'You fire it along the deck to the edge of the box and the midfielder hits it first time. Straight off the training ground.',
        failure:
          'The low ball is short and {rival} break with your side committed in the box. Goal to them.'
      },
      {
        label: 'Whip it in to the near post',
        success:
          'It comes in like a bullet to the near post, a teammate flicks it on and it goes in at the far post.',
        failure: 'The first defender heads it away comfortably.'
      },
      {
        label: 'Go for goal direct from the corner',
        success:
          'You put so much bend on it that it swings in and goes straight in at the far post. Scored direct from a corner.',
        failure:
          'It swings in too far and the keeper catches it without moving. Your teammates give you funny looks.'
      }
    ]
  },

  'final-falta-lateral': {
    title: 'Wide Free Kick',
    text: "Minute 79. Free kick to {club} out wide, close to the box. You're the taker. The {rival} back line has pushed right up to catch your teammates offside.",
    options: [
      {
        label: 'Whip a wicked ball between keeper and centre-backs',
        success:
          "You drop it into no man's land between the keeper and the centre-backs. A teammate gets the faintest touch and in it goes.",
        failure: 'The delivery is too long and the {rival} keeper gathers comfortably.'
      },
      {
        label: 'Go for goal at the near post',
        success:
          "Everyone's expecting a cross. You go for the near post instead, the keeper's out of position and it goes in.",
        failure: 'The keeper had seen it coming and tips it round the post with one hand.'
      },
      {
        label: 'Play it short and keep the ball',
        outcome:
          'You tap it short and {club} keep possession. Nobody takes a risk, and nobody gains a thing.'
      }
    ]
  },

  'final-corner-portero-flojo': {
    title: 'Test the Keeper',
    text: "Minute 82. Corner to {club}. You're the taker. The {rival} keeper has been flapping at crosses all afternoon and your teammates are crowding round him.",
    options: [
      {
        label: 'Swing it in towards the keeper',
        success:
          'It curls in towards goal, the keeper comes for it through the crowd, gets nowhere near and a teammate bundles it over the line.',
        failure:
          'This time the keeper gets it right: he claims it with both hands and launches it long.'
      },
      {
        label: 'Float it out to the penalty spot',
        success:
          'You put it well away from the keeper, on the penalty spot. Your centre-back wins the header and powers it in.',
        failure: 'A {rival} defender gets in front and heads it clear.'
      },
      {
        label: 'Play it short and cross from the byline',
        success:
          'A short one, the return, and a cross from the byline. The keeper stays rooted to his line and your teammate heads in unmarked.',
        failure: 'The move gets tangled up in the corner and {rival} win the ball.'
      }
    ]
  }
}
