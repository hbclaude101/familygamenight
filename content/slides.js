import { lines, cols } from '../core.js';

// SLIDE AMBUSH. Every list has family (both modes) and adult (Adult mode only) lines.
// Talk titles can use {player} (never the presenter).

export const TALKS = {
  family: lines(`
Why {player} should be put in charge of Thanksgiving
The hidden dangers of cul-de-sacs
My five-year plan for world domination
How to raise a goat in the suburbs
Life lessons I learned from my minivan
A brief history of the family group chat
Why ducks are the real problem
Investing in lasagna: a beginner's guide
The science of the perfect nap
How I would survive a zombie apocalypse
Leadership lessons from my dog
Why our family should move to Alaska
The case for breakfast for dinner
What {player} doesn't want you to know
Our new family business plan
Loading the dishwasher correctly: a TED talk
Where do missing socks go? An investigation
How to win at Monopoly and lose your family
The future of pizza
Becoming a morning person in 47 easy steps
Why {player} would make a great astronaut
My review of the year so far
How to plan the perfect family vacation
Why the couch is the best room in the house
Things nobody tells you about grilling
My proposal for a fourth meal of the day
Why squirrels are smarter than us
How to parallel park with confidence
The secret history of the spork
Why I'm running for HOA president
A day in the life of a lawn gnome
The truth about elevator music
My plan to fix traffic forever
How to name a pet like a pro
Why Grandma's recipes should be a national treasure
The economics of the lemonade stand
Everything I know about birds
How I would redesign the shopping cart
Why every family needs a theme song
The proper way to eat corn on the cob
A complete guide to the junk drawer
Why we need a national nap day
How to survive a family road trip
The art of the dad joke
Lessons from my years as a Little League coach
How to build the ultimate pillow fort
The case against socks with sandals
Why I believe in Bigfoot
My strategy for winning the county fair
The history of the remote control
How to train your cat to do absolutely nothing
Why the 1990s were the best decade
A field guide to the people at Costco
How to make the world's best grilled cheese
The great pancake versus waffle debate
Why {player} should host every holiday from now on
My invention that will change the world
The rise and fall of my sourdough starter
How to tell if your houseplant is mad at you
The life cycle of a casserole
Why the fridge light is always on: a conspiracy
How to throw a birthday party for a hamster
Lessons learned from a failed garage sale
Weather: is it happening to us or for us?
The proper etiquette of the church potluck
Why I'm afraid of geese
How I would run a theme park
Seven habits of highly effective toddlers
The search for the perfect parking spot
How to win any argument with a 5-year-old
My personal ranking of every condiment
Why the family should get a llama
The truth about the tooth fairy's business model
How to survive a snow day with kids
My journey to becoming a professional napper
Why {player} is the most dangerous driver in the family
How to fold a fitted sheet (I still don't know)
The untold story of the kitchen sink
A beginner's guide to bird watching from your couch
Why the mall should come back
How to be the favorite grandchild
Things I learned from reality TV
The science behind the five-second rule
Why I quit the gym after one day
How to host the perfect Super Bowl party
Our family's official ten commandments of game night
How I'd spend a million dollars in one day
The importance of the backup snack
Why the sun is overrated
`),
  adult: lines(`
How to survive your in-laws for a full week
Why I deserve a raise: a presentation to my spouse
The science of the perfect hangover breakfast
A brief history of my bad decisions
What really happens at the HOA meeting
How to hide from your kids in your own house
My five-step plan for a midlife crisis
Wine: a love story
Why {player} should never be allowed in Vegas again
How to win your fantasy football league through intimidation
The art of the Irish goodbye
Why I need a boat
Marriage: a performance review
The secret life of the parents at school pickup
How to fake your way through a wine tasting
My case for a mandatory adult nap time
Things I said I'd never do as a parent, ranked
The economics of a date night babysitter
How to survive a bachelor or bachelorette party
Why Costco is my happy place
How to look busy at work: a masterclass
My retirement plan, and why it's a lottery ticket
The real reason I joined a book club
The dad bod: a celebration
Why {player} owes me money
The five stages of assembling IKEA furniture
How to win every argument with your spouse
An honest review of my twenties
Why the group chat needs a referee
How to survive a kids' birthday party at a trampoline park
Lessons from my worst job ever
How to tell your spouse you bought something expensive
My official complaint about adulting
The art of pretending to like your coworkers
Why bourbon is a food group
What my browser history says about me
How to survive a family vacation without a divorce
The life cycle of a New Year's resolution
Why I'm never hosting Thanksgiving again
How to sneak a snack without the kids hearing
`),
};

