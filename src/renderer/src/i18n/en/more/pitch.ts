import type { EventText } from '../../packs'

/** English text · En el campo (17). */
export const PITCH_EVENTS_EN: Record<string, EventText> = {
  'campo-tanda': {
    title: 'Spot-Kick Roulette',
    text: 'Cup tie, still level after extra time. The boss gathers everyone in the centre circle and asks for five names for the shoot-out. Not a single hand goes up.',
    options: [
      {
        label: 'Take the fifth, the one that decides it',
        success:
          "Short run-up, keeper one way, ball the other. You're through, and the lads bury you under a pile of bodies.",
        failure:
          'The keeper flings himself across and claws it away one-handed. Out. You sit on the turf while the other lot celebrate all around you.'
      },
      {
        label: 'Go first and set the tone',
        success:
          "Hard and high, no hesitation. Your kick settles everyone's nerves and the rest follow you in without breaking sweat.",
        failure:
          'You crash it off the bar. The lads bail you out and you go through anyway, but you barely sleep a wink that night.'
      },
      {
        label: "Admit you're not up to it today",
        outcome:
          "The boss nods and writes down another name. The team goes through, but in the celebration photo you're stuck in the back row."
      }
    ]
  },
  'campo-falta-lejana': {
    title: 'Thirty Yards Out',
    text: "Last minute and the scoreline won't budge. Free kick to you, but it's thirty yards out, miles away. From the touchline, the assistant is bellowing at you to play it short for the training-ground routine.",
    options: [
      {
        label: 'Ignore the whiteboard and go for the top corner',
        success:
          "It clears the wall, dips viciously and kisses the angle. The keeper doesn't even move. One they'll be showing for years.",
        failure:
          "It smacks into the wall and the counter-attack nearly costs you the game. The assistant doesn't say a word to you in the dressing room."
      },
      {
        label: 'Run the routine',
        success:
          'Short touch, one-two and a whipped ball to the back post. The centre-half nods it in. A training-ground goal, and the staff celebrate like they scored it themselves.',
        failure:
          "The routine goes wonky and your cross drops straight into the keeper's arms. Nobody blames you, but nobody remembers you either."
      }
    ]
  },
  'campo-var': {
    title: 'Chalked Off',
    text: 'You score the winner and go absolutely wild. Three minutes later, VAR rules it out for a foul in the build-up that nobody in the ground saw.',
    options: [
      {
        label: 'Surround the referee with your teammates until he goes to the screen',
        success:
          'You make your case calmly, without shouting, and he eventually jogs over to the monitor. He comes back pointing to the centre spot: goal given.',
        failure:
          'You get carried away with the arm-waving and pick up a booking. The goal stays chalked off and the boss hauls you off ten minutes later.'
      },
      {
        label: 'Swallow your anger and get on with it',
        outcome:
          'You bite your tongue and head back to your position. No second goal comes, but the boss praises your cool head in the press conference.'
      },
      {
        label: 'Lay into VAR in the post-match interview',
        outcome:
          '"We\'ve been robbed." The clip goes everywhere and the fans love you for it, but the disciplinary panel opens a case against you and the boss tells you it can\'t happen again.'
      }
    ]
  },
  'campo-portero': {
    title: 'The Gloves',
    text: 'Your keeper sees red on seventy minutes and all the subs are used. You\'re a goal up. The boss scans the bench, the pitch, and stops at you: "Fancy it?"',
    options: [
      {
        label: 'Pull on the gloves',
        success:
          'You get down to a low drive that was heading in and claim two crosses with your heart in your mouth. You hold on, and the lads carry you off on their shoulders.',
        failure:
          'A tame shot squirms through your legs. Level. The clip turns up on every comedy panel show that week.'
      },
      {
        label: 'Suggest the centre-back goes in and stay up top to finish it off',
        success:
          "With the centre-back between the sticks, you all sit deep. On the one break you get, you're clean through and slot it across him. Game over.",
        failure:
          "You're stranded up front, alone and starved of the ball. They equalise in stoppage time, and someone in the dressing room mutters that you bottled it."
      }
    ]
  },
  'campo-banda': {
    title: 'Hugging the Touchline',
    text: 'You\'re finally starting, just not where you expected. With both wingers injured, the boss sticks you out on the right. "Up and down for ninety minutes, son."',
    options: [
      {
        label: 'Do a proper job as a winger',
        success:
          'Overlaps, tracking back and an inch-perfect cross for a goal. On Monday the boss holds you up as an example: "That\'s how you earn a shirt."',
        failure:
          "By the hour mark you're running on empty. Their full-back skins you twice and you're subbed before he can make it three."
      },
      {
        label: 'Drift inside at every chance and go looking for goal',
        success:
          'You pick it up wide, cut inside and lash it in with your left. The boss applauds with half a smile, then reminds you where you were meant to be.',
        failure:
          "Every time you wander inside, you leave a motorway behind you. That's exactly where their goal comes from, and the boss won't let it go."
      },
      {
        label: 'Ask the boss to play you through the middle',
        outcome:
          "He hears you out and, through gritted teeth, moves you up front. You're comfortable, but you can tell he's filed you under \"won't adapt\"."
      }
    ]
  },
  'campo-juego-limpio': {
    title: 'Kick It Out',
    text: "You're breaking three on one. But behind you, an opponent is writhing on the floor after an accidental clash. The ref waves play on and the ball drops to you on the edge of the box.",
    options: [
      {
        label: 'Put it out so he can get treatment',
        outcome:
          'You hoof it into the stand. Their player gets up and shakes your hand, the crowd applauds and the papers make a fuss of it. The boss just puffs out his cheeks: that was your best chance of the night.'
      },
      {
        label: "Play on: the ref hasn't blown",
        success:
          "Clean, first-time finish. A perfectly good goal, but the away end gives you dog's abuse and social media piles in.",
        failure:
          "You're caught in two minds and scuff the shot. No goal, no gesture: the worst of both worlds."
      }
    ]
  },
  'campo-piscina': {
    title: 'A Hand on the Shoulder',
    text: "You burst into the box and the centre-half rests a hand on your shoulder. It's nothing, barely a touch. But if you go down, the ref might just give it.",
    options: [
      {
        label: 'Go down',
        success:
          'You hit the deck like a seasoned pro and the ref points to the spot. It goes in and you take all three points, though the pundits chew it over all week.',
        failure:
          "The ref isn't having it: yellow for simulation, and you're booed every time you touch the ball. Your dive does the rounds online set to synchronised-swimming music."
      },
      {
        label: 'Stay on your feet and get a shot away',
        success:
          "You shrug him off, keep your balance and drill it into the far corner. An old-school centre-forward's goal.",
        failure:
          'The tug knocks you just off balance and the shot sails into orbit. Nobody has a go at you, but the chance has gone.'
      }
    ]
  },
  'campo-volea': {
    title: 'The Impossible Volley',
    text: 'A clearance drops out of the sky on the edge of the box, right on your laces. You could leather it on the volley, the kind that makes every highlights reel... or bring it down and lay it on a plate for {amigo}, unmarked at the back post.',
    options: [
      {
        label: 'Hit it on the volley',
        success:
          'You catch it sweet on the laces, never letting it bounce, and it rockets into the top corner. Goal of the season, and you know it before it hits the net.',
        failure:
          'The volley ends up in row Z, with {amigo} clutching his head and the whole bench groaning as one.'
      },
      {
        label: 'Bring it down and square it to {amigo}',
        outcome:
          'Touch, pass across and {amigo} just has to tap it in. He comes sprinting over to hug you: "I owe you one."'
      }
    ]
  },
  'campo-derbi': {
    title: 'In Front of Their End',
    text: "Derby day, away at your bitterest rivals. On eighty-five minutes you score the winner right in front of their end, the same lot who've been giving you pelters all afternoon. You've got about a second to decide how to celebrate.",
    options: [
      {
        label: 'Shush them, finger to your lips',
        success:
          'You stand right in front of them, finger on your lips, then simply turn away. The photo makes every front page and your own fans turn it into a banner.',
        failure:
          'The red mist comes down, you square up to the stand and lighters start raining down. The ref shows you a second yellow and the club has some explaining to do.'
      },
      {
        label: 'Sprint over and pile onto your own bench',
        outcome:
          'You dive onto the bench and vanish under subs and kit men. No controversy: just a goal that wins a derby.'
      },
      {
        label: 'Kiss the badge on your knees, facing your own fans',
        outcome:
          'You drop to your knees, kiss the badge and point to the corner where your lot are crammed in. That image earns you a place in their hearts.'
      }
    ]
  },
  'campo-diluvio': {
    title: 'Monsoon Conditions',
    text: "It's chucking it down like nobody can remember. The ball's stopping dead in puddles, nobody can stay on their feet, and the ref has decided it's going the distance. Whoever adapts first wins this one.",
    options: [
      {
        label: 'Have a pop from distance: on a pitch like this, the keeper might spill it',
        success:
          'You leather one from outside the box. It skids off a puddle just in front of the keeper, squirms out of his grasp and in. Ugly, but they all count.',
        failure:
          'Three long-range efforts, three balls that die in the mud. The boss screams at you to stop giving the ball away.'
      },
      {
        label: 'Go aerial: long balls and fight for everything in the air',
        success:
          'You call for it long and win every header going. From a corner, you rise above the lot of them and nod it home.',
        failure:
          'Their centre-half is a brick wall and the sodden ball weighs a ton. You finish with a stiff neck and not a single effort on target.'
      },
      {
        label: 'Dig in, win the battles and get the team playing',
        outcome:
          "You barely see the box, but you don't lose a single duel. You come off caked in mud from head to toe and the boss holds you up as an example in the dressing room."
      }
    ]
  },
  'campo-portero-bocazas': {
    title: 'The Mouthy Keeper',
    text: 'Their keeper has spent all week telling the papers you\'re "a striker off an advert" and that he won\'t concede against you. During the game, every time he gathers one of your efforts, he gives you a wink.',
    options: [
      {
        label: 'Wait for your moment and chip him',
        success:
          'You get through one on one, shape to shoot and dink it over him as he goes to ground. You give him a wink on your way to celebrate.',
        failure:
          'The chip falls short and he catches it without even leaving the ground. He laughs in your face, and the clip is doing the rounds before full time.'
      },
      {
        label: 'Just smash it when the chance comes, no frills',
        success:
          'No nutmegs, no chips: a thunderbolt inside his near post that he never sees. You turn your back without a word.',
        failure:
          'You hit it with all that pent-up rage and it flies into the stand. He gives you a round of applause, dripping with sarcasm.'
      },
      {
        label: "Don't rise to it and play for the team",
        outcome:
          "You don't even look at him. You pin the centre-backs, dish out the assists and the big mouth ends up picking the ball out of the net twice. Let someone else do the talking."
      }
    ]
  },
  'campo-brecha': {
    title: 'Split Eyebrow',
    text: 'A clash of heads in a fifty-fifty opens up a gash above your eye. The doc puts in three stitches on the touchline and wraps a bandage that covers half your face. "Your call whether you carry on."',
    options: [
      {
        label: 'Carry on and attack every ball in the air',
        success:
          'Bandage soaked red, you win a header in the box and power it in. The photo of you celebrating is already club folklore.',
        failure:
          'The very next jump opens the cut again and the blood blinds you. They have to drag you off, and you end up with twelve stitches instead of three.'
      },
      {
        label: 'Carry on, but keep it on the deck and stay out of the scraps',
        success:
          "You drop deep, play it first time and set up the second goal. Nobody would guess you're doing it with one eye.",
        failure:
          'With half your vision gone you misjudge every distance and give away easy balls. The boss takes you off on seventy.'
      },
      {
        label: 'Ask to come off',
        outcome:
          "You head down the tunnel to applause. The doc's grateful; some of the crowd would rather have seen you play on."
      }
    ]
  },
  'campo-sin-piedad': {
    title: 'The Unwritten Rules',
    text: 'A cup tie against a part-time side from the regional leagues. You\'re 5-0 up at the break when their captain sidles up to you in the tunnel: "Come on, lads, show a bit of respect. Some of us have got work at six tomorrow."',
    options: [
      {
        label: "Keep going: you don't give goals away",
        success:
          "You come out just as hungry and bag two more. Their captain won't shake your hand at the end, but your goal tally isn't complaining.",
        failure:
          'You try so hard that you miss the lot, and the away fans boo you for bullying their lads.'
      },
      {
        label: 'Play to the gallery: backheels, rabonas and nutmegs',
        success:
          "A rabona flies into the top corner and half the internet shares it. You're trending; in their dressing room, your name is a swear word.",
        failure:
          "A nutmeg that doesn't come off, a backheel straight to their man and a late tackle from a lad who's had enough. You limp off with the boss giving you the side-eye."
      },
      {
        label: 'Ease off and respect the opposition',
        outcome:
          "You keep it ticking over without twisting the knife. At the end they ask for your shirt, and in their village they'll talk about you for years. The boss would have liked a few more goals."
      }
    ]
  },
  'campo-penalti-companero': {
    title: 'My Penalty',
    text: 'Penalty to you with the game already in the bag. You\'re the designated taker, but {rivalPuesto}, two months without a goal, already has the ball tucked under his arm: "Let me have it. I need this."',
    options: [
      {
        label: "Take the ball off him: you're on penalties",
        success:
          'You take the ball without a debate and stroke it into the bottom left. Goal, and {rivalPuesto} offers a token clap before trudging back to his position without looking at you.',
        failure:
          "You take it off him, step up... and the keeper saves it, with {rivalPuesto} watching from the edge of the box without a word. He doesn't need to say anything."
      },
      {
        label: 'Let him have it and gee him up',
        success:
          "A pat on the back and a tip on which way the keeper tends to dive. He buries it, throws his arms round you, and for the first time it feels like you're on the same side.",
        failure:
          'He scuffs it and the keeper gathers easily. In the dressing room, the boss asks since when penalties have been up for negotiation.'
      }
    ]
  },
  'campo-espontaneo': {
    title: 'Pitch Invader',
    text: 'A kid vaults the advertising boards, jinks past two stewards and sprints half the length of the pitch towards you, wearing your shirt. The game stops and the whole ground is watching.',
    options: [
      {
        label: 'Tell the stewards to leave him be and walk him off yourself',
        outcome:
          'You high-five him and walk him back to the touchline yourself. The ref books you for time-wasting, but the video goes round the country and the club invites the lad to the next home game.'
      },
      {
        label: 'Grab a selfie with him',
        outcome:
          "The most famous selfie of the weekend. Social media melts; the boss doesn't: the stoppage kills your momentum and you end up drawing."
      },
      {
        label: 'Let the stewards deal with it and stay switched on',
        success:
          "Next attack, you score, and in the celebration you point to the stand where the kid's now sitting. You've got away with that one by the skin of your teeth.",
        failure:
          "The picture of the kid being rugby-tackled by stewards while you look the other way is on every front page next morning. And you don't get a kick all game."
      }
    ]
  },
  'campo-calmar': {
    title: 'Sort Your Lot Out',
    text: 'Two dodgy red cards and the game is slipping away from you. The ref calls you over: "Captain, either you calm your lot down or this ends badly. Your call."',
    options: [
      {
        label: 'Get everyone together and bring the temperature down',
        success:
          'You pull the lads into a huddle, raise your voice just enough, and the team starts playing football again. Down to nine, you hang on for the draw.',
        failure:
          'Nobody listens. A teammate shoves you out of the way and ends up as the third man sent off. Defeat, and a slanging match in the dressing room.'
      },
      {
        label: 'Side with your teammates and stand up to the ref',
        outcome:
          'You get right in his face in front of everyone. Yellow card for you, but the dressing room sees their captain fighting their corner and the crowd roars its approval.'
      },
      {
        label: 'Ask the ref to apply the same standard to the other lot',
        success:
          'You put it to him without raising your voice and he nods. From then on, their fouls get given too, and the game calms down on its own.',
        failure: 'The ref takes it as a threat and flashes a yellow: "One more and you\'re off."'
      }
    ]
  },
  'campo-mano': {
    title: 'The Hand Nobody Saw',
    text: 'Cup tie at a tiny ground with no VAR. In a goalmouth scramble, the ball flicks off your hand and into the net. The ref gives it. Their players go berserk and their captain fixes you with a stare: "You know that was handball."',
    options: [
      {
        label: 'Own up to the referee',
        outcome:
          "You walk over and tell him. Goal disallowed. The opposition applaud and the papers talk about a fair-play award... but a few of your own teammates don't speak to you for a week."
      },
      {
        label: 'Keep schtum and jog back to your half',
        success:
          'Poker face, and a gentle trot back to the centre circle. The goal stands and not one camera angle catches it properly.',
        failure:
          'That night, a fan posts a video filmed from the stand. Clear as day. The goal stands, but your name is mud.'
      }
    ]
  }
}
