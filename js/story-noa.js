/* Velvet Hours — story data, part two. */
(() => {
  'use strict';

  const NOA = {
    id: 'noa',
    name: 'Noa Quinn',
    short: 'Noa',
    pronouns: 'they/them',
    age: 29,
    role: 'Night florist',
    style: 'nerve',
    color: '#c18bd6',
    glow: 'rgba(132, 77, 158, 0.35)',
    tagline: 'Bold blooms. Tender roots.',
    card: 'They fill the room with things that only open after dark.',
    arcs: [
      {
        title: 'Night Blooms',
        blurb: 'A bucket of flowers. A room that forgets to look up.',
        setup: 'Noa arrives at 1 a.m. with an armful of flowers that only open after dark. The whole bar smells like rain and green stems. They arrange the room like a sentence they have been trying to finish.',
        line: 'They are not for the tables. They are for the room. People forget to look up.',
        choices: [
          {
            tag: 'nerve',
            text: 'Look up with me.',
            response: 'They do. Their smile arrives slowly, like a flower deciding it is safe to open.',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'You are the most interesting thing in the room.',
            response: 'They laugh. “That is a bold thing to say to someone holding a bucket of ranunculus.”',
            heat: 2
          },
          {
            tag: 'insight',
            text: 'You want people to notice something they would otherwise walk past.',
            response: 'They set the bucket down. “Careful. That is the whole job description.”',
            heat: 2
          }
        ]
      },
      {
        title: 'The Wedding',
        blurb: 'Centerpieces for a promise Noa does not trust.',
        setup: 'Noa is arranging centerpieces for a wedding they clearly hate. A thorn catches their thumb. They do not flinch, just press the bead of blood away with a leaf.',
        line: 'It is not the wedding. It is the “till death.” Everyone says it like it is a dare.',
        choices: [
          {
            tag: 'nerve',
            text: 'Then let us not say it. Let us just do it.',
            response: 'They laugh, bright and sudden. “Okay,” they say. “But you are carrying the lilies.”',
            heat: 3
          },
          {
            tag: 'insight',
            text: 'You are allowed to want something that lasts.',
            response: 'They look at their thumb, then at you. “That is a very dangerous thing to say to a florist.”',
            heat: 2
          },
          {
            tag: 'charm',
            text: 'I would say it like a promise.',
            response: 'They hold your gaze. “Would you, now.”',
            heat: 2
          }
        ]
      },
      {
        title: 'Storm Weather',
        blurb: 'Tea candles, one per table. The last one between you.',
        setup: 'The blackout takes the whole block. Noa lights tea candles through the lounge, one per table. The last one they place on the bar between you. The flame leans toward the window.',
        line: 'There. Now the whole room is a little bit alive.',
        choices: [
          {
            tag: 'nerve',
            text: 'Put the next one on the roof. I will meet you.',
            response: 'They are already reaching for the matches. “You are trouble,” they say, delighted.',
            heat: 3
          },
          {
            tag: 'insight',
            text: 'You are good at making places feel safe.',
            response: 'They pause. “I am trying to be,” they say, quieter.',
            heat: 2
          },
          {
            tag: 'charm',
            text: 'Or maybe you just wanted an excuse to get close.',
            response: 'They lean across the bar. “Maybe I did.”',
            heat: 2
          }
        ]
      },
      {
        title: 'Last Call',
        blurb: 'An art show tomorrow. Noa is not sure they will go.',
        setup: 'Noa’s first solo show is tomorrow. The invitation is still in their jacket pocket, bent at the corner. They have not decided whether they are going.',
        line: 'What if I put all of myself into something and it is still not enough?',
        choices: [
          {
            tag: 'nerve',
            text: 'Go. I will be the loudest person in the room.',
            response: 'They laugh, but their eyes are shiny. “You would, would you.”',
            heat: 3
          },
          {
            tag: 'insight',
            text: 'Enough for who? The work is already yours.',
            response: 'They exhale. “When did you get so good at this?”',
            heat: 2
          },
          {
            tag: 'charm',
            text: 'Then I will come stand in front of it and look impressed.',
            response: 'They grin. “You are going to be insufferable about this.”',
            heat: 2
          }
        ]
      },
      {
        title: 'The Velvet Hour',
        blurb: 'A van full of flowers. A city they might leave.',
        setup: 'Noa has turned the flower van into a tiny greenhouse for the anniversary, string lights looped around the rearview mirror. You sit in the open back as the meteor shower begins.',
        line: 'I keep thinking about what I would take if I left this city. It keeps being people, not things.',
        choices: [
          {
            tag: 'nerve',
            text: 'Then stay. With me.',
            response: 'They look at you for a long, unhurried moment. “Okay,” they say. “But I am keeping the van.”',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'I am very portable.',
            response: 'They laugh, then kiss your cheek. “Good. I hate packing.”',
            heat: 2
          },
          {
            tag: 'insight',
            text: 'You do not have to choose between the city and me.',
            response: 'Their shoulders drop. “No,” they say. “I think I am starting to believe that.”',
            heat: 2
          }
        ]
      }
    ],
    finale: {
      setup: 'Noa is on the roof with a box of flowers and the van keys in their hand. The sky is still full of falling light. They turn when they hear you, and their face does something complicated.',
      line: 'I was going to leave tonight. Then I heard you on the stairs.',
      choices: [
        { tag: 'nerve', text: 'Stay. Not for the city. For this.' },
        { tag: 'charm', text: 'I would follow you anywhere. Even a wedding.' },
        { tag: 'insight', text: 'You are already enough, Noa.' }
      ],
      endings: {
        velvet: {
          title: '<em>Wildflowers</em>',
          deck: 'Some things grow best in the dark.',
          prose: [
            'Noa kisses you between one meteor and the next. The box of flowers tips over. Neither of you cares. Somewhere below, the lounge is still glowing, but up here the only light is the sky and the two of you.',
            'They take you back to the shop, where the grow lights make everything look underwater. You sit on the floor among buckets of stock and eucalyptus while they tell you the names of every flower they have ever loved. Eventually the names stop. Everything else fades to black.',
            'By morning there is a bouquet on the bar with a note: “For the person who looked up.” The van stays parked outside. So do you.'
          ]
        },
        amber: {
          title: 'Grow <em>Lights</em>',
          deck: 'A beginning that does not need a label.',
          prose: [
            'They put the keys back in their pocket. “One more night,” they say. It sounds like a promise, or maybe a question.',
            'You sit in the van until the sky turns pink, passing a paper cup of coffee back and forth. They tell you about the city. You tell them about the version of yourself you are trying to become.',
            'When the shop opens, they hand you a single stem. “Come back at closing,” they say. You do.'
          ]
        },
        spark: {
          title: 'Pressed <em>Flowers</em>',
          deck: 'Not every bloom opens in the same season.',
          prose: [
            'Noa smiles, but it is careful. “I have to go,” they say. “Not because of you. Because I have never done the thing I said I would do.”',
            'They press a flower into your palm before they leave. You watch the van turn the corner and feel the city rearrange itself around the space they leave.',
            'A month later, a postcard arrives from another city. It is pressed flat and perfect. On the back: “Still looking up. — N.”'
          ]
        },
        friend: {
          title: 'The <em>Arrangement</em>',
          deck: 'A place at the table is not a small thing.',
          prose: [
            'Noa laughs and shakes their head. “You are a good person to know,” they say. It is not the answer you wanted. It is not nothing, either.',
            'You help them carry the flowers downstairs. They arrange a vase for the bar and leave it there, a little wild and off-center.',
            'Every Thursday after that, a new arrangement appears. No note. You never ask. They never stop.'
          ]
        }
      }
    }
  };

  const SOLO = {
    setup: 'The last glass is washed. The chairs are stacked. The city is turning the color of a peach, and you are still here, exactly where you chose to be.',
    line: 'For the first time in months, the quiet does not feel like waiting.',
    choices: [
      { tag: 'insight', text: 'Watch the sun come up. No one to perform for.' },
      { tag: 'charm', text: 'Pour one last drink. For the person who stayed.' },
      { tag: 'nerve', text: 'Open the door. See who walks in tomorrow.' }
    ],
    ending: {
      title: 'A Room of <em>Your Own</em>',
      deck: 'You are not a side character in someone else’s night.',
      prose: [
        'You do not choose a person. You choose the version of yourself who stays. It is not a consolation prize. It is a door, and you walk through it.',
        'The lounge at dawn is a different country. You water the plants. You count the glasses. You write your name on the schedule in the column that used to say “new hire.” By the time the first delivery arrives, you are smiling.',
        'The regulars notice something different about you. They cannot name it. Neither can you. But the key fits your hand now, and the city outside is full of people you have not met yet.'
      ]
    }
  };

  window.VHStory.NOA = NOA;
  window.VHStory.SOLO = SOLO;
})();