export const PICS = {
  family: lines(`
🦆🔥
🐐👔
🍕🚀
👵🏄
🐈📈
🦖☕
🥔👑
🐄🛸
🧀🗿
🐢🏁
🦩💼
🍌📞
🐿️💰
🦙🎤
🥑🏋️
🐙🎻
🦔🎈
🐳🛁
🧁⚔️
🐓📺
🚐🌋
🧦🕵️
🍝🏆
🐕🎓
🦒🎩
🐷🛹
🐧🏖️
🦀💻
🐝📣
🦉📚
🐻🍯🚨
🐸👑
🐶🚒
🦄🧾
🍩🔭
🌮🛰️
🥨🎯
🐊🛶
🐇⏰
🦝🗑️👑
🐠🎸
🐌🏎️
🦕🎂
🐑☁️
🥦💪
🍔🗽
🍿🎬🐈
🧓🛵
🎅🏖️
🦃🏃
🐪🧊
🦁✂️
🐼🎳
🦊📦
🐞🏰
🌵🧤
🎃🚀
🛒🔥
🪑👑
🧹🚀
🍪🕵️
🦜📞
🐎🛋️
🐮🎻
🦆🎓
🦈🎂
🧸🚨
🐀👨‍🍳
🍕🐢🥷
🐔🌮
🎈🐘
🌽👑
🚜🏁
⛳🦆
🪿⚠️
🐍🎺
🦖🛒
🐦‍⬛💼
🧀🌕
🐟🚲
🦦🎉
🥞🗼
🐈🥒😱
🧇🏆
🐏📈
🦭🎤
🐋💸
🐹🎡
🦥⏳
🦫🌉
`),
  adult: lines(`
🍷🦆
🍺🐐
🛥️💸
🧾😱
💼🔥
🥃👔
🏈🍻
🎰🐿️
🍸🦩
🛋️🍷
💍🏃
🧯☕
🍾🧓
🚬🦖
💊🐢
🍹🌋
🏌️🍺
👙🐧
🍷📉
🎲🦙
`),
};

export const CAPTIONS = {
  family: lines(`
Figure 1: The competition
Me, last Tuesday
The incident
Our biggest investor
Q3 results
What the customers want
Artist's rendering
The new CEO
Phase two
Do not google this
A rare photo of the team
Exhibit A
The original plan
Where it all went wrong
Our mascot (lawsuit pending)
The board of directors
Proof
Our biggest competitor
The prototype
The intern
What I see when I close my eyes
Our new office
The breakthrough
Exhibit B
How it started
How it's going
Customer feedback
The first draft
Me explaining it to my family
The hero we deserve
Our five-year plan
A historic moment
The day everything changed
The real culprit
Our new logo
Before the accident
A leaked photo
Our secret weapon
The test results
The guy who said no
Brainstorming session
Our core demographic
This is fine
Where I park my car
The family meeting
Our focus group
The quarterly retreat
The supply chain
Our customer service team
What success looks like
My emotional support animal
The night before the deadline
The final boss
The only witness
A team-building exercise
Our new spokesperson
The control group
What the experts think
The legal department
Me, at the family reunion
The safety inspector
Patent pending
Not pictured: my dignity
Our backup plan
A happy accident
What Grandma sent the group chat
The executive summary
Our biggest fan
The peer review
Our holiday party
The only one who understands me
Our competitive advantage
Fig. 7: Why we can't have nice things
`),
  adult: lines(`
Me after one glass of wine
The marriage counselor
My retirement plan
The HOA president
Me at 2am
My spouse, when I said 'one more episode'
The morning after
Our financial advisor
How I look at work
What my kids think of me
The bachelor party
My last brain cell
The in-laws arriving
My therapist's reaction
`),
};

