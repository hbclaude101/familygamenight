import { cols } from '../core.js';

// ODD ONE OUT. Each line: question everyone gets | slightly different question the odd one gets.
// Good pairs have answers that could plausibly overlap.
export const ODD_PAIRS = {
  family: cols(`
Name something you'd pack for the beach | Name something you'd pack for a ski trip
How many hours of sleep do you need a night? | How many hours of TV do you watch a week?
What's a good age to get a first phone? | What's a good age to start driving?
Name a food that's better cold | Name a food that's better hot
Rate pineapple on pizza from 1 to 10 | Rate going to the dentist from 1 to 10
Name an animal you'd want as a pet | Name an animal you'd be scared to meet
What would you buy with $20? | What would you buy with $2,000?
Name a sport you'd be good at | Name a sport you'd be terrible at
Name a famous person you'd want to have dinner with | Name a famous person you'd want stuck in an elevator with you
How many cups of coffee is too many in a day? | How many kids is the perfect number?
What's the best holiday? | What's the most stressful holiday?
Name a smell you love | Name a smell you can't stand
Name something you do every morning | Name something you do every night
Name a good reason to call in sick | Name a good reason to leave a party early
Name a movie everyone should see | Name a movie you fell asleep during
Name a chore you don't mind | Name a chore you hate
What's a good name for a dog? | What's a good name for a boat?
Name a snack for a road trip | Name a snack for the movie theater
Name a job you'd love to have | Name a job you'd be bad at
Name a place you'd love to visit | Name a place you'd never want to visit
How much should a nice dinner out cost per person? | How much should a birthday gift cost?
Name a superpower you'd want | Name a superpower that would be annoying
What's the best ice cream flavor? | What's an ice cream flavor you'd never order?
Name something you'd find in a junk drawer | Name something you'd find in a purse
What's a reasonable bedtime? | What time should dinner be?
Name something that's always in your fridge | Name something that's always in your car
What's the best part of Thanksgiving? | What's the worst part of Thanksgiving?
Name a song you know all the words to | Name a song you can't stand
Name something you'd yell at a football game | Name something you'd yell at your kids
How old do you feel? | How old do you think you look?
What would you name a goldfish? | What would you name a horse?
Name something you'd bring to a potluck | Name something you'd bring on a campout
What's the ideal temperature for the house? | What's the ideal temperature for a pool?
How many days could you go without your phone? | How many days could you survive alone in the woods?
Name a vegetable you like | Name a vegetable you'd never eat
What's a good first date? | What's a good anniversary date?
Name a breakfast food | Name a food you'd eat at midnight
Name something people do at a wedding | Name something people do at a birthday party
What's the best board game? | What's a board game that ends in arguments?
Name a reason to be up at 5am | Name a reason to be up at 2am
Name a fruit you love | Name a fruit you'd put on a pizza
Name something in your bathroom | Name something in your kitchen
How many pairs of shoes do you own? | How many hats do you own?
Name a Christmas song | Name a song you'd hear at a wedding
Name something you'd see at the zoo | Name something you'd see at a farm
What's the best pizza topping? | What's the best taco topping?
How many miles could you walk in a day? | How many miles is too far to drive for dinner?
Name a famous singer | Name a famous actor
Name something you'd find at the beach | Name something you'd find at a playground
Name a food you'd grill | Name a food you'd bake
Name a color you'd paint a bedroom | Name a color you'd paint a car
Name something that's sticky | Name something that's sweet
Name a reason you'd be late to work | Name a reason you'd leave work early
What's a good age to retire? | What's a good age to get married?
Name something you'd see at a baseball game | Name something you'd see at a county fair
Name a place to go on a rainy day | Name a place to go on a sunny day
Name a cereal | Name a candy bar
How many minutes is a good nap? | How many minutes is a good workout?
Name something in a first aid kit | Name something in a toolbox
Name a famous dog | Name a famous horse
Name something you'd buy at a gas station | Name something you'd buy at a farmers market
Name a reason to throw a party | Name a reason to cancel a party
Name a dessert | Name a breakfast food
Name something you'd wear to a wedding | Name something you'd wear to a funeral
What's the best day of the week? | What's the worst day of the week?
Name something cold | Name something white
Name a state you'd love to live in | Name a state you'd visit for a vacation
Name a sound that wakes you up | Name a sound that puts you to sleep
How much would you pay for a concert ticket? | How much would you pay for a nice pair of shoes?
Name a TV show you love | Name a TV show you've never watched
Name an animal that lives on a farm | Name an animal you'd see in your backyard
Name something you'd take on a picnic | Name something you'd take on a boat
Name something you'd find in a garage | Name something you'd find in a basement
Name a soup | Name a sauce
Name something round | Name a ball sport
Name something you'd do on a snow day | Name something you'd do on a sick day
Name a famous cartoon character | Name a famous superhero
What's a good tip at a restaurant, in percent? | What percent of your phone battery is 'low'?
Name a reason to go to Walmart | Name a reason to go to the hardware store
Name a pie | Name a cake
Name a holiday food | Name a stadium food
Name a bird | Name something that flies
Name a game you'd play at a party | Name a game you'd play on a road trip
Name something you'd do at a sleepover | Name something you'd do at summer camp
Name a place you'd go on a first date | Name a place you'd take your boss to lunch
How many people should be at a dinner party? | How many people should be on a soccer team?
Name a famous landmark | Name a place you'd go on a honeymoon
Name something that's loud | Name something that's annoying
Name a gift for a dad | Name a gift for a teacher
Name something you'd find in a classroom | Name something you'd find in an office
Name a kitchen appliance | Name something that plugs into the wall
Name a scary movie | Name a funny movie
Name a sandwich | Name a lunch food
Name something you'd do at the lake | Name something you'd do at the pool
Name a summer activity | Name a fall activity
Name something you'd plant in a garden | Name something you'd put in a salad
What's the best number from 1 to 10? | How many hours is a long car ride?
Name a job that wears a uniform | Name a job that works at night
Name something that's yellow | Name a fruit
Name something you'd hear at church | Name something you'd hear at a library
Name a famous athlete | Name a famous coach
Name a chain restaurant | Name a fast food place
Name something you'd put on a hot dog | Name something you'd put on a burger
Name a way to get to work | Name a way to travel across the country
Name something you'd see in the sky | Name something you'd see at night
Name a reason to get up early on a Saturday | Name a reason to sleep in on a Saturday
Name an outdoor chore | Name an indoor chore
Name a nickname for a grandma | Name a nickname for a baby
How many times a week do you eat out? | How many times a week do you exercise?
Name a classic car | Name a car you'd see in a movie
Name something you'd find on a desk | Name something you'd find on a nightstand
Name a beverage | Name something you'd drink when you're sick
Name a reason to call your mom | Name a reason to call a plumber
Name something with wheels | Name a toy
Name a vacation souvenir | Name something on a refrigerator door
Name something you'd do in a hotel room | Name something you'd do on an airplane
Name a famous painting or painter | Name a famous building
Name a type of tree | Name something made of wood
Name a Bible story | Name a story you'd read to a kid at bedtime
Name a fair food | Name a ballpark food
Name something that melts | Name something you'd find in a freezer
Name a wedding gift | Name a housewarming gift
Name something you'd see in a parade | Name something you'd see at a circus
How many friends do you have? | How many cousins do you have?
Name a reason people move | Name a reason people quit their jobs
Name something you'd find in a backpack | Name something you'd find in a suitcase
Name a famous villain | Name a famous monster
Name a way to cook an egg | Name a way to cook a potato
Name a farm animal | Name an animal you'd eat
Name something that smells bad | Name something in a locker room
Name a type of dance | Name something you'd do at a wedding reception
Name a hobby for a grandpa | Name a hobby for a teenager
Name a sports team | Name a college
How much does a good steak cost? | How much does a tank of gas cost?
Name something you'd see on a road trip | Name something you'd see on a hike
Name something you'd buy at a bakery | Name something you'd buy at a coffee shop
`),
  adult: cols(`
Name a reason to leave a date early | Name a reason to leave work early
How many drinks is the perfect night out? | How many kids is too many?
Name something you'd hide from your spouse | Name something you'd hide from your boss
Name a cocktail | Name a breakfast drink
What age did you feel like a real adult? | What age do you want to retire?
Name a reason couples fight | Name a reason roommates fight
How much should you spend on an engagement ring? | How much should you spend on a used car?
Name something you'd do in Vegas | Name something you'd do at a bachelor party
Name a celebrity crush | Name a celebrity you'd want as a neighbor
Name a bad first date location | Name a bad place for a family reunion
Name something you'd say on a dating app | Name something you'd say in a job interview
How many hours a day are you on your phone? | How many hours a week do you work?
Name a hangover cure | Name a cold remedy
Name something that ruins a wedding | Name something that ruins a vacation
Name the worst gift for a spouse | Name the worst gift for a coworker
Name something you'd do after the kids go to bed | Name something you'd do on a day off
Name a reason to get a divorce | Name a reason to fire someone
Name something in your medicine cabinet | Name something in your nightstand
Name a TV show you'd binge alone | Name a TV show you'd watch with your parents
How many years should you date before marriage? | How many years should you keep a car?
Name a bad tattoo idea | Name a bad baby name
Name a wine | Name a cheese
Name something you'd say to your ex | Name something you'd say to a telemarketer
Name the worst thing to hear at the doctor | Name the worst thing to hear at the mechanic
Name something people lie about | Name something people brag about
How much is a lot to spend at a bar? | How much is a lot to spend on groceries?
Name a place to have an affair, in a movie | Name a place to have a secret meeting, in a movie
Name a midlife crisis purchase | Name a retirement purchase
Name a reason to drink | Name a reason to celebrate
Name something awkward at a work party | Name something awkward at Thanksgiving
Name the most annoying thing your spouse does | Name the most annoying thing a roommate does
Name a bar game | Name a party game
Name something you'd do on a girls' or guys' weekend | Name something you'd do on a family vacation
How many times have you been in love? | How many times have you moved?
Name a thing you'd never do sober | Name a thing you'd never do in public
Name a beer | Name a soda
Name something that keeps you up at night | Name something you do at 3am
Name a reason to call in sick to a wedding | Name a reason to skip a family reunion
How old is too old to go clubbing? | How old is too old to trick-or-treat?
Name something you'd find in a frat house | Name something you'd find in a college dorm
Name a red flag on a first date | Name a red flag at a job interview
Name a reason you got in trouble as a teenager | Name a reason you got sent to the principal's office
Name a famous scandal | Name a famous breakup
How much would you pay to never do dishes again? | How much would you pay for a weekend away from the kids?
Name something you'd text after midnight | Name something you'd text your mom
Name a pickup line | Name a sales pitch
Name a reason people get fired | Name a reason people get dumped
Name a romantic movie | Name a movie that makes you cry
Name something on your bucket list | Name something on your honeymoon itinerary
Name a bad habit | Name a New Year's resolution
Name a shot | Name a cocktail with fruit in it
How many people have you dated? | How many jobs have you had?
Name something embarrassing in your search history | Name something embarrassing in your camera roll
Name a reason to go to therapy | Name a reason to go to a bar
Name something a cop would pull you over for | Name something an HOA would fine you for
Name the best part of being married | Name the best part of being single
Name something you'd do at a casino | Name something you'd do on a cruise
Name something you'd never admit to your parents | Name something you'd never admit to your pastor
Name a guilty pleasure | Name a reality show
How late is too late to text someone? | How late is too late to eat dinner?
`),
};
