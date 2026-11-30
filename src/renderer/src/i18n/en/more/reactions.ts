import type { EventText } from '../../packs'

/** English text · Reacción al último partido (15). */
export const REACTION_EVENTS_EN: Record<string, EventText> = {
  'reac-tumbar-gigante': {
    title: 'Giant-Killers',
    text: "You've just beaten {rival} {marcador}, and they're one of the big boys. The whole town is partying like you've won the league, and in the tunnel their star man looks you up and down before disappearing into the away dressing room.",
    options: [
      {
        label: 'Join the fans for a knees-up in the town square',
        outcome:
          'You end up on top of the fountain with a scarf round your neck, and the photo is everywhere by midnight. The boss is less than thrilled to see your face all over town the night before training.'
      },
      {
        label: '"We\'re not scared of anyone," straight down the camera',
        success:
          "You say it with a grin and without a dig at anyone. By the weekend it's on a banner in the home end.",
        failure: 'It comes across as cocky. The {rival} fans save the clip for the return fixture.'
      },
      {
        label: 'Ask their star man for his shirt',
        success:
          'He hands it over, along with a bit of advice: "Don\'t rush it in front of the keeper. You\'ve got more time than you think." You file that one away.',
        failure:
          'He walks straight past without a glance. Someone films it, and half the country has a laugh at your outstretched hand.'
      }
    ]
  },
  'reac-leccion-grande': {
    title: 'Welcome to the Big Time',
    text: '{rival} beat you {marcador}, and their centre-back had you in his pocket all night. At the final whistle he patted you on the cheek: "Welcome to the big time, son."',
    options: [
      {
        label: 'Hit back in the press: "See you in the return fixture"',
        success:
          "You say it with a smile on your face. The fans love the line, and he won't forget your name in a hurry.",
        failure:
          'You lose your cool and say far more than you should. The papers have you down as a sulky kid.'
      },
      {
        label: 'Spend the week studying the footage of how he shut you out',
        outcome:
          'Every duel lost, every time he nicked it first. By the third viewing you start to see how to get in behind him.'
      },
      {
        label: 'Hold your hands up: "I got taught a lesson today"',
        outcome:
          'The humility goes down well with the club and the manager. Some of the fans, though, wanted to see a bit more fire.'
      }
    ]
  },
  'reac-adios-copa': {
    title: 'Cup Heartbreak',
    text: "That's it, you're out. {rival} knock you out of the Cup ({marcador}) and the dream of a final is over before it really got going. Even so, the fans haven't stopped singing.",
    options: [
      {
        label: 'Go over and applaud the fans, eyes stinging',
        outcome:
          "You're the last one left on the pitch, still clapping. The picture makes the front of the next morning's paper."
      },
      {
        label: 'Speak up in the dressing room: "We\'ve still got the league, and we fight for it"',
        success:
          'Nobody expected you to be the one to say it, which is exactly why they listen. The lads walk out with their heads up.',
        failure:
          'The words come out all wrong and someone mutters "not now, mate". Cue an awkward silence.'
      },
      {
        label: 'Head straight home without a word to anyone',
        outcome:
          'Phone off, sofa, the whole day. It stings, but you turn up on Monday with a clear head.'
      }
    ]
  },
  'reac-gol-internacional': {
    title: 'Your Name Travels',
    text: "You scored against {rival} in the international competition ({marcador}). Half the continent has seen the goal, and your agent's phone hasn't stopped ringing since.",
    options: [
      {
        label: 'Tell your agent to listen to every offer',
        outcome:
          "Within a week three clubs abroad are sniffing around. At your own club, though, people start treating you like you're just passing through."
      },
      {
        label: 'Say yes to every foreign outlet that wants an interview',
        success:
          'Calm, measured, not a word out of place. Outside your own country, people are starting to learn your name.',
        failure:
          'One clumsy translation turns a bit of praise for your club into a moan. You end up having to explain yourself upstairs.'
      },
      {
        label: '"My head\'s here": kill the rumours dead',
        outcome:
          "The fans thank you with a banner at the next home game. Your agent is rather less grateful: he reckons you're leaving money on the table."
      }
    ]
  },
  'reac-delantero-generoso': {
    title: 'The Provider',
    text: 'You were dishing out assists against {rival} ({marcador}) like a proper number ten. Next morning, the boss shows you a tactics board with your name a few yards deeper: he fancies trying you in the hole.',
    options: [
      {
        label: 'Agree to the new role',
        outcome:
          "You give up a few yards of the box but see a lot more of the ball. The boss likes that you've put the team before your goal tally."
      },
      {
        label: '"I\'m a number nine, gaffer. I belong up top"',
        success:
          'You put your case calmly and respectfully. The boss mulls it over and leaves you where you were.',
        failure:
          "It comes across as a strop. He wipes the board without a word, and come the weekend you're on the bench."
      },
      {
        label: 'Suggest a halfway house: up top, but dropping in to link play',
        success:
          "A week of dropping off and turning. By the next game you're not sure if you're a nine or a ten, but it works.",
        failure:
          'Neither one thing nor the other. You get lost between the lines and the boss ends up deciding for you.'
      }
    ]
  },
  'reac-partido-olvidar': {
    title: 'One to Forget',
    text: "Nothing came off for you against {rival}. The papers have slaughtered you in the player ratings, and there's a clip doing the rounds online of every one of your misses, set to circus music.",
    options: [
      {
        label: 'Sit down with the analyst and go through every mistake',
        outcome:
          "It's painful viewing, but you take three things away from it. A week later, you're not making any of them."
      },
      {
        label: 'Laugh it off and share the clip yourself',
        success:
          '"Cracking soundtrack, to be fair," you post. Even rival fans end up laughing with you rather than at you.',
        failure:
          'Nobody\'s in the mood for jokes after a showing like that. "And he thinks it\'s funny," come thousands of replies.'
      },
      {
        label: 'Switch your phone off and spend the day with family',
        outcome:
          "Sunday lunch at your parents', and not a word about football. You're back at training feeling brand new, without having read a single review."
      }
    ]
  },
  'reac-mejor-sin-sitio': {
    title: 'Man of the Match, Still a Sub',
    text: "The papers can't say enough about you after the game against {rival}: man of the match, top marks across the board. And yet you know full well you could be back on the bench come Sunday.",
    options: [
      {
        label: "Knock on the manager's door and ask to start",
        success:
          'You speak plainly, without demanding or begging. "You\'ve earned it," he says. Come Sunday, your name is on the teamsheet.',
        failure:
          'He cuts you off mid-sentence: "I pick the team round here." You walk out of that office feeling a foot shorter.'
      },
      {
        label: 'Say nothing and let your football do the talking',
        outcome:
          "You keep training the way you always do. The boss notices, even if you're back among the subs on Sunday."
      },
      {
        label: 'Let your agent have a quiet word with the press',
        outcome:
          'Next day every phone-in is debating whether you deserve a start. The fans are with you; the manager knows exactly where it came from.'
      }
    ]
  },
  'reac-noventa-chandal': {
    title: 'Ninety Minutes in a Tracksuit',
    text: "You lost {marcador} to {rival} and you didn't get a single minute. Three warm-ups on the touchline, all for nothing.",
    options: [
      {
        label: 'Ask the boss, one-on-one, why you never came on',
        success:
          'He lays out his plan without any waffle and tells you what he needs from you. At last you know where you stand.',
        failure:
          'It comes out angrier than you meant. "If you\'ve got a problem, spit it out," he snaps back. Not ideal.'
      },
      {
        label: 'Stay behind with the other subs and train in the empty stadium',
        outcome:
          'Shuttle runs and finishing drills with half the floodlights off. The fitness coach jots something down in his notebook.'
      },
      {
        label: 'Post a pointed photo of yourself sat on the bench',
        outcome:
          'Some of the fans take your side and call for you to play. In the dressing room, nobody likes seeing the dirty laundry aired online.'
      }
    ]
  },
  'reac-fuera-lista': {
    title: 'Not Even in the Squad',
    text: "You didn't even make the matchday squad against {rival}. You watched the game ({marcador}) from the stands with your hood up so nobody would recognise you.",
    options: [
      {
        label: 'Train on your own at the training ground on matchday',
        success:
          'While the rest of them play, you put in a double session. By Monday, the boss has heard all about it.',
        failure:
          'You overdo it and end up with a twinge in your hamstring. And nobody even knew you were there.'
      },
      {
        label: 'Ask your agent to find you a change of scenery',
        outcome:
          'Your agent gets on the phone that very afternoon. Having a plan makes you feel better, but the club finds out sooner than you would have liked.'
      },
      {
        label: 'Go and stand with the loudest end of the ground',
        success:
          'You sing for ninety minutes with the hardcore. The photo of you in your scarf is everywhere, and the fans take you to their hearts.',
        failure:
          'Somebody reads it as a dig at the manager: "Dropped striker joins the fans." The photo doesn\'t help.'
      }
    ]
  },
  'reac-gol-revulsivo': {
    title: 'Off the Bench, On the Scoresheet',
    text: 'You came off the bench against {rival} and scored. In the mixed zone, every microphone is asking the same thing: do you deserve to start?',
    options: [
      {
        label: '"I\'ll play wherever the gaffer wants me"',
        outcome:
          'Straight out of the media-training handbook. Nobody gets a headline out of it, but the coaching staff clock it.'
      },
      {
        label: '"Yes. I think I\'ve earned it"',
        outcome:
          "The fans get behind the campaign and you're in every newspaper's starting eleven. The manager's eleven is another matter."
      },
      {
        label: 'Joke: "Maybe I\'m a better supersub than a starter"',
        success:
          "The room cracks up and everyone's in a good mood. The boss has a smile on his face when he catches it on the telly.",
        failure:
          'The papers christen you "the supersub", and the manager seems to take it literally.'
      }
    ]
  },
  'reac-racha-supersticion': {
    title: 'Nobody Change a Thing',
    text: "You're on the kind of winning run people talk about for years, the latest {marcador} against {rival}. The dressing room has issued a decree: nobody changes a thing. Same seat on the bus, same music... and you've got a haircut booked.",
    options: [
      {
        label: 'Stick to every superstition, to the letter',
        outcome:
          'You cancel the haircut and even wear the same socks. Pictures of your mop go round social media, and the lads love you for it.'
      },
      {
        label: 'Keep a lid on it: "We haven\'t won anything yet"',
        success:
          'Perfect timing. The boss gives you a wink and the team keeps its feet on the ground.',
        failure:
          'They call you a killjoy, and someone changes the bus playlist just to wind you up.'
      },
      {
        label: "Go on the TV show everyone's watching to talk about the run",
        success:
          'Charming, modest, and armed with a couple of dressing-room stories. The show gets its best ratings in years.',
        failure:
          'You let the word "title" slip live on air. If the run ends now, the lads will know exactly who jinxed it.'
      }
    ]
  },
  'reac-racha-autobus': {
    title: 'Waiting by the Bus',
    text: "Another defeat, {marcador} to {rival}, and this run is getting scary now. Outside the ground, a group of fans is waiting for the squad by the team bus. They're not after autographs.",
    options: [
      {
        label: 'Get off and talk to them face to face',
        success:
          "You listen, you don't hide and you give them your word. They leave calmer, and one or two even shake your hand.",
        failure:
          "Nobody wants to hear from a striker who can't hit a barn door. You climb back on the bus to a chorus of abuse."
      },
      {
        label: 'Stay on the bus with your headphones in',
        outcome:
          "You watch it all through the window. Nobody says a word to you, but the fans remember who got off and who didn't."
      },
      {
        label: 'Call a players-only lunch to clear the air',
        outcome:
          "No coaches, no phones, no excuses. You come out of it tighter as a group, though the boss isn't thrilled at being left out."
      }
    ]
  },
  'reac-gol-inutil': {
    title: 'A Goal for Nothing',
    text: 'You scored against {rival}, but you still lost {marcador}. In the mixed zone they congratulate you on the goal, then ask straight away whether the defence let you down.',
    options: [
      {
        label: '"My goal means nothing if we lose. We lose together"',
        outcome:
          'The defenders read it the next morning. More than one of them slaps you on the back at training.'
      },
      {
        label: '"We did our job up front"',
        outcome:
          "The quote sets the phone-ins alight and some of the fans agree with you. In the dressing room, the back four aren't speaking to you."
      },
      {
        label: 'Turn it round: "What bothers me are the chances I missed"',
        success:
          'Owning your share disarms everyone. The press praise your maturity and the dressing room appreciates it.',
        failure:
          "It sounds like false modesty, and one reporter points out that yes, you did miss two sitters. Now you're the headline."
      }
    ]
  },
  'reac-pitada-empate': {
    title: 'Booed Off',
    text: "A {marcador} draw against {rival}. At a club like yours that's as good as a defeat, and at the final whistle the crowd sends you off with a chorus of boos.",
    options: [
      {
        label: 'Walk towards the fans and applaud them anyway',
        success:
          'You stand there clapping while they boo. Bit by bit, the jeers turn into applause.',
        failure:
          'The abuse rains down and you let slip a rude gesture at the stand. The picture leads every sports bulletin.'
      },
      {
        label: 'Head down the tunnel without looking back',
        outcome:
          'You spare yourself the ordeal. The fans make a mental note: when things go wrong, you vanish.'
      },
      {
        label: 'Defend the point in the press: "A draw isn\'t a disaster"',
        outcome:
          'The boss appreciates you not throwing him under the bus. The fans, who wanted a bit of self-criticism, appreciate it a lot less.'
      }
    ]
  },
  'reac-portero-lagrimas': {
    title: 'The Other Side of a Thrashing',
    text: 'You hammered {rival} {marcador}. While your teammates celebrate, their keeper, a veteran in his final season, is still sitting on the grass with his head in his hands.',
    options: [
      {
        label: 'Go over, console him and give him your shirt',
        outcome:
          'You offer him a hand and your shirt. The image goes round the country as a model of sportsmanship.'
      },
      {
        label: "Celebrate with your own fans: it's your night",
        outcome:
          "You dance and sing with your lot until they switch the floodlights off. One or two journalists, mind, aren't keen that you did it right in front of their keeper."
      },
      {
        label: 'Ask the crowd to give him a round of applause',
        success:
          'You raise your arms to the stands and the whole ground rises to applaud him. He leaves in tears, but a different kind.',
        failure:
          'Nobody follows your lead. A smattering of claps and plenty of whistles: wrong moment.'
      }
    ]
  }
}
