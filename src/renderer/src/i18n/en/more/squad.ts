import type { EventText } from '../../packs'

/** English text · Vestuario y compañeros (4), capitanía (2) y lesiones (2). */
export const SQUAD_EVENTS_EN: Record<string, EventText> = {
  // Dressing room
  'vest-coartada': {
    title: 'The Alibi',
    text: 'There was a fight in a nightclub last night, and one of the papers says "a first-team player" was in the thick of it. {amigo} rings you first thing: "If the gaffer asks, I had dinner at yours and crashed on the sofa."',
    options: [
      {
        label: 'Cover for him: "He was with me all night"',
        success:
          'You say it without blinking and the gaffer lets it drop. Out in the car park, {amigo} wraps you in a bear hug: "I owe you one. A big one."',
        failure:
          'The gaffer hears you out, then turns his phone round to show you the CCTV footage. You leave his office with a fine and his trust in tatters.'
      },
      {
        label: 'Tell the gaffer the truth',
        outcome:
          'One sentence is all he needs. {amigo} takes his punishment, and half the dressing room start lowering their voices when you walk in.'
      },
      {
        label: 'Refuse to lie, but tell him he has to own up himself',
        success:
          '"Either you tell him or I will." {amigo} swallows his pride and knocks on the gaffer\'s door. He gets fined, but the gaffer respects him for fronting up.',
        failure:
          "{amigo} refuses, calls you a grass before you've said a word to anyone and stops speaking to you. By Monday the gaffer has heard it from someone else anyway."
      }
    ]
  },
  'vest-bronca-descanso': {
    title: 'The Half-Time Hairdryer',
    text: 'Half-time, and the game is slipping away. Before the gaffer can open his mouth, {veterano} explodes in front of everyone: "You! Forty-five minutes and you haven\'t closed down a soul!" Every head in the room turns your way.',
    options: [
      {
        label: 'Bite your tongue and answer him on the pitch',
        success:
          "You come out snapping at heels. You chase down every back pass, nick one on the edge of the box and the equaliser comes from it. {veterano} points at you from across the pitch: that's more like it.",
        failure:
          "You run yourself into the ground in ten minutes of headless chasing. Your number goes up just after the hour, and {veterano} doesn't even look at you."
      },
      {
        label: 'Give it back: "Look at yourself, you can\'t even reach the byline"',
        outcome:
          'The room goes deathly quiet and the gaffer has to step in between you. You head back out ready to take on the world; {veterano} heads back out ready to take you on.'
      },
      {
        label: 'Admit he has a point and demand the whole team presses with you',
        success:
          '"He\'s right. And not just about me: about all of us." Ten heads nod at once. You go out and press as a unit, and {veterano} slaps your hand in the tunnel.',
        failure:
          'It sounds like you\'re trying to spread the blame. {veterano} snorts: "Unbelievable." Somebody sniggers at the back of the room.'
      }
    ]
  },
  'vest-video-pizarra': {
    title: 'The Whiteboard in the Background',
    text: '{joven} posts a video of himself dancing in the dressing room. Behind him, clear as day, is the whiteboard with every one of Sunday\'s set-piece routines. The gaffer walks in, phone in hand: "Who did this?"',
    options: [
      {
        label: 'Take the hit yourself: "I filmed it, boss"',
        outcome:
          "You cop the fine and a week of the gaffer's glares. {joven} doesn't know how to thank you, and the rest of the squad clock exactly what you've done."
      },
      {
        label: 'Keep quiet and let the kid face the music',
        outcome:
          '{joven} owns up in a shaky voice and watches the game from the stands. Nobody holds it against you, but he was hoping someone would stick up for him.'
      },
      {
        label:
          'Suggest turning it round: change the routines and let the opposition fall for the video',
        success:
          'The gaffer can\'t quite hide a smile: "If they know those, we\'ll show them some new ones." On Sunday the opposition defend routines that never come. {joven} gets off with a warning.',
        failure:
          '"You worry about scoring, I\'ll worry about the whiteboard." The gaffer punishes {joven} anyway, and looks at you like you\'re a smart alec.'
      }
    ]
  },
  'vest-capitan-se-borra': {
    title: 'The Captain Goes Missing',
    text: '{capitan} has been out for a fortnight with a niggle no doctor can find, just as other clubs start sniffing around him. This morning you caught him alone in the gym, flying on the treadmill like a teenager.',
    options: [
      {
        label: 'Have it out with him, face to face and in private',
        success:
          "You don't accuse him: you remind him what the armband stands for. He can't look you in the eye, and on Sunday he's back in the squad. Nobody knows why except the two of you.",
        failure:
          '"You\'re lecturing me now?" He walks off mid-sentence and stays "injured". From then on he looks down his nose at you in the dressing room.'
      },
      {
        label: 'Tell the gaffer',
        outcome:
          "The gaffer keeps him away from the group until it's all cleared up. {capitan} knows exactly where the tip-off came from, and so does half the dressing room."
      },
      {
        label: 'Look the other way: his business is his business',
        outcome:
          '{capitan} knows you saw him and thanks you with a nod. Without him the team lose two on the bounce, and you wonder whether you should have said something.'
      }
    ]
  },

  // Captaincy
  'capi-juez-y-parte': {
    title: 'Judge and Jury',
    text: "{rivalPuesto} skips the recovery session and pops up online that same evening at a restaurant opening. Dressing-room rules say the captain hands out the punishment. And everyone knows that if he's punished, the number nine shirt is yours, no arguments.",
    options: [
      {
        label: 'Apply the rule as you would to anyone: a double fine',
        outcome:
          "Nobody can say you made it up: it's there in the rules in black and white. Even so, when the gaffer benches him and you score, a few of the lads smirk. {rivalPuesto} never shakes your hand again."
      },
      {
        label: 'Let him off quietly: "Just don\'t let it happen again"',
        outcome:
          "{rivalPuesto} wasn't expecting that and thanks you from the heart. The others soon find out, and the next time you fine someone they'll throw it back in your face."
      },
      {
        label: 'Step aside and let the senior pros decide: "I can\'t be judge and jury"',
        success:
          "You gather the senior players, explain why it can't be your call and leave the room. He gets fined all the same, but nobody can pin it on you. Even {rivalPuesto} admits as much.",
        failure:
          'What was meant to look like integrity comes across as washing your hands of it. "That\'s not what we want a captain for," someone mutters at the back.'
      }
    ]
  },
  'capi-despacho-presidente': {
    title: 'A Word with the Chairman',
    text: "For weeks there's been muttering in the dressing room about the manager. The chairman calls you into his office behind the gaffer's back, shuts the door and gets straight to it: \"You're the captain. Tell me straight: is the dressing room still with him?\"",
    options: [
      {
        label: 'Back the gaffer without a second thought: "We\'re all behind him"',
        outcome:
          'The chairman nods, and a few days later tells the gaffer who saved his job. The gaffer thanks you with a hug; the ones who wanted him gone thank you with dirty looks.'
      },
      {
        label: 'Tell him the truth: the lads have stopped believing in him',
        outcome:
          'The chairman hands the gaffer a three-game ultimatum. The squad feel someone is finally listening to them; the gaffer has a fair idea where it all came from.'
      },
      {
        label: "Refuse to talk behind the gaffer's back, and tell him about the meeting",
        success:
          "You tell the chairman that conversation happens with the gaffer in the room, and you tell the gaffer that same afternoon. You earn both men's respect: one for your loyalty, the other for your nerve.",
        failure:
          "The chairman takes it as a personal slight, and nasty stories about you start turning up in the papers. At least the gaffer knows you didn't stab him in the back."
      }
    ]
  },

  // Injuries
  'les-menisco': {
    title: 'Torn Cartilage',
    text: 'Your knee has been clicking for weeks and the scan confirms it: a torn meniscus. The surgeon doesn\'t sugar-coat it: "If I operate now, you\'re out for two months. If you hold on till the summer, the knee might last... or it might not."',
    options: [
      {
        label: 'Have the operation now and do things properly',
        outcome:
          'Under the knife on Monday, then textbook rehab. You miss a big chunk of the season, but the knee comes back without a mark on it.'
      },
      {
        label: 'Get by on physio and anti-inflammatories until the summer',
        success:
          "Ice, strapping and gritted teeth. The knee holds out until the final game, and the gaffer won't forget that you didn't duck out.",
        failure:
          'On a change of pace the knee locks and you crumple to the turf. Now the surgery is more complicated and the lay-off longer.'
      },
      {
        label: 'Try it without surgery: build up your quads until the knee stops noticing',
        success:
          "Three weeks alone in the gym and no operating table. Your quads do the cartilage's job and you come back with a leg like a tree trunk.",
        failure:
          "The muscle isn't enough. After a month wasted in the gym you end up under the knife anyway, and the knee is never quite the same."
      }
    ]
  },
  'les-padel': {
    title: 'A Day Off',
    text: "Day off, a game of padel with some mates and you land awkwardly by the glass wall. Your ankle balloons straight away. Your contract bans risky activities without the club's say-so, and training is at ten tomorrow.",
    options: [
      {
        label: 'Tell the club exactly what happened',
        outcome:
          'A fine, a rollicking from the gaffer and a club statement that makes you look daft. But the medics are on it from the first minute and the ankle heals without a trace.'
      },
      {
        label: 'Say you went over on it coming down the stairs at home',
        success:
          'You tell it with just the right amount of annoyance and nobody asks questions. The medics look after you and the ankle comes back as good as new.',
        failure:
          'By mid-morning one of your mates has posted a photo from the padel court. The club fine you for the injury and, above all, for the lie.'
      },
      {
        label: 'Keep schtum and get it treated on the quiet by your own physio',
        success:
          'Ice all night, tight strapping and a well-hidden limp for a couple of days. Nobody at the club ever finds out.',
        failure:
          "On day two the ankle can't even get through the warm-up. The sprain is worse now, and the club doctor wants to know why you didn't tell him."
      }
    ]
  }
}
