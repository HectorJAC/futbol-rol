import type { EventText } from '../../packs'

/** English text · Consecuencias de decisiones anteriores (8). */
export const CONSEQUENCE_EVENTS_EN: Record<string, EventText> = {
  'cons-promesa-cantera': {
    title: "The ones who didn't make it",
    text: 'Remember your old academy mate, the one you promised to sort a trial for and then never rang? He now hosts a football podcast with thousands of listeners. He\'s doing an episode on "the lads who didn\'t make it", and he wants you on it.',
    options: [
      {
        label: 'Go on and admit, on air, that you let him down',
        success:
          'You say sorry live, no excuses. The episode flies, and once the mics are off he takes you for a pint, just like the old days.',
        failure:
          'You get defensive and end up banging on about how tough life is as a pro. The comments section tears you to shreds.'
      },
      {
        label: 'Ask him to leave you out of it',
        outcome:
          "He does, sort of: he tells the story anyway, just without your name. Everyone knows it's you. At least the club are glad you didn't rise to it."
      },
      {
        label: 'Sponsor his podcast to make it up to him ({dinero:20000})',
        outcome:
          '"That\'s not what I asked you for," he says, but he takes it. Your money brings in two co-hosts and the show takes off. It\'s something, at least.'
      }
    ]
  },
  'cons-relevo-frio': {
    title: "The kid hasn't forgotten",
    text: 'The reserve-team kid you gave the cold shoulder to is a regular starter now. Asked about you in an interview, he says: "He taught me a lot... mostly about who I don\'t want to be." Tomorrow you\'re paired up front together.',
    options: [
      {
        label: 'Get him on his own and own up to it',
        success:
          "You tell him someone froze you out once too, and you didn't know any better. Next day, he looks for you with his very first pass.",
        failure:
          'He hears you out with his arms folded. "Easy to say now, isn\'t it?" You both walk out as frosty as you walked in.'
      },
      {
        label: "Do your talking on the pitch: show him who's boss",
        success:
          "You score, and don't so much as glance at him. The gaffer keeps you in the side, but the dressing room clocks how cold you were.",
        failure:
          'You get tunnel vision, miss a sitter and the kid scores the winner. The gaffer knows who his number nine is now.'
      },
      {
        label: 'Hit back in the papers',
        outcome:
          '"I earned it on my own, and so can he." The headline sets the dressing room alight and splits the stands down the middle.'
      }
    ]
  },
  'cons-casa-revista': {
    title: 'The house from the magazine',
    text: 'That huge house you bought when you arrived, the one splashed across a magazine, turned out to be far too easy to find. While you were playing away, someone broke in: watches, trophies and the shirt from your debut, all gone.',
    options: [
      {
        label: 'Turn it into a fortress with private security ({dinero:40000})',
        outcome:
          "Cameras, alarms and a guard on the gate. You're sleeping again, even if the place now looks like a bunker."
      },
      {
        label: 'Sell up and move somewhere quieter',
        outcome:
          "You let it go for a lot less than you paid. Back to living the way you used to and, funnily enough, you've never trained better."
      },
      {
        label: 'Appeal online for your debut shirt back',
        success:
          'Your post, honest and without a trace of anger, gets shared up and down the country. A week later the shirt turns up in a carrier bag outside the ground.',
        failure:
          'You let the anger get the better of you and end up having a go at half the internet. The burglars never turn up; the memes do.'
      }
    ]
  },
  'cons-central-favor': {
    title: 'The centre-back returns the favour',
    text: 'Last minute, all square, corner to us. The centre-back you let have that rehearsed header leans in and murmurs: "I\'ll do the blocking today. This one\'s yours."',
    options: [
      {
        label: 'Attack the near post with everything',
        success:
          "He takes two defenders out of the game and you arrive unmarked. Header, net, and he's the first to pile on top of you.",
        failure:
          'It sails a whisker over your head. He gives you a pat on the back of the neck: "Next one goes in."'
      },
      {
        label: 'Hand it back: "You take it, you jump higher"',
        outcome:
          'You drag your marker to the back stick and he wins the header. Goal, and the lads have started calling you two "the partnership".'
      },
      {
        label: 'Drift out and ask for it short',
        success:
          'A one-two with the taker, a whipped cross and one of their defenders turns it into his own net. Nobody saw that coming, least of all them.',
        failure:
          'The one-two goes nowhere, they break, and you very nearly lose the game. The centre-back just stares at you, baffled.'
      }
    ]
  },
  'cons-visitas-hospital': {
    title: 'The visits nobody saw',
    text: "Since that Christmas you've been back to the children's hospital every month, no cameras. Now one of the nurses has posted about it, with a photo of you reading bedtime stories, and every paper in the country wants the story.",
    options: [
      {
        label: 'Confirm it and ask for donations for the ward',
        success:
          "You keep it short and sweet: \"This isn't about me, it's about them.\" Inside a week there's enough to refurbish the whole ward.",
        failure:
          "You fluff your lines in front of the cameras and it looks like you're cashing in on a good deed. Some people call it a PR stunt."
      },
      {
        label: "Don't give a single interview and keep going as before",
        outcome:
          "The nurses are grateful and the kids are none the wiser. The press, robbed of their feature, decide you're being cagey."
      },
      {
        label: 'Bring the whole squad on your next visit',
        success:
          "Twenty footballers dressed as superheroes charging down the corridors. The kids won't forget that afternoon, and neither will your teammates.",
        failure:
          'Only three of the lads turn up, and one of them spends the whole visit on his phone. It feels a bit hollow.'
      }
    ]
  },
  'cons-cuerpo-tardio': {
    title: 'Your body sends the bill',
    text: "When the physios warned you that your body had never had an academy grounding, you carried on regardless. This morning you get out of bed and your back simply won't have it: lower back locked solid, two days before a game.",
    options: [
      {
        label: 'Stop, and finally do the programme you skipped',
        outcome:
          'Three weeks on the treatment table doing the dull stuff nobody sees. You come back with a back of steel and a lesson learned.'
      },
      {
        label: 'Play through it on painkillers',
        success:
          "You get through ninety minutes on tablets and pride. You win, though that night you can't even bend down to tie your laces.",
        failure:
          "First sprint, and your back gives out. You're stretchered off, and now it's a proper injury."
      },
      {
        label: 'Pay for a private osteopath ({dinero:15000})',
        outcome:
          'Three sessions with a pair of miracle hands. You miss one game but come back pain-free... for now.'
      }
    ]
  },
  'cons-vacio-vestuario': {
    title: 'Dinner without you',
    text: "Ever since you sided with the gaffer when the dressing room split in two, the captain's lot have frozen you out. Tonight the whole squad is out for dinner, and you only found out from a photo online.",
    options: [
      {
        label: 'Turn up at the restaurant as if nothing happened',
        success:
          'You sit down, order what everyone else is having and take the stick on the chin. Over dessert the captain tops up your glass: "Fine. But next time, you\'re with us."',
        failure:
          "The silence is so thick you could cut it with a knife. You're gone before the main course."
      },
      {
        label: 'Ask the gaffer to step in',
        outcome:
          'The gaffer gets everyone together and talks about "unity". The dressing room takes it for exactly what it is: you\'re teacher\'s pet.'
      },
      {
        label: 'Pick up the bill for the next one yourself ({dinero:12000})',
        outcome:
          "You book out the best steakhouse in town for the whole squad. Everyone comes, more for the steak than for you. Still, it's a start."
      }
    ]
  },
  'cons-botas-campana': {
    title: 'The boots from the advert',
    text: "The boot brand that made you the face of its campaign is insisting you debut its new model in the next game, live in front of half the country. You've tried them in training: they're murdering your feet.",
    options: [
      {
        label: 'Wear them and grit your teeth',
        success:
          'Every touch hurts, but you have a blinder. The boots sell out in a week and the brand bumps up your bonus.',
        failure:
          "Half an hour in, you can't feel your toes. You slip in a one-on-one and your advert becomes a meme."
      },
      {
        label: 'Paint the new logo on your trusty old pair',
        success:
          'Nobody spots the trick. You play in comfort and the brand, delighted with the photos, is none the wiser.',
        failure:
          'Some fan zooms in on a replay and rumbles the whole thing. The brand fines you {dinero:20000} for breach of contract.'
      },
      {
        label: 'Walk away from the deal ({dinero:40000} penalty)',
        outcome:
          'You pay up, go back to your old boots and feel a weight lift. The gaffer respects it; your agent, considerably less so.'
      }
    ]
  }
}
