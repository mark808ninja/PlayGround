/* Velvet Hours — story data, part one. All characters are adults. */
(() => {
  'use strict';

  const NIGHTS = [
    {
      title: 'First Pour',
      label: 'Night One',
      copy: 'Rain on the windows. A key in your palm. The Velvet Hour is yours to close.',
      outro: 'The city goes quiet. You lock the door with the key Mara gave you and realize you are already looking forward to tomorrow.'
    },
    {
      title: 'The Regulars',
      label: 'Night Two',
      copy: 'You know their orders now. That is when the trouble starts.',
      outro: 'You count the till twice. The numbers do not matter. The names do.'
    },
    {
      title: 'Storm Weather',
      label: 'Night Three',
      copy: 'The city loses power. The lounge does not.',
      outro: 'The storm passes. The candles burn down. You stay until the last one goes out.'
    },
    {
      title: 'Last Call',
      label: 'Night Four',
      copy: 'A critic in the corner. A secret on the piano. One night left.',
      outro: 'The critic leaves a napkin with a single word: “Yes.” Mara does not smile. Almost.'
    },
    {
      title: 'The Velvet Hour',
      label: 'Night Five',
      copy: 'The anniversary. The meteor shower. The question you have been avoiding.',
      outro: 'The last night ends the way all good nights do: too soon, and exactly on time.'
    }
  ];

  const MARA = {
    id: 'mara',
    name: 'Mara Voss',
    short: 'Mara',
    pronouns: 'she/her',
    age: 36,
    role: 'Owner, The Velvet Hour',
    style: 'insight',
    color: '#e2a55d',
    glow: 'rgba(190, 116, 53, 0.36)',
    tagline: 'Sharp edges. Softer lights.',
    card: 'She built the room. She never lets anyone see the blueprint.',
    arcs: [
      {
        title: 'The Inventory',
        blurb: 'Mara counts bottles like a general counts troops.',
        setup: 'Mara counts the bottles behind the bar like a general counts troops. When she catches you watching, she does not look away.',
        line: 'You are new. So I will ask the only question that matters: what does a person come here to forget?',
        choices: [
          {
            tag: 'insight',
            text: 'Not what they order. Who they were before they walked in.',
            response: 'Her pen stops. “You might actually last,” she says, and pours you a finger of something older than either of you.',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'Their own name, if the night is good enough.',
            response: 'A corner of her mouth lifts. “Careful,” she says. “That almost sounded like experience.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Whoever told them they had to be someone else.',
            response: 'She studies you a beat too long. “Put that on a menu. People would order it.”',
            heat: 2
          }
        ]
      },
      {
        title: 'The Regulars',
        blurb: 'A bad tipper. A rooftop. An unlit cigarette.',
        setup: 'A man at the end of the bar gets loud. Mara is there before you can move, voice low, smile fixed. Afterward, she disappears onto the roof. You find her with an unlit cigarette she never smokes.',
        line: 'Do not look at me like that. I have handled worse than a bad tipper.',
        choices: [
          {
            tag: 'insight',
            text: 'You do not have to handle it alone.',
            response: 'The match flares. She cups the flame, then your hand. “No,” she says. “But I like that you said it.”',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'I was about to white-knight him. You stole my big moment.',
            response: 'She laughs, surprised, smoke escaping the corner of her mouth. “You can have the next one.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Next time, let me stand next to you.',
            response: 'She looks at the city, then back at you. “You are going to be trouble.”',
            heat: 2
          }
        ]
      },
      {
        title: 'Storm Weather',
        blurb: 'A blackout, a candle, a bottle with a memory.',
        setup: 'The power fails at 11:40. Mara lights candles along the bar and opens a bottle that is not on the menu. The label is faded. The year is older than you are.',
        line: 'I bought this the night I signed the lease. Said I would open it when the place felt real.',
        choices: [
          {
            tag: 'insight',
            text: 'Does it?',
            response: 'She looks around the candlelit room, then at you. “Ask me again in five years.”',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'I think it just did.',
            response: 'She pours two glasses and hands you one. “Do not make me regret the poetry.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Open it now. I will take that as a yes.',
            response: 'The cork gives with a sound like a held breath. “You are bossy,” she says, pleased.',
            heat: 2
          }
        ]
      },
      {
        title: 'Last Call',
        blurb: 'A critic in the corner. Mara, behind the curtain.',
        setup: 'A critic from the city paper is in the corner, nursing one drink and writing nothing. Mara is a knot of nerves behind the velvet curtain. You have never seen her hands shake before.',
        line: 'If he hates it, I will survive. I just do not want to.',
        choices: [
          {
            tag: 'insight',
            text: 'You do not need him to tell you what you built.',
            response: 'Her jaw loosens. “No,” she says. “But I needed you to say it.”',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'Then let us give him something worth hating.',
            response: 'She grins, dangerous. “Now you sound like you work here.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'If he is wrong, I will pour his drink on him.',
            response: 'She laughs, then straightens your collar. “Wait until after dessert.”',
            heat: 2
          }
        ]
      },
      {
        title: 'The Velvet Hour',
        blurb: 'The anniversary. Green silk. A meteor shower.',
        setup: 'The anniversary crowd spills onto the roof. Mara wears green, which is the only soft thing about her tonight. She finds you by the railing as the first meteor cuts across the sky.',
        line: 'I do not do this. The staff thing. The... wanting thing.',
        choices: [
          {
            tag: 'insight',
            text: 'Then do not do it as my boss. Do it as Mara.',
            response: 'She closes her eyes. When she opens them, the distance is gone. “Mara,” she repeats, as if testing a lock.',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'Good. I was hoping the wanting thing was mutual.',
            response: 'She steps closer, close enough that you can smell wine and rain. “You are impossible,” she says, and does not move away.',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Close the door. I will stay.',
            response: 'Her hand finds the key at her throat. “Not yet,” she says. “But soon.”',
            heat: 2
          }
        ]
      }
    ],
    finale: {
      setup: 'The last guest leaves at 2:40. Mara locks the door, then does not move away from it. The lounge is all amber light and the smell of lemon peel.',
      line: 'I have one rule about people who work here.',
      choices: [
        { tag: 'insight', text: 'I see you, Mara. Not the owner. Not the distance. You.' },
        { tag: 'charm', text: 'I have wanted you since the inventory.' },
        { tag: 'nerve', text: 'I am not asking for forever. Just tonight.' }
      ],
      endings: {
        velvet: {
          title: 'The <em>Last Word</em>',
          deck: 'Some doors only open from the inside.',
          prose: [
            'Mara kisses you before you can finish the sentence. It is not a careful kiss. It is the kind that closes a ledger, and she laughs against your mouth at her own lack of composure.',
            'Upstairs, the apartment above the lounge smells like cedar and cold coffee. She leaves the city lights on. You learn the shape of her laugh without an audience, the quiet between her sentences. Everything else fades to black.',
            'At sunrise you wake to her reading the paper in an old shirt, two cups already poured. “For the record,” she says, not looking up, “the wanting thing is mutual.” The lounge opens at noon. Neither of you is in a hurry.'
          ]
        },
        amber: {
          title: 'Open <em>Tab</em>',
          deck: 'No promises. Just one more night.',
          prose: [
            'She takes your hand on the stairs and holds it like a question she is still deciding how to ask. “I am not good at this,” she says. “Neither am I,” you tell her, and mean it.',
            'You stay. The city turns gray, then gold. There are no grand declarations, only her shoulder against yours and the small, steady sound of two people choosing not to leave.',
            'In the morning she makes coffee and leaves a key on the counter. “For the closer,” she says. It is not the key to the lounge. You both know it.'
          ]
        },
        spark: {
          title: 'Next <em>Round</em>',
          deck: 'Almost is its own kind of answer.',
          prose: [
            'She hesitates with her hand on the lock. “Ask me again when I am less afraid,” she says, and the words land somewhere between a promise and a wound.',
            'You leave the key on the bar. She watches you go, one palm flat against the door, and does not call you back.',
            'The next night there is a new bottle on the shelf and a note in her sharp handwriting: “For when you are ready to ask.” You are. You will.'
          ]
        },
        friend: {
          title: 'The <em>Regular</em>',
          deck: 'Some people are better at staying than wanting.',
          prose: [
            'Mara pours two glasses and pushes one toward you. “To good help,” she says. You clink glasses. The joke does not quite reach her eyes.',
            'You talk until the streetlights go off, about the city, the bar, the people who come in out of the rain. Nothing more. Nothing less.',
            'You keep the job. She keeps the distance. Some nights, that is its own kind of intimacy: the door left unlocked, the light left on.'
          ]
        }
      }
    }
  };

  const JULIAN = {
    id: 'julian',
    name: 'Julian Vale',
    short: 'Julian',
    pronouns: 'he/him',
    age: 33,
    role: 'Pianist in residence',
    style: 'charm',
    color: '#79b9b2',
    glow: 'rgba(59, 133, 129, 0.34)',
    tagline: 'A little too charming. A little too honest.',
    card: 'He plays standards like they are secrets he is finally allowed to tell.',
    arcs: [
      {
        title: 'The Set',
        blurb: 'One song too many. One look too long.',
        setup: 'Julian plays the last song of the set with his eyes closed. Then he looks up, finds you behind the bar, and plays one more. The room does not notice. You do.',
        line: 'That one is not on the setlist. Do not tell management.',
        choices: [
          {
            tag: 'charm',
            text: 'Your secret is safe. For a drink.',
            response: 'He leans over the piano, chin on his hand. “A drink and a name. I am expensive.”',
            heat: 3
          },
          {
            tag: 'insight',
            text: 'You play like someone trying to say something.',
            response: 'His fingers still. “And here I thought I was being subtle.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Play it again. I was not done listening.',
            response: 'He plays it again, slower, watching you the whole time.',
            heat: 2
          }
        ]
      },
      {
        title: 'The Encore',
        blurb: 'A business card. A tour he does not want.',
        setup: 'A woman in a red coat leaves a business card on the piano. Julian does not pick it up until the room is empty, and even then he only turns it over once.',
        line: 'Touring offer. Big rooms. Same songs, louder.',
        choices: [
          {
            tag: 'insight',
            text: 'You do not want the rooms. You want to know if you are good enough for them.',
            response: 'He laughs, but it comes out wrong. “That is a terrible thing to be right about,” he says.',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'Big rooms. Small soul.',
            response: 'He presses the card flat with one finger. “Careful. I might start believing you.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'So write something they cannot ignore.',
            response: 'His eyes brighten, then narrow. “You are dangerous,” he says, already reaching for a pen.',
            heat: 2
          }
        ]
      },
      {
        title: 'Storm Weather',
        blurb: 'Candlelight, a piano, a confession between notes.',
        setup: 'The power goes out mid-set. Julian keeps playing by candlelight. The silence between the notes is louder than the storm.',
        line: 'I used to think if I played well enough, people would stay.',
        choices: [
          {
            tag: 'insight',
            text: 'They do not stay for the playing.',
            response: 'His hands settle on the keys and stay there. “No,” he says quietly. “I suppose they do not.”',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'I am not going anywhere. Unless you keep playing that chord.',
            response: 'He hits the chord again, grinning. “Brat,” he says, and means thank you.',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Then stop performing and ask me to stay.',
            response: 'The piano goes silent. “Stay,” he says, without the grin. “Please.”',
            heat: 2
          }
        ]
      },
      {
        title: 'Last Call',
        blurb: 'A demo he will not hand over until the bar is empty.',
        setup: 'Julian has a demo. He does not hand it over until the bar is empty and the chairs are stacked. The label is blank except for one word: “Almost.”',
        line: 'It is not finished. It is just... the most honest thing I have made.',
        choices: [
          {
            tag: 'insight',
            text: 'Play it. I will tell you the truth.',
            response: 'He studies you for a long moment, then nods. “That is why I asked you,” he says.',
            heat: 3
          },
          {
            tag: 'charm',
            text: 'Honest looks good on you.',
            response: 'He ducks his head, pleased. “Do not get used to it.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'I do not need finished. I want yours.',
            response: 'His breath catches. “You cannot just say things like that,” he says, and hands you the demo.',
            heat: 2
          }
        ]
      },
      {
        title: 'The Velvet Hour',
        blurb: 'A meteor shower. A song about leaving.',
        setup: 'The anniversary crowd has thinned to a few stragglers. Julian leads you to the piano and places your hand on the keys beside his. Outside, the sky is falling in bright, harmless pieces.',
        line: 'I wrote this one about a person who keeps leaving before the last note.',
        choices: [
          {
            tag: 'charm',
            text: 'Then give me a reason to stay.',
            response: 'He plays the first line of a song you have never heard, and it sounds like a door opening.',
            heat: 3
          },
          {
            tag: 'insight',
            text: 'I am still here, Julian.',
            response: 'His hand covers yours. “I noticed,” he says. “I have been noticing all night.”',
            heat: 2
          },
          {
            tag: 'nerve',
            text: 'Play the last note. I will be here after.',
            response: 'He does. The note hangs in the air. Neither of you moves to break it.',
            heat: 2
          }
        ]
      }
    ],
    finale: {
      setup: 'The piano is the only thing still lit. Julian sits with his hands resting on the keys without playing. He looks up when you close the door.',
      line: 'I wrote an ending. I just do not know who it is for.',
      choices: [
        { tag: 'insight', text: 'You do not have to be perfect. You just have to be here.' },
        { tag: 'charm', text: 'For the record, I am staying for the last note.' },
        { tag: 'nerve', text: 'Ask me to stay.' }
      ],
      endings: {
        velvet: {
          title: '<em>Encore</em>',
          deck: 'The best songs are the ones you do not plan.',
          prose: [
            'He plays the ending. You sit beside him on the bench, close enough that your shoulder finds his. When the last note fades, he turns and kisses you like he has been waiting for the room to empty his whole life.',
            'The piano bench is not built for two. You make it work. Somewhere upstairs a clock ticks past four, and the city goes soft at the edges. Everything else fades to black.',
            'In the morning he is at the piano again, writing on the back of a napkin. The song has a new title. It is your name. “Do not read it yet,” he says, grinning. You read it anyway.'
          ]
        },
        amber: {
          title: 'After the <em>Set</em>',
          deck: 'No audience. No encore. Just this.',
          prose: [
            'He does not play. He stands, takes your hand, and leads you to the roof where the city is doing its best impression of a slow song.',
            'You stay until the sky turns gray. He tells you about the tour he turned down. You tell him about the life you left behind. Neither of you asks what happens next.',
            'The next night, he plays the song again. This time, he looks at you for the whole last verse.'
          ]
        },
        spark: {
          title: '<em>Soundcheck</em>',
          deck: 'Not the ending. Not yet.',
          prose: [
            'He smiles, but it is the smile he uses on strangers. “I am not very good at staying,” he says. “I know,” you tell him. “I am not asking you to be.”',
            'He plays one last chord, then closes the lid over the keys. The sound is final without being cruel.',
            'A week later, a demo arrives at the lounge with no note. The last track is called “Ask Me Again.” You do.'
          ]
        },
        friend: {
          title: 'The <em>Request</em>',
          deck: 'A song is a safe place to put a feeling.',
          prose: [
            'Julian laughs softly. “You know what? I think I wrote it for the room.” He plays it for the empty chairs, and you listen from the bar.',
            'When it is over, he raises two fingers. You pour two glasses. You drink in comfortable silence.',
            'He never plays that song again. But every time you hear the first three notes of something else, you look up.'
          ]
        }
      }
    }
  };

  window.VHStory = { NIGHTS, MARA, JULIAN };
})();
