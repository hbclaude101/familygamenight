import { lines } from '../core.js';

// FAMILY POLL. Two kinds of lines:
//   cry at a dog movie                          -> "Who's most likely to cry at a dog movie?" (players are the options)
//   Pick one: cake or pie? | Cake | Pie         -> this-or-that with up to 4 options
const parse = (s) => lines(s).map((l) => {
  if (!l.includes('|')) return { q: l };
  const [q, ...options] = l.split('|').map((x) => x.trim());
  return { q, options: options.slice(0, 4) };
});

export const POLLS = {
  family: parse(`
cry at a dog movie
get lost driving to the beach
win a hot dog eating contest
be late to their own birthday party
survive a zombie apocalypse
become accidentally famous on the internet
fall asleep during a movie they picked
start a conversation with a stranger in line
have 40 browser tabs open right now
talk their way out of a speeding ticket
eat dessert first
get a tattoo on a dare
forget where they parked
be the first one up on vacation
plan the whole family trip in a spreadsheet
adopt five more pets
go viral for a bad dance move
win a reality TV show
laugh at the wrong moment
cancel plans to stay home
still have their high school yearbook
send a text to the wrong person
run for mayor
burn the Thanksgiving rolls
win at Monopoly and gloat about it
know every word to a 90s song
be secretly great at karaoke
still be awake at 2am
sing in the car at a red light
return something to the store without a receipt
get kicked out of a museum
bring way too much food to a potluck
become a famous chef
trip on a flat surface
take 200 photos on vacation
talk to their plants
binge a whole TV season in one night
convince everyone to go camping
win a staring contest
have a snack hidden somewhere right now
get stuck in a revolving door
cry at a commercial
start a business that actually works
write a bestselling book
win a game show
get bitten by a goose
lose their phone while holding it
rearrange the furniture at 10pm
start a fight about board game rules
be on time for everything
miss a flight
ask for the manager
get lost in a corn maze
own a bread machine they've never used
know the name of every neighbor
spend an hour picking a Netflix show
fall for an April Fools' joke
befriend a stray cat
be the last one to finish dinner
show up with a homemade gift
go skydiving
eat the last slice without asking
say "I told you so"
win a pie-eating contest
bring a lawn chair to a parade three hours early
leave a party without saying goodbye
know exactly what's in the fridge
lose a game of tic-tac-toe to a kid
volunteer to do the dishes
hit reply-all by accident
become a TikTok star
finish a 1,000-piece puzzle alone
own the most coffee mugs
sneak vegetables into a recipe
get a speeding ticket in a golf cart
take a nap at a family gathering
get the giggles at a funeral
befriend the waiter
fix something with duct tape
read the instruction manual
throw the instruction manual away
haggle at a yard sale
buy a timeshare
start a podcast
get sunburned on a cloudy day
win the office chili cook-off
forget their own anniversary
keep a pet rock
watch the same movie 50 times
get stung by a bee at a picnic
walk into a glass door
learn a new language just for a vacation
cheat at Uno
lose the TV remote within five minutes
cook something on fire
win a bowling tournament
be the first to cry at a wedding
go back for thirds
wear socks with sandals
run a marathon someday
quit a diet by lunchtime
outlive everyone
ride a mechanical bull
get chased by a squirrel
drive the speed limit exactly
leave the house with their shirt on inside out
own the loudest Christmas sweater
win a trivia night
say grace the longest
become a grandparent first
get recognized by a celebrity
buy something from an infomercial
need a nap right now
leave a one-star review
send the most texts in the group chat
remember everyone's birthday
lose their keys today
tell a dad joke in the next five minutes
finish a crossword in pen
eat cereal for dinner
go to bed before 9pm
make friends with the person next to them on a plane
win a free cruise and get seasick
build a bunker in the backyard
own a metal detector
fall asleep in the car before the driveway ends
start a family feud over pie
make the best grilled cheese
get lost in IKEA
use an outdated slang word today
take the longest shower
clean the house before the cleaning lady comes
turn a 10-minute errand into three hours
cry while watching the Olympics
Pick one: a week at the beach or a week in the mountains? | Beach | Mountains
Pick one: breakfast for dinner or dinner for breakfast? | Breakfast for dinner | Dinner for breakfast
Pick one: road trip or fly? | Road trip | Fly
Pick one: early bird or night owl? | Early bird | Night owl
Best Thanksgiving side? | Stuffing | Mac and cheese | Sweet potato casserole | Green bean casserole
Pick one: cake or pie? | Cake | Pie
Pick one: dogs or cats? | Dogs | Cats
Best pizza topping? | Pepperoni | Sausage | Just cheese | Pineapple
Pick one: be 10 minutes early or 10 minutes late? | Early | Late
Pick one: hot weather or cold weather? | Hot | Cold
Best way to spend a free Saturday? | Outside | On the couch | Projects around the house | Out with friends
Pick one: sweet or salty snacks? | Sweet | Salty
Pick one: Chick-fil-A or Waffle House? | Chick-fil-A | Waffle House
Best holiday? | Christmas | Thanksgiving | Fourth of July | Halloween
Pick one: lake or ocean? | Lake | Ocean
Pick one: be able to fly or be invisible? | Fly | Invisible
Pick one: the book or the movie? | The book | The movie
Best family movie night snack? | Popcorn | Candy | Pizza | Ice cream
Pick one: plan everything or wing it? | Plan everything | Wing it
Pick one: shower in the morning or at night? | Morning | Night
Which would {player} pick: a free cruise or a free cabin weekend? | Cruise | Cabin
What's {player}'s go-to fast food order? | Burger | Chicken | Tacos | Pizza
Pick one: pancakes or waffles? | Pancakes | Waffles
Pick one: crunchy or creamy peanut butter? | Crunchy | Creamy
Best season? | Spring | Summer | Fall | Winter
Pick one: sunrise or sunset? | Sunrise | Sunset
Pick one: Coke or Pepsi? | Coke | Pepsi
Best breakfast? | Biscuits and gravy | Pancakes | Eggs and bacon | Cereal
Pick one: football or baseball? | Football | Baseball
Pick one: toilet paper over or under? | Over | Under
Pick one: live without music or without movies? | No music | No movies
Pick one: a big party or a small dinner? | Big party | Small dinner
Best road trip snack? | Beef jerky | Chips | Candy | Boiled peanuts
Pick one: city or countryside? | City | Countryside
Pick one: time travel to the past or the future? | Past | Future
Pick one: thermostat at 68 or 74? | 68 | 74
Best ice cream flavor? | Vanilla | Chocolate | Cookies and cream | Mint chocolate chip
Pick one: Disney World or a national park? | Disney World | National park
Pick one: text or call? | Text | Call
Best way to eat a potato? | Fries | Mashed | Baked | Tots
Pick one: be a famous singer or a famous athlete? | Singer | Athlete
Pick one: window seat or aisle seat? | Window | Aisle
Pick one: talk to animals or speak every language? | Talk to animals | Every language
Pick one: homemade or store-bought cookies? | Homemade | Store-bought
Best kind of vacation? | Beach | Theme park | Mountains | Big city
Pick one: sweet tea or unsweet? | Sweet | Unsweet
Pick one: hot dog or hamburger? | Hot dog | Hamburger
Pick one: camping or a hotel? | Camping | Hotel
Pick one: spicy or mild? | Spicy | Mild
Best Christmas movie? | Elf | Home Alone | It's a Wonderful Life | The Polar Express
Pick one: rollercoasters or the lazy river? | Rollercoasters | Lazy river
Pick one: be the funniest or the smartest person in the room? | Funniest | Smartest
Pick one: mow the lawn or do the laundry? | Mow the lawn | Laundry
Pick one: never be cold again or never be hot again? | Never cold | Never hot
Best game night game? | Cards | Board games | Charades | Video games
Pick one: tacos or burritos? | Tacos | Burritos
Pick one: open presents Christmas Eve or Christmas morning? | Christmas Eve | Christmas morning
Pick one: real tree or fake tree? | Real tree | Fake tree
Pick one: chocolate or vanilla? | Chocolate | Vanilla
Pick one: shoes on or off in the house? | On | Off
Pick one: never have to sleep or never have to eat? | Never sleep | Never eat
Best pie? | Pecan | Apple | Pumpkin | Sweet potato
Pick one: front row or back row? | Front row | Back row
Pick one: grill or smoker? | Grill | Smoker
Pick one: rain or snow? | Rain | Snow
Which does {player} love more: their phone or their coffee? | Phone | Coffee
Which would {player} rather do: clean the house or cook dinner? | Clean | Cook
What would {player} pick for a last meal? | Steak | Pizza | Mexican | Grandma's cooking
Pick one: a pool or a hot tub? | Pool | Hot tub
Pick one: ketchup or mustard? | Ketchup | Mustard
Pick one: superhero or villain? | Superhero | Villain
Best car color? | Black | White | Red | Blue
`),
  adult: parse(`
get kicked out of a bar
show up to the wedding already tipsy
have a secret Instagram account
lie about their age
fake being sick to skip work
get a hall-of-fame hangover
cry at a bachelor party
start drama at the HOA meeting
sing karaoke at 1am uninvited
end up on the jumbotron at a game
order one more round
complain to the manager on vacation
flirt their way out of a ticket
get a parking ticket at church
skip a wedding for a football game
accidentally like an ex's old photo
fall asleep at their own party
lose money in Vegas in an hour
get carded at 40 and love it
eat the kids' Halloween candy
lie about reading the book at book club
drunk-text the family group chat
start a fantasy football trash talk war
buy a sports car in a midlife crisis
cry at a Taylor Swift song
hide in the car to get five minutes alone
take a fake work call to leave a party
be the last one at the reception
regift a gift back to the person who gave it
get a speeding ticket on the way to church
pretend they didn't see someone at Target
order the most expensive thing on the menu
get a tattoo in Vegas
cheat at the family Christmas trivia
be secretly judging everyone's parenting
go to bed angry and win the argument by morning
eat dinner over the sink
say something they'll regret at Thanksgiving
get banned from a group chat
become a wine snob
pretend to like their in-laws' cooking
stay in the shower to avoid the kids
lie about how much they paid for something
be the loudest person at a football game
fall asleep during a romantic movie
get roasted at their own retirement party
rage at a youth soccer referee
give the worst best man or maid of honor speech
fight with Siri
binge-watch a show their spouse was waiting to watch together
spend too much at Costco
leave a passive-aggressive note for a neighbor
get caught singing in the shower by a delivery guy
blame the dog for something they did
Venmo request someone for $3
cancel plans and be relieved
quit their job in a dramatic way
lie on their resume
get a Botox appointment and deny it
order food delivery to avoid cooking every night
have a celebrity hall pass picked out
dance on a table at a wedding
get emotional after one glass of wine
argue with a stranger online
do a shot with their pastor
say "we should do this more often" and never do it again
throw out their back doing nothing
lose a bet and have to wear something ridiculous
fake laugh at their boss's joke
become the neighborhood gossip
need a nap after a single drink
Pick one: wine or beer? | Wine | Beer
Pick one: a night out or a night in? | Night out | Night in
Pick one: tequila or whiskey? | Tequila | Whiskey
Best date night? | Fancy dinner | Movie | Staying home | Concert
Pick one: in-laws for a week or a root canal? | In-laws for a week | Root canal
Pick one: Vegas or Nashville for a trip? | Vegas | Nashville
Pick one: margarita or old fashioned? | Margarita | Old fashioned
Worst wedding guest? | The drunk uncle | The ex | The kid who cries | The one who brings a date uninvited
Pick one: free babysitting for a year or free house cleaning for a year? | Babysitting | House cleaning
Pick one: know when you'll die or how you'll die? | When | How
Pick one: give up coffee or alcohol for a year? | Coffee | Alcohol
Pick one: read your spouse's mind or have them read yours? | Read theirs | They read mine
Pick one: retire at 50 broke or at 70 rich? | 50 and broke | 70 and rich
Biggest marriage fight starter? | Thermostat | Money | Dishes | Directions
Pick one: lose your phone or your wallet? | Phone | Wallet
Which would {player} rather: a spa day or a golf day? | Spa day | Golf day
What would {player} order at a bar? | Beer | Wine | Cocktail | Water, sadly
Pick one: kid-free cruise or kid-free beach house? | Cruise | Beach house
Pick one: speak at a funeral or sing at a wedding? | Speak at a funeral | Sing at a wedding
Pick one: famous for something embarrassing or never famous? | Famous and embarrassed | Never famous
Pick one: honest spouse or flattering spouse? | Honest | Flattering
Pick one: lose all your photos or all your texts? | Photos | Texts
Pick one: work from home forever or never again? | Forever | Never again
Worst thing to discover about a date? | Lives with their mom | Bad tipper | Still loves their ex | Owns 12 cats
Pick one: always be 10 pounds heavier or always be 2 inches shorter? | 10 pounds heavier | 2 inches shorter
Pick one: hangover or food coma? | Hangover | Food coma
Pick one: your browser history made public or your bank statement? | Browser history | Bank statement
Pick one: Super Bowl party or Oscars party? | Super Bowl | Oscars
Pick one: bad boss or bad commute? | Bad boss | Bad commute
`),
};