export const CHARTS = {
  family: lines(`
Snacks eaten vs. regret
Naps per day
Growth of the problem
Family group chat activity
Confidence over time
Laundry pile height
Approval rating of Mondays
Things I said I would fix
Hours spent looking for keys
Vibes by quarter
Squirrel activity
Times Dad said 'I'm not lost'
Projected pizza consumption
Number of tabs open
Dog happiness index
Leftovers in the fridge
Snooze button presses
Complaints per mile on road trips
Unread emails
Cookies 'for later' that survived
Excitement about Fridays
Socks lost per load of laundry
Things the toddler broke
Noises the house makes at night
Board game arguments per year
Weather complaints
Lawn height vs. guilt
Holiday decorations still up
Time spent choosing a movie
Cups of coffee needed
Projected growth of our goat herd
Library late fees
Days since last incident
Parking spots circled
Popularity of my jokes
Hot dogs eaten at the fair
Phone battery percentage
Questions from kids per hour
Thermostat disputes
Our market share
Times someone said 'we should do this more often'
Spaghetti on the ceiling
Grandma's Facebook posts
Emotional support snacks
Clouds that look like ducks
Number of Tupperware with no lids
Plans canceled
Patience levels
Unfinished projects
Traffic I caused
`),
  adult: lines(`
Wine consumed vs. book club books read
Hours of sleep since having kids
My bank account vs. Amazon orders
Dad jokes vs. eye rolls
Coffee vs. will to live
Margaritas vs. good decisions
Times I said 'I'm fine'
Retirement savings vs. boat dreams
Patience left after 5pm
Fantasy football regret
`),
};

export const CHART_LABELS = {
  family: lines(`
Ducks
Feelings
Cheese
Taxes
Vibes
Grandma
Socks
Lasagna
Fear
Kayaks
2019
Now
Never
Tuesday
Snacks
Chaos
Goats
Mondays
Pickles
Uncle Steve
The dog
Me
You
Them
Pizza
Naps
Lawn
Bread
Crayons
Spoons
Penguins
Hope
Squirrels
The 90s
Mom
Dad
Weather
Dreams
Bees
Wi-Fi
Glitter
Llamas
Pancakes
Socks again
Toddlers
Ketchup
Feet
Hats
Clowns
Hot dogs
Pigeons
Sandwiches
Next year
Last week
Before
After
Soup
Donuts
Moose
Laundry
Yes
No
Maybe
Lemons
Waffles
Tacos
Geese
Trains
Bigfoot
Gravy
Rugs
Lamps
Elbows
Kale
`),
  adult: lines(`
Wine
Bourbon
Regret
Mortgage
In-laws
Coffee
Therapy
Tequila
Overtime
Vegas
`),
};

export const QUOTES = {
  family: lines(`
Never trust a duck with a plan.
I didn't come here to be reasonable.
Measure twice, cut zero times.
If it's dumb and it works, it's still a little dumb.
The soup knows what it did.
Be the casserole you wish to see in the world.
Fortune favors the well-snacked.
I have no further questions.
Go big or go to bed.
Nobody puts the lasagna in the corner.
Every minivan is a sports car if you believe.
We don't talk about the incident.
A goat in the hand is worth two in the yard.
When life gives you lemons, ask for a refund.
I came, I saw, I took a nap.
Dance like the neighbors aren't watching.
The early bird gets tired by noon.
Always bring a backup snack.
You miss 100% of the naps you don't take.
Home is where the Wi-Fi connects automatically.
Keep calm and blame the dog.
Behind every great man is a woman rolling her eyes.
Life is short. Eat the dessert first.
I'm not lazy, I'm in energy-saving mode.
If at first you don't succeed, call Grandma.
Hope for the best, prepare for the geese.
That's not a mistake, that's a feature.
There's no 'I' in team, but there is in pizza.
Do or do not. There is no snack.
It's not hoarding if it's Tupperware.
Ask not what your dog can do for you.
Never trust a man who doesn't like gravy.
A watched crockpot never boils.
All that glitters is a craft project.
The squirrels are listening.
Time flies when you're stuck in traffic.
Laugh, and the whole family laughs at you.
Strike while the waffle iron is hot.
Not all who wander are lost. Dad is lost.
I'll do it tomorrow.
Behold, the field in which I grow my snacks.
Some people want a hero. I want a sandwich.
We'll cross that bridge when we find the car keys.
To nap is human. To nap twice is divine.
Never let them see you sweat. Wear dark shirts.
Teamwork makes the dream work, unless it's a group project.
The pen is mightier than the sword, but not the stapler.
Give a man a fish and he'll ask for tartar sauce.
`),
  adult: lines(`
Wine improves with age. I improve with wine.
Coffee first. Adulting second.
Marriage is just texting each other 'Do we need milk?'
I'm not arguing, I'm explaining why I'm right.
Retirement is just Saturday with more naps.
It's five o'clock somewhere.
My spouse and I are a great team. I make messes, they find them.
I survived the in-laws and all I got was this slide.
Money talks. Mine says goodbye.
I'm on a seafood diet. I see food, I order delivery.
Age is just a number. Mine is unlisted.
I'm not saying I'm Batman, but nobody's seen us in the same room.
`),
};

