import type { EventText } from '../../packs'

/** English text · Amorosa (9) y vida personal y familia (3). */
export const LOVE_EVENTS_EN: Record<string, EventText> = {
  'amor-primer-viaje': {
    title: 'Your First Trip Away',
    text: "The summer break is here, and you and {pareja} finally have three weeks with no training. It's your first holiday together and everyone has an opinion: she fancies a rucksack and the open road; your agent fancies a five-star hotel, photographer included.",
    options: [
      {
        label: 'Rucksacks, a hire car and nothing booked',
        success:
          'You get a puncture in the middle of nowhere and end up having supper with the farmers who own the field. Best trip of your life, and {pareja} knows it.',
        failure:
          'A heatwave, wrong turns and rows about whose turn it is to drive. You come home a week early, each of you staring out of your own window.'
      },
      {
        label: 'A luxury island resort, all-inclusive',
        outcome:
          "Sun loungers, cocktails and a suite overlooking the sea. A paparazzo catches you both in your swimmers and you're in every magazine going, but {pareja} comes home tanned and happy."
      },
      {
        alt: {
          label: 'Bring the two families together',
          outcome:
            'Your parents and hers get together after a long time. Between old photos and endless lunches, you and she relive every moment you spent together as children.'
        },
        label: 'Take her home to meet your family',
        outcome:
          'Your mum gets the baby photos out and your gran teaches her the secret family recipe. {pareja} comes back smitten; you come back a few pounds heavier.'
      },
      {
        label: 'Cut it to a week and do your own pre-season',
        outcome:
          'Seven days on the beach, then home to run hills. You turn up for pre-season flying; {pareja} unpacks her case without a word.'
      }
    ]
  },

  'amor-paparazzi': {
    title: 'Not a Secret Any More',
    text: 'You haven\'t even told your friends yet. Tonight, as you leave a restaurant, a photographer lets rip with a volley of flashes. By tomorrow {pareja} will be the "mystery girl" on every gossip show in the country.',
    options: [
      {
        label: 'Get in first and post a photo of her yourself',
        outcome:
          'One snap of the two of you laughing and a caption: "Yes, it\'s her." The gossip fizzles out within a day. {pareja} is harder to win round: "Next time, ask me first."'
      },
      {
        label: "Ask the club's press officer to kill the photo",
        success:
          'Two phone calls later, the photo has vanished. {pareja} can breathe again: what you have stays yours for a little while longer.',
        failure:
          'The agency smells money and runs it anyway, now with a headline: "The striker who tried to hide his girlfriend".'
      },
      {
        label: 'Say nothing and let it blow over',
        outcome:
          "You neither confirm nor deny. You're the talk of the town for two days, until the next story comes along. Mind you, at her work they've started calling her \"the footballer's girl\"."
      }
    ]
  },

  'amor-amiga': {
    title: 'Her Best Mate',
    text: "{pareja}'s best friend can't stand you. She reckons footballers are all the same and never misses a chance to say so to your face. It's her birthday on Saturday, and you're both invited.",
    options: [
      {
        label: 'Go to the party and win her round slowly',
        success:
          'You let the jibes wash over you, ask about her job and end up duetting with her on the karaoke. On the way out she concedes: "Fine. Maybe you\'re not like the rest."',
        failure:
          "By the third dig you fire back with a nastier one. The party goes quiet, and {pareja} doesn't speak to you until Monday."
      },
      {
        label: 'Take her for a coffee, just the two of you, and clear the air',
        success:
          "You ask what her problem with you really is. Turns out her ex was a footballer who dumped her by text. By the second cup you're both taking the mickey out of him.",
        failure:
          "The coffee turns into an interrogation, and somebody snaps a photo. Now there's a rumour going round that you're seeing your girlfriend's best mate."
      },
      {
        label: 'Stay in and let {pareja} go on her own',
        outcome:
          'You save yourself the evening and get an early night. {pareja} comes home late and not in the mood to chat: her friend has done all the talking.'
      }
    ]
  },

  'amor-primera-bronca': {
    title: 'Your First Proper Row',
    text: "You get home after a defeat with your head still on the pitch. {pareja} tells you about her day and all she gets back is grunts. One thing leads to another and you end up shouting. She grabs her coat and goes to her sister's.",
    options: [
      {
        label: 'Go after her right now',
        success:
          "You ring the bell at midnight with no speech prepared and end up talking on the doorstep until three. Of all your rows, it's the one that brings you closest.",
        failure:
          'You turn up still seething and it all kicks off again, this time with her sister looking on. The door is shut in your face.'
      },
      {
        label: 'Give her some space and talk it over tomorrow',
        outcome:
          'You barely sleep, but the next day you talk it through without raising your voices. You make each other one promise: football gets left at the front door.'
      },
      {
        label: "Send her a text and focus on Sunday's game",
        outcome:
          '"We\'ll talk," you type, and go to bed. On Sunday you play with a clear head; when you get home, {pareja} is still at her sister\'s.'
      }
    ]
  },

  'amor-cena-parejas': {
    altText:
      "{capitan}'s wife organises a dinner every season for the players' partners. {pareja} has had her dress picked out for days: she's thrilled to go and show off how amazing you are.",
    title: "The WAGs' Dinner",
    text: "Every season {capitan}'s wife throws a dinner for the partners of the whole squad. {pareja} doesn't want to go: \"I'm not turning into a WAG.\" But in the dressing room, people notice who's missing.",
    options: [
      {
        alt: {
          label: 'Go together and let her be the star of the night',
          success:
            "{pareja} wins everyone over telling your goals better than you do. At two in the morning she's still on the terrace and already has her own group chat.",
          failure:
            "You spend the night talking football with your teammates and leave her alone at the table. In the car, {pareja} says next time she'll sit with {capitan}."
        },
        label: 'Talk her into going, even just for a bit',
        success:
          "She agrees on condition you're out by midnight. At two she's still on the terrace in stitches with the others, and she's already in their group chat.",
        failure:
          "She goes under protest and it shows. She spends the meal on her phone, and in the car she tells you she's never setting foot in one of those again."
      },
      {
        alt: {
          label: 'Go on your own: you have an early training session',
          outcome:
            '{pareja} stays home with her dress on. You look good in front of the squad; at home, the silence weighs heavy.'
        },
        label: 'Go on your own and make her excuses',
        outcome:
          "You're sat between two couples who keep asking after her. The lads appreciate you turning up; at home, {pareja} doesn't even ask how it went."
      },
      {
        alt: {
          label: 'Suggest swapping the dinner for a night on your own',
          outcome:
            '{pareja} agrees, though she can\'t help glancing at the dress. On Monday, {capitan} greets you with a "What, not good enough for you?" that doesn\'t quite sound like a joke.'
        },
        label: 'Stay home with her',
        outcome:
          'Pizza, the sofa and a dreadful film. {pareja} is grateful. On Monday, {capitan} greets you with a "Not good enough for you, are we?" that doesn\'t sound entirely like a joke.'
      }
    ]
  },

  'amor-oferta-ciudad': {
    title: 'A Job Far Away',
    text: "{pareja} has been offered the job she's waited years for, but it's three hundred miles away. \"If I say no, I'll spend the rest of my life wondering,\" she tells you. You're under contract here.",
    options: [
      {
        label: 'Tell her to take it and try long distance',
        success:
          "Monday-morning flights, endless video calls and stolen weekends. It's hard going, but every time you see each other it feels like a first date.",
        failure:
          "Your schedules never line up and the calls keep getting shorter. One night you realise you haven't spoken for a week."
      },
      {
        label: 'Ask her to stay',
        outcome:
          'She stays. She tells you with a smile, but whenever anyone asks about work, she changes the subject.'
      },
      {
        label: 'Get your agent to find you a club in her city',
        outcome:
          "Your agent sighs, but starts working the phones. The club gets wind of it within two days, and the gaffer asks you, in front of everyone, whether your head's still here."
      }
    ]
  },

  'amor-perro': {
    title: 'Room for One More',
    text: '{pareja} comes back from the rescue centre all misty-eyed, with a photo on her phone: an enormous dog with one floppy ear and a look of total innocence. "His name\'s Thunder. Just come and meet him."',
    options: [
      {
        label: 'Adopt him and take him running every morning yourself',
        success:
          'Thunder drags you three miles every morning and you turn up to training fresher than ever. {pareja} says she now has two dogs.',
        failure:
          "Thunder eats a sofa, two pairs of boots and his own lead. You're late for training two days running after chasing him round the park."
      },
      {
        label: 'Adopt him, but hire a dog walker',
        outcome:
          'Thunder adores his walker, and so do you. {pareja}, less so: "We were meant to look after him ourselves."'
      },
      {
        label: "Say no: with all the travelling, it wouldn't be fair on him",
        outcome:
          "{pareja} knows you're right, which is exactly what annoys her. Thunder's photo stays on as her phone wallpaper."
      }
    ]
  },

  'amor-renovar-votos': {
    title: 'I Do, Again',
    text: 'You\'ve been married for years now and, between matches, away trips and house moves, some days it feels like yesterday and others like another lifetime. One night, half joking, {pareja} comes out with it: "Shall we get married again?"',
    options: [
      {
        label: 'Renew your vows at the stadium, with the squad as guests',
        success:
          'You read your vows to the whole dressing room without a wobble in your voice. Even the kit man is in tears. The video goes viral.',
        failure:
          "You freeze on the second line and end up reading from the card like it's an injury bulletin. {pareja} laughs; social media laughs harder."
      },
      {
        label: 'Slip away on your own: no cameras, no guests',
        outcome:
          "A little village, a registrar and two witnesses you met in the pub an hour earlier. It feels less like a wedding than a bit of mischief, which is exactly why it's perfect."
      },
      {
        label: "Tell her there's no need: you two don't need a piece of paper",
        outcome:
          '"Yeah, I know," she says, and changes the subject. You\'re right, but it isn\'t what she wanted to hear.'
      }
    ]
  },

  'amor-vacaciones-familia': {
    title: 'The Family Holiday',
    text: 'The beach house has been booked for months: two weeks with the family, no football. A week before you go, the club announces a pre-season tour abroad and wants you front and centre in every sponsor photo.',
    options: [
      {
        label: "Go on tour: it's your job",
        outcome:
          "Hotels, training in forty-degree heat and photo shoots with sponsors. Over video call, {pareja} shows you the sandcastles you didn't get to help build."
      },
      {
        label: 'Ask the club to let you skip the tour',
        success:
          'The director of football agrees, as long as you come back fit. Two weeks of sand, afternoon naps and ice cream.',
        failure:
          '"No exceptions." You go on tour with a face like a wet weekend, and the gaffer notices it in every session.'
      },
      {
        label: 'Take the family on tour, at your own expense',
        outcome:
          "{pareja} explores cities she's never seen while you train, but in the evenings you all have dinner together. It's not a holiday, but it's not far off."
      }
    ]
  },

  'vida-abuelo': {
    title: 'Grandad',
    text: "Your grandad, the one who took you to every match as a boy with a sandwich in each pocket, has been taken into hospital. Your mum says he's stable, but he keeps asking for you. There's a game on Sunday.",
    options: [
      {
        label: 'Get the first flight and spend two days with him',
        outcome:
          "You bring him the shirt from your last game and he pulls it on over his pyjamas. You miss Sunday's match, but you wouldn't swap those two afternoons for anything."
      },
      {
        label: 'Play on Sunday and score one for him',
        success:
          "You score and copy the little gesture he used to make in the stands. The nurses show him the clip and, according to your mum, he's played it to the entire ward.",
        failure:
          'No goal. That night you ring him and he\'s the one doing the consoling: "You\'ll get the next one. You always do."'
      },
      {
        label: 'Pay for the top specialist and a private room',
        outcome:
          "The best cardiologist in the city takes on his case, and your grandad grumbles that the room is far too big. Your mum thanks you, then asks when you're coming to visit."
      }
    ]
  },

  'vida-amigo-infancia': {
    title: 'It Could Have Been Me',
    text: 'Your childhood mate, the one who was better than you until he did his knee at sixteen, comes to watch you play. Afterwards, over a few pints, it slips out: "Every Sunday I watch you on the telly and think, that could\'ve been me."',
    options: [
      {
        label: "Be honest: you don't know why it was you and not him either",
        success:
          'You sit in silence for a while, then crack up laughing like you did when you were ten. As you leave, he gives you a hug: "Score one for me."',
        failure:
          'What comes out sounds like a line off a sympathy card. He pays for his pint, leaves, and stops answering your messages.'
      },
      {
        label: 'Offer him a job: running your diary and your socials',
        outcome:
          "He throws himself into it, although in his first week he posts a dressing-room photo he really shouldn't have. The gaffer isn't amused; your mate, on the other hand, is smiling again."
      },
      {
        label: "Pull some strings so he can coach kids at your club's academy",
        success:
          'The academy coordinator gives him an under-nines side on trial. Two months on, the kids worship him and he sends you a photo after every win.',
        failure:
          'The coordinator keeps fobbing him off, and your mate feels like a favour nobody wanted to do. "You shouldn\'t have bothered," he says, and you can tell it stung.'
      }
    ]
  },

  'vida-campo-barrio': {
    title: 'Your Name Above the Gate',
    text: "The council back home wants to name the pitch where you first kicked a ball after you. There's just one snag: it's falling apart, and the mayor drops a heavy hint that doing it up would be the finest tribute of all.",
    options: [
      {
        label: 'Pay for the refurbishment yourself ({dinero:60000})',
        outcome:
          'New turf, floodlights and changing rooms with hot water. On opening day there are more kids than ever, and your name in huge letters above the gate.'
      },
      {
        label: 'Organise a charity match with your teammates',
        success:
          'You talk half the squad into it and the place is packed to the railings. The takings cover the whole job, and the photo of you all with the local kids is everywhere.',
        failure:
          'Only three teammates sign up and it pours down. You raise just about enough to paint the goalposts.'
      },
      {
        label: 'Turn down the honour: name it after your first coach',
        outcome:
          "Your first coach, eighty years old, is in tears as he unveils the plaque at a pitch that's still falling apart. The neighbourhood speaks well of you; the council, not so much."
      }
    ]
  }
}
