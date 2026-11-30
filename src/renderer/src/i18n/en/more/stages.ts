import type { EventText } from '../../packs'

/** English text · Etapa juvenil (6), etapa veterana (6) y fichajes y club nuevo (7). */
export const STAGE_EVENTS_EN: Record<string, EventText> = {
  // ---------------------------------------------------------------------------
  // Youth stage (up to 21)
  // ---------------------------------------------------------------------------
  'juv-examenes': {
    title: 'Exams in cup week',
    text: "Your final school exams fall in the same week as a cup tie. You promised your mum you'd finish your education, and the gaffer is counting on you for Wednesday night.",
    options: [
      {
        label: 'Revise into the small hours at the team hotel',
        success:
          'Notes on the coach, coffee in your room, a chapter between every session. You pass the lot and still play on Wednesday. Your mum has the results framed.',
        failure:
          "You sit the exam on no sleep and play the tie on no legs. Two subjects failed, and you're hooked at half-time."
      },
      {
        label: 'Ask the club for time off to sit your exams',
        outcome:
          'The club lets you stay at home and revise. You pass, but the kid who takes your place scores the winner.'
      },
      {
        label: "Pack in school: you're a footballer now",
        outcome:
          "The books go in a drawer for good. Your mum doesn't speak to you for a week, but the coaching staff notice the difference."
      }
    ]
  },
  'juv-residencia': {
    title: 'Life in the digs',
    text: "You live in the club's academy digs with twenty other lads: lights out at eleven, meals weighed to the gram and a roommate who snores like a tractor. Your agent reckons you can afford your own place now.",
    options: [
      {
        label: 'Stick it out in the digs for another year',
        outcome:
          'Barracks routine: sleep, eat, train, repeat. Your body thanks you for it. Your social life, not so much.'
      },
      {
        label: 'Rent a flat with a lad from the reserves',
        success:
          'You run the place like a pair of old pros: big shop on Mondays, in bed by eleven. All the freedom, none of the chaos.',
        failure:
          "The flat becomes the reserves' unofficial clubhouse. One Tuesday at 1 a.m., the club's welfare officer is banging on the door."
      },
      {
        label: 'Get your mum to move in for a few months',
        outcome:
          "Home cooking, ironed shirts and someone waiting up for you. The lads call you a mummy's boy, but you eat better than any of them."
      }
    ]
  },
  'juv-morrina': {
    title: 'Homesick',
    text: "It's your first year away from your family and it shows. You spend your nights scrolling through photos from home, and on Monday you've got two days off: exactly how long it takes to get there and back.",
    options: [
      {
        label: 'Catch the overnight coach and spend a day at home',
        success:
          "Your mum's cooking, a houseful of hugs and back on the road before dawn. You turn up to training with your batteries fully charged.",
        failure:
          'The coach breaks down halfway and you roll in late on no sleep. A fine, and a face like thunder from the gaffer.'
      },
      {
        label: 'Ask {veterano} how he got through it',
        outcome:
          '{veterano} takes you out for dinner and admits he cried himself to sleep every night of his first year. You walk out feeling a lot less alone.'
      },
      {
        label: 'Throw yourself into football till you drop',
        outcome:
          "You do extra sessions every afternoon just to stop thinking. The ball keeps finding the net, but the sadness won't shift."
      }
    ]
  },
  'juv-filial': {
    title: 'A run-out with the reserves',
    text: 'You train with the first team all week but barely get a kick on matchday. The gaffer suggests dropping down to the reserves on Sunday to sharpen up: "You\'ll get the full ninety there."',
    options: [
      {
        label: 'Drop down and run the show',
        success:
          'Two goals and an assist on a plastic pitch. On Monday, the gaffer singles you out in the team meeting.',
        failure:
          "You lose your head on a mudbath of a pitch and get sent off for dissent. The report lands on the gaffer's desk."
      },
      {
        label: 'Refuse: you belong in the first team',
        outcome:
          'The gaffer nods without a word. You spend Sunday in the stands and the next few weeks in his bad books.'
      },
      {
        label: 'Play for the reserves but keep training with the seniors',
        success:
          'A double helping of football: first-team sessions all week, reserves at the weekend. You finish shattered, with a bigger engine than ever.',
        failure:
          "By week three your body has had enough. A tight muscle puts you on the physio's table for a few days."
      }
    ]
  },
  'juv-redes': {
    title: 'The club wants your socials',
    text: "Ever since you were on telly, people stop you in the street, and your followers have gone from two hundred to half a million. After a reserve-team lad's scandal, the club wants to take over your accounts.",
    options: [
      {
        label: 'Hand your accounts over to the club',
        outcome:
          'Polished posts, perfect spelling, zero personality. Your followers get bored; the head of comms sleeps soundly.'
      },
      {
        label: 'Keep running them yourself, after a media course',
        success:
          'You learn what to say and what to keep to yourself. Your behind-the-scenes clips become the most watched at the club.',
        failure:
          'Two weeks in, you bite back at a troll at three in the morning. Screenshots, a storm and a long chat with the head of comms.'
      },
      {
        label: 'Delete the lot and vanish',
        outcome:
          'Everything goes. The papers start calling you "the mystery kid", and you\'re back to eight hours a night.'
      }
    ]
  },
  'juv-padre-agente': {
    title: 'Dad, the agent',
    text: 'Your dad has jacked in his job to "manage your career". He rings the director of football every week demanding more minutes for you, and the jokes have already started at the training ground.',
    options: [
      {
        label: 'Let him crack on: nobody looks out for you like he does',
        outcome:
          'Dad keeps ringing the club. Home life is bliss; at the training ground, someone sighs every time the phone goes.'
      },
      {
        label: 'Hire a proper agent and have a word with him',
        success:
          'You tell him gently over the kitchen table: you need a dad, not an agent. He gives you a hug, and on Monday a professional takes over.',
        failure:
          'He takes it as a betrayal. Dinner ends in silence, and he stops coming to your games for a good while.'
      },
      {
        label: 'He handles the money, an agent handles the club',
        outcome:
          "Dad watches every penny and the agent deals with the club. Everyone's happy, right up until the agent's invoice lands."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Veteran stage (30+)
  // ---------------------------------------------------------------------------
  'vet-segundo-entrenador': {
    title: 'Half player, half coach',
    text: 'The gaffer wants more than goals from you now: he wants you coaching the young strikers in training and keeping him posted on the mood in the dressing room. "You already think like a manager."',
    options: [
      {
        label: 'Take on both jobs',
        success:
          'You correct without humiliating and listen without grassing. The youngsters seek you out, and the gaffer runs his plans past you before every game.',
        failure:
          'Word gets round the dressing room: you\'re "the gaffer\'s mole". Conversations stop dead when you walk in.'
      },
      {
        label: 'Help out on the pitch, but keep the dressing room to yourself',
        outcome:
          "You make it clear where the line is. The gaffer isn't thrilled, but the young lads improve and the group respects you for it."
      },
      {
        label: '"I\'m still a player, boss"',
        outcome:
          'You stick to scoring goals. The gaffer accepts it, though he stops asking for your opinion.'
      }
    ]
  },
  'vet-rotaciones': {
    title: 'Seventy-two hours',
    text: "You used to bounce back overnight; now it takes three days. The medical team want you rested for the midweek games. You've never once sat on the bench by choice.",
    options: [
      {
        label: 'Accept the rotation',
        outcome:
          'Fewer games, fresher legs. It stings watching the kid take your place on Wednesdays, but on Sundays you fly.'
      },
      {
        label: 'Play every minute, same as always',
        success:
          "Game after game, your body holds up. The sports scientists check the data twice: they can't explain it.",
        failure:
          'Third game in seven days and your hamstring goes. The medics don\'t even bother saying "we told you so".'
      },
      {
        label: 'Kit out a recovery suite at home',
        success:
          'Cryotherapy, compression boots and a physio on call. You recover like you did at twenty-five.',
        failure:
          "Plenty of gadgets, not much patience. A month on, you're just as stiff and your bank balance is a lot lighter."
      }
    ]
  },
  'vet-ultima-oportunidad': {
    title: 'Maybe the last one',
    text: "This season the team has a genuine shot at silverware. At your age you know there might not be another chance, but the gaffer can't decide between you and the young striker who's on fire.",
    options: [
      {
        label: "Knock on the gaffer's door and ask to start",
        success:
          "You tell him about the finals you've played, and the ones you lost. He listens, nods and writes your name on the whiteboard.",
        failure:
          'He hears you out politely and asks you to respect his decisions. You leave his office feeling every one of your years.'
      },
      {
        label: 'Accept the bench and get the kid ready',
        outcome:
          'You talk him through how the opposition centre-backs move and what the big nights feel like. In his pre-match interview, he dedicates the game to you.'
      },
      {
        label: 'Practise penalties every afternoon in case of a shootout',
        success:
          'A hundred penalties every afternoon. The gaffer notices and puts you top of the list: "If it goes to penalties, you\'re first up."',
        failure:
          "You miss more than you score and the reserve keeper can't stop laughing. The gaffer takes note, and not in a good way."
      }
    ]
  },
  'vet-memorias': {
    title: 'Your memoirs',
    text: 'A publisher offers you {dinero:150000} for your autobiography. Just one condition: you tell the real story of what goes on in dressing rooms. "No secrets, no book."',
    options: [
      {
        label: 'Spill everything',
        outcome:
          'The book flies off the shelves and the pundits talk about nothing else. Half the dressing room, past and present, stops taking your calls.'
      },
      {
        label: 'Write a clean version for less money',
        success:
          'The publisher settles for a book about graft and family. It sells fewer copies, but nobody blanks you in the corridor.',
        failure:
          'The publisher pulls the plug and lets it slip that you "had nothing interesting to say".'
      },
      {
        label: 'Turn it down: what happens in the dressing room stays there',
        outcome:
          'Word gets round the squad about the money you turned down. At the next team dinner, the whole table raises a glass to you.'
      }
    ]
  },
  'vet-jugador-del-pasado': {
    title: '"A player from another era"',
    text: 'The hot young striker at a rival club says in an interview that you\'re "a player from another era" and that the modern game "is too quick for some people". You face each other on Sunday.',
    options: [
      {
        label: 'Answer him on the pitch',
        success:
          'You score and celebrate calmly, pointing at your grey hairs. The clip is everywhere by Monday morning.',
        failure:
          "He scores, you don't. At full time he asks for your shirt with a grin that really hurts."
      },
      {
        label: 'Hit back with a joke in the pre-match presser',
        success:
          '"I was quick at his age too. Then I learned to get there first." The line passes straight into football folklore.',
        failure:
          "The joke comes across as bitter old-timer stuff. Social media takes the kid's side."
      },
      {
        label: 'Message him privately and offer to buy him a coffee',
        outcome:
          'He replies, red-faced: it was taken out of context. You pass on a few tips and gain an admirer, though the press reckon you bottled your reply.'
      }
    ]
  },
  'vet-elecciones': {
    title: 'Election fever',
    text: "The president is standing for re-election and wants you in his campaign video. In return, he promises you the director of football's job when you retire. Half the fanbase wants him out.",
    options: [
      {
        label: 'Appear in the video',
        outcome:
          'The president throws an arm round you for the cameras. Half the ground applauds you; the other half boos you at the next home game.'
      },
      {
        label: 'Get the promise in writing first',
        success:
          'The president signs a private agreement. You film the video with a genuine smile and your future sorted.',
        failure:
          "The president doesn't take kindly to being doubted. He withdraws the offer and picks another veteran for the video."
      },
      {
        label: 'Stay neutral: you play for the fans',
        outcome:
          'You tell the press the club belongs to its members. The stands love it; the president stops saying hello.'
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Transfers and new clubs
  // ---------------------------------------------------------------------------
  'fich-presentacion': {
    title: 'Unveiling day',
    text: 'It\'s your unveiling. A few thousand fans have turned up at the stadium to see you in the new shirt, and the press officer leans in: "Kiss the badge. They love that."',
    options: [
      {
        label: 'Kiss the badge',
        outcome:
          "The crowd roars and the photo makes every front page. Online, someone digs out last year's picture of you kissing a different badge."
      },
      {
        label: 'Show off with some keepy-uppies',
        success:
          "Kick-ups, a rabona and the ball volleyed into the crowd. The clip gets more shares than the club's official announcement.",
        failure:
          'It gets away from you on the third touch and rolls off towards the advertising boards. You can hear the laughter on the telly.'
      },
      {
        label: 'A few simple words: "I\'m here to work"',
        outcome:
          "No kisses, no tricks. The crowd wanted a bit more, but the gaffer watches from the directors' box and smiles."
      }
    ]
  },
  'fich-dorsal': {
    title: 'Your number',
    text: "Your lifelong shirt number belongs to {veterano}, who's been at the club for years. The kit man shows you what's left: 27 or 34.",
    options: [
      {
        label: 'Ask {veterano} for the number',
        success:
          'You ask respectfully in front of the group. He pulls the shirt off and hands it over: "Do it justice."',
        failure:
          'He looks at you as if you\'d asked for the keys to his house: "Earn it first." The dressing room takes note.'
      },
      {
        label: 'Offer a donation to a cause of his choice',
        outcome:
          '{dinero:10000} to the foundation in his home town. He gives you the number and a hug, and the story makes the papers.'
      },
      {
        label: 'Take 27 and make it yours',
        outcome:
          'A number with no history. You promise yourself that in a few years, kids will have it on their backs.'
      }
    ]
  },
  'fich-ciudad-nueva': {
    title: 'A home in a new city',
    text: 'First week in the new city. Your agent lays out three options: a penthouse slap bang in the centre, a quiet house by the training ground, or staying put in the hotel until you know the place.',
    options: [
      {
        label: 'The penthouse in the centre',
        outcome:
          "Restaurants, buzz and fans waiting at the door. You feel like a local from day one, even if you're getting less sleep than you should."
      },
      {
        label: 'The house by the training ground',
        outcome:
          "Ten minutes to training and total silence. You're performing, but the city is still a stranger."
      },
      {
        label: 'Stay in the hotel and explore on foot',
        success:
          "You eat in the fans' locals and chat to anyone and everyone. A month in, people stop you in the street to buy you a coffee.",
        failure:
          'Hotel, training, hotel. A month in, the loneliness of that room weighs more than any match.'
      }
    ]
  },
  'fich-llamada-director': {
    title: "A call that shouldn't happen",
    text: "Midnight. Your phone lights up: it's the director of football at a direct rival. \"Don't hang up. I know what you earn and I know what you're worth.\" Approaching a player under contract without his club's permission is against the rules.",
    options: [
      {
        label: 'Hang up and tell your chairman',
        outcome:
          "The chairman reports it to the league. The story leaks and the fans sing your name at the next game, but around the boardrooms they know you're not one to do business with."
      },
      {
        label: 'Meet him on the quiet',
        success:
          'A discreet dinner in a seaside village. Nobody spots you, and your agent now has an ace up his sleeve for the next negotiation.',
        failure:
          'A fan snaps the two of you in the restaurant. The photo is splashed across every back page the next morning.'
      },
      {
        label: 'Use the call to squeeze a better deal out of your club',
        success:
          "You tell the chairman about the call without naming names. Next day, there's a {dinero:60000} bonus on the table.",
        failure:
          'The chairman smells a bluff: "If you want to leave, they can pay your release clause." Things go very cold.'
      }
    ]
  },
  'fich-clausula': {
    title: 'Your release clause makes the papers',
    text: "A paper claims one of the country's giants will trigger your release clause in the summer. The chairman calls you in: there's a loyalty bonus in it for you if you say publicly that you're staying.",
    options: [
      {
        label: 'Take the bonus and deny the story',
        outcome:
          "You say you're happy here and pocket the bonus. The fans breathe again; the giants, according to the papers, look elsewhere."
      },
      {
        label: 'Say nothing and let them talk',
        outcome:
          'Your silence fills the phone-ins and your market value keeps climbing. In the stands, people start treating you like someone just passing through.'
      },
      {
        label: 'Ask for the bonus without promising to stay',
        success:
          'You hold the chairman\'s gaze until he blinks: the bonus, in exchange for a simple "I\'m focused on this club".',
        failure: 'The chairman reads it as your bags being packed and withdraws the offer.'
      }
    ]
  },
  'fich-mercado-invierno': {
    title: 'Deadline day',
    text: "Last day of the winter window. Your agent rings: a club near the bottom wants you on loan until June so you can play. Your club won't let you go without signing a replacement first, and the window shuts at midnight.",
    options: [
      {
        label: 'Push the club to let you go',
        success:
          'The club chases a replacement against the clock and the deal collapses at two minutes to midnight. But the gaffer has got the message and promises you minutes.',
        failure: 'The club flatly refuses, and the whole dressing room finds out you wanted out.'
      },
      {
        label: 'Stay and fight for your place',
        outcome:
          'You hang up on your agent and head to the gym. By the next morning, the gaffer knows exactly what you turned down.'
      },
      {
        label: 'Ask the gaffer for an honest explanation',
        success:
          "He walks you through the numbers: you're closer than you think. You leave his office with a plan and real fire in your belly.",
        failure:
          "The chat descends into finger-pointing, and on Saturday you don't even make the squad."
      }
    ]
  },
  'fich-vuelta-casa': {
    title: 'The call from home',
    text: 'The club you supported as a boy, back in your home country, wants to bring you home. Their president said it live on the radio: "We\'ll be waiting with open arms." It hasn\'t gone down well at your current club.',
    options: [
      {
        label: "Say you'll go back one day",
        outcome:
          'Back home they celebrate like you\'ve already signed. Here, someone in the stands unfurls a banner: "Off you go, then."'
      },
      {
        label: 'Make it clear you belong here',
        outcome:
          'You say it pitchside, badge on your chest. The fans love you for it; back home, a few call you ungrateful.'
      },
      {
        label: 'Ring their president and ask for discretion',
        success:
          'You agree to stop talking about it in public. The door stays open, and nobody here is any the wiser.',
        failure:
          "The call leaks, and your club are convinced you're already negotiating your return."
      }
    ]
  }
}
