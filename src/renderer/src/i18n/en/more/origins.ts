import type { EventText } from '../../packs'

/** English text · De tu origen (23). */
export const ORIGIN_EVENTS_EN: Record<string, EventText> = {
  // ─── Barrio (street football) ────────────────────────────────────────────
  'orig-barrio-picardia': {
    title: 'Street smarts',
    text: "A veteran centre-half has had a fistful of your shirt all game, muttering things about where you grew up. Back on the estate, you'd have settled this with a flick over his head and a grin. On the touchline, the gaffer's gesturing at you to calm down.",
    options: [
      {
        label: 'Flick it over his head and leave him on his backside',
        success:
          "Up and over, cut back inside, and he's on the deck. The crowd are off their seats and the clip's everywhere by full time. Even the gaffer can't hide a smirk.",
        failure:
          'He nicks it off you first time and they break and score. Nobody says a word to you in the dressing room, which is worse.'
      },
      {
        label: 'Give him a few words back, estate style',
        success:
          "You hit him with a couple of lines you picked up as a kid and he completely loses it. He's walking before half-time.",
        failure:
          'You end up more wound up than he is. A booking, an earful from the ref and the hook on the hour.'
      },
      {
        label: 'Swallow it and keep it to one or two touches',
        outcome:
          "You don't bite. It's harder than any piece of skill, but the gaffer jots something in his notebook."
      }
    ]
  },
  'orig-barrio-colega': {
    title: 'An old mate',
    text: 'Your best mate growing up, the one who used to feed you passes in the square, has been out of work for months. He asks you to take him on as your driver, or anything really: "You\'ve made it, mate. Bring me up with you."',
    options: [
      {
        label: 'Hire him as your driver and right-hand man',
        outcome:
          'He drives you to training every day with the music blaring. Having someone from home around keeps you grounded, though a few people at the club are giving him funny looks.'
      },
      {
        label: 'Ring round your contacts to find him something',
        success:
          'One of the club\'s sponsors gives him an interview and takes him on at their warehouse. He sends you a selfie in his work gear: "I owe you one."',
        failure:
          'Nobody gets back to him. He reckons you never really tried, and he stops answering your messages.'
      },
      {
        label: 'Tell him no: you keep mates and work separate',
        outcome:
          "He takes it badly. Word goes round the estate that it's all gone to your head, but at least your mind's on football."
      }
    ]
  },
  'orig-barrio-copa': {
    title: 'The cup draw',
    text: "The cup draw pairs you with your local non-league side, the team with the dirt pitch where you played as a teenager. Half the estate has already bought tickets to watch you, even if you're on the other side this time.",
    options: [
      {
        label: 'Go full throttle: taking it easy would be an insult',
        success:
          'You score twice and celebrate neither. At the final whistle, their players hoist you up and throw you in the air in the centre circle.',
        failure:
          "You miss three one-on-ones. Their keeper, who runs the local bakery, is the hero of the night, and he'll remind you every summer."
      },
      {
        label: 'Ask the gaffer to leave you out of the squad',
        outcome:
          "The gaffer respects it but doesn't get it. The estate does: you watch from their dugout in a half-and-half scarf."
      },
      {
        label: 'Donate your cup bonus to the local club',
        outcome:
          'You play it straight and announce the donation at full time. Between that and the gate money, the club survives another season.'
      }
    ]
  },
  'orig-barrio-mural': {
    title: 'The mural',
    text: 'The neighbours have painted your face across the biggest wall on the estate. The mayor wants you at the unveiling, slap bang in the middle of his election campaign, photographers and speech included.',
    options: [
      {
        label: 'Turn up to the unveiling with the mayor',
        outcome:
          'The photo of you and the candidate is in every paper. Half the fanbase applauds; the other half floods your mentions with abuse.'
      },
      {
        label: 'Go at night, just with the neighbours who painted it',
        outcome:
          "Sandwiches, cans and the mural lit up by phone torches. The mayor whinges on local radio about being snubbed, but you wouldn't swap that night for anything."
      },
      {
        label: 'Ask them to paint the local kids instead of you',
        success:
          'You talk everyone round: the wall gets repainted with the estate\'s kids having a kickabout. The papers call it "the gesture of the year".',
        failure:
          "The neighbours take it as you turning your nose up at their gift. The mural stays, but they don't look at you the same way."
      }
    ]
  },
  'orig-barrio-chaval': {
    title: 'The kid from your square',
    text: "Back in your old square there's a fourteen-year-old who dribbles the way you did at his age. His mum rings you: an agent with a gold watch is offering them cash to sign a ten-year representation deal right now.",
    options: [
      {
        label: "Put him forward to your club's academy",
        success:
          "The academy manager goes to watch him and comes back with his registration signed. The kid will train in your club's colours, no middlemen.",
        failure:
          '"If we went to see every kid we got recommended…" Nobody takes a blind bit of notice, and the agent is back on the doorstep.'
      },
      {
        label: 'Pay the agent a visit and put him straight',
        success:
          'You explain, very slowly, what happens if he shows his face round there again. He vanishes. The mum hugs you on her doorstep.',
        failure:
          'You lose your rag and the agent films the whole thing. "Footballer threatens agent" is all over the phone-ins for a week.'
      },
      {
        label: 'Give the family {dinero:20000} so he signs nothing',
        outcome:
          'The family can breathe and the kid can take his time choosing. You feel like the big brother you never had.'
      }
    ]
  },

  // ─── Academia (elite academy) ────────────────────────────────────────────
  'orig-academia-algodones': {
    title: 'No more cotton wool',
    text: 'At your academy there was a nutritionist, a sports psychologist and a physio for every three lads. Here the hotel food is overcooked pasta, the showers run cold and one physio covers the whole squad of twenty-five.',
    options: [
      {
        label: 'Pay for your own nutritionist and physio',
        outcome:
          'Your body feels the difference within a month. In the dressing room, one or two have started calling you "Lord Muck" behind your back.'
      },
      {
        label: 'Eat what the team eats and stop moaning',
        success:
          'You get used to the soggy pasta and the freezing showers. The lads take you in: "Academy boy\'s got a stomach on him."',
        failure:
          "Your body doesn't take to it: you're running on empty by matchday and the gaffer notices."
      },
      {
        label: 'Pitch the club some upgrades for the whole squad',
        success:
          'The chairman agrees to bring in a part-time nutritionist. The lads know exactly who to thank.',
        failure:
          "The director of football reminds you this isn't some big club's academy: \"Don't like it? You know where the door is.\""
      }
    ]
  },
  'orig-academia-tecnico': {
    title: 'Your old under-tens coach',
    text: 'The man who taught you how to open your body up at ten years old joins your club as assistant manager. He still corrects you in front of everyone, as if you were still in your little academy bib.',
    options: [
      {
        label: "Have a quiet word: you're not that kid any more",
        success:
          'He gets it straight away and even laughs at himself. From then on he talks to you like a pro, and his advice is gold dust.',
        failure:
          'He takes it as a betrayal: "I used to tie your laces for you." Now he picks you up on twice as much.'
      },
      {
        label: 'Listen like you always did and keep schtum',
        outcome:
          'You put up with being corrected in public. Some of it is unnecessary; some of it makes you a better striker.'
      },
      {
        label: 'Ask the gaffer to have someone else work with you',
        outcome:
          'The gaffer agrees, but your old coach finds out. He walks past you without a glance, and the rest of the staff clock it.'
      }
    ]
  },
  'orig-academia-quinta': {
    title: 'The other golden boy',
    text: "At the academy there were two of you: you and the winger you shared a room with. Now he's starring at a big club, and a paper runs a double-page spread on which of you has gone further. You don't come out of it well.",
    options: [
      {
        label: 'Congratulate him publicly: you grew up together',
        outcome:
          'You post a lovely message and he replies with a photo of the pair of you in the halls at thirteen. Everyone goes soppy over it; inside, it stings.'
      },
      {
        label: '"It\'s a long career. Ask me again at the end"',
        success:
          'You say it without a shred of arrogance and it becomes the headline. Every goal you score this year comes with the cutting alongside it.',
        failure: 'It comes across as jealousy. His fans turn you into a meme for weeks.'
      },
      {
        label: 'Spend your summer break training with him',
        outcome:
          'A week of one-twos, just like the old days in the halls. Seeing the gap up close hurts: you come back a better player with a bruised ego.'
      }
    ]
  },
  'orig-academia-charla': {
    title: 'A talk at the academy',
    text: 'Your old academy asks you to talk to the boarders, in the same corridors you slept in at twelve. The academy director wants you to talk about dreams. You know that for every twenty of them, one will make it.',
    options: [
      {
        label: 'Tell them the truth, numbers and all',
        success:
          "You talk about the ones who didn't make it and what to do if it happens to them. Afterwards, three lads hang back with questions nobody had ever answered for them.",
        failure:
          "The kids file out with their heads down and the director never forgives you. You won't be invited back."
      },
      {
        label: 'Give them the dreams speech they asked for',
        outcome:
          "Applause, selfies and a lovely video on the club's socials. On the drive home, something doesn't sit right."
      },
      {
        label: 'Skip the speech and train with them instead',
        outcome:
          'No speeches, no whiteboard: rondos, laughs and a small-sided game. The kids will never forget it, and neither will the director, who asked for something else.'
      }
    ]
  },
  'orig-academia-metodo': {
    title: 'Your academy changes tack',
    text: "The new head of your old academy wants to recruit kids on height and power and ditch the passing game that made you. Your old coaches ring you: you're the most famous player they ever produced, and people listen to you.",
    options: [
      {
        label: 'Say it publicly, at a press conference',
        success:
          "You make your case calmly and clearly. The row forces them to keep the philosophy, and your old coaches send you a message you'll keep forever.",
        failure:
          "You get tangled up and it sounds like you're having a pop at your current club too. The chairman calls you into his office."
      },
      {
        label: 'Take it up privately with the academy chairman',
        success:
          'One long lunch and he changes his mind without anyone ever knowing. The passing game stays.',
        failure:
          'He listens, thanks you for coming and does exactly what he was going to do anyway. You find out from the papers.'
      },
      {
        label: "Stay out of it: it's not your home any more",
        outcome: 'Your old coaches say they understand. You focus on your season and your club.'
      }
    ]
  },

  // ─── Herencia (son of a club legend) ─────────────────────────────────────
  'orig-herencia-dorsal': {
    title: "Your dad's shirt number",
    text: 'The club offers you the number your dad turned into legend. Nobody has worn it since he hung up his boots. Take it, and every chance you miss will be measured against his goals.',
    options: [
      {
        label: 'Take it and wear it with pride',
        success:
          'The whole ground stands when you run out with his number on your back. You score on your first outing and the shirt starts to feel like yours too.',
        failure:
          'The number weighs on you like a sack of bricks. Three games without a goal and there are already banners asking you to hand it back.'
      },
      {
        label: 'Pick another number and write your own story',
        outcome:
          'The old-timers take it as a slight. You sleep soundly: the only weight on your back is your own.'
      },
      {
        label: 'Ask your dad what he thinks',
        outcome:
          "He's so chuffed he announces it on telly before the club gets the chance. The chairman is livid, but your dad hasn't hugged you like that in years."
      }
    ]
  },
  'orig-herencia-apellido': {
    title: 'The name on your back',
    text: 'The kit man asks what you want printed on your shirt. Your surname opens doors and shifts shirts, but wherever you go, people only see "his lad".',
    options: [
      {
        label: 'The family name, baggage and all',
        outcome:
          'Your shirt flies off the shelves in the club shop. The older fans look at you fondly... and under a microscope.'
      },
      {
        label: 'Just your first name',
        outcome:
          "Your dad finds out from the telly and doesn't speak to you for a fortnight. But out on the pitch, for the first time, you feel like just you."
      },
      {
        label: "Your mum's surname",
        success:
          "You explain why in an interview and half the country wells up. Your mum's in tears; your dad, in his own way, comes round to it.",
        failure:
          'The papers spin it as a family feud, and every press conference now comes with a question about your dad.'
      }
    ]
  },
  'orig-herencia-despacho': {
    title: 'Your dad, upstairs',
    text: "Your dad is in the frame to become your club's new director of football. The chairman rings you before deciding: he wants to know if you'd be uncomfortable with your old man signing off your next contract.",
    options: [
      {
        label: 'Back him: nobody knows the game better',
        outcome:
          'Your dad gets the job. Conversations in the dressing room start dying when you walk in, and every minute you play looks like a favour.'
      },
      {
        label: "Tell the chairman you'd rather he didn't",
        outcome:
          "They appoint someone else. It doesn't take your dad long to find out why, and he stops ringing."
      },
      {
        label: 'Talk it through with your dad first',
        success:
          "A long coffee and you decide together: he'll wait until you've moved on. You walk away closer to him than you've ever been.",
        failure:
          "It ends in a shouting match. He goes for the job anyway, doesn't get it, and is convinced it's your fault."
      }
    ]
  },
  'orig-herencia-homenaje': {
    title: 'The testimonial',
    text: "It's twenty-five years since your dad's most famous goal, and the club is putting on a testimonial for him. He's drawn up the guest list himself. Your name is top of it, even though you haven't spoken in months.",
    options: [
      {
        label: 'Play, and find him at full time',
        success:
          'You give him the last assist of his life in front of a packed stadium. A goal, a hug and thirty seconds of saying nothing. Nothing needs saying.',
        failure:
          'You pass each other in the tunnel and neither of you makes the first move. You play, smile for the cameras and go home with a knot in your stomach.'
      },
      {
        label: 'Play, but keep your distance',
        outcome:
          'You do your bit for the crowd and slip away before the dinner. Your dad notices. So do the papers.'
      },
      {
        label: "Don't go: you won't fake it in front of a full stadium",
        outcome:
          "Your empty seat in the directors' box makes every front page. Some people get it; most don't."
      }
    ]
  },
  'orig-herencia-pregunta': {
    title: 'The question',
    text: 'A long sit-down TV interview, your career all but written. The presenter saves it for last: "Hand on heart, who was better, you or your dad?"',
    options: [
      {
        label: '"Him. I just tried to be a bit like him"',
        outcome:
          "The humility goes down well, even if you don't quite believe it. Your dad rings as soon as the show ends, and for the first time in years his voice cracks."
      },
      {
        label: '"Me. The numbers don\'t lie"',
        success:
          'You say it with a grin and not a hint of swagger. Next morning your dad brings it up on the radio: "He\'s right, and I love it."',
        failure:
          "It sounds like settling old scores. The pundits chew it over all week and your dad won't pick up the phone."
      },
      {
        label: 'Dodge it with a joke: "My mum, for putting up with us both"',
        success:
          'The studio falls apart laughing. The line ends up printed on T-shirts and your mum becomes the most famous member of the family.',
        failure:
          "The joke falls flat and it looks like you're ducking the question. The presenter presses and you end up stammering."
      }
    ]
  },

  // ─── Tardío (late bloomer) ───────────────────────────────────────────────
  'orig-tardio-red': {
    title: 'Your old job, just in case',
    text: 'Your old boss rings: he\'ll keep your job open for another season, "in case this football lark doesn\'t work out". He means well, but it stings.',
    options: [
      {
        label: 'Thank him and tell him to give it to someone else',
        success:
          "You hang up feeling dizzy, but sure. There's no plan B now, and you train like your life depends on it.",
        failure:
          "You don't sleep a wink that night. The doubts follow you into every session and the gaffer can tell your head's elsewhere."
      },
      {
        label: 'Take him up on it: you never know',
        outcome:
          "Knowing there's a safety net takes the pressure off, but it takes some of the hunger too. In training you look a bit less fierce."
      },
      {
        label: 'Offer to muck in over the summer',
        outcome:
          'You spend your holidays in overalls alongside the old crew. You turn up for pre-season with your feet on the ground and your legs like lead.'
      }
    ]
  },
  'orig-tardio-joven': {
    title: 'The kid has a moan',
    text: 'Mid-stretch, {joven}, who\'s been in football since he was eight, has a loud moan about double sessions: "This is basically slave labour." You were pulling ten-hour shifts before anyone paid you to play.',
    options: [
      {
        label: 'Tell him what a proper night shift looks like',
        success: "No lecture, just the details. He goes quiet, and next morning he's first in.",
        failure:
          'You come across like a grandad banging on about the good old days. Half the dressing room cracks up and the kid christens you "the grafter".'
      },
      {
        label: 'Say nothing and lap him in the next set of runs',
        success:
          'You put twenty yards on him every rep without saying a word. The fitness coach scribbles something on his clipboard.',
        failure:
          'You empty the tank on the first rep and spend the rest of the session crawling round. The kid smirks.'
      },
      {
        label: "Let it go: everyone's had their own road",
        outcome:
          'You bite your tongue and carry on stretching. He never finds out what you think, and you swallow every word of it.'
      }
    ]
  },
  'orig-tardio-empresa': {
    title: 'Your old firm goes under',
    text: 'The firm you worked for before football is shutting down, putting two hundred families out of work. Your old colleagues ask you to warm up in a T-shirt backing them at the next game.',
    options: [
      {
        label: 'Wear the T-shirt, come what may',
        outcome:
          'The picture leads the news bulletins. The club fines you for an unauthorised message; your old workmates frame the photo and hang it on the factory gates.'
      },
      {
        label: "Ask for the club's blessing first",
        success:
          "The club doesn't just say yes: the whole squad warms up in the T-shirt. The team photo goes round the country.",
        failure:
          'The club says no, "to stay neutral". Your old colleagues can\'t understand why you don\'t just do it anyway.'
      },
      {
        label: 'Help quietly: {dinero:25000} for the strike fund',
        outcome:
          'You ask for it to stay quiet. It never makes the papers, but two hundred families hold out another month.'
      }
    ]
  },
  'orig-tardio-kilometros': {
    title: 'Low-mileage legs',
    text: "The data says your legs are younger than your passport: you started late and you've played half the games of anyone your age. The gaffer still wants to manage your minutes. You feel football still owes you the years you missed.",
    options: [
      {
        label: 'Ask him to play you every minute',
        success:
          'You play every minute of the first month without dropping off. The gaffer bins his rotation sheet.',
        failure:
          'By week four your body sends you the bill: a muscle strain and two games on the sidelines.'
      },
      {
        label: 'Accept the rotation',
        outcome:
          'You play less but arrive fresh for the games that matter. The rest feel endless from the bench.'
      },
      {
        label: 'Pay a sports scientist to prove your point',
        success:
          'You walk into his office with a forty-page report. The gaffer reads it, laughs and gives you an extra quarter of an hour a game.',
        failure:
          'The report says the exact opposite: your tendons are every bit as old as you are. The gaffer pins it to the dressing-room noticeboard.'
      }
    ]
  },

  // ─── Singular (one-off origins) ──────────────────────────────────────────
  'orig-singular-camino': {
    title: 'Not one of us',
    text: "In your first dressing room they don't dress it up: everyone here has slogged through ten years of youth football, and you've turned up by a route nobody understands. You can feel it in the rondos.",
    options: [
      {
        label: 'Tell them your story at the team dinner',
        success:
          'You tell them where you\'ve come from, no frills. When you finish, the captain raises a glass to you: "Everyone gets here their own way."',
        failure:
          'You ramble, they get bored, and someone cracks a joke that follows you round all season.'
      },
      {
        label: 'Keep your mouth shut and win them over on the pitch',
        success:
          "You don't give the ball away all week. By Friday they're calling for it in the rondo.",
        failure:
          "You're so desperate not to make a mistake that you play stiff as a board. The gaffer reckons you're watching the others more than the ball."
      },
      {
        label: "Accept you're different and stop seeking their approval",
        outcome:
          "You do your own thing. You don't get invited out with the group, but you learn to play with a cool head."
      }
    ]
  },
  'orig-singular-documental': {
    title: 'Your life, the series',
    text: "A streaming platform wants to make a documentary series about you, because there's no other story like yours in football. The money's good, but they want cameras in your house and the dressing room all season.",
    options: [
      {
        label: 'Say yes to full access',
        outcome:
          "The series is a smash and your face is everywhere. In the dressing room, though, voices drop whenever a camera's nearby."
      },
      {
        label: 'Say yes, but no cameras in the dressing room',
        success:
          'You do the negotiating yourself and get nearly the same fee. The series tells your life story and leaves the dressing room alone.',
        failure:
          "The platform agrees, then cuts the episodes their own way: on screen you're a character you don't recognise."
      },
      {
        label: 'Turn it down: your story gets told on the pitch',
        outcome:
          'The producers go off to find someone else. The gaffer, who had heard about it, thanks you with a pat on the back.'
      }
    ]
  },
  'orig-singular-moda': {
    title: 'One-hit wonder',
    text: 'A radio pundit declares you "a lovely story with not much football" and says nobody will remember you in two seasons. The clip has a million views.',
    options: [
      {
        label: 'Answer him with goals',
        success:
          'A brace on Sunday, and you point at the radio gantry when you celebrate. The pundit has to say your name on air.',
        failure:
          "You can't hit a barn door all month, and every miss gets clipped up with his line playing over it."
      },
      {
        label: 'Go on his show and have it out live',
        success:
          'You hear him out, come back with the stats and end up making him laugh. At the end he tells you to come back any time.',
        failure:
          'He catches you out with two loaded questions and you leave the studio having more or less agreed with him.'
      },
      {
        label: 'Tune him out and go off social media for a month',
        outcome:
          'Total silence. You train better than ever, though his line keeps doing the rounds unanswered.'
      }
    ]
  },
  'orig-singular-atipicos': {
    title: "The ones who don't fit",
    text: "A foundation wants to set up a programme for talented kids who don't fit into any academy, just like you once didn't. They want you as the face of it, or the money to get it off the ground.",
    options: [
      {
        label: 'Put up {dinero:60000} for the first year',
        outcome:
          "The programme kicks off with twenty kids nobody wanted. You're not on the poster, but you get sent a photo of every one of them."
      },
      {
        label: 'Be the face of the project',
        success:
          'Your visits pack out the pitches and sponsors queue up. Even your club gets involved.',
        failure:
          'You promise more than you can deliver. You miss two sessions and the papers say you were only ever there for the photo op.'
      },
      {
        label: 'Not now: your career needs all of you',
        outcome:
          'You wish them luck and pass on some contacts. You keep your focus on the pitch, though you think of them every time you see an odd kid with a bit of magic.'
      }
    ]
  }
}
