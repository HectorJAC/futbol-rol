import type { EventText } from '../../packs'

/** English text · Entrenamiento y táctica (4), dinero, patrocinios y agentes (6) y prensa, fama y redes (7). */
export const CAREER_EVENTS_EN: Record<string, EventText> = {
  // ---------------------------------------------------------------------------
  // Training and tactics
  // ---------------------------------------------------------------------------
  'entr-dos-delanteros': {
    title: 'Strike partnership',
    text: "The gaffer's gone two up top. Alongside you is a giant of a centre-forward who wins everything in the air, and the plan is for you to feed off his knock-downs.",
    options: [
      {
        label: 'Gamble on every flick-on',
        success:
          "He nods it down and you're already away. Within a month you're the hottest partnership in the league.",
        failure:
          "You're forever a yard behind the second ball. The gaffer starts trying someone else alongside him."
      },
      {
        label: "Fight him for the aerial stuff: you're the focal point",
        success:
          "You out-jump him week after week. The gaffer flips the roles and now he's the one living off your flick-ons.",
        failure:
          "You lose every fifty-fifty and he looks at you like you've lost the plot. So does the gaffer."
      },
      {
        label: 'Drift wide and leave him the box',
        outcome:
          'You hug the touchline, drag full-backs about and dish out assists. Fewer goals, but the gaffer holds you up as the example.'
      }
    ]
  },
  'entr-pierna-mala': {
    title: 'The wrong foot',
    text: "The analyst has spotted it, and so has everyone else: you always open up onto your stronger foot. Centre-backs are showing you the other way before you've even had a touch.",
    options: [
      {
        label: 'Spend a month training on your weaker foot only',
        success:
          "For a fortnight it's painful to watch. In week four you bend one into the top corner with your weaker foot and the analyst is out of his seat.",
        failure:
          "A month of shanking it into the stands and giving it away. By Sunday you don't trust either foot."
      },
      {
        label: 'Sharpen the cut-back onto your good foot',
        success:
          "You shape to go one way, the centre-back bites, and you're back on your favoured foot. Shut one door and you open another.",
        failure:
          'The move is so predictable the centre-back could defend it with his eyes shut. The analyst plays the clip to the whole squad.'
      },
      {
        label: '"The greats only had one foot as well"',
        outcome:
          "The gaffer doesn't care for the comparison. You carry on doing your thing, and the centre-backs carry on doing theirs."
      }
    ]
  },
  'entr-nutricionista': {
    title: 'Monday weigh-in',
    text: "The new nutritionist pins a chart up in the dressing room with every player's weight and body fat. Your name's in red.",
    options: [
      {
        label: 'Stick to her plan religiously',
        outcome:
          "Goodbye puddings, goodbye your mum's Sunday dinners. You drop two kilos, find an extra gear in every sprint and spend the month like a bear with a sore head."
      },
      {
        label: 'Bargain for a cheat day each week',
        success:
          "She gives you Sundays as long as you behave the rest of the week. The weight comes off without you going spare, and you're sharper off the mark.",
        failure:
          "She reckons you're not taking it seriously and gives the gaffer a blow-by-blow account."
      },
      {
        label: "Eat what you like: goals don't weigh a thing",
        outcome:
          'You stay in the red, and the gaffer walks past that chart every single morning. Still, you are eating well.'
      }
    ]
  },
  'entr-psicologo': {
    title: 'On the couch',
    text: 'The club has brought in a sports psychologist and the gaffer wants every striker to book a session. The dressing room has already christened him "the witch doctor".',
    options: [
      {
        label: 'Go, and be upfront about it with the lads',
        success:
          'You explain it helps you shake off the last miss. A week later, half the squad have booked in.',
        failure:
          'The wind-ups never stop. Someone hangs a pendulum in your locker, and the "witch doctor" nickname ends up being yours.'
      },
      {
        label: 'Go on the quiet and tell no one',
        outcome:
          "You picture every finish before you drift off. One-on-ones don't make your legs go any more, but keeping the secret wears you down."
      },
      {
        label: "Tell the gaffer there's nothing wrong with your head",
        outcome:
          "He doesn't push it, but he's made a mental note. And the next time you fluff a one-on-one, you'll remember this conversation."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Money, sponsors and agents
  // ---------------------------------------------------------------------------
  'din-moneda-digital': {
    title: 'The coin of the future',
    text: 'A lad wearing sunglasses indoors shows you his digital coin on his phone: "Ten times the value in six months, guaranteed." He wants your money or, better still, your face.',
    options: [
      {
        label: 'Put in {dinero:30000} and cash out at the first spike',
        success:
          "The coin rockets for a week and you sell without blinking. A month later it's worthless, but you're long gone.",
        failure:
          'You hang on a bit longer, just in case. One morning the website has vanished, and so has your {dinero:30000}.'
      },
      {
        label: 'Front the campaign for {dinero:60000}',
        outcome:
          "You're paid up front. Three months later the coin crashes and thousands of followers who bought in because of you want answers."
      },
      {
        label: 'Say no, and warn the dressing room',
        outcome:
          "Two of the lads were about to buy in. When the coin goes up in smoke, dinner's on them."
      }
    ]
  },
  'din-reloj': {
    title: 'The watch club',
    text: 'Every senior pro in the dressing room wears the same limited-edition watch. The jeweller who sold them theirs offers you the last one going: {dinero:120000}.',
    options: [
      {
        label: 'Buy it and join the club',
        outcome:
          'You strap it on in the dressing room and the senior lads make room for you at their table. The first photo of you wearing it, straight after a defeat, goes down badly in the stands.'
      },
      {
        label: 'Haggle with the jeweller',
        success:
          "You point out what it's worth to him to have an in-form striker wearing one. He lets it go for {dinero:80000} and gets the coffees in.",
        failure: "He won't budge an inch and, rather than lose face, you end up paying full whack."
      },
      {
        label: 'Take the mickey out of them for paying that to tell the time',
        success:
          'You do it with such a twinkle that they end up laughing at themselves. "The kid\'s got a point," concedes the old pro.',
        failure:
          "They don't see the funny side. From that day on, there's no seat for you at their table."
      }
    ]
  },
  'din-prestamo-amigo': {
    title: 'A favour from way back',
    text: 'Your best mate from school wants to open a garage and the bank has shown him the door. He asks you for {dinero:30000}: "You\'ll have it back within a year, I swear."',
    options: [
      {
        label: "Lend it on a handshake: he's your mate",
        outcome:
          "He hugs you in the middle of the street. What you don't know yet is when you'll see that money again."
      },
      {
        label: 'Lend it, but with a signed agreement',
        success:
          'You put it so tactfully that he actually thanks you for looking out for both of you. You sign it at his kitchen table.',
        failure:
          '"A contract? For me?" He takes offence, turns the money down and you go weeks without speaking.'
      },
      {
        label: "Cover his first year's rent instead, no strings",
        outcome:
          "It's not what he asked for, but the garage opens with a plaque bearing your name by the door. It's a gift, and you both know it."
      },
      {
        label: "Turn him down: money and friendship don't mix",
        outcome:
          "He says he understands. But at his sister's wedding, for the first time ever, you're not on the same table."
      }
    ]
  },
  'din-subasta-benefica': {
    title: 'Charity auction',
    text: "A gala dinner for the city's soup kitchen. The final lot: the shirt from the final the club won thirty years ago. It's down to you and a businessman who wants to hang it in his restaurant.",
    options: [
      {
        label: "Keep bidding until it's yours: {dinero:40000}",
        outcome:
          'Down comes the hammer, up goes the applause. The next day you hand it over to the club museum, and word soon reaches the terraces.'
      },
      {
        label: 'Drive the price up, then pull out in time',
        success:
          'You make him sweat over every grand and bow out at just the right moment. He pays double what he planned and the soup kitchen is sorted for the year.',
        failure:
          "The businessman blinks first. You're left holding the shirt and a bill for {dinero:70000}."
      },
      {
        label: 'Donate the boots from your last goal as another lot',
        outcome: 'The boots go for a lot less than the shirt, but the gesture makes the local news.'
      }
    ]
  },
  'din-prima-goles': {
    title: 'Paid per goal',
    text: 'Your agent is back from seeing the chairman: the club would cut your basic in exchange for a bonus for every goal. "Score and you\'re quids in. If not..."',
    options: [
      {
        label: 'Accept: back yourself to score',
        success:
          "Every goal is an extra pay packet. By May you're earning more than ever and the chairman is regretting the whole idea.",
        failure:
          "The ball just won't go in. Every blank is money down the drain, and it shows in every finish."
      },
      {
        label: 'Ask for assists to count as well',
        success:
          "The chairman agrees, convinced you won't set up a thing. You finish the season laying goals on a plate and getting paid for it.",
        failure:
          'You get hung up on the final ball and stop shooting altogether. No goals, no assists, no bonus.'
      },
      {
        label: 'Stay on your usual basic',
        outcome: 'Your agent shrugs: "Your call." Same money as ever, and you sleep soundly.'
      }
    ]
  },
  'din-casa-apuestas': {
    title: 'The bookmaker',
    text: "An online bookmaker offers you {dinero:90000} to be the face of their brand this season. Your agent has already worked out his cut; your mum won't hear of it.",
    options: [
      {
        label: 'Sign: money is money',
        outcome:
          "Your face pops up in every half-time ad break. A parents' group asks the club to have a word."
      },
      {
        label: 'Sign, and give half to a gambling-addiction charity',
        success:
          'You explain it at a press conference without a stumble. Even your critics give you credit.',
        failure:
          'You tie yourself in knots explaining it and come across as a hypocrite with a good PR team.'
      },
      {
        label: 'Turn it down and say why',
        outcome: 'Your mum sends you a five-minute voice note. Your agent sends a five-second one.'
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Press, fame and social media
  // ---------------------------------------------------------------------------
  'pren-documental': {
    title: 'Access all areas',
    text: "A streaming service has bought the rights to the club's season and wants you as the star. Cameras in the dressing room, in your car and, if you let them, in your home.",
    options: [
      {
        label: 'Let them in everywhere, your home included',
        success:
          'They see you laugh, suffer and cry after a defeat. The series is a smash hit and now even grannies stop you in the street.',
        failure:
          'Episode three shows you screaming at a teammate at half-time. The edit is merciless, and so is the dressing room.'
      },
      {
        label: 'Football only: your private life stays private',
        outcome:
          "You're in it just enough: goals, training and the odd serious soundbite. Nobody's talking about you, but nobody's slagging you off either."
      },
      {
        label: 'Refuse to take part',
        outcome:
          "It doesn't go down well upstairs: you've left the producers without a leading man. The gaffer, on the other hand, gives you a wink."
      }
    ]
  },
  'pren-podcast': {
    title: 'Open mic',
    text: 'Two former pros host the most popular podcast in the country. You\'re invited on one condition: no media-trained answers. "People come on here to spill."',
    options: [
      {
        label: 'Play along and tell a few dressing-room tales',
        success:
          'You give them just enough, and you make it funny. The episode breaks records and even the lads you mentioned see the funny side.',
        failure:
          "Somewhere between the laughs, the squad's nickname for the gaffer slips out. By morning the whole country knows it, and so does he."
      },
      {
        label: 'Talk honestly about how hard it was to make it',
        outcome:
          'No gags, no posing: the rejections, the early starts, the doubts. Hundreds of kids message you that night, and it takes you days to shake it off.'
      },
      {
        label: 'Ask for the questions in writing beforehand',
        outcome:
          'The hosts read your request out on air and fall about laughing. You still go on, but you\'re "Questionnaire Boy" now.'
      }
    ]
  },
  'pren-portada-revista': {
    title: 'The new king',
    text: 'A fashion magazine wants you on its cover under a headline that leaves no room for doubt: "The new king of the dressing room". The captain hasn\'t seen it yet.',
    options: [
      {
        label: "Pose and lap it up: you've earned it",
        outcome:
          "The cover is on every newsstand, and on the captain's locker, cut out and with a moustache drawn on."
      },
      {
        label: 'Pose, but insist they change the headline',
        success:
          'You get them to make the headline about the team, not you. The captain pins it up in the dressing room, moustache-free this time.',
        failure:
          "The editor nods, thanks you and runs the original headline anyway. Now it looks like you're lying as well."
      },
      {
        label: 'Turn the cover down',
        outcome:
          'The magazine puts a tennis player on it instead. Weeks later, the captain hears about it from the editor and takes you out for dinner.'
      }
    ]
  },
  'pren-mensaje-antiguo': {
    title: 'What you posted at fourteen',
    text: 'Someone has dug up a post you wrote at fourteen about your current manager, back when he was in charge elsewhere: "That bloke couldn\'t even tie his own boots." It\'s trending.',
    options: [
      {
        label: 'Apologise to his face before the press gets going',
        outcome:
          'You knock on his office door and say sorry. He accepts, but the photo of you walking out makes the back pages: "Striker grovels to boss".'
      },
      {
        label: 'Laugh at yourself on social media',
        success:
          "With his blessing, you post a photo of yourself tying the gaffer's boots at training. The fans love it and he's in stitches.",
        failure:
          'The joke lands before the apology does, and the gaffer takes it like a kick in the teeth.'
      },
      {
        label: '"I was fourteen... and I was right"',
        outcome:
          "The line makes you a hero to everyone who can't stand the gaffer. He, meanwhile, writes it down in his little black book."
      }
    ]
  },
  'pren-mano': {
    title: 'The hand nobody saw',
    text: "The cameras don't lie: your goal on Sunday went in off your hand. The referee missed it and the three points are already in the table. You've got a press conference tomorrow.",
    options: [
      {
        label: 'Own up: "Yes, it was handball"',
        outcome:
          'Half the world applauds your honesty. Back home, not so much: those three points mattered.'
      },
      {
        label: '"I felt it come off my head"',
        success:
          'You say it with such a straight face that some people actually believe you. Your own fans adore you; everyone else, rather less.',
        failure:
          'Your voice wobbles and a half-smile creeps out. The press-conference clip is more embarrassing than the handball.'
      },
      {
        label: 'Dodge the question and ring the opposing captain privately',
        outcome:
          'The press room gets nothing out of you. A few days later, the opposing captain mentions it in an interview: "He rang to apologise. That says a lot."'
      }
    ]
  },
  'pren-acoso-redes': {
    title: 'The late-night messages',
    text: "An anonymous account sends you abuse in your DMs after every game. Tonight, they've dragged your family into it.",
    options: [
      {
        label: 'Post the messages and call them out',
        success:
          'You do it without losing your cool. The support pours in, the club reports it and the account disappears.',
        failure:
          'The account turns out to belong to a sixteen-year-old. Suddenly the story is about you, and not in a good way.'
      },
      {
        label: "Quietly report it through the club's lawyers",
        outcome:
          "It takes weeks, but the account gets shut down. Nobody finds out, and you don't go shouting about it."
      },
      {
        label: 'Hand your socials over to an agency',
        outcome:
          'You stop reading any of it and sleep like a log. But your posts read like adverts now, and your followers can tell.'
      }
    ]
  },
  'pren-programa-humor': {
    title: 'Prime-time guest',
    text: "The country's most-watched comedy show has booked you for this week. The script includes a sketch where you impersonate the gaffer in front of two million viewers.",
    options: [
      {
        label: 'Do the impression, with nothing but love',
        success:
          'You nail the mannerisms, the tracksuit and the way he chews his gum. Next morning, the gaffer greets you with an impression of you.',
        failure:
          'You overdo the gum-chewing. On Monday the gaffer says "morning" in a tone that drops the temperature by ten degrees.'
      },
      {
        label: 'Change the sketch: play yourself missing sitters',
        outcome:
          'You send up your worst misses and the audience laughs along. Mind you, every time you miss one now, the crowd reminds you.'
      },
      {
        label: "Say no: you're a footballer, not a comedian",
        outcome:
          'The show books another player. When the gaffer hears what they had planned, he thanks you with a nod.'
      }
    ]
  }
}