export const QUOTE_BY = {
  family: lines(`
Abraham Lincoln (probably)
A guy at Home Depot
My GPS
The neighbor's cat
Anonymous goat
A fortune cookie
Grandma, at Thanksgiving
The mailman
A very confident toddler
Siri, reluctantly
The Waffle House waitress
A random duck
Dad, while lost
Benjamin Franklin (citation needed)
The family dog
A sign at a gas station
My kindergarten teacher
The lawn gnome
Somebody on the internet
A substitute teacher
`),
  adult: lines(`
My therapist
The bartender
My divorce lawyer, hypothetically
My accountant, sighing
`),
};

export const BULLET_TITLES = {
  family: lines(`
Key takeaways
Our three pillars
Action items
Lessons learned
Next steps
Core values
Our mission
Three simple rules
The plan
What we know so far
Top priorities
Frequently asked questions
Our demands
Things to avoid
Steps to success
The agenda
Our strengths
Areas for improvement
Safety guidelines
Ingredients
Requirements
Goals for next year
Why it failed
What we learned from the goat
Terms and conditions
`),
  adult: lines(`
My midlife crisis checklist
Marriage survival tips
Reasons I need a drink
My retirement strategy
House rules for the in-laws
`),
};

export const BULLETS = {
  family: lines(`
Synergy
More snacks
Fewer ducks
Accountability
Lasagna
Emotional damage
Ask Grandma
Stop the bleeding
Think bigger
Go back to bed
Pivot to kayaks
Win the cul-de-sac
Hydrate
Blame the intern
Circle back
Buy the boat
Respect the goat
Never apologize
Bring a jacket
Find the remote
Lower expectations
Move to Alaska
Eat the evidence
Call your mother
Trust the process
Avoid geese
Unplug the toaster
Just keep smiling
Learn the accordion
Buy in bulk
Win at all costs
Fold the laundry eventually
Nap strategically
Pet more dogs
Always be snacking
Ignore the smoke alarm
Rename the dog
Invest in socks
Become one with the couch
Stay mysterious
Wear sunscreen
Question everything
Agree to disagree
Pretend you meant to do that
Fire the squirrels
Rebrand
Disrupt breakfast
Optimize naps
Leverage the minivan
Embrace chaos
Double the gravy
Hide the crayons
Trust no one
Bigger casseroles
More hot dogs
Fewer meetings
Learn to whistle
Ask for a sign
Make it pop
Go viral
Start over
Add glitter
Read the manual (never)
Hire a llama
`),
  adult: lines(`
Wine o'clock
Ignore the HOA
Hide from the kids
Fake a work call
Buy the sports car
Cancel plans
Irish goodbye
Blame the spouse
Order takeout again
Open a second bottle
Avoid eye contact
Lie about your age
Stay off Facebook
Leave before the speeches
Nap in the car
Pay the babysitter double
`),
};

const statCols = (s) => cols(s).filter((x) => x.length >= 2).map(([n, l]) => [n, l]);
export const STATS = {
  family: statCols(`
73% | of dogs agree
4,000 | miles walked to get here
1 in 3 | people already knew this
$12 | total budget
0 | times this has worked
11/10 | customer satisfaction
∞ | problems remaining
-6 | hours of sleep last week
98% | chance of casserole
42 | unanswered texts
7 | goats acquired
1 | brain cell remaining
300% | increase in snacks
3 | squirrels involved
86% | of meetings could have been emails
2.5 | stars on Yelp
$4.99 | price of my dignity
19 | browser tabs open
100% | confidence, 0% accuracy
5 | times I said 'one more minute'
12 | pounds of gravy
6 | hours spent picking a movie
0.5 | functioning remotes
99 | problems, a goat is one
1,000,000 | ducks (estimated)
8 | casseroles in the freezer
3 out of 4 | dentists shrugged
60% | of the time, it works every time
24/7 | snack availability
13 | lost socks this month
50% | chance of rain, or not
1st | place in the cul-de-sac
65 | seconds of patience left
4 | trips to Target this week
$0 | spent on this presentation
7 out of 10 | toddlers approve
0 | questions answered today
9 | lives used by the cat
1 | very confused grandpa
15 | minutes of fame remaining
`),
  adult: statCols(`
3 | glasses of wine per book club
0 | hours of sleep since the baby
$12,000 | spent at Costco this year
47 | unread work emails
1 | nerve left
9 | 'quick' trips to Home Depot
82% | of my paycheck goes to daycare
2 | brain cells, both tired
`),
};
