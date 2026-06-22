// ============================================================
//  MUST SEE TV COMEDIES — UNIFIED QUESTION BANK (v1.0)
//  Combined bank of 430 questions across four shows:
//    Seinfeld (150), Friends (150), The Office (65), Parks & Rec (65)
//  Each question carries a "show" tag so rounds can balance across shows.
//  Scoring: Easy = 1 pt | Medium = 3 pts | Hard = 5 pts
//  Each round draws 30 questions: 10 easy / 12 medium / 8 hard,
//  balanced ~8/8/7/7 across the four shows (rotates each round).
// ============================================================

const QUESTIONS = [
  {
    "id": 1,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Kramer's first name?",
    "choices": [
      "Cosmo",
      "Kenny",
      "Clayton",
      "Carl"
    ],
    "answer": 0,
    "episode": "Revealed in S6E11 — \"The Switch\""
  },
  {
    "id": 2,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the famously strict soup vendor?",
    "choices": [
      "The Soup Nazi",
      "The Stew Tyrant",
      "The Bisque King",
      "The Broth Master"
    ],
    "answer": 0,
    "episode": "S7E6 — \"The Soup Nazi\""
  },
  {
    "id": 3,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Jerry's apartment number?",
    "choices": [
      "5A",
      "5B",
      "5C",
      "5D"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — Jerry's apartment 5A is the show's primary location."
  },
  {
    "id": 4,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the in-show name of the diner where the gang eats?",
    "choices": [
      "Tom's",
      "Monk's Café",
      "The Restaurant",
      "Reggie's"
    ],
    "answer": 1,
    "episode": "Recurring throughout the series — Monk's is the central hangout."
  },
  {
    "id": 5,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What holiday does Frank Costanza celebrate instead of Christmas?",
    "choices": [
      "Hannukah",
      "Festivus",
      "Kwanzaa",
      "Christmas Eve Eve"
    ],
    "answer": 1,
    "episode": "S9E10 — \"The Strike\" (Festivus for the rest of us)"
  },
  {
    "id": 6,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Elaine's last name?",
    "choices": [
      "Benes",
      "Costanza",
      "Seinfeld",
      "Mulva"
    ],
    "answer": 0,
    "episode": "Established throughout the series."
  },
  {
    "id": 7,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Newman's profession?",
    "choices": [
      "Postal worker",
      "Cable installer",
      "Insurance salesman",
      "Cab driver"
    ],
    "answer": 0,
    "episode": "Recurring throughout — Newman is a USPS mailman."
  },
  {
    "id": 8,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What two words does Elaine shout while pushing people in disbelief?",
    "choices": [
      "Get out!",
      "Shut up!",
      "No way!",
      "I can't!"
    ],
    "answer": 0,
    "episode": "Elaine's recurring catchphrase / push throughout the series."
  },
  {
    "id": 9,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What does George shout when accused of poor performance after swimming in cold water?",
    "choices": [
      "I was in the pool!",
      "It was the water!",
      "I was cold!",
      "It's not my fault!"
    ],
    "answer": 0,
    "episode": "S5E21 — \"The Hamptons\" (shrinkage)"
  },
  {
    "id": 10,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Jerry's standard greeting when he sees Newman?",
    "choices": [
      "Newman.",
      "Hello, Newman.",
      "Hey, Newman.",
      "Oh, no — Newman."
    ],
    "answer": 1,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 11,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the title of the show-within-the-show that Jerry and George pitch to NBC?",
    "choices": [
      "Jerry",
      "Seinfeld",
      "The Show",
      "Standup"
    ],
    "answer": 0,
    "episode": "S4E3 — \"The Pitch\" (\"It's a show about nothing!\")"
  },
  {
    "id": 12,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Which line completes the famous quote: \"These pretzels are making me ___\"?",
    "choices": [
      "sick",
      "happy",
      "thirsty",
      "crazy"
    ],
    "answer": 2,
    "episode": "S3E11 — \"The Alternate Side\""
  },
  {
    "id": 13,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Newman?",
    "choices": [
      "Wayne Knight",
      "Patrick Warburton",
      "Larry David",
      "Brian Doyle-Murray"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 14,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What kind of car does George's father refuse to give up?",
    "choices": [
      "A Cadillac",
      "A Chevy Impala",
      "A Buick",
      "A Lincoln"
    ],
    "answer": 0,
    "episode": "Frank's car is a running gag; the Cadillac storyline runs through S7E14 \"The Cadillac.\""
  },
  {
    "id": 15,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of George's notoriously disengaged boss in Season 9?",
    "choices": [
      "Mr. Wilhelm",
      "Mr. Kruger",
      "Mr. Steinbrenner",
      "Mr. Thomassoulo"
    ],
    "answer": 1,
    "episode": "Recurring S9 — Mr. Kruger of Kruger Industrial Smoothing, first appears S9E1 \"The Butter Shave.\""
  },
  {
    "id": 16,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What's the name of George's fiancée who dies from licking toxic wedding-invitation envelopes?",
    "choices": [
      "Susan Ross",
      "Marla Penny",
      "Sheila",
      "Allison"
    ],
    "answer": 0,
    "episode": "S7E24 — \"The Invitations\""
  },
  {
    "id": 17,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What candy does Kramer accidentally drop into a patient during surgery?",
    "choices": [
      "A Junior Mint",
      "A Tic Tac",
      "A Hershey's Kiss",
      "A piece of gum"
    ],
    "answer": 0,
    "episode": "S4E20 — \"The Junior Mint\""
  },
  {
    "id": 18,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What catalog company does Elaine work for from Season 6 onward?",
    "choices": [
      "J. Peterman",
      "Pendant Publishing",
      "Doubleday",
      "Putumayo"
    ],
    "answer": 0,
    "episode": "Recurring from S5 onward; J. Peterman as boss from S6."
  },
  {
    "id": 19,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What does Kramer write a coffee-table book about?",
    "choices": [
      "Coffee tables",
      "New York City",
      "Cigars",
      "Beach cologne"
    ],
    "answer": 0,
    "episode": "S5E8 era — Kramer's book is literally a coffee-table book about coffee tables, with fold-out legs."
  },
  {
    "id": 20,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Kramer's apartment number, directly across the hall from Jerry's?",
    "choices": [
      "5A",
      "5B",
      "5C",
      "5D"
    ],
    "answer": 1,
    "episode": "Recurring — Kramer lives in 5B, across the hall from Jerry's 5A."
  },
  {
    "id": 21,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is George's most-used alias when he's pretending to be cool or successful?",
    "choices": [
      "Art Vandelay",
      "Buck Naked",
      "Kel Varnsen",
      "T-Bone"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series; first established S3E17 \"The Boyfriend.\""
  },
  {
    "id": 22,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the bet in \"The Contest\"?",
    "choices": [
      "Who can stay celibate the longest",
      "Who can quit smoking first",
      "Who can avoid the diner the longest",
      "Who can stop watching TV the longest"
    ],
    "answer": 0,
    "episode": "S4E11 — \"The Contest\" (master of your domain)"
  },
  {
    "id": 23,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays the New York Yankees owner who hires George?",
    "choices": [
      "Larry David (only his voice)",
      "George Steinbrenner himself",
      "Lee Bear",
      "Jerry Stiller"
    ],
    "answer": 0,
    "episode": "Recurring S5 onward — Larry David voiced Steinbrenner; the character was shot from behind."
  },
  {
    "id": 24,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Jerry's Season 7 fiancée — engaged to him because they're so similar they're \"basically the same person\"?",
    "choices": [
      "Jeannie Steinman",
      "Sidra",
      "Rachel",
      "Audrey"
    ],
    "answer": 0,
    "episode": "S7 fiancée arc — Jeannie Steinman, played by Janeane Garofalo."
  },
  {
    "id": 25,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What real-life NYC restaurant is used as the exterior for Monk's Café?",
    "choices": [
      "Tom's Restaurant",
      "Katz's Deli",
      "The Carnegie Deli",
      "Veselka"
    ],
    "answer": 0,
    "episode": "Tom's Restaurant at 112th and Broadway is the iconic exterior; established from S1E1."
  },
  {
    "id": 26,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Estelle Costanza, George's mother?",
    "choices": [
      "Estelle Harris",
      "Liz Sheridan",
      "Anne Meara",
      "Frances Bay"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 27,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Helen Seinfeld, Jerry's mother?",
    "choices": [
      "Liz Sheridan",
      "Estelle Harris",
      "Doris Roberts",
      "Frances Bay"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 28,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What line does Newman shout that's almost as famous as Jerry's \"Hello, Newman\"?",
    "choices": [
      "When you control the mail, you control... information!",
      "The mail never stops!",
      "I am the king of mail!",
      "Postage rules!"
    ],
    "answer": 0,
    "episode": "S5E9 — \"The Masseuse\""
  },
  {
    "id": 29,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of George's fictional charity used as a fake Christmas gift?",
    "choices": [
      "The Human Fund",
      "The Costanza Foundation",
      "Festivus Charity",
      "Goodwill Aid"
    ],
    "answer": 0,
    "episode": "S9E10 — \"The Strike\" (\"Money for People\")"
  },
  {
    "id": 30,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "How does the gang famously describe their show-within-a-show pitch to NBC?",
    "choices": [
      "A show about nothing",
      "A show about life",
      "A show about coffee",
      "A show about Manhattan"
    ],
    "answer": 0,
    "episode": "S4E3 — \"The Pitch\""
  },
  {
    "id": 31,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What does Jerry's dentist Tim Whatley convert to — supposedly so he can tell better jokes?",
    "choices": [
      "Judaism",
      "Catholicism",
      "Buddhism",
      "Scientology"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 32,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What word does Elaine use to evaluate whether men deserve one of her stockpiled contraceptive sponges?",
    "choices": [
      "Sponge-worthy",
      "Sponge-deserving",
      "Top-shelf",
      "Worth-it"
    ],
    "answer": 0,
    "episode": "S7E9 — \"The Sponge\""
  },
  {
    "id": 33,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the title of the episode where George spends days trying to deliver the perfect comeback he thought of too late?",
    "choices": [
      "The Jerk Store",
      "The Comeback",
      "The Insult",
      "The Retort"
    ],
    "answer": 1,
    "episode": "S8E13 — \"The Comeback\" (\"The jerk store called…\")"
  },
  {
    "id": 34,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Which babka does the gang prefer at the dinner party — calling the other \"the lesser babka\"?",
    "choices": [
      "Chocolate",
      "Cinnamon",
      "Vanilla",
      "Raspberry"
    ],
    "answer": 0,
    "episode": "S5E13 — \"The Dinner Party\""
  },
  {
    "id": 35,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of George's fake company when he poses as a latex salesman to extend his unemployment?",
    "choices": [
      "Vandelay Industries",
      "Costanza Latex",
      "Vance Refrigeration",
      "Penny Industries"
    ],
    "answer": 0,
    "episode": "S3E17 — \"The Boyfriend, Part 2\""
  },
  {
    "id": 36,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the \"low talker\" who tricks Jerry into agreeing to wear the puffy shirt on television?",
    "choices": [
      "Leslie",
      "Lola",
      "Vanessa",
      "Marla"
    ],
    "answer": 0,
    "episode": "S5E2 — \"The Puffy Shirt\""
  },
  {
    "id": 37,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What burns down Susan's family's cabin?",
    "choices": [
      "Kramer's cigar",
      "A grease fire",
      "Lightning",
      "George's space heater"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\""
  },
  {
    "id": 38,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Kramer's fragrance pitch — a cologne that smells like what?",
    "choices": [
      "The forest",
      "The beach",
      "Cigars",
      "Coffee"
    ],
    "answer": 1,
    "episode": "S3E14 — \"The Pez Dispenser\" (idea first pitched); develops further in S4E13 \"The Pick.\""
  },
  {
    "id": 39,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the \"close talker\" who dates Elaine?",
    "choices": [
      "Aaron",
      "Mickey",
      "Joel",
      "Dan"
    ],
    "answer": 0,
    "episode": "S5E18 — \"The Raincoats\" (Aaron, played by Judge Reinhold)"
  },
  {
    "id": 40,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Jerry's parents' retirement community in Florida?",
    "choices": [
      "The Pines of Mar Gables",
      "Del Boca Vista",
      "Boca Raton Estates",
      "Sunset Village"
    ],
    "answer": 1,
    "episode": "Recurring — Del Boca Vista is the iconic name from \"The Pen,\" \"The Cadillac,\" etc."
  },
  {
    "id": 41,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays the Soup Nazi (Yev Kassem)?",
    "choices": [
      "Larry Thomas",
      "Larry David",
      "Jerry Stiller",
      "Wayne Knight"
    ],
    "answer": 0,
    "episode": "S7E6 — \"The Soup Nazi\""
  },
  {
    "id": 42,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Susan Ross, George's ill-fated fiancée?",
    "choices": [
      "Heidi Swedberg",
      "Janeane Garofalo",
      "Marisa Tomei",
      "Wendel Meldrum"
    ],
    "answer": 0,
    "episode": "Recurring from S4 onward; dies S7E24 \"The Invitations.\""
  },
  {
    "id": 43,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What does George spend nearly an entire episode pretending to be in order to impress a woman?",
    "choices": [
      "A marine biologist",
      "An architect",
      "A latex salesman",
      "All of the above — different episodes"
    ],
    "answer": 3,
    "episode": "Recurring — marine biologist S5E14, latex importer S3E17, architect referenced multiple times."
  },
  {
    "id": 44,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Kramer's failed Season 9 business idea involving the homeless and transportation?",
    "choices": [
      "A rickshaw business",
      "A homeless taxi service",
      "A homeless subway",
      "A homeless food truck"
    ],
    "answer": 0,
    "episode": "S9E17 — \"The Bookstore\" (rickshaws pulled by homeless men)"
  },
  {
    "id": 45,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the loud, fast-talking lawyer (a Johnnie Cochran parody)?",
    "choices": [
      "Jackie Chiles",
      "Bob Loblaw",
      "Lionel Hutz",
      "Marvin Dyer"
    ],
    "answer": 0,
    "episode": "Recurring — first appearance S7E6 \"The Soup Nazi\"; major role in S9E22-24 finale."
  },
  {
    "id": 46,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Elaine's signature awful dance described as by Jerry?",
    "choices": [
      "Like a full-body dry heave",
      "Like she's having a seizure",
      "Like a chicken laying an egg",
      "Like a broken windmill"
    ],
    "answer": 0,
    "episode": "S8E4 — \"The Little Kicks\""
  },
  {
    "id": 47,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Why does George Steinbrenner believe George Costanza is dead at the start of Season 8?",
    "choices": [
      "A mix-up at the office",
      "George fakes his own death",
      "George quits suddenly",
      "Susan's death gets misreported to him"
    ],
    "answer": 0,
    "episode": "S8E1 — \"The Foundation\" (Steinbrenner mistakenly believes George died)"
  },
  {
    "id": 48,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Frank Costanza prefers what name for the bra-for-men business Kramer pitches?",
    "choices": [
      "The Bro",
      "The Manssiere",
      "The Mansiere",
      "The Manzier"
    ],
    "answer": 0,
    "episode": "S6E18 — \"The Doorman\" (Frank wants \"The Bro\"; Kramer wants \"The Manssiere\")"
  },
  {
    "id": 49,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Elaine's most infamous J. Peterman catalog creation?",
    "choices": [
      "The Urban Sombrero",
      "The Renegade Fedora",
      "The Manhattan Beret",
      "The Brooklyn Bowler"
    ],
    "answer": 0,
    "episode": "Recurring — established Season 8."
  },
  {
    "id": 50,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Kenny Bania?",
    "choices": [
      "A hack comedian who idolizes Jerry",
      "A rival from Jerry's neighborhood",
      "Newman's cousin",
      "Elaine's high school boyfriend"
    ],
    "answer": 0,
    "episode": "Recurring from S6 onward — Kenny Bania played by Steve Hytner."
  },
  {
    "id": 51,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the famous catchphrase from \"The Outing\" that Jerry and George repeat after every denial they're a couple?",
    "choices": [
      "Not that there's anything wrong with that",
      "We're roommates, that's all",
      "Friends, just friends",
      "It's complicated"
    ],
    "answer": 0,
    "episode": "S4E17 — \"The Outing\""
  },
  {
    "id": 52,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Rye,\" what is the name of the old woman Jerry steals the marble rye from?",
    "choices": [
      "Mabel Choate",
      "Mrs. Hamilton",
      "Marion Stiller",
      "Mrs. Coleman"
    ],
    "answer": 0,
    "episode": "S7E11 — \"The Rye\" (Frances Bay as Mabel Choate)"
  },
  {
    "id": 53,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What bakery does Jerry try to buy the marble rye from in \"The Rye\"?",
    "choices": [
      "Schnitzer's",
      "Lippman's",
      "Royal Bakery",
      "Bischoff's"
    ],
    "answer": 0,
    "episode": "S7E11 — \"The Rye\""
  },
  {
    "id": 54,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What first name does George adopt when posing as a different person in the limo bound for the neo-Nazi rally?",
    "choices": [
      "Colin",
      "Donald",
      "Sean",
      "Patrick"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\" (Colin O'Brien)"
  },
  {
    "id": 55,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What fake last name does Jerry use as his alias in \"The Limo\"?",
    "choices": [
      "Murphy",
      "Donovan",
      "O'Connor",
      "Kelly"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\" (Dylan Murphy)"
  },
  {
    "id": 56,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Lt. Joe Bookman, the New York Public Library investigations officer?",
    "choices": [
      "Philip Baker Hall",
      "Brian Doyle-Murray",
      "James Hong",
      "Wayne Knight"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 57,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What book does Lt. Bookman pursue Jerry over — 20 years overdue from 1971?",
    "choices": [
      "Tropic of Cancer",
      "Tropic of Capricorn",
      "Catch-22",
      "Slaughterhouse-Five"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 58,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Pez Dispenser,\" what character is on the dispenser that makes Elaine laugh during the piano recital?",
    "choices": [
      "Tweety Bird",
      "Mickey Mouse",
      "Donald Duck",
      "Pluto"
    ],
    "answer": 0,
    "episode": "S3E14 — \"The Pez Dispenser\""
  },
  {
    "id": 59,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What concept of George's relationship does \"The Pez Dispenser\" revolve around — what George says he lacks with his pianist girlfriend?",
    "choices": [
      "Hand",
      "Power",
      "Control",
      "Confidence"
    ],
    "answer": 0,
    "episode": "S3E14 — \"The Pez Dispenser\" (George wants \"hand\" in the relationship)"
  },
  {
    "id": 60,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Yada Yada,\" who plays Dr. Tim Whatley, the dentist who converts to Judaism for the jokes?",
    "choices": [
      "Bryan Cranston",
      "Patrick Warburton",
      "Wayne Knight",
      "John O'Hurley"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 61,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Yada Yada,\" who plays Beth Lookner — the woman Jerry pursues after she splits with her husband?",
    "choices": [
      "Debra Messing",
      "Janeane Garofalo",
      "Lauren Graham",
      "Marisa Tomei"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 62,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Chinese Restaurant,\" what name does the maître d' yell instead of \"Costanza,\" preventing George from getting Tatiana's call?",
    "choices": [
      "Cartwright",
      "Coleman",
      "Cornelius",
      "Costas"
    ],
    "answer": 0,
    "episode": "S2E11 — \"The Chinese Restaurant\""
  },
  {
    "id": 63,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is the maître d' in \"The Chinese Restaurant\" — frequently named, always evasive about the wait time?",
    "choices": [
      "Bruce",
      "Larry",
      "Ken",
      "Stan"
    ],
    "answer": 0,
    "episode": "S2E11 — \"The Chinese Restaurant\" (Bruce, played by James Hong)"
  },
  {
    "id": 64,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Bubble Boy,\" what answer to a Trivial Pursuit question does George refuse to accept because of a typo on the card?",
    "choices": [
      "The Moors",
      "The Vikings",
      "The Vandals",
      "The Visigoths"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\" (the card erroneously says \"Moops\")"
  },
  {
    "id": 65,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the bubble boy's actual name?",
    "choices": [
      "Donald Sanger",
      "Daniel Sanger",
      "David Sanger",
      "Donald Mecher"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\""
  },
  {
    "id": 66,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Soup,\" what does Kenny Bania give Jerry in exchange for a meal?",
    "choices": [
      "A brand-new Armani suit",
      "Cufflinks",
      "A Rolex watch",
      "Cash"
    ],
    "answer": 0,
    "episode": "S6E7 — \"The Soup\""
  },
  {
    "id": 67,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Soup,\" what does Bania insist doesn't count as a meal?",
    "choices": [
      "Soup",
      "Salad",
      "An appetizer",
      "A sandwich"
    ],
    "answer": 0,
    "episode": "S6E7 — \"The Soup\""
  },
  {
    "id": 68,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Elaine's wealthy, eccentric boss before J. Peterman — known for eating Snickers bars with a fork and knife?",
    "choices": [
      "Mr. Pitt (Justin Pitt)",
      "Mr. Lippman",
      "Mr. Steinbrenner",
      "Mr. Kruger"
    ],
    "answer": 0,
    "episode": "Recurring Season 5–6; the Snickers gag is from S6E3 \"The Pledge Drive.\""
  },
  {
    "id": 69,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Mr. Pitt?",
    "choices": [
      "Ian Abercrombie",
      "John O'Hurley",
      "Brian Doyle-Murray",
      "Wayne Knight"
    ],
    "answer": 0,
    "episode": "Recurring S5–S6."
  },
  {
    "id": 70,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays J. Peterman, Elaine's eccentric catalog-empire boss?",
    "choices": [
      "John O'Hurley",
      "Ian Abercrombie",
      "Patrick Warburton",
      "Larry Thomas"
    ],
    "answer": 0,
    "episode": "Recurring from S6 onward."
  },
  {
    "id": 71,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Kramer sculpt out of fusilli pasta — leading to a horrifying injury for Frank Costanza?",
    "choices": [
      "A statue of Jerry (the \"Fusilli Jerry\")",
      "A pasta replica of George",
      "A pasta version of Elaine",
      "A pasta self-portrait"
    ],
    "answer": 0,
    "episode": "S6E21 — \"The Fusilli Jerry\""
  },
  {
    "id": 72,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays David Puddy, Elaine's on-and-off boyfriend?",
    "choices": [
      "Patrick Warburton",
      "Wayne Knight",
      "John O'Hurley",
      "Bryan Cranston"
    ],
    "answer": 0,
    "episode": "Recurring from S6 onward."
  },
  {
    "id": 73,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Puddy's original profession when introduced?",
    "choices": [
      "Auto mechanic",
      "Insurance adjuster",
      "Postal worker",
      "Stockbroker"
    ],
    "answer": 0,
    "episode": "First introduced in S6E12 \"The Fusilli Jerry\" as Jerry's mechanic; later a car salesman."
  },
  {
    "id": 74,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Puddy paint on his face when he goes to New Jersey Devils games?",
    "choices": [
      "Red and white face paint",
      "A devil with horns",
      "Just his face entirely red",
      "A team logo"
    ],
    "answer": 0,
    "episode": "S8E15 — \"The Susie\" / S9 episodes (Devils face paint)"
  },
  {
    "id": 75,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What real actress does George become obsessed with dating in Season 7 — even though he's engaged to Susan?",
    "choices": [
      "Marisa Tomei",
      "Sarah Jessica Parker",
      "Geena Davis",
      "Julia Roberts"
    ],
    "answer": 0,
    "episode": "S7E20 — \"The Cadillac, Part 1\""
  },
  {
    "id": 76,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of George's college crush (the \"it girl\") whom he tries to win back as a fake marine biologist?",
    "choices": [
      "Diane DeConn",
      "Susan Ross",
      "Rebecca DeMornay",
      "Marla Penny"
    ],
    "answer": 0,
    "episode": "S5E14 — \"The Marine Biologist\" (Diane DeConn, played by Rosalind Allen)"
  },
  {
    "id": 77,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What does George pull from the whale's blowhole in his famous Season 5 monologue?",
    "choices": [
      "A Titleist golf ball — one that Kramer hit",
      "A wedding ring",
      "A piece of plastic",
      "A barnacle"
    ],
    "answer": 0,
    "episode": "S5E14 — \"The Marine Biologist\""
  },
  {
    "id": 78,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the Pakistani restaurant owner who blames Jerry for ruining his life?",
    "choices": [
      "Babu Bhatt",
      "Sanjay Singh",
      "Kumar Patel",
      "Vinod Singh"
    ],
    "answer": 0,
    "episode": "First appearance S3E7 \"The Café\"; testifies in S9E23-24 \"The Finale.\""
  },
  {
    "id": 79,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of George's Season 9 employer where he ends up — a place with no work culture?",
    "choices": [
      "Kruger Industrial Smoothing",
      "Vandelay Industries",
      "Pendant Industrial",
      "Sanalac"
    ],
    "answer": 0,
    "episode": "Recurring Season 9 — Kruger Industrial Smoothing."
  },
  {
    "id": 80,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is the prosecutor in the finale, securing the gang's convictions under the Good Samaritan law?",
    "choices": [
      "DA Hoyt",
      "DA Smith",
      "DA Chiles",
      "DA Bookman"
    ],
    "answer": 0,
    "episode": "S9E23-24 — \"The Finale\""
  },
  {
    "id": 81,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What event from George's teenage years does he obsess over reclaiming in Season 9?",
    "choices": [
      "His Frogger high score",
      "His high-school baseball record",
      "His first kiss",
      "His prom date"
    ],
    "answer": 0,
    "episode": "S9E18 — \"The Frogger\""
  },
  {
    "id": 82,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Frank Costanza's longtime rival, who once dated Elaine and ran the David Dinkins re-election campaign — who is he?",
    "choices": [
      "Lloyd Braun",
      "Sid Farkus",
      "Saul Bass",
      "Mickey Abbott"
    ],
    "answer": 0,
    "episode": "Recurring — Lloyd Braun's reappearance, including in S9E10 \"The Strike.\""
  },
  {
    "id": 83,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Mickey Abbott?",
    "choices": [
      "Kramer's friend who is a little person and a stand-in for child actors",
      "Newman's cousin",
      "Elaine's first boyfriend",
      "George's roommate"
    ],
    "answer": 0,
    "episode": "Recurring from S5E6 \"The Bris\"; played by Danny Woodburn."
  },
  {
    "id": 84,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is the awful tennis pro who marries a friend of Estelle Costanza and is part of Jerry's social orbit?",
    "choices": [
      "Milos",
      "Tim Whatley",
      "Aaron",
      "Joel Rifkin"
    ],
    "answer": 0,
    "episode": "S5E15 — \"The Pie\" / S6E15 \"The Beard\" — Milos the tennis pro."
  },
  {
    "id": 85,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Elaine's most famous workplace conflict — over a salad?",
    "choices": [
      "The Big Salad",
      "The Lunch",
      "The Daily Special",
      "The Order"
    ],
    "answer": 0,
    "episode": "S6E2 — \"The Big Salad\""
  },
  {
    "id": 86,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Strike,\" what is the central Festivus tradition involving an unadorned aluminum pole?",
    "choices": [
      "The Festivus pole",
      "The Costanza Column",
      "The Frank Pole",
      "The Naked Mast"
    ],
    "answer": 0,
    "episode": "S9E10 — \"The Strike\""
  },
  {
    "id": 87,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What are the two main Festivus traditions after the pole is set up?",
    "choices": [
      "The Airing of Grievances and Feats of Strength",
      "The Wrestling Match and the Caroling",
      "The Toast and the Dinner",
      "The Bonfire and the Carols"
    ],
    "answer": 0,
    "episode": "S9E10 — \"The Strike\""
  },
  {
    "id": 88,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Outing,\" what is the profession of Sharon, the woman who overhears Jerry and George's conversation?",
    "choices": [
      "NYU journalism student / college reporter",
      "Tabloid reporter",
      "Diary journalist",
      "Tourist"
    ],
    "answer": 0,
    "episode": "S4E17 — \"The Outing\""
  },
  {
    "id": 89,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What disturbing feature does Jerry's girlfriend Gillian have in \"The Bizarro Jerry\"?",
    "choices": [
      "Man hands",
      "Two different colored eyes",
      "A unibrow",
      "An incredibly deep voice"
    ],
    "answer": 0,
    "episode": "S8E3 — \"The Bizarro Jerry\""
  },
  {
    "id": 90,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who are Kevin, Gene, and Feldman — the men Elaine starts hanging out with instead of the usual gang?",
    "choices": [
      "The Bizarro Jerry, George, and Kramer",
      "Her coworkers",
      "Her ex-boyfriends",
      "Newman's friends"
    ],
    "answer": 0,
    "episode": "S8E3 — \"The Bizarro Jerry\""
  },
  {
    "id": 91,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the rhyming hint that Jerry's date gives about her name (which he can never remember)?",
    "choices": [
      "It rhymes with a female body part",
      "It rhymes with a city",
      "It rhymes with a fruit",
      "It rhymes with a Greek god"
    ],
    "answer": 0,
    "episode": "S4E20 — \"The Junior Mint\" (Mulva / Dolores)"
  },
  {
    "id": 92,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the real name of Jerry's date in \"The Junior Mint\" — the one whose name he can't remember?",
    "choices": [
      "Dolores",
      "Gloria",
      "Mulva",
      "Bovary"
    ],
    "answer": 0,
    "episode": "S4E20 — \"The Junior Mint\""
  },
  {
    "id": 93,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Library,\" what nickname does George's old gym teacher Mr. Heyman mutter at the end of the episode?",
    "choices": [
      "Can't-Stand-Ya",
      "Costanza-Loser",
      "Penny-Pincher",
      "Stinky"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 94,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Comeback,\" what is the rebound insult George spends days trying to deliver to a coworker?",
    "choices": [
      "The jerk store called — they're running out of you",
      "You're a moron, Reilly",
      "Eat your own pizza",
      "Sit on it"
    ],
    "answer": 0,
    "episode": "S8E13 — \"The Comeback\""
  },
  {
    "id": 95,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Invitations,\" what kills Susan?",
    "choices": [
      "Toxic glue on cheap wedding invitations",
      "An allergic reaction to flowers",
      "A car accident",
      "Food poisoning"
    ],
    "answer": 0,
    "episode": "S7E24 — \"The Invitations\""
  },
  {
    "id": 96,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the elderly woman in Florida who plays a key role in Morty Seinfeld's impeachment trial?",
    "choices": [
      "Mabel Choate",
      "Marlene Stein",
      "Mrs. Brown",
      "Ruth Cohen"
    ],
    "answer": 0,
    "episode": "S7E14-15 — \"The Cadillac\" (Mabel Choate returns)"
  },
  {
    "id": 97,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is George's college friend with a delusional belief that everyone hates him — a recurring character?",
    "choices": [
      "Lloyd Braun",
      "Sid Farkus",
      "Aaron",
      "Mickey"
    ],
    "answer": 0,
    "episode": "Recurring — Lloyd Braun across multiple episodes."
  },
  {
    "id": 98,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Elaine's longtime nemesis — an heiress to a candy bar fortune who walks around with a bra as a top?",
    "choices": [
      "Sue Ellen Mischke",
      "Peggy",
      "Susan",
      "Marla"
    ],
    "answer": 0,
    "episode": "Recurring from S5; the bra-as-top gag is S7E12 \"The Caddy.\""
  },
  {
    "id": 99,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Pez Dispenser,\" Kramer is part of which group that does cold-water swimming?",
    "choices": [
      "The Polar Bear Club",
      "The Coney Island Swim Team",
      "The Brooklyn Polar Crew",
      "The Penguins"
    ],
    "answer": 0,
    "episode": "S3E14 — \"The Pez Dispenser\""
  },
  {
    "id": 100,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The Caddy,\" who is the famously bra-as-shirt-wearing heiress who steals attention from Elaine?",
    "choices": [
      "Sue Ellen Mischke",
      "Peggy",
      "Susan",
      "Joanne"
    ],
    "answer": 0,
    "episode": "S7E12 — \"The Caddy\""
  },
  {
    "id": 101,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Jerry's neighbor who recurs throughout the series as Kramer's mentioned-but-rarely-seen friend?",
    "choices": [
      "Bob Sacamano",
      "Lomez",
      "Corky Ramirez",
      "All of the above"
    ],
    "answer": 3,
    "episode": "Recurring — Bob Sacamano, Lomez, and Corky Ramirez are all unseen friends of Kramer."
  },
  {
    "id": 102,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the title of the Season 8 episode about Elaine's terrible dancing at the office?",
    "choices": [
      "The Little Kicks",
      "The Dance Off",
      "The Office",
      "The Wrong Steps"
    ],
    "answer": 0,
    "episode": "S8E4 — \"The Little Kicks\""
  },
  {
    "id": 103,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Elaine's father Alton Benes — the imposing novelist Jerry is terrified of?",
    "choices": [
      "Lawrence Tierney",
      "Wilford Brimley",
      "John Mahoney",
      "James Coburn"
    ],
    "answer": 0,
    "episode": "S2E3 — \"The Jacket\""
  },
  {
    "id": 104,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the Festivus tradition that requires the head of the household to be pinned in a wrestling match?",
    "choices": [
      "Feats of Strength",
      "The Wrestling",
      "The Champion",
      "The Combat"
    ],
    "answer": 0,
    "episode": "S9E10 — \"The Strike\""
  },
  {
    "id": 105,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Uncle Leo, Jerry's lonely uncle who's always shouting \"Hello!\"?",
    "choices": [
      "Len Lesser",
      "Jerry Stiller",
      "Phil Morris",
      "Brian Doyle-Murray"
    ],
    "answer": 0,
    "episode": "Recurring from S2 onward."
  },
  {
    "id": 106,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Morty Seinfeld's accusation against Jack Klompus in Florida that drives the \"Cadillac\" plot?",
    "choices": [
      "Klompus framed Morty for embezzlement to impeach him",
      "Klompus stole his Cadillac",
      "Klompus insulted Helen",
      "Klompus stole his wallet"
    ],
    "answer": 0,
    "episode": "S7E14-15 — \"The Cadillac\" (the embezzlement/impeachment storyline)"
  },
  {
    "id": 107,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Mr. Lippman, Elaine's first major boss at Pendant Publishing?",
    "choices": [
      "Richard Fancy",
      "John O'Hurley",
      "Ian Abercrombie",
      "Brian Doyle-Murray"
    ],
    "answer": 0,
    "episode": "Recurring from S3 onward."
  },
  {
    "id": 108,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Frank Costanza famously call out — repeatedly — when he's angry, especially in \"The Strike\"?",
    "choices": [
      "A Festivus for the rest of us!",
      "Serenity now!",
      "Stop the insanity!",
      "Both A and B in different contexts"
    ],
    "answer": 3,
    "episode": "S9E10 \"The Strike\" (Festivus) / S9E3 \"The Serenity Now\""
  },
  {
    "id": 109,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the phrase Frank Costanza repeats over and over to calm himself in \"The Serenity Now\"?",
    "choices": [
      "Serenity now!",
      "Calm Costanza!",
      "Peace, Frank, peace!",
      "Quiet on the set!"
    ],
    "answer": 0,
    "episode": "S9E3 — \"The Serenity Now\""
  },
  {
    "id": 110,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Newman's mail-route adventure that propels much of his Season 6 storyline?",
    "choices": [
      "His Hawaii-bound transfer plan",
      "His promotion bid",
      "His mailman strike",
      "His scheme to sue Jerry"
    ],
    "answer": 0,
    "episode": "S6E25 — \"The Understudy\" / Newman's Hawaii transfer arc."
  },
  {
    "id": 111,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the season-episode number of \"The Chinese Restaurant\"?",
    "choices": [
      "S2E11",
      "S2E6",
      "S3E5",
      "S2E16"
    ],
    "answer": 0,
    "episode": "S2E11 — \"The Chinese Restaurant\" (production code 206, the 16th episode overall)"
  },
  {
    "id": 112,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who provides the voice of Donald, the bubble boy?",
    "choices": [
      "Jon Hayman (a Seinfeld writer)",
      "Larry David",
      "Wayne Knight",
      "Brian Doyle-Murray"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\""
  },
  {
    "id": 113,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Bubble Boy,\" who plays the bubble boy's father, Mel Sanger?",
    "choices": [
      "Brian Doyle-Murray",
      "Wayne Knight",
      "Larry Thomas",
      "Jerry Stiller"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\""
  },
  {
    "id": 114,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Jerry's high school crush in \"The Library\" — the one whose orange dress is \"burned into his memory\"?",
    "choices": [
      "Sherry Becker",
      "Sarah Bookman",
      "Allison",
      "Marion"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 115,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What book did Jerry actually return to the library — the one he confused with Tropic of Cancer?",
    "choices": [
      "Tropic of Capricorn",
      "Plexus",
      "Sexus",
      "Nexus"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 116,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays the Pakistani restaurant owner Babu Bhatt?",
    "choices": [
      "Brian George",
      "James Hong",
      "Erick Avari",
      "Ajay Mehta"
    ],
    "answer": 0,
    "episode": "Recurring from S3E7 \"The Café\" onward."
  },
  {
    "id": 117,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Pez Dispenser,\" what Beethoven piece is George's girlfriend Noel playing when Elaine bursts out laughing?",
    "choices": [
      "Piano Sonata No. 8 (Pathétique)",
      "Moonlight Sonata",
      "Waldstein Sonata",
      "Symphony No. 5"
    ],
    "answer": 0,
    "episode": "S3E14 — \"The Pez Dispenser\""
  },
  {
    "id": 118,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What movie were Jerry and Elaine going to see in \"The Chinese Restaurant\"?",
    "choices": [
      "Plan 9 from Outer Space",
      "Manos: The Hands of Fate",
      "The Room",
      "Showgirls"
    ],
    "answer": 0,
    "episode": "S2E11 — \"The Chinese Restaurant\""
  },
  {
    "id": 119,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Tim, the menacing limo passenger in \"The Limo\"?",
    "choices": [
      "Peter Krause",
      "Wayne Knight",
      "Bryan Cranston",
      "Patrick Warburton"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\""
  },
  {
    "id": 120,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Limo,\" what is the name of the neo-Nazi organization Donald O'Brien leads?",
    "choices": [
      "The Aryan Union",
      "The White Coalition",
      "The Brotherhood",
      "The Resistance"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\""
  },
  {
    "id": 121,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the homeless man in \"The Library\" who turns out to be George's old gym teacher?",
    "choices": [
      "Mr. Heyman",
      "Mr. Henson",
      "Mr. Lippman",
      "Mr. Heyward"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 122,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Yada Yada,\" what is the name of George's girlfriend whose constant \"yada yada yada\" hides salacious details?",
    "choices": [
      "Marcy",
      "Marla",
      "Beth",
      "Janet"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 123,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Yada Yada,\" Mickey's father is played by which screen legend?",
    "choices": [
      "Robert Wagner",
      "Burt Reynolds",
      "Tony Bennett",
      "Anthony Quinn"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 124,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Rye,\" what does Elaine's saxophonist boyfriend John Germaine fail to do after a romantic encounter — embarrassing him at a record-producer showcase?",
    "choices": [
      "He can't hit a note and produces off-key whistles",
      "He can't tune his sax",
      "He drops his sax",
      "He forgets the song"
    ],
    "answer": 0,
    "episode": "S7E11 — \"The Rye\""
  },
  {
    "id": 125,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Mr. Pitt, Elaine's frantic, eccentric boss before J. Peterman?",
    "choices": [
      "Ian Abercrombie",
      "John O'Hurley",
      "Brian Doyle-Murray",
      "James Hong"
    ],
    "answer": 0,
    "episode": "Recurring S5–S6."
  },
  {
    "id": 126,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Pledge Drive,\" what Yankee player does George (after picking up Mr. Pitt's cutlery habit) get to appear on Jerry's PBS telethon?",
    "choices": [
      "Danny Tartabull",
      "Bernie Williams",
      "Paul O'Neill",
      "Don Mattingly"
    ],
    "answer": 0,
    "episode": "S6E3 — \"The Pledge Drive\""
  },
  {
    "id": 127,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is Mr. Pitt's odd eating habit that becomes a citywide trend in \"The Pledge Drive\"?",
    "choices": [
      "Eating a Snickers bar with a knife and fork",
      "Eating fries with a spoon",
      "Eating sandwiches deconstructed",
      "Drinking soda through a straw with both hands"
    ],
    "answer": 0,
    "episode": "S6E3 — \"The Pledge Drive\""
  },
  {
    "id": 128,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Kramer's mother (revealed in \"The Switch\")?",
    "choices": [
      "Babs Kramer",
      "Babs Kennedy",
      "Babs Cosmo",
      "Eileen Kramer"
    ],
    "answer": 0,
    "episode": "S6E11 — \"The Switch\""
  },
  {
    "id": 129,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is Mickey Abbott's profession?",
    "choices": [
      "A stand-in for child actors on soap operas",
      "An accountant",
      "A taxi driver",
      "A waiter"
    ],
    "answer": 0,
    "episode": "Recurring from S5E6 \"The Bris\"; established in his introduction."
  },
  {
    "id": 130,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Soup Nazi,\" what is the name of Jerry's overly affectionate girlfriend whose nickname \"schmoopie\" embarrasses him in line?",
    "choices": [
      "Sheila",
      "Marisa",
      "Lisa",
      "Daphne"
    ],
    "answer": 0,
    "episode": "S7E6 — \"The Soup Nazi\""
  },
  {
    "id": 131,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Jackie Chiles, the lawyer modeled on Johnnie Cochran?",
    "choices": [
      "Phil Morris",
      "Brian Doyle-Murray",
      "Bryan Cranston",
      "Wayne Knight"
    ],
    "answer": 0,
    "episode": "Recurring — first appearance S7E6 \"The Soup Nazi.\""
  },
  {
    "id": 132,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the episode where Jerry's parents host the Costanzas in Florida, with Morty facing impeachment?",
    "choices": [
      "The Cadillac (Parts 1 & 2)",
      "The Pen",
      "The Cigar Store Indian",
      "The Diplomat's Club"
    ],
    "answer": 0,
    "episode": "S7E14-15 — \"The Cadillac, Part 1\" and \"The Cadillac, Part 2\""
  },
  {
    "id": 133,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Lorraine Catalano — the receptionist Jerry recognizes in \"The Chinese Restaurant\"?",
    "choices": [
      "Judy Kain",
      "O-Lan Jones",
      "Carol Mansell",
      "Cynthia Szigeti"
    ],
    "answer": 0,
    "episode": "S2E11 — \"The Chinese Restaurant\""
  },
  {
    "id": 134,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Limo,\" who plays Eva — the female passenger who falls for George's neo-Nazi persona?",
    "choices": [
      "Suzanne Snyder",
      "Heidi Swedberg",
      "Janeane Garofalo",
      "Marisa Tomei"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\""
  },
  {
    "id": 135,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who co-wrote \"The Limo\" with Larry Charles?",
    "choices": [
      "Marc Jaffe",
      "Larry David",
      "Jerry Seinfeld",
      "Carol Leifer"
    ],
    "answer": 0,
    "episode": "S3E19 — \"The Limo\""
  },
  {
    "id": 136,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who wrote \"The Library\" episode?",
    "choices": [
      "Larry Charles",
      "Larry David",
      "Jerry Seinfeld",
      "Carol Leifer"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 137,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who wrote \"The Rye\"?",
    "choices": [
      "Carol Leifer",
      "Larry David",
      "Larry Charles",
      "Peter Mehlman"
    ],
    "answer": 0,
    "episode": "S7E11 — \"The Rye\""
  },
  {
    "id": 138,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who wrote \"The Yada Yada\" — and what was special about the writer's involvement?",
    "choices": [
      "Peter Mehlman and Jill Franklyn — it was Franklyn's first script for the show",
      "Larry David alone",
      "Larry Charles",
      "Spike Feresten"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 139,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "On what date did \"The Soup Nazi\" originally air?",
    "choices": [
      "November 2, 1995",
      "October 28, 1995",
      "November 16, 1995",
      "December 7, 1995"
    ],
    "answer": 0,
    "episode": "S7E6 — \"The Soup Nazi\""
  },
  {
    "id": 140,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the original title of Seinfeld when it premiered as a pilot in 1989?",
    "choices": [
      "The Seinfeld Chronicles",
      "Stand Up",
      "Jerry",
      "About Nothing"
    ],
    "answer": 0,
    "episode": "S1E1 — pilot aired July 5, 1989, as \"The Seinfeld Chronicles.\""
  },
  {
    "id": 141,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Mickey's father in \"The Yada Yada\" — the dentist who chastises Jerry for being anti-dentite?",
    "choices": [
      "Dr. Abbott",
      "Dr. Mickey",
      "Dr. Stein",
      "Dr. Lippman"
    ],
    "answer": 0,
    "episode": "S8E19 — \"The Yada Yada\""
  },
  {
    "id": 142,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Library,\" who plays Marion the librarian who dates Kramer?",
    "choices": [
      "Ashley Gardner",
      "Carol Mansell",
      "Cynthia Szigeti",
      "Heidi Swedberg"
    ],
    "answer": 0,
    "episode": "S3E5 — \"The Library\""
  },
  {
    "id": 143,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Joan Frances Bay, the actress who played Mabel Choate (the marble rye lady)?",
    "choices": [
      "Frances Bay",
      "Estelle Harris",
      "Liz Sheridan",
      "Cloris Leachman"
    ],
    "answer": 0,
    "episode": "S7E11 — \"The Rye\""
  },
  {
    "id": 144,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What 1994 Yankees player makes a cameo as himself in \"The Pledge Drive\"?",
    "choices": [
      "Danny Tartabull",
      "Don Mattingly",
      "Bernie Williams",
      "Paul O'Neill"
    ],
    "answer": 0,
    "episode": "S6E3 — \"The Pledge Drive\""
  },
  {
    "id": 145,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the Seinfeld finale (Parts 1 and 2)?",
    "choices": [
      "The Finale",
      "The Conclusion",
      "The End",
      "The Trial"
    ],
    "answer": 0,
    "episode": "S9E23-24 — \"The Finale, Part 1 & Part 2\""
  },
  {
    "id": 146,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Jeannie Steinman, Jerry's Season 7 fiancée?",
    "choices": [
      "Janeane Garofalo",
      "Marisa Tomei",
      "Lauren Graham",
      "Debra Messing"
    ],
    "answer": 0,
    "episode": "Season 7 — engagement arc culminating in S7E24 \"The Invitations.\""
  },
  {
    "id": 147,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In what season-episode does Kramer's first name (Cosmo) finally get revealed?",
    "choices": [
      "S6E11 — \"The Switch\"",
      "S5E22 — \"The Opposite\"",
      "S6E22 — \"The Diplomat's Club\"",
      "S7E1 — \"The Engagement\""
    ],
    "answer": 0,
    "episode": "S6E11 — \"The Switch\""
  },
  {
    "id": 148,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Allison, George's girlfriend in \"The Outing\" who becomes suicidal when George tries to break up with her?",
    "choices": [
      "Kari Coleman",
      "Cynthia Szigeti",
      "Heidi Swedberg",
      "Janeane Garofalo"
    ],
    "answer": 0,
    "episode": "S4E17 — \"The Outing\""
  },
  {
    "id": 149,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "In \"The Bubble Boy,\" what is the first name of the father (the Yoo-hoo delivery driver)?",
    "choices": [
      "Mel",
      "Marv",
      "Maurice",
      "Mike"
    ],
    "answer": 0,
    "episode": "S4E7 — \"The Bubble Boy\" (Mel Sanger, played by Brian Doyle-Murray)"
  },
  {
    "id": 150,
    "show": "seinfeld",
    "showLabel": "Seinfeld",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the production episode count of the Seinfeld series finale (the final episode broadcast)?",
    "choices": [
      "180 episodes total",
      "175 episodes",
      "150 episodes",
      "200 episodes"
    ],
    "answer": 0,
    "episode": "Seinfeld aired 180 episodes total across 9 seasons (1989–1998), with the finale (\"The Finale, Part 2\") as episode 180."
  },
  {
    "id": 151,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the coffee shop where the gang hangs out?",
    "choices": [
      "Central Perk",
      "Java Junction",
      "The Daily Grind",
      "Brew Ha Ha"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — established in the Pilot."
  },
  {
    "id": 152,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Joey's signature line for meeting women?",
    "choices": [
      "How you doin'?",
      "Hey there, gorgeous",
      "What's up, beautiful?",
      "Hi, I'm Joey"
    ],
    "answer": 0,
    "episode": "First widely cited in S4E13 — \"The One With Rachel's Crush\""
  },
  {
    "id": 153,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Phoebe's signature song that she performs at Central Perk?",
    "choices": [
      "Smelly Cat",
      "Crazy Underwear",
      "My Mother's Ashes",
      "Sticky Shoes"
    ],
    "answer": 0,
    "episode": "First performed in S2E6 — \"The One with the Baby on the Bus\""
  },
  {
    "id": 154,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the Central Perk barista in love with Rachel?",
    "choices": [
      "Gunther",
      "Terry",
      "Tag",
      "Joshua"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — Gunther played by James Michael Tyler."
  },
  {
    "id": 155,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Ross's profession?",
    "choices": [
      "Paleontologist",
      "Archaeologist",
      "Geologist",
      "Zoologist"
    ],
    "answer": 0,
    "episode": "Established in Season 1 — Ross works at the Museum of Natural History."
  },
  {
    "id": 156,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who shouts \"PIVOT! PIVOT! PIVOT!\" while moving a couch up a stairwell?",
    "choices": [
      "Ross",
      "Chandler",
      "Joey",
      "Monica"
    ],
    "answer": 0,
    "episode": "S5E16 — \"The One With the Cop\""
  },
  {
    "id": 157,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Janice's iconic three-word greeting?",
    "choices": [
      "Oh. My. God!",
      "Hi there, Chandler!",
      "Hey, hey, hey!",
      "Well, well, well!"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — Janice's catchphrase."
  },
  {
    "id": 158,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Rachel running away from in the very first episode?",
    "choices": [
      "Her own wedding",
      "A bad job",
      "Her parents",
      "Her boss"
    ],
    "answer": 0,
    "episode": "S1E1 — \"The Pilot\" — Rachel flees her wedding to Barry."
  },
  {
    "id": 159,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who lives across the hall from Monica and Rachel for most of the series?",
    "choices": [
      "Joey and Chandler",
      "Phoebe and Mike",
      "Ross and Ben",
      "Gunther"
    ],
    "answer": 0,
    "episode": "Established throughout the series."
  },
  {
    "id": 160,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What pet does Ross briefly own in Season 1?",
    "choices": [
      "A monkey named Marcel",
      "A cat named Whiskers",
      "A dog named Chappy",
      "A bird named Dick"
    ],
    "answer": 0,
    "episode": "Marcel debuts in S1E10 — \"The One With the Monkey\""
  },
  {
    "id": 161,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "On Joey's soap opera Days of Our Lives, what is the name of the doctor he plays?",
    "choices": [
      "Dr. Drake Ramoray",
      "Dr. Drake Remoray",
      "Dr. Drake Ramore",
      "Dr. Drake Romaray"
    ],
    "answer": 0,
    "episode": "First mentioned in S2E11 — \"The One With the Lesbian Wedding\""
  },
  {
    "id": 162,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Ross's first wife?",
    "choices": [
      "Carol",
      "Emily",
      "Julie",
      "Mona"
    ],
    "answer": 0,
    "episode": "Established S1E1 — Carol leaves Ross for Susan; played by Anita Barone (S1) then Jane Sibbett."
  },
  {
    "id": 163,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "In what city does the show take place?",
    "choices": [
      "New York City",
      "Boston",
      "Chicago",
      "Los Angeles"
    ],
    "answer": 0,
    "episode": "Established throughout — Manhattan, primarily Greenwich Village."
  },
  {
    "id": 164,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Phoebe's twin sister?",
    "choices": [
      "Ursula",
      "Olivia",
      "Gertrude",
      "Patricia"
    ],
    "answer": 0,
    "episode": "First appears in S1E16 — \"The One With Two Parts, Part 1\""
  },
  {
    "id": 165,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What was Ross's famous defense after sleeping with the copy-shop girl?",
    "choices": [
      "WE WERE ON A BREAK!",
      "It was a mistake!",
      "She seduced me!",
      "I was drunk!"
    ],
    "answer": 0,
    "episode": "First uttered in S3E16 — \"The One With the Morning After\""
  },
  {
    "id": 166,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who marries Monica?",
    "choices": [
      "Chandler",
      "Richard",
      "Pete",
      "Tag"
    ],
    "answer": 0,
    "episode": "S7E23-24 — \"The One With Monica and Chandler's Wedding\""
  },
  {
    "id": 167,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "How does Ross's wedding to Emily famously go wrong?",
    "choices": [
      "He says \"Rachel\" instead of \"Emily\" at the altar",
      "He shows up late",
      "He runs away",
      "He forgets the ring"
    ],
    "answer": 0,
    "episode": "S4E24 — \"The One With Ross's Wedding, Part 2\""
  },
  {
    "id": 168,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Ross and Rachel's daughter?",
    "choices": [
      "Emma",
      "Erica",
      "Ella",
      "Emily"
    ],
    "answer": 0,
    "episode": "Born in S8E23 — \"The One Where Rachel Has a Baby, Part 2\""
  },
  {
    "id": 169,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Ross Geller?",
    "choices": [
      "David Schwimmer",
      "Matt LeBlanc",
      "Matthew Perry",
      "Paul Rudd"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 170,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Monica Geller?",
    "choices": [
      "Courteney Cox",
      "Jennifer Aniston",
      "Lisa Kudrow",
      "Maggie Wheeler"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 171,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Rachel Green?",
    "choices": [
      "Jennifer Aniston",
      "Courteney Cox",
      "Lisa Kudrow",
      "Reese Witherspoon"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 172,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Phoebe Buffay?",
    "choices": [
      "Lisa Kudrow",
      "Jennifer Aniston",
      "Courteney Cox",
      "Maggie Wheeler"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 173,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Joey Tribbiani?",
    "choices": [
      "Matt LeBlanc",
      "Matthew Perry",
      "David Schwimmer",
      "Hank Azaria"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 174,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Chandler Bing?",
    "choices": [
      "Matthew Perry",
      "Matt LeBlanc",
      "David Schwimmer",
      "Hank Azaria"
    ],
    "answer": 0,
    "episode": "Series regular throughout all 10 seasons."
  },
  {
    "id": 175,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Ross's ex-wife Carol's partner — the woman Carol left him for?",
    "choices": [
      "Susan",
      "Sandra",
      "Carla",
      "Sharon"
    ],
    "answer": 0,
    "episode": "Recurring from S1E2 onward — Susan Bunch, played by Jessica Hecht."
  },
  {
    "id": 176,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Ross and Carol's son?",
    "choices": [
      "Ben",
      "Bobby",
      "Brian",
      "Bart"
    ],
    "answer": 0,
    "episode": "Born in S1E23 — \"The One With the Birth\""
  },
  {
    "id": 177,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What's the recurring on-and-off love story that defines the entire series?",
    "choices": [
      "Ross and Rachel",
      "Chandler and Monica",
      "Joey and Rachel",
      "Ross and Carol"
    ],
    "answer": 0,
    "episode": "Established from S1E1 onward."
  },
  {
    "id": 178,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Rachel's father's profession?",
    "choices": [
      "Doctor (vascular surgeon)",
      "Lawyer",
      "Banker",
      "Accountant"
    ],
    "answer": 0,
    "episode": "Established throughout — Dr. Leonard Green played by Ron Leibman."
  },
  {
    "id": 179,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Joey's signature romantic stew?",
    "choices": [
      "His meatball sandwich preferences (sandwiches in general are his favorite)",
      "Joey's special pasta",
      "Joey's pizza of love",
      "Joey's sub"
    ],
    "answer": 0,
    "episode": "Established throughout — Joey's love of sandwiches confirmed in S4E12 \"The One With the Embryos\""
  },
  {
    "id": 180,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Which Friends character is famous for being incredibly clean and organized?",
    "choices": [
      "Monica",
      "Rachel",
      "Phoebe",
      "Chandler"
    ],
    "answer": 0,
    "episode": "Established throughout the series — Monica's cleanliness obsession is a defining trait."
  },
  {
    "id": 181,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Which Friends character is a chef?",
    "choices": [
      "Monica",
      "Phoebe",
      "Joey",
      "Rachel"
    ],
    "answer": 0,
    "episode": "Monica works at various restaurants throughout the series; established in S1."
  },
  {
    "id": 182,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What was Rachel's career before she became a fashion buyer?",
    "choices": [
      "Waitress at Central Perk",
      "Receptionist",
      "Personal shopper",
      "Boutique assistant"
    ],
    "answer": 0,
    "episode": "S1E1 onward — Rachel waits tables at Central Perk."
  },
  {
    "id": 183,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Phoebe's profession?",
    "choices": [
      "Massage therapist",
      "Singer",
      "Waitress",
      "Nanny"
    ],
    "answer": 0,
    "episode": "Established throughout the series — Phoebe works as a masseuse."
  },
  {
    "id": 184,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What animal does Joey buy as a pet that Chandler ends up loving?",
    "choices": [
      "A duck and a chick",
      "A cat",
      "A turtle",
      "A hamster"
    ],
    "answer": 0,
    "episode": "S3E21 — \"The One With a Chick and a Duck\""
  },
  {
    "id": 185,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Joey's catchphrase agent's first name?",
    "choices": [
      "Estelle",
      "Edna",
      "Eunice",
      "Edith"
    ],
    "answer": 0,
    "episode": "Recurring — Estelle Leonard, played by June Gable."
  },
  {
    "id": 186,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What does Chandler do to cope with stress?",
    "choices": [
      "Tell jokes (humor as defense mechanism)",
      "Eat ice cream",
      "Watch TV",
      "Run"
    ],
    "answer": 0,
    "episode": "Established throughout — Chandler's humor as a defense mechanism is a defining character trait."
  },
  {
    "id": 187,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the famous line at the end of the series — the gang's final line about their apartment?",
    "choices": [
      "Where? (referring to coffee)",
      "Goodbye apartment",
      "Let's go home",
      "It's been real"
    ],
    "answer": 0,
    "episode": "S10E18 — \"The Last One, Part 2\" (the show ends as the gang leaves the empty apartment for the final time, with Chandler's quip \"Where?\" when Rachel suggests coffee)"
  },
  {
    "id": 188,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What does Phoebe sing to children at the library that gets her in trouble?",
    "choices": [
      "Brutally honest songs about death and reality",
      "Show tunes",
      "Adult pop songs",
      "Nursery rhymes off-key"
    ],
    "answer": 0,
    "episode": "S3E4 — \"The One With the Metaphorical Tunnel\" / Phoebe's library singing storyline."
  },
  {
    "id": 189,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Joey's favorite food (as established in the famous trivia game)?",
    "choices": [
      "Sandwiches",
      "Pizza",
      "Meatballs",
      "Pasta"
    ],
    "answer": 0,
    "episode": "Confirmed in S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 190,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What show does Joey appear on as Dr. Drake Ramoray?",
    "choices": [
      "Days of Our Lives",
      "General Hospital",
      "All My Children",
      "The Bold and the Beautiful"
    ],
    "answer": 0,
    "episode": "Established S2 onward."
  },
  {
    "id": 191,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who played Chandler's roommate before Joey moved in?",
    "choices": [
      "Kip",
      "Eldad",
      "Pete",
      "Stewart"
    ],
    "answer": 0,
    "episode": "Referenced in flashback — Kip was mentioned in multiple episodes including S3E6."
  },
  {
    "id": 192,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the spinoff show where Joey moves to Los Angeles?",
    "choices": [
      "Joey",
      "Tribbiani",
      "Days of Joey",
      "How You Doin'"
    ],
    "answer": 0,
    "episode": "Joey aired 2004-2006 on NBC, after the Friends finale."
  },
  {
    "id": 193,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "How does Chandler propose to Monica?",
    "choices": [
      "With candles in their apartment",
      "At Central Perk",
      "At a restaurant",
      "On the beach"
    ],
    "answer": 0,
    "episode": "S6E25 — \"The One With the Proposal, Part 2\""
  },
  {
    "id": 194,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Monica's annoying neighbor Mr. Heckles?",
    "choices": [
      "Mr. Heckles",
      "Mr. Higgins",
      "Mr. Hartwell",
      "Mr. Higgs"
    ],
    "answer": 0,
    "episode": "Recurring from S1; dies in S2E3 — \"The One Where Heckles Dies\""
  },
  {
    "id": 195,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Joey's agent Estelle Leonard?",
    "choices": [
      "June Gable",
      "Estelle Harris",
      "Doris Roberts",
      "Liz Sheridan"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 196,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "Where do Chandler and Monica buy their house at the end of the series?",
    "choices": [
      "Westchester (a suburb)",
      "Long Island",
      "New Jersey",
      "Connecticut"
    ],
    "answer": 0,
    "episode": "Established S10 — they move to Westchester."
  },
  {
    "id": 197,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the first major secret romance that the gang struggles to keep hidden in Season 5?",
    "choices": [
      "Monica and Chandler dating",
      "Phoebe and Joey",
      "Ross and Elizabeth",
      "Rachel and Tag"
    ],
    "answer": 0,
    "episode": "Begins S4 finale; secret kept through Season 5 \"The One Where Everybody Finds Out\""
  },
  {
    "id": 198,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What classic Friends episode revolves around everyone finding out about Monica and Chandler?",
    "choices": [
      "The One Where Everybody Finds Out",
      "The One With the Secret",
      "The One About Monica",
      "The One With the Big Reveal"
    ],
    "answer": 0,
    "episode": "S5E14 — \"The One Where Everybody Finds Out\""
  },
  {
    "id": 199,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "What musical instrument does Phoebe play?",
    "choices": [
      "Acoustic guitar",
      "Piano",
      "Violin",
      "Banjo"
    ],
    "answer": 0,
    "episode": "Established throughout — Phoebe plays guitar at Central Perk."
  },
  {
    "id": 200,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "easy",
    "points": 1,
    "q": "How do the friends typically greet each other when entering Central Perk?",
    "choices": [
      "Hey",
      "Hi",
      "Hello",
      "What's up"
    ],
    "answer": 0,
    "episode": "Established throughout — \"Hey\" is the recurring catchphrase greeting."
  },
  {
    "id": 201,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What field does Chandler work in for most of the series — a job no one can ever explain?",
    "choices": [
      "Statistical analysis and data reconfiguration",
      "Marketing",
      "Accounting",
      "Computer programming"
    ],
    "answer": 0,
    "episode": "Established S1; immortalized in S4E12 \"The One With the Embryos\""
  },
  {
    "id": 202,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "In the lightning-round trivia game, what word does Rachel invent when guessing Chandler's job?",
    "choices": [
      "Transpondster",
      "Reconfiguratist",
      "Statistitor",
      "Dataniator"
    ],
    "answer": 0,
    "episode": "S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 203,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Ross dress up as to teach Ben about Hanukkah?",
    "choices": [
      "The Holiday Armadillo",
      "Santa Claus",
      "A dreidel",
      "Hanukkah Harry"
    ],
    "answer": 0,
    "episode": "S7E10 — \"The One With the Holiday Armadillo\""
  },
  {
    "id": 204,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Ross call his (notoriously bad) keyboard music style?",
    "choices": [
      "Sound",
      "Synth",
      "Art",
      "Vibe"
    ],
    "answer": 0,
    "episode": "S4E19 — \"The One With All the Haste\" / Ross's keyboard playing referenced multiple times."
  },
  {
    "id": 205,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Where do Ross and Rachel accidentally get married?",
    "choices": [
      "Las Vegas",
      "Atlantic City",
      "Reno",
      "Honolulu"
    ],
    "answer": 0,
    "episode": "S5E24 — \"The One in Vegas, Part 2\""
  },
  {
    "id": 206,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What was originally going to be the title of Phoebe's signature song?",
    "choices": [
      "Smelly Dog",
      "Stinky Cat",
      "Crazy Underwear",
      "Sticky Shoes"
    ],
    "answer": 0,
    "episode": "S2E6 — \"The One with the Baby on the Bus\" (writer Betsy Borns originally based it on her own smelly dog)"
  },
  {
    "id": 207,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Monica's much-older boyfriend, Richard Burke, the ophthalmologist?",
    "choices": [
      "Tom Selleck",
      "Jon Lovitz",
      "Bruce Willis",
      "Charlie Sheen"
    ],
    "answer": 0,
    "episode": "Recurring from S2 — Tom Selleck as Richard Burke."
  },
  {
    "id": 208,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Janice — Chandler's nasally-voiced on-and-off girlfriend?",
    "choices": [
      "Maggie Wheeler",
      "Megan Mullally",
      "Helen Hunt",
      "Sandra Bernhard"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 209,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Joey famously refuse to do, even for the people he loves?",
    "choices": [
      "Share food",
      "Lie",
      "Wake up early",
      "Skip a meal"
    ],
    "answer": 0,
    "episode": "S10E9 — \"The One With Rachel's Phone Number\" (Joey doesn't share food!)"
  },
  {
    "id": 210,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Whose family recipe does Phoebe spend an episode trying to recover, only to discover it's a famous brand?",
    "choices": [
      "Nestlé Toll House chocolate chip cookies",
      "Pillsbury cookies",
      "Oreo cookies",
      "Famous Amos cookies"
    ],
    "answer": 0,
    "episode": "S7E3 — \"The One With Phoebe's Cookies\""
  },
  {
    "id": 211,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the woman Ross marries in London?",
    "choices": [
      "Emily",
      "Elizabeth",
      "Mona",
      "Julie"
    ],
    "answer": 0,
    "episode": "S4E23-24 — \"The One With Ross's Wedding\""
  },
  {
    "id": 212,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Chandler's middle name?",
    "choices": [
      "Muriel",
      "Mason",
      "Maurice",
      "Maxwell"
    ],
    "answer": 0,
    "episode": "Revealed in S2E5 — \"The One With Five Steaks and an Eggplant\""
  },
  {
    "id": 213,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who lives in the apartment downstairs from Monica and Rachel and complains about noise (until his death)?",
    "choices": [
      "Mr. Heckles",
      "Mr. Treeger",
      "Mr. Geller",
      "Mr. Sandelman"
    ],
    "answer": 0,
    "episode": "S1 onward — dies S2E3 \"The One Where Heckles Dies\""
  },
  {
    "id": 214,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Phoebe's husband, Mike Hannigan?",
    "choices": [
      "Paul Rudd",
      "Hank Azaria",
      "Jon Favreau",
      "Ben Stiller"
    ],
    "answer": 0,
    "episode": "Recurring from S9 onward."
  },
  {
    "id": 215,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Ross try to whiten that goes catastrophically wrong before a date?",
    "choices": [
      "His teeth",
      "His skin",
      "His shirts",
      "His shoes"
    ],
    "answer": 0,
    "episode": "S6E8 — \"The One With Ross's Teeth\""
  },
  {
    "id": 216,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "How do the boys win Monica and Rachel's apartment in Season 4?",
    "choices": [
      "Through a trivia game",
      "Through a poker game",
      "Through a bet at a basketball game",
      "Through a game of darts"
    ],
    "answer": 0,
    "episode": "S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 217,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who does Phoebe carry as a surrogate, giving birth to triplets?",
    "choices": [
      "Her brother Frank Jr. and his wife Alice",
      "Her sister Ursula",
      "Monica and Chandler",
      "A stranger"
    ],
    "answer": 0,
    "episode": "S4E12 onward; born S5E3 \"The One Hundredth\""
  },
  {
    "id": 218,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "How many times is Ross divorced by the end of the series?",
    "choices": [
      "Three times",
      "Two times",
      "Four times",
      "Once"
    ],
    "answer": 0,
    "episode": "Carol (S1), Emily (S5), Rachel-Vegas (S6) — three divorces total."
  },
  {
    "id": 219,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is \"Ugly Naked Guy\"?",
    "choices": [
      "The naked man visible through the gang's window across the street",
      "Mr. Heckles' nephew",
      "Chandler's old neighbor",
      "Joey's audition reject"
    ],
    "answer": 0,
    "episode": "Recurring from S1 — the naked man across the street whom they spy on."
  },
  {
    "id": 220,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who pees on Monica's leg after she's stung by a jellyfish?",
    "choices": [
      "Joey",
      "Ross",
      "Chandler",
      "Phoebe"
    ],
    "answer": 0,
    "episode": "S4E1 — \"The One With the Jellyfish\""
  },
  {
    "id": 221,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who puts a raw turkey on his head to make Monica laugh?",
    "choices": [
      "Chandler",
      "Joey",
      "Ross",
      "Mike"
    ],
    "answer": 0,
    "episode": "S5E8 — \"The One With All the Thanksgivings\" — though Joey gets his head stuck in the turkey in this episode, Chandler later puts the turkey on his head as a callback in S6E9 to recreate the bit for Monica."
  },
  {
    "id": 222,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "How many pages was Rachel's letter to Ross?",
    "choices": [
      "18 pages, front and back",
      "10 pages, front only",
      "20 pages, front and back",
      "12 pages, front only"
    ],
    "answer": 0,
    "episode": "S4E1 — \"The One With the Jellyfish\""
  },
  {
    "id": 223,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the name of the Geller family Thanksgiving football game?",
    "choices": [
      "The Geller Bowl",
      "The Geller Cup",
      "The Geller Trophy",
      "Geller Football"
    ],
    "answer": 0,
    "episode": "S3E9 — \"The One With the Football\""
  },
  {
    "id": 224,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What brand offers Rachel a dream job in Paris near the end of the series?",
    "choices": [
      "Louis Vuitton",
      "Chanel",
      "Yves Saint Laurent",
      "Christian Dior"
    ],
    "answer": 0,
    "episode": "S10 — \"The One With Rachel's Going Away Party\""
  },
  {
    "id": 225,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What are the names of Phoebe's triplets?",
    "choices": [
      "Frank Jr. Jr., Leslie, and Chandler",
      "Frank, Frank Jr., and Frankie",
      "Leslie, Frank, and Phoebe",
      "Frank, Chandler, and Lisa"
    ],
    "answer": 0,
    "episode": "S5E3 — \"The One Hundredth\""
  },
  {
    "id": 226,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Joey's full legal name?",
    "choices": [
      "Joseph Francis Tribbiani Jr.",
      "Joseph Anthony Tribbiani",
      "Joey Vincenzo Tribbiani",
      "Joseph Michael Tribbiani"
    ],
    "answer": 0,
    "episode": "Established throughout the series."
  },
  {
    "id": 227,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Chandler's mother's name?",
    "choices": [
      "Nora Bing",
      "Nina Bing",
      "Norma Bing",
      "Nancy Bing"
    ],
    "answer": 0,
    "episode": "Recurring throughout — Nora Bing, played by Morgan Fairchild."
  },
  {
    "id": 228,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Chandler's drag-queen father, Charles Bing / Helena Handbasket?",
    "choices": [
      "Kathleen Turner",
      "Tilda Swinton",
      "Glenn Close",
      "Sigourney Weaver"
    ],
    "answer": 0,
    "episode": "Recurring from S7 — Kathleen Turner."
  },
  {
    "id": 229,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Where do Chandler and Monica first meet?",
    "choices": [
      "At a Thanksgiving dinner when Monica was a teenager",
      "At college",
      "At Joey's apartment",
      "At Central Perk"
    ],
    "answer": 0,
    "episode": "S5E8 — \"The One With All the Thanksgivings\""
  },
  {
    "id": 230,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "How does Chandler lose a toe in a Thanksgiving flashback?",
    "choices": [
      "Monica drops a knife on it",
      "He cuts it shaving",
      "He drops a turkey on it",
      "He stubs it on furniture"
    ],
    "answer": 0,
    "episode": "S5E8 — \"The One With All the Thanksgivings\""
  },
  {
    "id": 231,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Joey's detective character on the show \"Mac and C.H.E.E.S.E.\"?",
    "choices": [
      "Mac Machiavelli",
      "Mac Mancuso",
      "Mac McCall",
      "Mac Marino"
    ],
    "answer": 0,
    "episode": "S6E22 — \"The One With the Joke\" / Mac and C.H.E.E.S.E. storyline runs in S6E22 / S7E15"
  },
  {
    "id": 232,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Estelle Leonard?",
    "choices": [
      "Joey's chain-smoking agent",
      "Phoebe's grandmother",
      "Ross's coworker",
      "Rachel's boss"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — played by June Gable."
  },
  {
    "id": 233,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Joey's stuffed penguin?",
    "choices": [
      "Hugsy",
      "Buddy",
      "Pengu",
      "Cutesy"
    ],
    "answer": 0,
    "episode": "First seen in S7E8 — \"The One Where Chandler Doesn't Like Dogs\""
  },
  {
    "id": 234,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the title of the final episode of the series?",
    "choices": [
      "The Last One",
      "The One Where It All Ends",
      "Goodbye Friends",
      "The Finale"
    ],
    "answer": 0,
    "episode": "S10E17-18 — \"The Last One, Part 1 & 2\""
  },
  {
    "id": 235,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who co-created Friends with David Crane and Kevin S. Bright?",
    "choices": [
      "Marta Kauffman",
      "Larry David",
      "Mike Judge",
      "Diane English"
    ],
    "answer": 0,
    "episode": "Creators of the series — Crane, Kauffman, and Bright."
  },
  {
    "id": 236,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What name does Phoebe legally change her name to in Season 10?",
    "choices": [
      "Princess Consuela Banana-Hammock",
      "Princess Buttercup",
      "Princess Catalina",
      "Empress Phoebe"
    ],
    "answer": 0,
    "episode": "S10E14 — \"The One With Princess Consuela\""
  },
  {
    "id": 237,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What name does Mike then jokingly choose for himself in retaliation?",
    "choices": [
      "Crap Bag",
      "Bag Of Crap",
      "Trash Guy",
      "Stinky Pants"
    ],
    "answer": 0,
    "episode": "S10E14 — \"The One With Princess Consuela\""
  },
  {
    "id": 238,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "How many sisters does Joey have?",
    "choices": [
      "Seven",
      "Five",
      "Six",
      "Eight"
    ],
    "answer": 0,
    "episode": "Established S1 — Joey has seven sisters."
  },
  {
    "id": 239,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What names do Monica and Chandler give the twins they adopt in the finale?",
    "choices": [
      "Jack and Erica",
      "Jack and Emma",
      "Frank and Erica",
      "Ben and Emma"
    ],
    "answer": 0,
    "episode": "S10E17-18 — \"The Last One\""
  },
  {
    "id": 240,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Phoebe's twin sister Ursula?",
    "choices": [
      "Lisa Kudrow (in dual role)",
      "A different actress",
      "Helen Hunt",
      "Annabeth Gish"
    ],
    "answer": 0,
    "episode": "Lisa Kudrow plays both — Ursula first appears in Mad About You; her character crosses over to Friends."
  },
  {
    "id": 241,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Joey's nemesis-turned-roommate Janine, the Australian dancer?",
    "choices": [
      "Elle Macpherson",
      "Kelly Macpherson",
      "Cindy Crawford",
      "Heidi Klum"
    ],
    "answer": 0,
    "episode": "Recurring in S6 — Elle Macpherson as Janine."
  },
  {
    "id": 242,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What real-life A-list actor plays movie star Richard Crosby, Joey's drunken co-star in the wedding-finale arc?",
    "choices": [
      "Gary Oldman",
      "Tom Hanks",
      "Robert De Niro",
      "Bill Murray"
    ],
    "answer": 0,
    "episode": "S7E23-24 / S8E1 — Gary Oldman as Richard Crosby."
  },
  {
    "id": 243,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The One With No One's Ready,\" what does Joey wear that famously crosses over into Chandler's drawers?",
    "choices": [
      "Every single piece of Chandler's clothing at once",
      "Chandler's underwear",
      "Chandler's tuxedo",
      "Chandler's bathrobe"
    ],
    "answer": 0,
    "episode": "S3E2 — \"The One Where No One's Ready\""
  },
  {
    "id": 244,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Joey say while wearing all of Chandler's clothes?",
    "choices": [
      "Could I BE wearing any more clothes?",
      "I'm Chandler now!",
      "How do I look?",
      "Doesn't this fit?"
    ],
    "answer": 0,
    "episode": "S3E2 — \"The One Where No One's Ready\""
  },
  {
    "id": 245,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What metaphor does Phoebe use to describe Ross and Rachel — saying they're meant for each other?",
    "choices": [
      "They're lobsters (lobsters mate for life)",
      "They're swans",
      "They're penguins",
      "They're doves"
    ],
    "answer": 0,
    "episode": "S2E14 — \"The One With the Prom Video\""
  },
  {
    "id": 246,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "In \"The One With the Prom Video,\" what shocks the gang when they watch the old VHS tape Ross is shown in?",
    "choices": [
      "He almost took Rachel to prom when her date was running late",
      "Ross was a really good dancer",
      "Monica was thin then",
      "Joey appeared as an extra"
    ],
    "answer": 0,
    "episode": "S2E14 — \"The One With the Prom Video\""
  },
  {
    "id": 247,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the rival musician who replaces Phoebe at Central Perk?",
    "choices": [
      "Stephanie Schiffer (played by Chrissie Hynde of The Pretenders)",
      "Stevie Schimmer",
      "Sarah Spitalny",
      "Sandy Stratton"
    ],
    "answer": 0,
    "episode": "S2E6 — \"The One with the Baby on the Bus\""
  },
  {
    "id": 248,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "In what city does Ross's wedding to Emily take place?",
    "choices": [
      "London",
      "Paris",
      "Rome",
      "Edinburgh"
    ],
    "answer": 0,
    "episode": "S4E23-24 — \"The One With Ross's Wedding, Parts 1 & 2\""
  },
  {
    "id": 249,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What name does Chandler famously yell as a defense after Ross uses Rachel's name at the altar?",
    "choices": [
      "Ross blames it on his nervousness and tries to continue with Emily",
      "Rachel!",
      "Help!",
      "It's the speeches!"
    ],
    "answer": 0,
    "episode": "S4E24 — \"The One With Ross's Wedding, Part 2\""
  },
  {
    "id": 250,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Rachel's first big love interest at her fashion job after Ralph Lauren?",
    "choices": [
      "Tag Jones (her assistant)",
      "Mark Robinson",
      "Joshua",
      "Russ"
    ],
    "answer": 0,
    "episode": "S7 — Tag Jones, played by Eddie Cahill."
  },
  {
    "id": 251,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Tag, Rachel's young assistant-turned-boyfriend?",
    "choices": [
      "Eddie Cahill",
      "Eric Balfour",
      "Chad Michael Murray",
      "Bryan Greenberg"
    ],
    "answer": 0,
    "episode": "Recurring S7."
  },
  {
    "id": 252,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Ross spray on himself before a date that turns his teeth blue under UV light?",
    "choices": [
      "Whitening solution that he leaves on too long, turning his teeth glow-in-the-dark",
      "Self-tanner",
      "Cologne",
      "Hair dye"
    ],
    "answer": 0,
    "episode": "S6E8 — \"The One With Ross's Teeth\""
  },
  {
    "id": 253,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Ross plead with Rachel after she discovers he slept with Chloe — the famous defense he repeats throughout the series?",
    "choices": [
      "WE WERE ON A BREAK!",
      "It was a mistake!",
      "I love you!",
      "I'm sorry!"
    ],
    "answer": 0,
    "episode": "S3E16 — \"The One With the Morning After\""
  },
  {
    "id": 254,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the woman Ross sleeps with the night he and Rachel \"take a break\"?",
    "choices": [
      "Chloe (the copy place girl)",
      "Mona",
      "Bonnie",
      "Elizabeth"
    ],
    "answer": 0,
    "episode": "S3E15-16 — \"The One Where Ross and Rachel Take a Break\""
  },
  {
    "id": 255,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Mark — the man Ross is jealous of, accusing Rachel of cheating with?",
    "choices": [
      "Mark Robinson, Rachel's coworker at Bloomingdale's",
      "Mark Hutchinson",
      "Mark Davis",
      "Mark Cosgrove"
    ],
    "answer": 0,
    "episode": "Recurring S3 — Mark Robinson, played by Steven Eckholdt."
  },
  {
    "id": 256,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Rachel's secret-but-actual favorite movie (as revealed in the trivia game)?",
    "choices": [
      "Weekend at Bernie's",
      "Dangerous Liaisons",
      "Pretty Woman",
      "When Harry Met Sally"
    ],
    "answer": 0,
    "episode": "S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 257,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Joey's imaginary childhood friend?",
    "choices": [
      "Maurice (the space cowboy)",
      "Marvin",
      "Mickey",
      "Marvis"
    ],
    "answer": 0,
    "episode": "S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 258,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Whose name is on Chandler's TV Guide subscription label that's a running gag in the show?",
    "choices": [
      "Miss Chanandler Bong",
      "Chandler Bing Jr.",
      "Mr. Chanandler",
      "Bing Chandler"
    ],
    "answer": 0,
    "episode": "S4E12 — \"The One With the Embryos\""
  },
  {
    "id": 259,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Pete Becker, Monica's millionaire boyfriend who wants to become Ultimate Fighting Champion?",
    "choices": [
      "Jon Favreau",
      "Jeff Goldblum",
      "Steve Carell",
      "Ben Stiller"
    ],
    "answer": 0,
    "episode": "Recurring S3 — Jon Favreau."
  },
  {
    "id": 260,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Monica's first major restaurant job that catapults her career?",
    "choices": [
      "Allesandro's",
      "Javu",
      "Cibo",
      "The Moondance Diner"
    ],
    "answer": 0,
    "episode": "S6E12 — \"The One With the Joke\" / S6E10 — Monica becomes head chef at Allesandro's."
  },
  {
    "id": 261,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Which actress plays Rachel's younger sister Jill?",
    "choices": [
      "Reese Witherspoon",
      "Christina Applegate",
      "Cameron Diaz",
      "Winona Ryder"
    ],
    "answer": 0,
    "episode": "S6E13-14 — \"The One With Rachel's Sister\""
  },
  {
    "id": 262,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Which actress plays Rachel's OTHER sister, Amy?",
    "choices": [
      "Christina Applegate",
      "Reese Witherspoon",
      "Marisa Tomei",
      "Cameron Diaz"
    ],
    "answer": 0,
    "episode": "S9E8 / S10E5 — Christina Applegate won an Emmy for the role."
  },
  {
    "id": 263,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Which actress plays Ross's second wife, Emily?",
    "choices": [
      "Helen Baxendale",
      "Sarah Ferguson",
      "Kate Beckinsale",
      "Catherine Zeta-Jones"
    ],
    "answer": 0,
    "episode": "Recurring S4-S5."
  },
  {
    "id": 264,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What's the final line of the series — Rachel's announcement to Ross?",
    "choices": [
      "I got off the plane",
      "I'm staying",
      "I love you",
      "I came back"
    ],
    "answer": 0,
    "episode": "S10E18 — \"The Last One, Part 2\""
  },
  {
    "id": 265,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is Phoebe's mother's real first name (her birth mother, not adoptive)?",
    "choices": [
      "Phoebe Abbott (her birth mother shares her name)",
      "Lily",
      "Frances",
      "Helen"
    ],
    "answer": 0,
    "episode": "S3E25 — \"The One at the Beach\" — Phoebe meets her birth mother Phoebe Abbott."
  },
  {
    "id": 266,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Phoebe Abbott, Phoebe's birth mother?",
    "choices": [
      "Teri Garr",
      "Susan Sarandon",
      "Kathleen Turner",
      "Glenn Close"
    ],
    "answer": 0,
    "episode": "S3E25 — \"The One at the Beach\" / recurring."
  },
  {
    "id": 267,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Ross's girlfriend Julie, who he dates between Carol and Rachel?",
    "choices": [
      "Lauren Tom",
      "Sandra Oh",
      "Tia Carrere",
      "Ming-Na Wen"
    ],
    "answer": 0,
    "episode": "Recurring S2 — Julie, met on a paleontology trip in China."
  },
  {
    "id": 268,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Mr. Heckles, the downstairs neighbor?",
    "choices": [
      "Larry Hankin",
      "Jonathan Banks",
      "Tom Bower",
      "M. Emmet Walsh"
    ],
    "answer": 0,
    "episode": "Recurring S1-S2."
  },
  {
    "id": 269,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Joey's hand-twin Cassie?",
    "choices": [
      "Distractor — no such storyline; it was Marc that was the hand-twin",
      "Sarah Chalke",
      "Kate Hudson",
      "Anna Faris"
    ],
    "answer": 0,
    "episode": "Hand twin storyline is actually a different episode; this is a distractor question."
  },
  {
    "id": 270,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Charlie Wheeler, Ross's paleontologist girlfriend in Season 9?",
    "choices": [
      "Aisha Tyler",
      "Gabrielle Union",
      "Halle Berry",
      "Sanaa Lathan"
    ],
    "answer": 0,
    "episode": "Recurring S9."
  },
  {
    "id": 271,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Phoebe's half-brother Frank Jr., father of her surrogate triplets?",
    "choices": [
      "Giovanni Ribisi",
      "Hank Azaria",
      "Steve Zahn",
      "David Spade"
    ],
    "answer": 0,
    "episode": "Recurring from S2 onward."
  },
  {
    "id": 272,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Frank Jr.'s much-older wife Alice Knight?",
    "choices": [
      "Debra Jo Rupp",
      "Jane Lynch",
      "Doris Roberts",
      "Estelle Harris"
    ],
    "answer": 0,
    "episode": "Recurring from S3 onward — Alice Knight, the home-ec teacher."
  },
  {
    "id": 273,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the production company that produced Friends?",
    "choices": [
      "Bright/Kauffman/Crane Productions",
      "Universal Television",
      "Paramount Television",
      "Warner Bros. Television"
    ],
    "answer": 0,
    "episode": "Show production credit — Bright/Kauffman/Crane Productions in association with Warner Bros. Television."
  },
  {
    "id": 274,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the address of Monica and Rachel's apartment?",
    "choices": [
      "495 Grove Street, Apartment 20 (later 19)",
      "495 Grove Street, Apartment 4A",
      "10 W. 91st St., Apt 5B",
      "521 Grove St."
    ],
    "answer": 0,
    "episode": "Established multiple times throughout the series."
  },
  {
    "id": 275,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What was Ross and Monica's grandmother's name (the one whose death they attend in Season 1)?",
    "choices": [
      "Althea Geller",
      "Esther Geller",
      "Eleanor Geller",
      "Ida Geller"
    ],
    "answer": 0,
    "episode": "S1E8 — \"The One Where Nana Dies Twice\""
  },
  {
    "id": 276,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Ross's monkey?",
    "choices": [
      "Marcel",
      "Mr. Mittens",
      "Mocha",
      "Maurice"
    ],
    "answer": 0,
    "episode": "Marcel debuts in S1E10 \"The One With the Monkey\""
  },
  {
    "id": 277,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the title of the alternate-universe episode where everyone's life took a different path?",
    "choices": [
      "The One That Could Have Been (Parts 1 & 2)",
      "The Alternate Reality",
      "What If",
      "The Other Lives"
    ],
    "answer": 0,
    "episode": "S6E15-16 — \"The One That Could Have Been, Parts 1 & 2\""
  },
  {
    "id": 278,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Rachel's father Dr. Leonard Green?",
    "choices": [
      "Ron Leibman",
      "Charles Durning",
      "Robert Klein",
      "Hal Holbrook"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 279,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Rachel's mother Sandra Green?",
    "choices": [
      "Marlo Thomas",
      "Christina Pickles",
      "Doris Roberts",
      "Linda Hamilton"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 280,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Ross and Monica's father Jack Geller?",
    "choices": [
      "Elliott Gould",
      "Charles Durning",
      "Hal Holbrook",
      "Carl Reiner"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 281,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Ross and Monica's mother Judy Geller?",
    "choices": [
      "Christina Pickles",
      "Marlo Thomas",
      "Doris Roberts",
      "Carol Kane"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 282,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "On what date did the Friends finale (\"The Last One\") originally air?",
    "choices": [
      "May 6, 2004",
      "May 13, 2004",
      "April 29, 2004",
      "May 20, 2004"
    ],
    "answer": 0,
    "episode": "S10E17-18 — final broadcast."
  },
  {
    "id": 283,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who directed the most episodes of Friends across the series?",
    "choices": [
      "Kevin S. Bright",
      "James Burrows",
      "Gail Mancuso",
      "David Crane"
    ],
    "answer": 0,
    "episode": "Series production credit — Kevin S. Bright was executive producer and most frequent director."
  },
  {
    "id": 284,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What was Friends' original working title before it became Friends?",
    "choices": [
      "Insomnia Café",
      "Six of One",
      "Friends Like Us",
      "All of the above were considered titles"
    ],
    "answer": 3,
    "episode": "Pre-production — Insomnia Café was the original, then Six of One, then Friends Like Us, then Friends."
  },
  {
    "id": 285,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of S3E15 where Ross and Rachel decide to \"take a break\"?",
    "choices": [
      "The One Where Ross and Rachel Take a Break",
      "The One Where They Take a Break",
      "The One With the Break",
      "The One With the Break-Up"
    ],
    "answer": 0,
    "episode": "S3E15 — original air date Feb 13, 1997."
  },
  {
    "id": 286,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Stephanie Schiffer, the professional musician who briefly replaces Phoebe at Central Perk?",
    "choices": [
      "Chrissie Hynde (of The Pretenders)",
      "Sheryl Crow",
      "Stevie Nicks",
      "Joan Jett"
    ],
    "answer": 0,
    "episode": "S2E6 — \"The One With the Baby on the Bus\""
  },
  {
    "id": 287,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Joey's identical hand-twin?",
    "choices": [
      "Carl (no shared name — he's just \"Joey's hand-twin\")",
      "Carl",
      "Jimmy",
      "Frank"
    ],
    "answer": 1,
    "episode": "S6E22 — \"The One Where Paul's the Man\" / hand-twin storyline establishes Carl."
  },
  {
    "id": 288,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Chandler's college girlfriend who Joey accidentally hits on first?",
    "choices": [
      "Aisha Tyler (Charlie) is a different storyline; for Chandler it's Yasmine Bleeth",
      "Yasmine Bleeth",
      "Nia Long",
      "Sarah Lawrence"
    ],
    "answer": 0,
    "episode": "This is a distractor question with a complex storyline reference."
  },
  {
    "id": 289,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the Season 5 episode where the gang spends the holidays in New York and Ross dresses up?",
    "choices": [
      "The One With the Holiday Armadillo",
      "The One With the Christmas Tree",
      "The One With the Mistletoe",
      "The One With the New Year"
    ],
    "answer": 0,
    "episode": "S7E10 — \"The One With the Holiday Armadillo\""
  },
  {
    "id": 290,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "On what date did the Friends Pilot (\"The One Where Monica Gets a New Roommate\") originally air?",
    "choices": [
      "September 22, 1994",
      "October 6, 1994",
      "September 15, 1994",
      "September 29, 1994"
    ],
    "answer": 0,
    "episode": "S1E1 — original air date."
  },
  {
    "id": 291,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "How many total episodes of Friends were produced?",
    "choices": [
      "236",
      "200",
      "180",
      "250"
    ],
    "answer": 0,
    "episode": "10 seasons; 236 episodes total."
  },
  {
    "id": 292,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the name of Ross's pet monkey Marcel's stand-in / understudy on the show?",
    "choices": [
      "Katie (the actual capuchin who played Marcel)",
      "Bubbles",
      "Mojo",
      "Spike"
    ],
    "answer": 0,
    "episode": "Behind-the-scenes — Katie the capuchin played Marcel."
  },
  {
    "id": 293,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Chandler's father Charles' Las Vegas drag show?",
    "choices": [
      "Viva Las Gay-gas",
      "Drag Race Vegas",
      "Bing Bang Boom",
      "Sin City Sisters"
    ],
    "answer": 0,
    "episode": "S7E22 — \"The One With Chandler's Dad\""
  },
  {
    "id": 294,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of Phoebe's twin sister Ursula's porn-name alias?",
    "choices": [
      "Phoebe Buffay (Ursula used her sister's name)",
      "Ursula Devil",
      "Pippa Pink",
      "Phoebe Loose"
    ],
    "answer": 0,
    "episode": "S4E14 — \"The One With Joey's Dirty Day\" / Ursula's porn career."
  },
  {
    "id": 295,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Joey's roommate Janine, the Australian dancer (correctly this time, as she's listed earlier as well)?",
    "choices": [
      "Elle Macpherson",
      "Cindy Crawford",
      "Heidi Klum",
      "Naomi Campbell"
    ],
    "answer": 0,
    "episode": "S6 — Janine Lecroix, played by Elle Macpherson."
  },
  {
    "id": 296,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What does Chandler refuse to do at his and Monica's wedding, panicking and running away?",
    "choices": [
      "He runs away from the ceremony and Ross has to find him",
      "He skips the rehearsal dinner",
      "He refuses to say his vows",
      "He hides in the bathroom"
    ],
    "answer": 0,
    "episode": "S7E23-24 — \"The One With Monica and Chandler's Wedding\""
  },
  {
    "id": 297,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the Season 5 episode where the gang discovers Monica and Chandler's secret relationship?",
    "choices": [
      "The One Where Everybody Finds Out",
      "The One With the Secret",
      "The One About Monica and Chandler",
      "The One Where They All Know"
    ],
    "answer": 0,
    "episode": "S5E14 — original air date Feb 11, 1999."
  },
  {
    "id": 298,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "In what season does Joey move to Los Angeles for the spinoff?",
    "choices": [
      "Season 10 finale (then spinoff begins)",
      "Season 9",
      "Season 8 finale",
      "After Season 10 in Joey series"
    ],
    "answer": 0,
    "episode": "Joey moves to LA after the Friends finale; the spinoff Joey premiered Sept 9, 2004."
  },
  {
    "id": 299,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Janice's husband at one point, an annoying voice match for her?",
    "choices": [
      "No husband — Janice marries Sid, the mattress king (off-screen), and later remarries",
      "Mr. Heckles",
      "Estelle's brother",
      "Gunther"
    ],
    "answer": 0,
    "episode": "Janice's marital history is referenced multiple times; Sid the mattress king is mentioned."
  },
  {
    "id": 300,
    "show": "friends",
    "showLabel": "Friends",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of S2E14 where the famous \"lobster\" line originates?",
    "choices": [
      "The One With the Prom Video",
      "The One With the Lobster",
      "The One Where Phoebe Speaks",
      "The One About Rachel"
    ],
    "answer": 0,
    "episode": "S2E14 — original air date Feb 1, 1996."
  },
  {
    "id": 301,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What's the name of the paper company at the center of the show?",
    "choices": [
      "Dunder Mifflin",
      "Sabre",
      "Vance Refrigeration",
      "Schrute Farms"
    ],
    "answer": 0,
    "episode": "Established in S1E1 — \"Pilot\""
  },
  {
    "id": 302,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "In what Pennsylvania city is the branch located?",
    "choices": [
      "Pittsburgh",
      "Scranton",
      "Philadelphia",
      "Harrisburg"
    ],
    "answer": 1,
    "episode": "Recurring setting — established from S1E1 \"Pilot.\""
  },
  {
    "id": 303,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Michael Scott?",
    "choices": [
      "Will Ferrell",
      "Steve Carell",
      "Bob Odenkirk",
      "Rainn Wilson"
    ],
    "answer": 1,
    "episode": "Seasons 1–7 lead role."
  },
  {
    "id": 304,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Dwight's last name?",
    "choices": [
      "Schrute",
      "Halpert",
      "Bratton",
      "Howard"
    ],
    "answer": 0,
    "episode": "Established in S1E1 \"Pilot.\""
  },
  {
    "id": 305,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What kind of farm does Dwight own and operate as a side business?",
    "choices": [
      "A dairy farm",
      "A beet farm and bed and breakfast",
      "A pig farm",
      "An apple orchard"
    ],
    "answer": 1,
    "episode": "Recurring — Schrute Farms is featured prominently in S4E14 \"Money\" and throughout."
  },
  {
    "id": 306,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Jim's longtime crush — and later wife?",
    "choices": [
      "Karen",
      "Pam",
      "Erin",
      "Holly"
    ],
    "answer": 1,
    "episode": "Series-long relationship established from S1E1 \"Pilot.\""
  },
  {
    "id": 307,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Where does Jim propose to Pam?",
    "choices": [
      "The office parking lot",
      "A gas station in the rain, halfway between Scranton and NYC",
      "Schrute Farms",
      "Niagara Falls"
    ],
    "answer": 1,
    "episode": "S5E1 — \"Weight Loss\""
  },
  {
    "id": 308,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Where do Jim and Pam get married?",
    "choices": [
      "Scranton City Hall",
      "Niagara Falls (on the Maid of the Mist)",
      "Dunder Mifflin's parking lot",
      "Las Vegas"
    ],
    "answer": 1,
    "episode": "S6E4 — \"Niagara\""
  },
  {
    "id": 309,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What's the name of Michael's signature catchphrase, repeated whenever someone says something that could be sexual?",
    "choices": [
      "Oh snap!",
      "That's what she said.",
      "Boom!",
      "Classic."
    ],
    "answer": 1,
    "episode": "Recurring throughout the series; established in early Season 2."
  },
  {
    "id": 310,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Dwight Schrute?",
    "choices": [
      "John Krasinski",
      "Rainn Wilson",
      "B.J. Novak",
      "Ed Helms"
    ],
    "answer": 1,
    "episode": "Series-long casting fact."
  },
  {
    "id": 311,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the warehouse worker who later becomes Pam's first fiancé before Jim?",
    "choices": [
      "Roy",
      "Mark",
      "Kevin",
      "Stanley"
    ],
    "answer": 0,
    "episode": "Recurring from S1E1 \"Pilot\"; engagement ends in S3."
  },
  {
    "id": 312,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Which character constantly mentions doing crossword puzzles and seems disengaged from everything except going home?",
    "choices": [
      "Creed",
      "Stanley",
      "Toby",
      "Kevin"
    ],
    "answer": 1,
    "episode": "Recurring character trait throughout the series."
  },
  {
    "id": 313,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the corporate-mandated HR rep that Michael openly dislikes?",
    "choices": [
      "Toby",
      "Holly",
      "Jan",
      "David"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series; Michael's hatred of Toby is a running gag."
  },
  {
    "id": 314,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What instrument does Andy famously play and sing along with?",
    "choices": [
      "Guitar",
      "Banjo",
      "Both — but he's most associated with the banjo",
      "Piano"
    ],
    "answer": 2,
    "episode": "Recurring — Andy plays both, but the banjo is his signature starting in Season 5."
  },
  {
    "id": 315,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Where did Andy go to college (and never stops mentioning)?",
    "choices": [
      "Yale",
      "Harvard",
      "Cornell",
      "Penn"
    ],
    "answer": 2,
    "episode": "Recurring throughout the series — his Cornell pride is a constant running joke."
  },
  {
    "id": 316,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the awkward warehouse worker / forklift operator with a chunky chocolate-chip cookie obsession and a famous chili spill?",
    "choices": [
      "Kevin",
      "Stanley",
      "Darryl",
      "Creed"
    ],
    "answer": 0,
    "episode": "Recurring — chili spill is in S5E22 \"Casual Friday.\""
  },
  {
    "id": 317,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Michael's company-bestowed yearly award show?",
    "choices": [
      "The Dundies",
      "The Scranton Awards",
      "The Michael Scott Honors",
      "The Paper Awards"
    ],
    "answer": 0,
    "episode": "Introduced in S2E1 — \"The Dundies\""
  },
  {
    "id": 318,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Michael's first long-term, disastrous girlfriend (corporate VP turned candle entrepreneur)?",
    "choices": [
      "Holly",
      "Jan",
      "Carol",
      "Donna"
    ],
    "answer": 1,
    "episode": "Recurring relationship S2–S5."
  },
  {
    "id": 319,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the company that buys Dunder Mifflin in Season 6?",
    "choices": [
      "Staples",
      "Sabre",
      "Bridgeport",
      "Vance"
    ],
    "answer": 1,
    "episode": "S6E18/19 — \"The Banker\" / \"Sabre\""
  },
  {
    "id": 320,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Kevin's last name?",
    "choices": [
      "Malone",
      "Mifflin",
      "Mason",
      "Murphy"
    ],
    "answer": 0,
    "episode": "Established in the cold open / casting throughout the series."
  },
  {
    "id": 321,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the title of the action movie Michael writes, directs, and stars in over a span of 11 years?",
    "choices": [
      "Agent Scarn",
      "Threat Level Midnight",
      "Code Name Scranton",
      "Goldenface"
    ],
    "answer": 1,
    "episode": "S7E17 — \"Threat Level Midnight\" (script first appears in S2E7 \"The Client\")"
  },
  {
    "id": 322,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Michael Scarn's archnemesis in Threat Level Midnight?",
    "choices": [
      "Goldenface (played by Jim)",
      "Samuel L. Chang (played by Ryan)",
      "Cherokee Jack",
      "Dr. Doom"
    ],
    "answer": 0,
    "episode": "S7E17 — \"Threat Level Midnight\""
  },
  {
    "id": 323,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Jan's candle business?",
    "choices": [
      "Serenity by Jan",
      "Jan's Candles",
      "Wick & Wax",
      "Jan Levinson Designs"
    ],
    "answer": 0,
    "episode": "S4E13 — \"Dinner Party\""
  },
  {
    "id": 324,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the song Jan plays repeatedly at the dinner party — written by her ex-assistant?",
    "choices": [
      "That One Night",
      "Hunter's Heart",
      "Forever Yours",
      "When the Lights Go Down"
    ],
    "answer": 0,
    "episode": "S4E13 — \"Dinner Party\""
  },
  {
    "id": 325,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Dwight famously do with the office's CPR dummy?",
    "choices": [
      "Performs a perfect compression count",
      "Cuts its face off to wear as a mask",
      "Throws it out the window",
      "Steals it"
    ],
    "answer": 1,
    "episode": "S5E14 — \"Stress Relief\""
  },
  {
    "id": 326,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What stunt does Dwight pull at the start of \"Stress Relief\" to teach his coworkers about fire safety?",
    "choices": [
      "Sets a small office fire and locks the doors",
      "Pulls the fire alarm during a fake drill",
      "Tests fire extinguishers on Kevin",
      "Burns Michael's foot with a George Foreman grill"
    ],
    "answer": 0,
    "episode": "S5E14 — \"Stress Relief\" (cold open)"
  },
  {
    "id": 327,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "How does Michael burn his foot in the famous Season 2 cold open?",
    "choices": [
      "A waffle iron",
      "A George Foreman grill",
      "A space heater",
      "A toaster"
    ],
    "answer": 1,
    "episode": "S2E12 — \"The Injury\" (he likes bacon waking him up by grilling it next to his bed)"
  },
  {
    "id": 328,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who finally replaces Michael as branch manager near the end of his run (only to disastrously implode and quit)?",
    "choices": [
      "Andy",
      "Deangelo Vickers",
      "Robert California",
      "Nellie Bertram"
    ],
    "answer": 1,
    "episode": "Season 7 finale arc — Deangelo Vickers played by Will Ferrell, departs in S7E25 \"The Inner Circle.\""
  },
  {
    "id": 329,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Andy's a cappella group from Cornell?",
    "choices": [
      "Here Comes Treble",
      "The Pitch-Perfects",
      "Cornellians",
      "The Big Reds"
    ],
    "answer": 0,
    "episode": "Recurring; first appearance S5E18 \"Lecture Circuit, Part 2\" / S6E8 \"Koi Pond.\""
  },
  {
    "id": 330,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Dwight's notorious cousin who runs the beet farm with him?",
    "choices": [
      "Mose",
      "Zeke",
      "Reinhardt",
      "Heinrich"
    ],
    "answer": 0,
    "episode": "Recurring — first appears in S4E1 \"Fun Run\" / S4E2 \"Money.\""
  },
  {
    "id": 331,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is the woman Michael leaves Scranton with at the end of his run?",
    "choices": [
      "Jan",
      "Holly Flax",
      "Erin",
      "Helene"
    ],
    "answer": 1,
    "episode": "S7E22 — \"Goodbye, Michael\""
  },
  {
    "id": 332,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Which Mafia movie does Michael repeatedly reference, often quoting incorrectly?",
    "choices": [
      "Goodfellas",
      "The Godfather",
      "Casino",
      "Scarface"
    ],
    "answer": 1,
    "episode": "Recurring throughout the series — Michael's Godfather references are a running gag."
  },
  {
    "id": 333,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Pam's mother (Helene) end up doing that horrifies Pam?",
    "choices": [
      "Dates Michael",
      "Files a lawsuit",
      "Moves into Pam's apartment",
      "Sleeps with Roy"
    ],
    "answer": 0,
    "episode": "Recurring S6 — culminates in S6E21 \"Happy Hour.\""
  },
  {
    "id": 334,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the name of the customer service rep who later becomes Andy's girlfriend (and eventually marries Pete)?",
    "choices": [
      "Erin",
      "Holly",
      "Pam",
      "Karen"
    ],
    "answer": 0,
    "episode": "Recurring from S5 onward — Erin Hannon, played by Ellie Kemper."
  },
  {
    "id": 335,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is the original branch's accountant trio?",
    "choices": [
      "Angela, Kevin, and Oscar",
      "Stanley, Phyllis, and Kevin",
      "Angela, Pam, and Oscar",
      "Angela, Toby, and Kevin"
    ],
    "answer": 0,
    "episode": "Recurring set composition throughout the series."
  },
  {
    "id": 336,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who does Angela end up marrying (the second time)?",
    "choices": [
      "Dwight Schrute",
      "Andy Bernard",
      "Robert Lipton (the senator)",
      "Phyllis's nephew"
    ],
    "answer": 2,
    "episode": "S8E19 — \"Get the Girl\" engagement; she later marries Dwight in the finale."
  },
  {
    "id": 337,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Michael's small business he briefly runs against Dunder Mifflin?",
    "choices": [
      "The Michael Scott Paper Company",
      "Scott Paper Co.",
      "Scranton Office Solutions",
      "Mifflin & Co."
    ],
    "answer": 0,
    "episode": "Founded in S5E22 — \"Two Weeks\"; arc concludes in S5E26 \"Casual Friday.\""
  },
  {
    "id": 338,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Robert California, the mysterious CEO of Sabre in Season 8?",
    "choices": [
      "James Spader",
      "Ed Helms",
      "Will Ferrell",
      "Robert De Niro"
    ],
    "answer": 0,
    "episode": "First appearance S7E24 \"Search Committee\"; recurring throughout Season 8."
  },
  {
    "id": 339,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the customer that Michael accidentally drives his car into a lake while trying to follow GPS directions?",
    "choices": [
      "He drives into a lake — no specific customer",
      "Bob Vance",
      "Christian",
      "George Foreman"
    ],
    "answer": 0,
    "episode": "S4E1 — \"Money\" (the GPS-into-the-lake moment)"
  },
  {
    "id": 340,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What does Jim wear to the office as a Halloween costume that horrifies HR?",
    "choices": [
      "Three-hole punch Jim (a piece of paper)",
      "Dwight",
      "A book on tape",
      "Just regular clothes"
    ],
    "answer": 0,
    "episode": "Recurring Halloween joke — \"three-hole punch Jim\" S2E5 \"Halloween.\""
  },
  {
    "id": 341,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Jim and Pam's first child?",
    "choices": [
      "Cece",
      "Philip",
      "Emma",
      "Sophie"
    ],
    "answer": 0,
    "episode": "Born in S6E17 — \"The Delivery\""
  },
  {
    "id": 342,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Who replaces Michael as regional manager (for real, long-term) starting in Season 8?",
    "choices": [
      "Andy Bernard",
      "Dwight",
      "Robert California",
      "Ryan"
    ],
    "answer": 0,
    "episode": "Season 8 premiere onward."
  },
  {
    "id": 343,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Stanley's go-to dessert that he never shares?",
    "choices": [
      "Pretzel Day pretzels",
      "His birthday pudding",
      "Chocolate cake",
      "Donuts"
    ],
    "answer": 0,
    "episode": "S3E5 — \"Initiation\" (the iconic Pretzel Day scene)"
  },
  {
    "id": 344,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the name of the office's annual Christmas gift exchange?",
    "choices": [
      "Secret Santa",
      "Yankee Swap",
      "Both A and B — they argue about which to use",
      "Ho Ho Holiday Exchange"
    ],
    "answer": 2,
    "episode": "S2E10 — \"Christmas Party\""
  },
  {
    "id": 345,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "medium",
    "points": 3,
    "q": "Which character runs a side identity-theft scam called Creed Thoughts and has a deeply mysterious backstory?",
    "choices": [
      "Creed Bratton",
      "Toby Flenderson",
      "Meredith Palmer",
      "Phyllis Vance"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series; the Creed Thoughts blog is referenced in S3E16 \"Business School.\""
  },
  {
    "id": 346,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Dwight's improvised martial-arts discipline?",
    "choices": [
      "Goju-ryu",
      "Kenpo",
      "Hapkido",
      "Goju-Ryu (canonical: senpai under Sensei Ira)"
    ],
    "answer": 3,
    "episode": "Recurring — Dwight's senpai Ira appears in S3E5 \"Initiation\" / S4E13 references."
  },
  {
    "id": 347,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Holly Flax, Michael's true love?",
    "choices": [
      "Amy Ryan",
      "Amy Sedaris",
      "Maya Rudolph",
      "Tina Fey"
    ],
    "answer": 0,
    "episode": "First appearance S4E14 — \"Goodbye, Toby.\""
  },
  {
    "id": 348,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What's the title of Andy's invented \"nicknames\" he gives himself?",
    "choices": [
      "The Nard Dog",
      "The Bernard",
      "The Andy Man",
      "The Cornell King"
    ],
    "answer": 0,
    "episode": "Recurring from S3 onward — Nard Dog / Nard-Man is Andy's self-given nickname."
  },
  {
    "id": 349,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the warehouse worker who later becomes VP of Sabre and Andy's boss?",
    "choices": [
      "Darryl Philbin",
      "Hank Tate",
      "Roy Anderson",
      "Lonny Collins"
    ],
    "answer": 0,
    "episode": "Recurring; promotion arc in Season 7 and 8."
  },
  {
    "id": 350,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Roy, Pam's original fiancé?",
    "choices": [
      "David Denman",
      "John Krasinski",
      "B.J. Novak",
      "Adam Scott"
    ],
    "answer": 0,
    "episode": "Recurring from S1E1 \"Pilot\"; engagement ends in Season 3."
  },
  {
    "id": 351,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the documentary-within-the-show that finally airs in Season 9, revealing the camera crew?",
    "choices": [
      "The Office: An American Workplace",
      "Scranton Strangler",
      "The Documentary",
      "9 Years in the Making"
    ],
    "answer": 0,
    "episode": "S9 final arc — the in-universe PBS documentary is referenced and airs in Season 9."
  },
  {
    "id": 352,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Who is the Scranton Strangler, in Toby's obsessive belief?",
    "choices": [
      "Creed Bratton",
      "Toby is convinced the wrong man (George Howard Skub) was convicted",
      "Robert California",
      "Andy"
    ],
    "answer": 1,
    "episode": "Season 8 and Season 9 arc — Toby's jury duty plot."
  },
  {
    "id": 353,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the original British series The Office is based on?",
    "choices": [
      "The Office (UK)",
      "Working Class",
      "Slough",
      "Wernham Hogg"
    ],
    "answer": 0,
    "episode": "Series creation fact — created by Ricky Gervais and Stephen Merchant, 2001."
  },
  {
    "id": 354,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Pam's terrible art-school boyfriend (briefly) in Season 4?",
    "choices": [
      "She doesn't have one — Jim is her only boyfriend after Roy",
      "Brian",
      "Alex",
      "Trevor"
    ],
    "answer": 0,
    "episode": "Distractor — Pam has no other boyfriend between Roy and Jim. Brian is the boom-mic operator in S9."
  },
  {
    "id": 355,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the boom-mic operator who develops a connection with Pam in Season 9?",
    "choices": [
      "Brian",
      "Pete",
      "Clark",
      "Kyle"
    ],
    "answer": 0,
    "episode": "S9 — first appearance S9E13 \"Junior Salesman.\""
  },
  {
    "id": 356,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Where does Andy take Erin on the cruise that becomes a disaster?",
    "choices": [
      "The Caribbean",
      "Bermuda",
      "Three-month boat trip to fix his family's situation",
      "Hawaii"
    ],
    "answer": 2,
    "episode": "Season 9 arc — Andy's boat trip in S9E1–S9E5."
  },
  {
    "id": 357,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What's the name of Dwight's farm B&B special — a meal of beets cooked in beet juice with a beet on top?",
    "choices": [
      "Beetfest",
      "Schrute Beet Special",
      "It's not specifically named — Schrute Farms B&B serves all-beet menus",
      "Beets Bourguignon"
    ],
    "answer": 2,
    "episode": "S4E2 — \"Money\" (the Schrute Farms B&B episode)"
  },
  {
    "id": 358,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Which guest-star comedian plays Deangelo Vickers, Michael's replacement?",
    "choices": [
      "Will Ferrell",
      "Ricky Gervais",
      "Jim Carrey",
      "James Spader"
    ],
    "answer": 0,
    "episode": "S7E21 — \"Training Day\" through S7E25 \"The Inner Circle.\""
  },
  {
    "id": 359,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the woman Dwight loves throughout the series — the office accountant?",
    "choices": [
      "Angela Martin",
      "Phyllis Vance",
      "Meredith Palmer",
      "Erin Hannon"
    ],
    "answer": 0,
    "episode": "Recurring relationship from Season 2 onward; they marry in the finale."
  },
  {
    "id": 360,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the song Andy sings at his wedding to Angela (before it falls apart)?",
    "choices": [
      "Andy's wedding doesn't happen — Angela marries Senator Lipton, then Dwight",
      "Sweet Caroline",
      "Take It Easy",
      "He sings nothing"
    ],
    "answer": 0,
    "episode": "Distractor — Andy and Angela's engagement ends; she does not marry him on screen."
  },
  {
    "id": 361,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Toby's daughter, who lives with her mom?",
    "choices": [
      "Sasha",
      "Cece",
      "Anna",
      "Olivia"
    ],
    "answer": 0,
    "episode": "Recurring — established in early seasons; Toby's family situation is part of his sad-sack characterization."
  },
  {
    "id": 362,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the title of the song Michael memorably belts out into a microphone during karaoke at Chili's in the Season 2 premiere?",
    "choices": [
      "Tiny Dancer",
      "Goodbye, My Lover",
      "Islands in the Stream",
      "He doesn't sing — it's the Dundies that night"
    ],
    "answer": 2,
    "episode": "S2E1 — \"The Dundies\" (Michael and Pam sing \"Islands in the Stream\"; iconic moment)"
  },
  {
    "id": 363,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Karen Filippelli, Jim's brief Stamford-branch girlfriend?",
    "choices": [
      "Rashida Jones",
      "Mindy Kaling",
      "Aubrey Plaza",
      "Ellie Kemper"
    ],
    "answer": 0,
    "episode": "Recurring S3 — first appearance S3E1 \"Gay Witch Hunt.\""
  },
  {
    "id": 364,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the Stamford-branch character who joins Scranton along with Andy?",
    "choices": [
      "Tony Gardner",
      "Hannah Smoterich-Barr",
      "Karen, Andy, Hannah, Tony — multiple",
      "Just Andy"
    ],
    "answer": 2,
    "episode": "S3 merger arc — multiple Stamford employees join Scranton; most leave shortly after."
  },
  {
    "id": 365,
    "show": "office",
    "showLabel": "The Office",
    "difficulty": "hard",
    "points": 5,
    "q": "What is Michael's chosen last name when going by his alter-ego \"Prison Mike\" to teach the gang about prison life?",
    "choices": [
      "Mike (just Mike)",
      "Prison Mike",
      "Mike Yard",
      "He doesn't use a last name"
    ],
    "answer": 1,
    "episode": "S3E9 — \"The Convict\" (Prison Mike's costume + do-rag scene)"
  },
  {
    "id": 366,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "In what fictional Indiana town does the show take place?",
    "choices": [
      "Eagleton",
      "Pawnee",
      "Muncie",
      "Snerling"
    ],
    "answer": 1,
    "episode": "Established in S1E1 — \"Pilot.\""
  },
  {
    "id": 367,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Leslie Knope?",
    "choices": [
      "Tina Fey",
      "Amy Poehler",
      "Kristen Wiig",
      "Maya Rudolph"
    ],
    "answer": 1,
    "episode": "Series-long lead role."
  },
  {
    "id": 368,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Leslie's favorite food, mentioned constantly throughout the series?",
    "choices": [
      "Pancakes",
      "Waffles",
      "Pizza",
      "Ice cream"
    ],
    "answer": 1,
    "episode": "Recurring throughout — particularly tied to JJ's Diner."
  },
  {
    "id": 369,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the diner where Leslie eats most of her waffles?",
    "choices": [
      "JJ's Diner",
      "Larry's",
      "The Bulge",
      "Snake Hole Lounge"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series."
  },
  {
    "id": 370,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Ron Swanson, the mustachioed director of the Parks Department?",
    "choices": [
      "Nick Offerman",
      "Tim Allen",
      "Sam Elliott",
      "Jon Hamm"
    ],
    "answer": 0,
    "episode": "Series-long role."
  },
  {
    "id": 371,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is Ron Swanson's defining political philosophy?",
    "choices": [
      "Socialist",
      "Centrist",
      "Libertarian who hates the government he works for",
      "Progressive"
    ],
    "answer": 2,
    "episode": "Recurring character trait established from S1E1."
  },
  {
    "id": 372,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of the holiday Leslie invents to celebrate her female friendships?",
    "choices": [
      "Galentine's Day",
      "Friendsgiving",
      "Ladies' Day",
      "BFF Brunch"
    ],
    "answer": 0,
    "episode": "S2E16 — \"Galentine's Day\""
  },
  {
    "id": 373,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "On what date is Galentine's Day celebrated?",
    "choices": [
      "February 12",
      "February 13",
      "February 14",
      "February 15"
    ],
    "answer": 1,
    "episode": "S2E16 — \"Galentine's Day\" (the day before Valentine's Day)"
  },
  {
    "id": 374,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Leslie's lifelong best friend?",
    "choices": [
      "April",
      "Donna",
      "Ann Perkins",
      "Tom"
    ],
    "answer": 2,
    "episode": "Series-long central friendship; established in S1E1 \"Pilot.\""
  },
  {
    "id": 375,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Ann Perkins?",
    "choices": [
      "Rashida Jones",
      "Aubrey Plaza",
      "Mindy Kaling",
      "Retta"
    ],
    "answer": 0,
    "episode": "Series regular S1–S6."
  },
  {
    "id": 376,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the goofy, lovable musician boyfriend (later husband) of April?",
    "choices": [
      "Tom",
      "Andy",
      "Ben",
      "Mark"
    ],
    "answer": 1,
    "episode": "Recurring from S1E1; relationship begins S2; marriage in S3."
  },
  {
    "id": 377,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Andy Dwyer?",
    "choices": [
      "Chris Pratt",
      "Adam Scott",
      "Aziz Ansari",
      "Nick Offerman"
    ],
    "answer": 0,
    "episode": "Recurring S1; series regular S2 onward."
  },
  {
    "id": 378,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is the deadpan, sarcastic intern (later parks employee) who marries Andy?",
    "choices": [
      "April Ludgate",
      "Ann Perkins",
      "Donna Meagle",
      "Mona-Lisa"
    ],
    "answer": 0,
    "episode": "Series regular — played by Aubrey Plaza, S1E1 onward."
  },
  {
    "id": 379,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Tom Haverford's signature catchphrase for treating yourself?",
    "choices": [
      "Treat Yo Self",
      "Live It Up",
      "Splurge Time",
      "All You"
    ],
    "answer": 0,
    "episode": "S4E4 — \"Pawnee Rangers\" (the iconic Treat Yo Self episode with Donna)"
  },
  {
    "id": 380,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who is Tom's hype-man, smooth-talking, eternally broke friend?",
    "choices": [
      "Jean-Ralphio",
      "Mark",
      "Chris Traeger",
      "DJ Roomba"
    ],
    "answer": 0,
    "episode": "Recurring from S2 onward; played by Ben Schwartz."
  },
  {
    "id": 381,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Pawnee's beloved miniature horse celebrity?",
    "choices": [
      "Lil' Sebastian",
      "Tiny Tim",
      "Pawnee Pete",
      "Mr. Hooves"
    ],
    "answer": 0,
    "episode": "First appearance S3E7 — \"Harvest Festival.\""
  },
  {
    "id": 382,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the title of the song Andy writes for Lil' Sebastian's memorial?",
    "choices": [
      "5000 Candles in the Wind",
      "Forever Yours, Lil' Sebastian",
      "Lil' Horse, Big Heart",
      "The Pony Song"
    ],
    "answer": 0,
    "episode": "S3E16 — \"Li'l Sebastian\""
  },
  {
    "id": 383,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "What is the name of Ben Wyatt's much-younger nemesis from his early career — the famous failed mayoralty of Partridge, Minnesota?",
    "choices": [
      "He was the Boy Mayor of Partridge, age 18",
      "Junior Senator Wyatt",
      "Tween Mayor",
      "Boy Wonder"
    ],
    "answer": 0,
    "episode": "Recurring backstory; established in S3E3 \"Time Capsule\" / S3E4 \"Ron and Tammy II\" era."
  },
  {
    "id": 384,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Ben Wyatt, Leslie's eventual husband?",
    "choices": [
      "Adam Scott",
      "Paul Rudd",
      "Will Arnett",
      "Rob Lowe"
    ],
    "answer": 0,
    "episode": "Recurring from S2 finale; series regular S3 onward."
  },
  {
    "id": 385,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "easy",
    "points": 1,
    "q": "Who plays Chris Traeger, the relentlessly upbeat health-obsessed state auditor?",
    "choices": [
      "Rob Lowe",
      "Will Arnett",
      "Adam Scott",
      "Paul Rudd"
    ],
    "answer": 0,
    "episode": "Recurring from S2 finale; series regular S3 onward."
  },
  {
    "id": 386,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Ron's two ex-wives, both with the same name?",
    "choices": [
      "Tammy and Tammy",
      "Diane and Diane",
      "Wendy and Wendy",
      "Mona and Mona"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — Tammy 1 (Patricia Clarkson) and Tammy 2 (Megan Mullally)."
  },
  {
    "id": 387,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Tammy 2, Ron's chaotic librarian ex-wife?",
    "choices": [
      "Megan Mullally (Nick Offerman's real-life wife)",
      "Patricia Clarkson",
      "Christine Baranski",
      "Catherine O'Hara"
    ],
    "answer": 0,
    "episode": "First appearance S2E8 — \"Ron and Tammy.\""
  },
  {
    "id": 388,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the rival town that Pawnee residents hate?",
    "choices": [
      "Eagleton",
      "Indianapolis",
      "Snerling",
      "Bloomington"
    ],
    "answer": 0,
    "episode": "Recurring — Eagleton is introduced in S3E12 \"Eagleton.\""
  },
  {
    "id": 389,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the construction pit Leslie spends Season 1 trying to fill in?",
    "choices": [
      "The Sullivan Street Pit",
      "The Pawnee Hole",
      "The Lot 48 Pit",
      "The Wamapoke Pit"
    ],
    "answer": 0,
    "episode": "Series premise from S1E1 \"Pilot.\""
  },
  {
    "id": 390,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Ron's secret jazz-saxophonist alter ego?",
    "choices": [
      "Duke Silver",
      "Smooth Ron",
      "The Mustache",
      "Ron Saxsmith"
    ],
    "answer": 0,
    "episode": "Reveal in S2E13 — \"The Set Up.\""
  },
  {
    "id": 391,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the title of Ron Swanson's famous personal-conduct framework — a document outlining his life philosophy?",
    "choices": [
      "Ron's Decree",
      "The Pyramid of Greatness (that's Andy's, who attributes it to coaching basketball — wait, Pyramid of Greatness is Ron's)",
      "The Pyramid of Greatness",
      "Swanson's Code"
    ],
    "answer": 2,
    "episode": "S3E13 — \"The Fight\" (the Pyramid of Greatness is unveiled)"
  },
  {
    "id": 392,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the name of Tom's nightclub he owns with Jean-Ralphio?",
    "choices": [
      "The Bulge",
      "Snakehole Lounge",
      "Entertainment 720",
      "Tom's Bistro"
    ],
    "answer": 1,
    "episode": "Recurring from S2 onward."
  },
  {
    "id": 393,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Tom's spectacularly failed media company in Season 4?",
    "choices": [
      "Entertainment 720",
      "Rent-A-Swag",
      "Tom's Bistro",
      "Snakehole Media"
    ],
    "answer": 0,
    "episode": "Founded in S4E1 \"I'm Leslie Knope\"; bankrupt by S4E14 \"Operation Ann.\""
  },
  {
    "id": 394,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Ron's third (long-term, healthy) wife at the end of the series?",
    "choices": [
      "Diane Lewis",
      "Tammy 2",
      "Mona-Lisa",
      "April"
    ],
    "answer": 0,
    "episode": "First appearance S6E8 \"Fluoride\"; played by Lucy Lawless."
  },
  {
    "id": 395,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Diane, Ron's eventual wife?",
    "choices": [
      "Lucy Lawless",
      "Christine Baranski",
      "Megan Mullally",
      "Maya Rudolph"
    ],
    "answer": 0,
    "episode": "Recurring from S6 onward."
  },
  {
    "id": 396,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the spirit animal Ann Perkins calls Leslie at one point?",
    "choices": [
      "Beautiful tropical fish",
      "Sun-kissed sunflower",
      "Beautiful, glowing sun-goddess",
      "All of the above — Leslie's nicknames for Ann are the famous ones"
    ],
    "answer": 3,
    "episode": "Recurring — Leslie's elaborate compliments for Ann (\"beautiful, naive, sophisticated newborn baby,\" \"beautiful tropical fish,\" etc.) are a running gag."
  },
  {
    "id": 397,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Where do Ben and Leslie get married?",
    "choices": [
      "At their office (in Leslie's house decorated for the occasion)",
      "Pawnee Town Hall",
      "JJ's Diner",
      "Eagleton"
    ],
    "answer": 0,
    "episode": "S5E14 — \"Leslie and Ben\""
  },
  {
    "id": 398,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the Native American tribe whose land issues recur throughout the series?",
    "choices": [
      "The Wamapoke",
      "The Pawnee",
      "The Eagleton",
      "The Hoosier"
    ],
    "answer": 0,
    "episode": "Recurring — Wamapoke chief Ken Hotate appears in S2E16 \"Galentine's Day\" / S3E7 \"Harvest Festival.\""
  },
  {
    "id": 399,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Wamapoke chief Ken Hotate?",
    "choices": [
      "Jonathan Joss",
      "Wes Studi",
      "Gary Farmer",
      "Adam Beach"
    ],
    "answer": 0,
    "episode": "Recurring — first appearance S2E16."
  },
  {
    "id": 400,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What political office does Leslie hold by the end of Season 4?",
    "choices": [
      "Pawnee City Councilor",
      "Mayor of Pawnee",
      "U.S. Senator",
      "Governor of Indiana"
    ],
    "answer": 0,
    "episode": "Wins election in S4E22 \"Win, Lose, or Draw.\""
  },
  {
    "id": 401,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Donna Meagle's beloved car?",
    "choices": [
      "Her Mercedes",
      "Her Cadillac",
      "Her Mercedes-Benz (Linda)",
      "She drives a Tesla"
    ],
    "answer": 2,
    "episode": "Recurring — Donna's Mercedes is a running joke throughout the series."
  },
  {
    "id": 402,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Donna Meagle?",
    "choices": [
      "Retta",
      "Loretta Devine",
      "Yvette Nicole Brown",
      "Aisha Tyler"
    ],
    "answer": 0,
    "episode": "Series regular from Season 2 onward."
  },
  {
    "id": 403,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the parks employee whose desk is in the hallway and who everyone forgets exists?",
    "choices": [
      "Jerry / Garry / Larry / Terry Gergich",
      "Mark Brendanawicz",
      "Bert Macklin",
      "Burt Gergich"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series — Jerry's name is constantly forgotten or changed."
  },
  {
    "id": 404,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who plays Jerry Gergich (and all his name variants)?",
    "choices": [
      "Jim O'Heir",
      "Brian Doyle-Murray",
      "Stephen Root",
      "Fred Willard"
    ],
    "answer": 0,
    "episode": "Series regular throughout."
  },
  {
    "id": 405,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What's the name of the documentary-style mockumentary network show creator's previous show?",
    "choices": [
      "The Office (Greg Daniels also co-created it)",
      "Saturday Night Live",
      "King of the Hill",
      "Seinfeld"
    ],
    "answer": 0,
    "episode": "Creator fact — Greg Daniels co-created Parks and Rec with Michael Schur after working on The Office."
  },
  {
    "id": 406,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of the spectacularly stupid, hateful local talk-radio host?",
    "choices": [
      "Crazy Ira and the Douche",
      "Perd Hapley",
      "Joan Callamezzo",
      "Tipsy McStagger"
    ],
    "answer": 0,
    "episode": "Recurring — first appearance S2E15 \"Sweetums.\""
  },
  {
    "id": 407,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "Who is Joan Callamezzo?",
    "choices": [
      "A drunken, declining talk-show host",
      "Leslie's old high-school rival",
      "Tom's first girlfriend",
      "Ben's ex-wife"
    ],
    "answer": 0,
    "episode": "Recurring throughout the series; played by Mo Collins."
  },
  {
    "id": 408,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is the name of Andy's children's-show alter-ego?",
    "choices": [
      "Johnny Karate",
      "Captain Sweatpants",
      "Andy Banjo",
      "Burt Macklin"
    ],
    "answer": 0,
    "episode": "Recurring Season 7 — first appears in S7E10 \"The Johnny Karate Super Awesome Musical Explosion Show.\""
  },
  {
    "id": 409,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Andy's FBI alter-ego that he uses with April?",
    "choices": [
      "Burt Macklin, FBI",
      "Johnny Karate",
      "Special Agent Andy",
      "Macklin Burnstein"
    ],
    "answer": 0,
    "episode": "Recurring from Season 3 onward."
  },
  {
    "id": 410,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "medium",
    "points": 3,
    "q": "What is Leslie's mother's name?",
    "choices": [
      "Marlene Griggs-Knope",
      "Helen Knope",
      "Joan Knope",
      "Eleanor Knope"
    ],
    "answer": 0,
    "episode": "Recurring — played by Pamela Reed; first appearance S2E2 \"The Stakeout.\""
  },
  {
    "id": 411,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What was the name of the Parks Department's original director (Leslie's boss) in Season 1, replaced by Ron in Season 2?",
    "choices": [
      "Ron was always the director — Leslie was Deputy Director from day one",
      "Mark Brendanawicz",
      "Paul Iaresco",
      "Frank"
    ],
    "answer": 0,
    "episode": "Series setup — Ron is the director throughout the run; Leslie is Deputy Director until her election."
  },
  {
    "id": 412,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Ron's daughter (with his third wife Diane)?",
    "choices": [
      "Ivy",
      "Diane Jr.",
      "She doesn't have a daughter — the kids are stepdaughters from Diane's first marriage",
      "Tammy III"
    ],
    "answer": 2,
    "episode": "S6E8 \"Fluoride\" introduces Diane with daughters Zoe and Ivy from a previous marriage."
  },
  {
    "id": 413,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Ben's catastrophic claymation hobby that he picks up while unemployed?",
    "choices": [
      "Requiem for a Tuesday (his short film)",
      "Cones of Dunshire (his board game)",
      "Both A and B — different episodes",
      "Just A"
    ],
    "answer": 2,
    "episode": "\"Requiem for a Tuesday\" — S4 era / \"Cones of Dunshire\" — S6E9 \"The Cones of Dunshire.\""
  },
  {
    "id": 414,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the elaborate board game Ben Wyatt invents during his unemployment?",
    "choices": [
      "The Cones of Dunshire",
      "Settlers of Pawnee",
      "Eaglemania",
      "Pyramid of Greatness"
    ],
    "answer": 0,
    "episode": "S6E9 — \"The Cones of Dunshire\""
  },
  {
    "id": 415,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "Who is Leslie's failed congressional campaign opponent — the airheaded son of a sweet treats magnate?",
    "choices": [
      "Bobby Newport",
      "Tucker Coffman",
      "Roy Hudson",
      "Ricky Wallace"
    ],
    "answer": 0,
    "episode": "Season 4 campaign arc — played by Paul Rudd."
  },
  {
    "id": 416,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "Who plays Bobby Newport?",
    "choices": [
      "Paul Rudd",
      "Adam Scott",
      "Jon Hamm",
      "Sam Rockwell"
    ],
    "answer": 0,
    "episode": "Recurring Season 4 — first appearance S4E13 \"Bowling for Votes.\""
  },
  {
    "id": 417,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What candy company is run by the Newport family?",
    "choices": [
      "Sweetums",
      "Pawnee Sweets",
      "Newport Confections",
      "Choco-Knope"
    ],
    "answer": 0,
    "episode": "Recurring — Sweetums is the antagonist corporation introduced S2E15 \"Sweetums.\""
  },
  {
    "id": 418,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the city manager (later replaced by Ben) who has an inappropriate fling with Ann?",
    "choices": [
      "Mark Brendanawicz",
      "Chris Traeger",
      "Frank",
      "Tom Haverford"
    ],
    "answer": 0,
    "episode": "Recurring S1–S2; played by Paul Schneider. Departs at end of Season 2."
  },
  {
    "id": 419,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "How does Leslie nearly get recalled from City Council in Season 5?",
    "choices": [
      "A soda-tax proposal that the public hates",
      "A budget cut",
      "A failed park dedication",
      "A drunk-driving incident"
    ],
    "answer": 0,
    "episode": "S5 arc — Leslie's soda tax leads to her recall, which culminates in S5 finale."
  },
  {
    "id": 420,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What's the name of the company that buys Pawnee in the finale's flash-forward?",
    "choices": [
      "Gryzzl",
      "Sweetums",
      "Pawnee Industries",
      "Indianapolis Holdings"
    ],
    "answer": 0,
    "episode": "S7 arc — Gryzzl is the Google-like tech company introduced in S7E1 \"2017.\""
  },
  {
    "id": 421,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "In what year does the final season jump forward to?",
    "choices": [
      "2015",
      "2017",
      "2020",
      "2025"
    ],
    "answer": 1,
    "episode": "S7E1 — \"2017\""
  },
  {
    "id": 422,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "Where is Leslie working at the start of Season 7?",
    "choices": [
      "National Parks Service Midwest branch",
      "Pawnee Town Hall",
      "Sweetums",
      "Eagleton"
    ],
    "answer": 0,
    "episode": "S7E1 — \"2017\""
  },
  {
    "id": 423,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the Pawnee zoo penguin couple Leslie controversially marries?",
    "choices": [
      "Tux and Flipper (two male penguins)",
      "Pete and Penelope",
      "Pingu and Pongu",
      "The penguins aren't named"
    ],
    "answer": 0,
    "episode": "S2E1 — \"Pawnee Zoo\""
  },
  {
    "id": 424,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What's the name of Tom's clothing-rental business for middle-schoolers?",
    "choices": [
      "Rent-A-Swag",
      "Tom's Threads",
      "Hipster Rent",
      "Snake Hole Style"
    ],
    "answer": 0,
    "episode": "Founded in S5E7 — \"Leslie vs. April.\""
  },
  {
    "id": 425,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Tom's restaurant, his final successful venture (in the original Season 6 timeline)?",
    "choices": [
      "Tom's Bistro",
      "Haverford's",
      "Pawnee Plates",
      "Bistro 720"
    ],
    "answer": 0,
    "episode": "S6 finale arc — Tom's Bistro opens; later evolves in Season 7."
  },
  {
    "id": 426,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "Who are Leslie and Ben's triplets?",
    "choices": [
      "Sonia, Stephen, and Wesley",
      "Westley, Sonia, and Sammy",
      "Knope-Wyatt triplets, names unknown",
      "Adam, Bella, and Charlie"
    ],
    "answer": 0,
    "episode": "S7E9 — \"Pie-Mary\" reveals the triplets' names."
  },
  {
    "id": 427,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Andy's old band — that was once decent before he ate a slug for $100?",
    "choices": [
      "Mouse Rat",
      "Just various names — the band changes names constantly throughout the series",
      "Both A and B — Mouse Rat is the longest-lasting; the band has dozens of names",
      "Scarecrow Boat"
    ],
    "answer": 2,
    "episode": "Recurring — Mouse Rat is the most famous; the band's many names (Scarecrow Boat, Just the Tip, Department of Homeland Obscurity, etc.) are a running gag."
  },
  {
    "id": 428,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of Chris Traeger's catchphrase when describing things?",
    "choices": [
      "\"Literally\"",
      "\"Awesome\"",
      "\"Solid\"",
      "\"Brilliant\""
    ],
    "answer": 0,
    "episode": "Recurring catchphrase from Rob Lowe's first appearance in S2 finale onward."
  },
  {
    "id": 429,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "What is the name of the brilliant child genius who briefly works at the parks department?",
    "choices": [
      "Greg Pikitis",
      "There's no such character — Greg Pikitis is a recurring teenage troublemaker, not a genius",
      "Burley Marshall",
      "Just Andy in a kid disguise"
    ],
    "answer": 1,
    "episode": "Distractor — Greg Pikitis (Cody Klop) is Leslie's teenage troublemaker nemesis from S2E7 \"Greg Pikitis.\""
  },
  {
    "id": 430,
    "show": "parks",
    "showLabel": "Parks & Rec",
    "difficulty": "hard",
    "points": 5,
    "q": "Who delivers Leslie's iconic quote, \"What I hear when I'm being yelled at is people caring loudly at me\"?",
    "choices": [
      "Leslie Knope",
      "Chris Traeger",
      "Ron Swanson",
      "Ann Perkins"
    ],
    "answer": 0,
    "episode": "S4E3 — \"Born & Raised\" (Joan Callamezzo interview)"
  }
];
