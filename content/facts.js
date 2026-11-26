import { cols } from '../core.js';

// FAKE OUT: strange TRUE facts. Each line: fact with ____ for the blank | true answer | other spellings that also count.
const parse = (s) => cols(s).map(([q, a, ...alts]) => ({ q, a, alts }));

export const FACTS = {
  family: parse(`
A group of flamingos is called a ____. | flamboyance
A group of crows is called a ____. | murder
Scotland's official national animal is the ____. | unicorn
The little dot over a lowercase i or j is called a ____. | tittle
Wombat poop comes out shaped like ____. | cubes | cube | squares | square
Before it was called Google, the search engine's name was ____. | BackRub | back rub
Bubble Wrap was originally invented to be sold as ____. | wallpaper
In 1923, jockey Frank Hayes won a horse race at Belmont Park despite being ____. | dead
The man who designed the Pringles can asked to have his ashes buried in ____. | a Pringles can | pringles can | pringles | a pringles tube
By law, Canada's national summer sport is ____. | lacrosse
In the 1830s, ketchup was sold in America as a ____. | medicine | pill | pills
Archaeologists have found honey in ancient Egyptian tombs that was still ____. | edible | eatable | good to eat
Sea otters hold ____ while they sleep so they don't drift apart. | hands | paws | each others hands
The first item ever sold on eBay was a broken ____. | laser pointer
An octopus has ____ hearts. | three | 3
The "S" in Harry S. Truman stands for ____. | nothing | s | just s | nothing at all
Abraham Lincoln is an honoree in the National ____ Hall of Fame. | Wrestling
Bank of America was originally called the Bank of ____. | Italy
Play-Doh was first sold as a product for cleaning ____. | wallpaper
Because metal expands in the heat, the Eiffel Tower gets slightly taller every ____. | summer
Bananas are naturally slightly ____. | radioactive
A shrimp's heart is located in its ____. | head
The bird in Twitter's old logo had an official name: ____. | Larry | larry the bird
Nintendo was founded in 1889 as a company that made ____. | playing cards | cards | card games
A baby puffin is called a ____. | puffling
The plastic tip on the end of a shoelace is called an ____. | aglet
A single day on Venus is longer than its ____. | year | entire year | whole year
Cats can be allergic to ____. | humans | people | us
Prehistoric people chewed a kind of gum made from ____. | birch bark tar | birch tar | birch bark | tree tar
In 1952, Mr. Potato Head became the first toy ever advertised on ____. | television | tv
The Hawaiian alphabet has only ____ letters. | 13 | thirteen
In Switzerland, it's illegal to own just one ____. | guinea pig
Under all that white fur, a polar bear's skin is ____. | black
The "#" symbol's official name is the ____. | octothorpe | octothorp
The Statue of Liberty's full official name is "Liberty ____ the World." | Enlightening
Butterflies taste things with their ____. | feet
Alexander Graham Bell wanted people to answer the phone by saying ____. | ahoy | ahoy hoy | ahoy-hoy
Teaching at Oxford University began before the founding of the ____ Empire's capital, Tenochtitlan. | Aztec
Cleopatra lived closer in time to the ____ than to the building of the Great Pyramid. | moon landing | first moon landing | apollo 11
Botanically speaking, strawberries aren't berries, but ____ are. | bananas | banana
The man who invented the Frisbee had his ashes made into ____. | Frisbees | frisbee | a frisbee
An Australian man once listed the entire country of New Zealand for sale on ____. | eBay
Dolphins sleep with one ____ open. | eye
Goats have ____-shaped pupils. | rectangle | rectangular | rectangles
Cap'n Crunch's full name is Horatio Magellan ____. | Crunch
The Monopoly mascot's original name was Rich Uncle ____. | Pennybags
Kleenex tissues were first marketed for removing ____. | makeup | cold cream | make up
A newborn kangaroo is about the size of a ____. | jelly bean | jellybean | bean
A group of owls is called a ____. | parliament
A group of porcupines is called a ____. | prickle
A group of jellyfish is called a ____. | smack | bloom
A group of rhinos is called a ____. | crash
A group of ferrets is called a ____. | business
A group of kittens is called a ____. | kindle
A baby hedgehog is called a ____. | hoglet
A male duck is called a ____. | drake
A female donkey is called a ____. | jenny | jennet
The fear of clowns is called ____. | coulrophobia
The fear of the number 13 is called ____. | triskaidekaphobia
The smooth spot between your eyebrows is called the ____. | glabella
The groove between your nose and upper lip is called the ____. | philtrum
The pleasant earthy smell of rain on dry ground is called ____. | petrichor
The metal band on a pencil that holds the eraser is called a ____. | ferrule
The little plastic table in the middle of a pizza box is called a pizza ____. | saver | pizza saver | package saver
The term "Black Friday" was first popularized by police officers in ____. | Philadelphia | philly
The first product ever scanned with a barcode was a pack of ____ gum. | Wrigley's | wrigleys | juicy fruit
The first video ever uploaded to YouTube was filmed at a ____. | zoo
Coca-Cola was first sold as a ____. | patent medicine | medicine | tonic | health tonic
Dr Pepper was created in ____, Texas. | Waco
Hawaiian pizza was invented in ____. | Canada | ontario
German chocolate cake is named after a man named Samuel ____. | German
Caesar salad was invented in ____. | Mexico | tijuana
The chocolate chip cookie was invented at the Toll House ____ in Massachusetts. | Inn
The Popsicle was invented by an 11-year-old who accidentally left a cup of ____ outside overnight. | soda | soda water | a soda | soda pop
Cotton candy was co-invented by a ____. | dentist
The Slinky was invented by accident by a naval ____. | engineer
Silly Putty was invented while trying to create a substitute for ____. | rubber
Super Glue was discovered while trying to make clear plastic gun ____. | sights
The microwave oven was invented after a radar engineer noticed a ____ had melted in his pocket. | candy bar | chocolate bar | chocolate
The world's first webcam was pointed at a ____. | coffee pot | coffee maker
Velcro was inspired by ____ stuck to a dog's fur. | burrs | burr | burdock burrs
Pepsi was originally called Brad's ____. | Drink
The first Ferris wheel debuted at the 1893 World's Fair in ____. | Chicago
In real life, the street Monopoly calls "Marvin Gardens" is spelled ____ Gardens. | Marven
The street names in the original American Monopoly come from ____. | Atlantic City | atlantic city new jersey
The name LEGO comes from the Danish words "leg godt," meaning ____. | play well
The brand name "Häagen-Dazs" is ____. | made up | fake | gibberish | nonsense
The "Q" in Q-tips stands for ____. | quality
The second "M" in M&M's stands for ____. | Murrie
The Kit Kat bar was invented in ____. | England | york | britain | the uk | uk
Barbie's full name is Barbara Millicent ____. | Roberts
The first Kermit the Frog puppet was made from Jim Henson's mother's old ____. | coat | spring coat
Scooby-Doo's full first name is ____. | Scoobert
Walt Disney originally wanted to name Mickey Mouse ____. | Mortimer | mortimer mouse
Pac-Man was originally called ____. | Puck-Man | puckman | puck man
Before he was called Mario, Nintendo's plumber was named ____. | Jumpman | jump man
The Hollywood sign originally said ____. | Hollywoodland
Winnie the Pooh was named after a real bear named after ____, Canada. | Winnipeg
The Statue of Liberty's outer skin is made of ____. | copper
Parts of the Great Wall of China are held together with mortar made from sticky ____. | rice
Before Theodore Roosevelt made it official, the White House was usually called the Executive ____. | Mansion
The first US president born as a United States citizen was Martin ____. | Van Buren
John Adams and Thomas Jefferson died on the same day: July 4, ____. | 1826
The teddy bear is named after President ____. | Theodore Roosevelt | teddy roosevelt | roosevelt
Abraham Lincoln once held a license to run a ____. | tavern | bar | saloon
George Washington's dentures were partly made from ____. | hippo ivory | hippopotamus ivory | hippo teeth | human teeth | ivory
In 1952, Albert Einstein was offered the job of president of ____. | Israel
Mount Rushmore was originally planned to show the presidents down to their ____. | waists | waist
The Moon has its own earthquakes, called ____. | moonquakes | moon quakes
There are more possible games of chess than there are ____ in the observable universe. | atoms
Saturn is so light for its size that it would ____ in water. | float
About one million Earths could fit inside the ____. | Sun
On Mars, sunsets look ____. | blue
The astronauts' footprints on the Moon could last for millions of years because the Moon has no ____. | wind | weather | air | atmosphere | erosion
The first animal to orbit Earth was a dog named ____. | Laika
Pluto was named by an 11-year-old girl from ____. | England | oxford | britain | uk | the uk
Sunlight takes about ____ minutes to reach Earth. | 8 | eight
Astronauts say space smells like seared ____. | steak | meat | metal
The Eiffel Tower was only supposed to stand for ____ years. | 20 | twenty
Australia is wider than the ____. | Moon
Russia has more surface area than the dwarf planet ____. | Pluto
Reno, Nevada is farther ____ than Los Angeles. | west
There is a town in Michigan called ____. | Hell
Thanks to the Aleutian Islands, Alaska is the westernmost, northernmost, and ____ state. | easternmost | eastern most
The only US state with a one-syllable name is ____. | Maine
The only letter that doesn't appear in any US state name is ____. | Q
The world's shortest scheduled flight, under two minutes long, is in ____. | Scotland | orkney | the orkney islands | uk
Bhutan measures its success by Gross National ____. | Happiness
Counting its overseas territories, the country with the most time zones is ____. | France
It has snowed in the ____ Desert. | Sahara
Antarctica has a red waterfall called ____ Falls. | Blood
Cows have ____ stomach compartments. | four | 4
Crows can hold ____ against specific people. | grudges | a grudge | grudge
Flamingos are pink because of what they ____. | eat | food | diet | eat shrimp
Starfish don't have a ____. | brain | brains | blood
One species of jellyfish is considered biologically ____. | immortal
Hummingbirds can fly ____. | backwards | backward | upside down
A rhinoceros horn is made of ____, the same stuff as your fingernails. | keratin
Owls can't move their ____. | eyes | eyeballs
Gentoo penguins court their mates by offering a ____. | pebble | rock | stone
Giraffes have the same number of neck bones as ____. | humans | people | us | a human
Rats laugh when they're ____. | tickled
Sharks have been around longer than ____. | trees | dinosaurs | grass
Squirrels accidentally plant thousands of ____ by forgetting where they buried their acorns. | trees | oak trees
A woodpecker's tongue wraps around its ____. | skull | brain | head
Cheetahs can't ____. | roar
An ostrich's eye is bigger than its ____. | brain
Horses can't ____. | vomit | throw up | puke
As they grow, bananas curve to point ____. | up | upward | upwards | toward the sun
Apples float because they're about one-quarter ____. | air
Cranberry farmers sort ripe berries by seeing if they ____. | bounce | bounce well
Broccoli, cauliflower, kale and cabbage are all the same plant ____. | species
Botanically, an avocado is a ____. | berry
Almonds are closely related to ____. | peaches | peach | plums | cherries | apricots
Tomatoes are in the same plant family as ____. | potatoes | nightshade | eggplant | peppers | tobacco
Twinkies were originally filled with ____ cream. | banana
Ranch dressing was invented by a plumber working in ____. | Alaska
Nachos are named after a man nicknamed ____. | Nacho | ignacio
By weight, the most expensive spice in the world is ____. | saffron
In Japan, a bucket of ____ is a popular Christmas dinner. | KFC | fried chicken | kentucky fried chicken
A king penguin at Scotland's Edinburgh Zoo holds an honorary knighthood from ____. | Norway | the norwegian army | norwegian army | the norwegian king's guard
The first song ever played in space was ____. | Jingle Bells
Tug of war used to be an ____ sport. | Olympic
Astronaut Alan Shepard hit golf balls on the ____. | Moon
The first basketball hoops were ____. | peach baskets | baskets | a peach basket | fruit baskets
Modern Olympic gold medals are mostly made of ____. | silver
Volleyball was originally called ____. | mintonette
In bowling, three strikes in a row is called a ____. | turkey
Nike is named after the Greek goddess of ____. | victory
Amazon was originally going to be called ____. | Cadabra
Before he was famous, Brad Pitt dressed up as a giant ____ for a restaurant chain. | chicken
Before he was a movie star, Harrison Ford worked as a ____. | carpenter
Before becoming an actor, Steve Carell worked as a ____ carrier. | mail | rural mail
James Earl Jones provided the voice of ____. | Darth Vader | vader | mufasa
During World War II, Queen Elizabeth II trained as a truck ____. | mechanic | driver
Mister Rogers was an ordained ____. | minister | pastor | preacher | presbyterian minister
Bob Ross spent 20 years in the US ____. | Air Force | airforce
In the Middle Ages, a "moment" was a unit of time equal to ____ seconds. | 90 | ninety
The word "nerd" first appeared in a book by ____. | Dr. Seuss | dr seuss | seuss
The word "robot" comes from a Czech word meaning ____. | forced labor | labor | work | drudgery | forced work
The word "goodbye" is a shortened form of ____. | God be with ye | god be with you
The word "quarantine" comes from Italian words meaning ____. | forty days | forty | 40 days | 40
The word "bookkeeper" has three double ____ in a row. | letters
Earth is the only planet in our solar system not named after a ____. | god | deity | god or goddess
Hot water can sometimes freeze faster than cold water. This is called the ____ effect. | Mpemba
Glass is made mostly from ____. | sand | silica
Your stomach grows a new lining every few ____. | days
It's nearly impossible to ____ while holding your nose. | hum
Babies are born without hardened ____. | kneecaps | knee caps
Fingernails grow faster on your ____ hand. | dominant | writing | stronger
Bubble gum is pink because pink was the only ____ the inventor had on hand. | dye | food coloring | coloring | color
`),
  adult: parse(`
Mountain Dew was originally created as a mixer for ____. | whiskey | whisky | bourbon
Ancient Romans used ____ as mouthwash. | urine | pee
Tequila is made from the ____ plant. | agave | blue agave
Jack Daniel's is made in a ____ county, where selling alcohol is restricted. | dry
An alcohol's "proof" is ____ its alcohol percentage. | double | twice | two times
In 1919, a giant wave of ____ flooded Boston and killed 21 people. | molasses
Coca-Cola's original recipe contained ____. | cocaine | coca | coca leaves
Bayer once sold ____ as a cough medicine. | heroin
George Washington ran one of the largest ____ in America. | whiskey distilleries | distilleries | distillery | whiskey distillery
The Pilgrims' journals say they stopped at Plymouth partly because they were running low on ____. | beer
Ben Franklin took daily "air baths," sitting ____ in front of an open window. | naked | nude
President Lyndon B. Johnson often held meetings while sitting on the ____. | toilet | john
John Quincy Adams liked to swim ____ in the Potomac River. | naked | nude
Andrew Jackson's pet parrot was removed from his funeral for ____. | swearing | cursing | cussing
Calvin Coolidge kept a pet ____ that was originally sent to be his Thanksgiving dinner. | raccoon
Viagra was originally developed to treat ____. | chest pain | angina | heart disease | high blood pressure
Botox is made from the same toxin that causes ____. | botulism | food poisoning
Listerine was first sold as a surgical ____. | antiseptic | disinfectant
Hippos can't really swim. Instead they ____ along the bottom. | walk | run | bounce | gallop
Male ____ are the ones that get pregnant and give birth. | seahorses | seahorse
Wombats can crush predators against a tunnel wall with their ____. | butt | rear | rump | behind | backside | bum
Sea cucumbers breathe through their ____. | butt | anus | rear | rear end | behind
Dolphins call each other by name using unique ____. | whistles | whistle | signature whistles
Scientists think herring communicate by ____. | farting | farts | passing gas | breaking wind
In medieval Europe, animals were sometimes put on ____ for crimes. | trial
The Mona Lisa has no ____. | eyebrows | eyebrow
When the Mona Lisa was stolen in 1911, ____ was questioned as a suspect. | Pablo Picasso | picasso
Cleopatra wasn't ethnically Egyptian. Her family was ____. | Greek | macedonian | macedonian greek
France used the guillotine for executions as late as ____. | 1977
Ancient historians claim Emperor Caligula planned to make his ____ a consul. | horse
In the 1700s, admission to the Tower of London's lion exhibit could be paid by bringing a ____ to feed the lions. | cat or dog | cat | dog | dogs | cats
The first speeding ticket, in 1896, was for going ____ mph. | 8 | eight
The first known vending machine, in ancient Egypt, dispensed ____ water. | holy
In 1945, a chicken named Mike lived for 18 months without a ____. | head
Before toilet paper was common, many Americans used corn ____. | cobs | cob | husks
Ancient Romans cleaned up after the bathroom with a sea ____ on a stick. | sponge
The world's oldest known recipe is for ____. | beer
Prohibition in the United States lasted ____ years. | 13 | thirteen
During Prohibition, doctors could write prescriptions for ____. | whiskey | whisky | alcohol | liquor | booze
Al Capone's business card said he was a used ____ dealer. | furniture
A man named Charles Osborne had the ____ for 68 years. | hiccups | hiccoughs
Medieval doctors sometimes ____ a patient's urine to diagnose them. | tasted | drank | sipped
In the 1700s, doctors tried to revive drowning victims by blowing ____ up their rear ends. | tobacco smoke | smoke | tobacco
Gustave Eiffel built himself a private ____ at the top of the Eiffel Tower. | apartment | office | flat
There's a hidden ____ carved into the mountain behind Abraham Lincoln's head on Mount Rushmore. | room | chamber | vault | hall of records
Victorian families often posed for photographs with relatives who were ____. | dead | deceased
Fainting goats don't actually faint. Their ____ lock up. | muscles | legs
Hangovers are worse after dark liquors partly because of impurities called ____. | congeners
Champagne can only legally be called champagne if it comes from the Champagne region of ____. | France
To be called bourbon, whiskey must be aged in new ____ oak barrels. | charred | burnt | toasted
Ancient Egyptians used ____ dung as a contraceptive. | crocodile | croc
Medieval monks brewed extra-strong beer to get them through ____. | Lent | fasting | fasts
A Roman emperor named Vespasian taxed ____. | urine | pee | public toilets | toilets
Benjamin Franklin wrote an essay titled "Fart ____." | Proudly
The legendary 1960s "Paul is dead" rumor claimed that ____ had died and been replaced. | Paul McCartney | paul | mccartney
`),
};
