import { cols } from '../core.js';

// QUIZ SHOWDOWN. Each line: question | CORRECT answer | wrong | wrong | wrong
// The correct answer always goes first; the game shuffles the order.
// Questions are sorted into easy / medium / hard. "Mixed" difficulty uses all three.
const parse = (s) => cols(s).filter((x) => x.length === 5).map(([q, ...c]) => ({ q, c }));

export const TRIVIA = {
  family: {
    easy: parse(`
What is the largest planet in our solar system? | Jupiter | Saturn | Neptune | Earth
How many sides does a hexagon have? | 6 | 5 | 7 | 8
Which is the largest ocean? | Pacific | Atlantic | Indian | Arctic
Who painted the Mona Lisa? | Leonardo da Vinci | Michelangelo | Raphael | Vincent van Gogh
How many players does one soccer team have on the field? | 11 | 10 | 9 | 12
Which planet is called the Red Planet? | Mars | Venus | Jupiter | Mercury
What is the tallest mountain on Earth above sea level? | Mount Everest | K2 | Kilimanjaro | Denali
What is the largest animal on Earth? | Blue whale | African elephant | Sperm whale | Giraffe
Who wrote "Romeo and Juliet"? | William Shakespeare | Charles Dickens | Christopher Marlowe | Jane Austen
In what year did astronauts first land on the Moon? | 1969 | 1965 | 1972 | 1959
What is the main ingredient in guacamole? | Avocado | Tomato | Lime | Green pepper
Which country gave the Statue of Liberty to the United States? | France | England | Spain | Italy
What is the fastest land animal? | Cheetah | Lion | Pronghorn | Greyhound
At what temperature does water freeze in Fahrenheit? | 32°F | 0°F | 12°F | 40°F
Who was the first President of the United States? | George Washington | John Adams | Thomas Jefferson | Benjamin Franklin
Who was swallowed by a great fish? | Jonah | Elijah | Daniel | Noah
Which sport is played at Wimbledon? | Tennis | Golf | Cricket | Polo
In which country are the Pyramids of Giza? | Egypt | Mexico | Sudan | Jordan
What is the largest US state by area? | Alaska | Texas | California | Montana
How many Great Lakes are there? | 5 | 4 | 6 | 7
What is a baby kangaroo called? | Joey | Kit | Cub | Calf
What is the currency of Japan? | Yen | Won | Yuan | Ringgit
What does "www" stand for in a web address? | World Wide Web | World Web Window | Wide World Web | Web Works Worldwide
Which planet is best known for its rings? | Saturn | Uranus | Mars | Venus
Which state's nickname is the Peach State? | Georgia | South Carolina | Alabama | California
What is the capital of Spain? | Madrid | Barcelona | Seville | Lisbon
At sea level, water boils at what temperature in Fahrenheit? | 212°F | 200°F | 180°F | 100°F
How many players per team are on a basketball court at once? | 5 | 6 | 7 | 4
What is the name of the cowboy in Toy Story? | Woody | Buzz | Jessie | Bullseye
Which fruit wears its seeds on the outside? | Strawberry | Raspberry | Kiwi | Blueberry
How many points is a touchdown worth, before the extra point? | 6 | 7 | 3 | 5
Which instrument usually has 88 keys? | Piano | Organ | Accordion | Harpsichord
What is a group of lions called? | A pride | A pack | A herd | A troop
Who wrote "The Cat in the Hat"? | Dr. Seuss | Shel Silverstein | Roald Dahl | Maurice Sendak
How many cards are in a standard deck, without jokers? | 52 | 54 | 48 | 56
How many days are in a leap year? | 366 | 365 | 364 | 367
Which city is nicknamed the Big Apple? | New York City | Chicago | Boston | Philadelphia
How many sides does a stop sign have? | 8 | 6 | 7 | 10
Who wrote the Harry Potter books? | J.K. Rowling | C.S. Lewis | Suzanne Collins | Rick Riordan
Which chess piece moves in an L shape? | Knight | Bishop | Rook | King
How many legs does a spider have? | 8 | 6 | 10 | 12
Which ocean lies between the US and Europe? | Atlantic | Pacific | Indian | Arctic
What is the capital of Japan? | Tokyo | Kyoto | Osaka | Seoul
Which river flows through London? | Thames | Seine | Danube | Rhine
What is the capital of Egypt? | Cairo | Alexandria | Giza | Luxor
Which country is shaped like a boot? | Italy | Greece | Portugal | Croatia
On which continent is the Sahara Desert? | Africa | Asia | Australia | South America
The Grand Canyon is in which state? | Arizona | Utah | Nevada | Colorado
Which state is the Sunshine State? | Florida | California | Arizona | Hawaii
Which state is the Lone Star State? | Texas | Oklahoma | Montana | Nevada
Which city is home to the Golden Gate Bridge? | San Francisco | Los Angeles | Seattle | San Diego
Which US city is nicknamed the Windy City? | Chicago | Boston | Denver | Cleveland
Which city is home to the Space Needle? | Seattle | Portland | Vancouver | San Francisco
Which country has a maple leaf on its flag? | Canada | Lebanon | Switzerland | Norway
How many stripes are on the US flag? | 13 | 50 | 12 | 15
Which planet is closest to the Sun? | Mercury | Venus | Mars | Earth
How many planets are in our solar system? | 8 | 9 | 7 | 10
How many chambers does the human heart have? | 4 | 2 | 3 | 6
At what Celsius temperature does water boil at sea level? | 100°C | 90°C | 212°C | 50°C
Which of these is a mammal? | Dolphin | Shark | Octopus | Salmon
How many legs does an insect have? | 6 | 8 | 4 | 10
What is a baby frog called? | Tadpole | Froglet | Polliwig | Kit
What is a group of wolves called? | A pack | A pride | A herd | A flock
What do giant pandas mostly eat? | Bamboo | Fish | Berries | Insects
What is the largest bird in the world? | Ostrich | Emu | Albatross | Bald eagle
What is the largest species of cat? | Tiger | Lion | Jaguar | Leopard
Who came up with the theory of relativity? | Albert Einstein | Isaac Newton | Nikola Tesla | Stephen Hawking
What is the name of our galaxy? | Milky Way | Andromeda | Sombrero | Whirlpool
Who was the 16th President of the United States? | Abraham Lincoln | Andrew Johnson | Ulysses S. Grant | James Buchanan
Whose face is on the $1 bill? | George Washington | Abraham Lincoln | Thomas Jefferson | Benjamin Franklin
Whose face is on the $100 bill? | Benjamin Franklin | George Washington | Ulysses S. Grant | Thomas Jefferson
In what year was the Declaration of Independence adopted? | 1776 | 1789 | 1775 | 1812
Who was the main author of the Declaration of Independence? | Thomas Jefferson | John Adams | Benjamin Franklin | James Madison
In what year did Columbus first reach the Americas? | 1492 | 1592 | 1412 | 1500
What ship carried the Pilgrims to America in 1620? | Mayflower | Santa Maria | Endeavour | Pinta
Who was the first person to walk on the Moon? | Neil Armstrong | Buzz Aldrin | John Glenn | Yuri Gagarin
Who was the first woman to fly solo across the Atlantic? | Amelia Earhart | Bessie Coleman | Sally Ride | Harriet Quimby
Who gave the "I Have a Dream" speech? | Martin Luther King Jr. | Malcolm X | John F. Kennedy | Frederick Douglass
Which wall fell in 1989? | Berlin Wall | Great Wall | Hadrian's Wall | Western Wall
Which ancient empire built the Colosseum? | Roman | Greek | Egyptian | Persian
Which document begins with "We the People"? | The Constitution | Declaration of Independence | Bill of Rights | Gettysburg Address
How many holes are in a standard round of golf? | 18 | 9 | 12 | 24
How many innings are in a regulation MLB game? | 9 | 7 | 10 | 8
Which sport uses a puck? | Ice hockey | Lacrosse | Curling | Polo
How long is a marathon? | 26.2 miles | 24 miles | 13.1 miles | 30 miles
What is a perfect score in bowling? | 300 | 100 | 200 | 250
Michael Jordan won six championships with which team? | Chicago Bulls | Los Angeles Lakers | Boston Celtics | Washington Wizards
Babe Ruth is most famous for playing for which team? | New York Yankees | Boston Red Sox | Chicago Cubs | Atlanta Braves
How many points is a field goal worth in football? | 3 | 2 | 1 | 6
How often are the Summer Olympics held? | Every 4 years | Every 2 years | Every 3 years | Every 5 years
What is the order of a triathlon? | Swim, bike, run | Bike, swim, run | Run, bike, swim | Swim, run, bike
What MLB team plays in Atlanta? | Braves | Falcons | Hawks | United
What is the name of Mickey Mouse's dog? | Pluto | Goofy | Max | Butch
Who lives in a pineapple under the sea? | SpongeBob SquarePants | Patrick Star | Squidward | Mr. Krabs
What color is the Grinch? | Green | Red | Blue | Brown
What is the name of the snowman in Frozen? | Olaf | Sven | Kristoff | Hans
In The Lion King, what is Simba's father's name? | Mufasa | Scar | Rafiki | Zazu
Which movie has the line "There's no place like home"? | The Wizard of Oz | E.T. | Home Alone | Mary Poppins
Which band sang "Hey Jude"? | The Beatles | The Rolling Stones | The Beach Boys | The Who
Who is known as the King of Rock and Roll? | Elvis Presley | Chuck Berry | Little Richard | Johnny Cash
Which TV show features the Dunder Mifflin paper company? | The Office | Parks and Recreation | Seinfeld | 30 Rock
Who directed the movie Jaws? | Steven Spielberg | George Lucas | James Cameron | Martin Scorsese
In Star Wars, who is Luke Skywalker's father? | Darth Vader | Obi-Wan Kenobi | Han Solo | Emperor Palpatine
What is the name of Harry Potter's owl? | Hedwig | Errol | Pigwidgeon | Hermes
What kind of animal is Bambi? | Deer | Rabbit | Skunk | Fox
In Toy Story, what is the name of the space ranger? | Buzz Lightyear | Zurg | Rex | Hamm
What is the name of Fred Flintstone's wife? | Wilma | Betty | Pebbles | Thelma
What kind of creature is Shrek? | Ogre | Troll | Giant | Goblin
In Back to the Future, what car is the time machine? | DeLorean | Mustang | Corvette | Camaro
Who sang "Thriller"? | Michael Jackson | Prince | Lionel Richie | Stevie Wonder
What is the name of the dinosaur in Toy Story? | Rex | Dino | Spike | Littlefoot
In The Wizard of Oz, what does the Tin Man want? | A heart | A brain | Courage | A home
Which movie features the song "Let It Go"? | Frozen | Moana | Tangled | Encanto
What is the name of the hobbit Elijah Wood plays in The Lord of the Rings? | Frodo | Sam | Bilbo | Pippin
The Rocky movies take place in which city? | Philadelphia | New York | Boston | Chicago
Bruce Wayne is the secret identity of which superhero? | Batman | Superman | Iron Man | Green Lantern
Which superhero comes from the planet Krypton? | Superman | Thor | Green Lantern | Martian Manhunter
What does "hakuna matata" mean? | No worries | Good luck | Be happy | Let's go
Which board game features Colonel Mustard? | Clue | Monopoly | Risk | Life
Which board game has Park Place and Boardwalk? | Monopoly | Clue | Sorry! | Life
Sushi comes from which country? | Japan | China | Korea | Thailand
Brie is a type of what? | Cheese | Bread | Wine | Sausage
Raisins are dried what? | Grapes | Plums | Cranberries | Figs
Prunes are dried what? | Plums | Grapes | Apricots | Dates
What is Georgia's official state fruit? | Peach | Blueberry | Apple | Watermelon
Which drink was invented in Atlanta in 1886? | Coca-Cola | Pepsi | Dr Pepper | Root beer
Chick-fil-A was founded in which state? | Georgia | Alabama | Tennessee | Texas
Kimchi comes from which country? | Korea | Japan | China | Vietnam
What makes bread rise? | Yeast | Salt | Sugar | Butter
Who was the first man, according to Genesis? | Adam | Abel | Noah | Seth
Who killed Goliath? | David | Saul | Samson | Jonathan
In Genesis, on which day did God rest? | The seventh | The sixth | The first | The eighth
Who led the Israelites out of Egypt? | Moses | Aaron | Joshua | Abraham
Who was thrown into the lions' den? | Daniel | Jonah | Elijah | Shadrach
In what town was Jesus born? | Bethlehem | Nazareth | Jerusalem | Capernaum
How many disciples did Jesus choose? | 12 | 10 | 7 | 70
Who betrayed Jesus? | Judas Iscariot | Peter | Thomas | Pontius Pilate
Whose strength was in his hair? | Samson | Goliath | David | Gideon
What is the last book of the Bible? | Revelation | Jude | Malachi | Acts
Whose walls fell after the Israelites marched around it? | Jericho | Babylon | Nineveh | Jerusalem
Who was sold into slavery by his brothers? | Joseph | Benjamin | Jacob | Isaac
Who wrote most of the New Testament letters? | Paul | Peter | John | James
Who was Abraham's wife? | Sarah | Rebekah | Rachel | Leah
How many loaves did Jesus use to feed the 5,000? | 5 | 7 | 2 | 12
How many sides does a pentagon have? | 5 | 6 | 4 | 8
What is 12 times 12? | 144 | 124 | 132 | 156
What is the square root of 81? | 9 | 8 | 7 | 18
How many zeros are in one million? | 6 | 5 | 7 | 9
How many degrees are in a right angle? | 90 | 45 | 180 | 100
How many is a baker's dozen? | 13 | 12 | 14 | 24
What is the plural of "moose"? | Moose | Meese | Mooses | Moosen
What is the opposite of an antonym? | Synonym | Homonym | Acronym | Pseudonym
How many vowels are in the English alphabet, not counting Y? | 5 | 6 | 4 | 7
How many continents are there? | 7 | 6 | 5 | 8
How many weeks are in a year? | 52 | 48 | 50 | 56
At what Celsius temperature does water freeze? | 0°C | 32°C | -10°C | 10°C
What is 15% of 200? | 30 | 15 | 20 | 35
How many quarts are in a gallon? | 4 | 2 | 8 | 3
How many arms does an octopus have? | 8 | 6 | 10 | 12
What is the largest land animal? | African elephant | Hippopotamus | White rhino | Giraffe
What is the tallest animal? | Giraffe | Elephant | Ostrich | Moose
How many humps does a Bactrian camel have? | 2 | 1 | 3 | 0
What do bees collect from flowers to make honey? | Nectar | Pollen | Sap | Dew
What is a female deer called? | Doe | Hen | Mare | Sow
What do caterpillars turn into? | Butterflies or moths | Beetles | Bees | Dragonflies
Which lizard is famous for changing color? | Chameleon | Iguana | Gecko | Komodo dragon
What is a baby cat called? | Kitten | Cub | Calf | Joey
What is a baby dog called? | Puppy | Kitten | Foal | Calf
What is a baby horse called? | Foal | Calf | Kid | Cub
What is a baby cow called? | Calf | Foal | Lamb | Kid
What is a baby sheep called? | Lamb | Kid | Calf | Foal
Which animal is called the king of the jungle? | Lion | Tiger | Elephant | Gorilla
What is the national bird of the United States? | Bald eagle | Golden eagle | Wild turkey | Red-tailed hawk
Which animal is famous for its black-and-white stripes? | Zebra | Panda | Tiger | Penguin
What sweet food do bees make? | Honey | Syrup | Jam | Nectar
Which animal has a trunk? | Elephant | Rhino | Hippo | Giraffe
Which of these carries its home on its back? | Snail | Ant | Frog | Beetle
What do you call an animal that eats only plants? | Herbivore | Carnivore | Omnivore | Insectivore
What do you call an animal that eats only meat? | Carnivore | Herbivore | Omnivore | Frugivore
Where do almost all wild penguins live? | Southern Hemisphere | The Arctic | The Sahara | Europe
What do spiders use to build webs? | Silk | Hair | Wax | Sap
Which of these is NOT a mammal? | Shark | Whale | Bat | Human
Which of these animals is a marsupial? | Kangaroo | Raccoon | Squirrel | Rabbit
What is the capital of France? | Paris | Lyon | Marseille | Nice
What is the capital of Italy? | Rome | Milan | Venice | Florence
What is the capital of the United Kingdom? | London | Manchester | Liverpool | Birmingham
What is the capital of Germany? | Berlin | Munich | Frankfurt | Hamburg
What is the capital of Russia? | Moscow | St. Petersburg | Kyiv | Minsk
What is the capital of China? | Beijing | Shanghai | Hong Kong | Guangzhou
What is the capital of Mexico? | Mexico City | Cancún | Guadalajara | Monterrey
What is the capital of the United States? | Washington, D.C. | New York City | Philadelphia | Boston
Which is the largest continent? | Asia | Africa | North America | Europe
Which country is also a whole continent? | Australia | Greenland | India | Brazil
Which country is directly north of the United States? | Canada | Mexico | Russia | Greenland
Which country is directly south of the United States? | Mexico | Canada | Cuba | Brazil
Which US state is made up entirely of islands? | Hawaii | Alaska | Florida | Rhode Island
Which state is famous for growing potatoes? | Idaho | Iowa | Ohio | Utah
Hollywood is part of which city? | Los Angeles | San Diego | San Francisco | Las Vegas
Which city is home to the Statue of Liberty? | New York City | Boston | Philadelphia | Washington, D.C.
The Alamo is in which state? | Texas | New Mexico | Arizona | Oklahoma
Which country is famous for tulips and windmills? | The Netherlands | Denmark | Belgium | Switzerland
In which country do wild kangaroos live? | Australia | New Zealand | South Africa | Brazil
How many states are in the United States? | 50 | 48 | 52 | 51
Which ocean is off the coast of California? | Pacific | Atlantic | Indian | Arctic
Which ocean is off the coast of Georgia? | Atlantic | Pacific | Indian | Arctic
What is the largest city in Georgia? | Atlanta | Savannah | Augusta | Columbus
Stone Mountain is in which state? | Georgia | Tennessee | Alabama | North Carolina
Which country is home to the Great Wall? | China | Japan | India | Mongolia
What force pulls things toward the ground? | Gravity | Magnetism | Friction | Inertia
How many colors are in a traditional rainbow? | 7 | 6 | 5 | 8
What is a scientist who studies stars and planets called? | Astronomer | Astrologer | Geologist | Biologist
Which organ pumps blood around your body? | Heart | Lungs | Liver | Kidneys
How many senses do humans traditionally have? | 5 | 4 | 6 | 7
Which planet is nicknamed the Blue Planet? | Earth | Neptune | Uranus | Venus
In which direction does the Sun rise? | East | West | North | South
What is melted rock called once it flows out of a volcano? | Lava | Magma | Ash | Basalt
Which gas do people breathe out? | Carbon dioxide | Oxygen | Nitrogen | Helium
What is H2O better known as? | Water | Hydrogen peroxide | Salt | Oxygen
What is the chemical symbol for oxygen? | O | Ox | Og | Om
Which tool do you use to look at faraway stars? | Telescope | Microscope | Periscope | Stethoscope
About how many days does Earth take to go around the Sun? | 365 | 30 | 100 | 500
Which holiday celebrates American independence? | Fourth of July | Memorial Day | Labor Day | Thanksgiving
Who is on Mount Rushmore with Washington, Jefferson and Lincoln? | Theodore Roosevelt | Franklin D. Roosevelt | John F. Kennedy | Ulysses S. Grant
Where does the President of the United States live? | The White House | The Capitol | Camp David | The Pentagon
Which country did the American colonies fight for independence? | Great Britain | France | Spain | Germany
Which holiday falls on the fourth Thursday of November? | Thanksgiving | Veterans Day | Labor Day | Memorial Day
In which sport do you score a touchdown? | Football | Basketball | Baseball | Hockey
Which sport is played at the Masters tournament? | Golf | Tennis | Bowling | Polo
Serena Williams is a champion in which sport? | Tennis | Golf | Track | Volleyball
Tom Brady is famous for playing which sport? | Football | Baseball | Basketball | Hockey
LeBron James is famous for playing which sport? | Basketball | Football | Baseball | Soccer
How many points is a basketball free throw worth? | 1 | 2 | 3 | 0
In baseball, how many strikes make an out? | 3 | 4 | 2 | 5
In baseball, how many balls make a walk? | 4 | 3 | 5 | 2
Which sport uses a shuttlecock? | Badminton | Tennis | Squash | Pickleball
What is the name of Atlanta's NFL team? | Falcons | Hawks | Braves | Dream
What is the name of Atlanta's NBA team? | Hawks | Falcons | Braves | United
The Stanley Cup is the championship trophy for which sport? | Ice hockey | Basketball | Football | Baseball
The World Series is the championship for which sport? | Baseball | Football | Basketball | Soccer
How many rings are on the Olympic flag? | 5 | 4 | 6 | 7
What is the name of Winnie the Pooh's gloomy donkey friend? | Eeyore | Piglet | Tigger | Roo
What kind of animal is Winnie the Pooh? | Bear | Pig | Tiger | Rabbit
Who is Mickey Mouse's girlfriend? | Minnie Mouse | Daisy Duck | Clarabelle Cow | Wilma
Who is Donald Duck's girlfriend? | Daisy Duck | Minnie Mouse | Della Duck | Clarabelle Cow
Which princess lost her glass slipper? | Cinderella | Snow White | Aurora | Belle
Which superhero is called the Man of Steel? | Superman | Iron Man | Batman | Captain America
What is Spider-Man's real name? | Peter Parker | Bruce Wayne | Clark Kent | Tony Stark
What is Iron Man's real name? | Tony Stark | Steve Rogers | Bruce Banner | Peter Parker
Who is Batman's sidekick? | Robin | Alfred | Bucky | Kid Flash
What color is SpongeBob's best friend Patrick? | Pink | Yellow | Blue | Green
What is the name of Charlie Brown's dog? | Snoopy | Odie | Scooby | Spike
What is Garfield's favorite food? | Lasagna | Pizza | Tacos | Fish
In Frozen, what is the name of Elsa's sister? | Anna | Ariel | Aurora | Belle
Which Disney movie features a magic genie in a lamp? | Aladdin | Mulan | Hercules | Pocahontas
What is the name of the boy who never grows up? | Peter Pan | Pinocchio | Christopher Robin | Tom Sawyer
What makes Rudolph different from the other reindeer? | A shiny red nose | Golden antlers | He can talk | He's twice as big
How many dwarfs are there in Snow White? | 7 | 5 | 6 | 8
Which Sesame Street character loves cookies? | Cookie Monster | Elmo | Grover | Oscar
Which Sesame Street character lives in a trash can? | Oscar the Grouch | Big Bird | Elmo | Bert
What color is Big Bird? | Yellow | Blue | Red | Green
In The Wizard of Oz, what does the Scarecrow want? | A brain | A heart | Courage | A home
What vegetable are french fries made from? | Potatoes | Carrots | Onions | Squash
What is the main ingredient in an omelet? | Eggs | Cheese | Flour | Milk
Which fruit "a day keeps the doctor away"? | Apple | Banana | Orange | Grape
What is the main ingredient in ketchup? | Tomatoes | Red peppers | Beets | Strawberries
Cheddar is a type of what? | Cheese | Bread | Apple | Sausage
Which country is famous for tacos? | Mexico | Spain | Italy | Brazil
Which of these is a citrus fruit? | Lemon | Apple | Banana | Grape
Popcorn is made from which grain? | Corn | Wheat | Rice | Oats
Pancake syrup traditionally comes from which tree? | Maple | Oak | Pine | Birch
Who built the ark? | Noah | Moses | Abraham | David
What did God create on the first day in Genesis? | Light | Animals | Plants | People
Who was the first woman in Genesis? | Eve | Sarah | Mary | Ruth
What was the name of Jesus' mother? | Mary | Martha | Elizabeth | Ruth
In which river was Jesus baptized? | Jordan | Nile | Euphrates | Tigris
How many commandments did God give Moses? | 10 | 12 | 7 | 5
Who was Jesus' earthly father? | Joseph | Zechariah | Jacob | Joachim
What did David use to defeat Goliath? | A sling and a stone | A sword | A spear | A bow
In Genesis, which creature tempted Eve? | A serpent | A lion | A goat | A raven
What is the first book of the Bible? | Genesis | Exodus | Matthew | Psalms
How many sides does a triangle have? | 3 | 4 | 5 | 6
What is 7 times 8? | 56 | 54 | 64 | 48
What is 9 times 9? | 81 | 72 | 99 | 89
How many hours are in a day? | 24 | 12 | 20 | 48
How many cents are in a quarter? | 25 | 20 | 50 | 10
How many nickels make a dollar? | 20 | 10 | 25 | 5
What is 100 divided by 4? | 25 | 20 | 40 | 30
How many legs does a tripod have? | 3 | 2 | 4 | 6
How many letters are in the English alphabet? | 26 | 24 | 25 | 28
`),
    medium: parse(`
What is the hardest natural substance? | Diamond | Quartz | Granite | Titanium
What is the chemical symbol for gold? | Au | Ag | Gd | Go
In what year did the Titanic sink? | 1912 | 1905 | 1920 | 1898
What is the smallest US state by area? | Rhode Island | Delaware | Connecticut | New Jersey
How many bones are in the adult human body? | 206 | 186 | 212 | 250
Which language has the most native speakers? | Mandarin Chinese | English | Spanish | Hindi
What is the capital of Canada? | Ottawa | Toronto | Montreal | Vancouver
Which US state has the most people? | California | Texas | Florida | New York
Which gas do plants take in from the air to make food? | Carbon dioxide | Oxygen | Nitrogen | Hydrogen
Which Beatle was the drummer? | Ringo Starr | Paul McCartney | John Lennon | George Harrison
How many minutes are in a full day? | 1,440 | 1,240 | 1,560 | 2,400
What is the capital of Georgia? | Atlanta | Savannah | Augusta | Macon
How many books are in the Protestant Bible? | 66 | 72 | 39 | 73
Which disciple denied Jesus three times? | Peter | Judas | Thomas | John
What was the first plague of Egypt in Exodus? | Water turned to blood | Frogs | Locusts | Darkness
What is the first book of the New Testament? | Matthew | Mark | Acts | Romans
How many strings does a standard guitar have? | 6 | 4 | 5 | 7
Which Great Lake is entirely inside the United States? | Lake Michigan | Lake Superior | Lake Huron | Lake Erie
Who received the first US patent for the telephone? | Alexander Graham Bell | Thomas Edison | Nikola Tesla | Samuel Morse
What is the longest bone in the human body? | Femur | Tibia | Humerus | Spine
In the 1939 movie, what color are Dorothy's slippers? | Ruby red | Silver | Gold | Emerald green
How many teaspoons are in a tablespoon? | 3 | 2 | 4 | 5
How many ounces are in a pound? | 16 | 12 | 10 | 20
What is the largest organ of the human body? | Skin | Liver | Brain | Lungs
As of 2023, which country has the most people? | India | China | United States | Indonesia
What is the capital of Texas? | Austin | Houston | Dallas | San Antonio
In what year did World War II end? | 1945 | 1944 | 1946 | 1918
Which vitamin does your skin make from sunlight? | Vitamin D | Vitamin C | Vitamin A | Vitamin B12
Which state is home to Mount Rushmore? | South Dakota | North Dakota | Wyoming | Montana
Which chess piece can only move diagonally? | Bishop | Rook | Knight | Queen
What is the closest star to Earth? | The Sun | Proxima Centauri | Sirius | Polaris
How many time zones does the contiguous United States have? | 4 | 3 | 5 | 6
Who wrote "The Chronicles of Narnia"? | C.S. Lewis | J.R.R. Tolkien | Roald Dahl | Madeleine L'Engle
What is the only mammal that can truly fly? | Bat | Flying squirrel | Sugar glider | Colugo
What is the largest country by area? | Russia | Canada | China | United States
What is the smallest country in the world? | Vatican City | Monaco | San Marino | Liechtenstein
Which river flows through Paris? | Seine | Thames | Rhône | Loire
What is the capital of South Korea? | Seoul | Busan | Pyongyang | Incheon
What is the capital of Ireland? | Dublin | Cork | Belfast | Galway
What is the capital of Argentina? | Buenos Aires | Córdoba | Santiago | Lima
Which state is the Volunteer State? | Tennessee | Kentucky | Virginia | North Carolina
Which was the last state to join the United States? | Hawaii | Alaska | Arizona | New Mexico
What is the capital of Florida? | Tallahassee | Miami | Orlando | Tampa
What is the capital of California? | Sacramento | Los Angeles | San Francisco | San Diego
What is the capital of New York State? | Albany | New York City | Buffalo | Rochester
What is the capital of Tennessee? | Nashville | Memphis | Knoxville | Chattanooga
What is the capital of North Carolina? | Raleigh | Charlotte | Greensboro | Durham
What is the capital of South Carolina? | Columbia | Charleston | Greenville | Myrtle Beach
What is the capital of Alabama? | Montgomery | Birmingham | Mobile | Huntsville
What is the capital of Nevada? | Carson City | Las Vegas | Reno | Henderson
What is the capital of Illinois? | Springfield | Chicago | Peoria | Naperville
Which city is nicknamed the Motor City? | Detroit | Cleveland | Pittsburgh | Indianapolis
The Gateway Arch is in which city? | St. Louis | Kansas City | Chicago | Denver
The Blue Ridge Mountains are part of which mountain range? | Appalachian | Rocky | Ozark | Sierra Nevada
Which is the largest Great Lake by area? | Lake Superior | Lake Michigan | Lake Huron | Lake Ontario
What is the deepest known point in the ocean? | Mariana Trench | Puerto Rico Trench | Java Trench | Tonga Trench
Machu Picchu is in which country? | Peru | Chile | Bolivia | Ecuador
Stonehenge is in which country? | England | Ireland | Scotland | Wales
Which is the only US state named after a president? | Washington | Lincoln | Jefferson | Madison
The Panama Canal connects the Atlantic Ocean to which ocean? | Pacific | Indian | Arctic | Southern
What is the most common gas in Earth's air? | Nitrogen | Oxygen | Carbon dioxide | Argon
What gives plants their green color? | Chlorophyll | Melanin | Carotene | Iron
Which planet is the hottest? | Venus | Mercury | Mars | Jupiter
What is the center of an atom called? | Nucleus | Proton | Electron | Core
What does a seismograph measure? | Earthquakes | Wind | Rainfall | Air pressure
What is dry ice made of? | Carbon dioxide | Nitrogen | Frozen water | Helium
Which element has the symbol Fe? | Iron | Fluorine | Lead | Francium
Which element has the symbol Na? | Sodium | Nitrogen | Neon | Nickel
What is the most common element in the universe? | Hydrogen | Oxygen | Helium | Carbon
What kind of animal is a Komodo dragon? | Lizard | Snake | Crocodile | Dinosaur
Which of these can live the longest? | Giant tortoise | Elephant | Horse | Dog
How many teeth does a typical adult human have, including wisdom teeth? | 32 | 28 | 30 | 36
What is Earth's outer layer called? | Crust | Mantle | Core | Shell
Who discovered penicillin? | Alexander Fleming | Louis Pasteur | Marie Curie | Jonas Salk
Who described the three laws of motion? | Isaac Newton | Galileo | Albert Einstein | Copernicus
What does DNA stand for? | Deoxyribonucleic acid | Dinitrogen acid | Dynamic nucleic acid | Double nucleus acid
Which planet has the Great Red Spot? | Jupiter | Mars | Saturn | Neptune
What does a light-year measure? | Distance | Time | Brightness | Speed
Whose face is on the $5 bill? | Abraham Lincoln | Alexander Hamilton | Andrew Jackson | Ulysses S. Grant
Whose face is on the $10 bill? | Alexander Hamilton | Benjamin Franklin | Andrew Jackson | Abraham Lincoln
Whose face is on the $20 bill? | Andrew Jackson | Ulysses S. Grant | Alexander Hamilton | George Washington
Whose face is on the nickel? | Thomas Jefferson | Abraham Lincoln | Franklin D. Roosevelt | George Washington
The Wright brothers' first flight was in which state? | North Carolina | Ohio | Virginia | South Carolina
Which president resigned after the Watergate scandal? | Richard Nixon | Gerald Ford | Lyndon Johnson | Jimmy Carter
Which president served more than two terms? | Franklin D. Roosevelt | Theodore Roosevelt | Ulysses S. Grant | Dwight Eisenhower
Which ancient Wonder of the World is still standing? | Great Pyramid of Giza | Colossus of Rhodes | Hanging Gardens of Babylon | Lighthouse of Alexandria
The United States bought Alaska from which country? | Russia | Canada | Britain | Spain
The Louisiana Purchase was bought from which country? | France | Spain | Britain | Mexico
In what year did Pearl Harbor bring the US into World War II? | 1941 | 1939 | 1942 | 1944
Who was the first woman on the US Supreme Court? | Sandra Day O'Connor | Ruth Bader Ginsburg | Sonia Sotomayor | Elena Kagan
Who was known as the Maid of Orléans? | Joan of Arc | Marie Antoinette | Queen Elizabeth I | Florence Nightingale
How many amendments are in the Bill of Rights? | 10 | 12 | 5 | 27
In what year did the Civil War end? | 1865 | 1861 | 1870 | 1863
What was the first permanent English settlement in America? | Jamestown | Plymouth | Roanoke | Boston
Who painted the ceiling of the Sistine Chapel? | Michelangelo | Leonardo da Vinci | Raphael | Donatello
Whose expedition was the first to sail around the world? | Ferdinand Magellan | Christopher Columbus | Vasco da Gama | Francis Drake
In tennis, what is a score of zero called? | Love | Nil | Zip | Duck
How many players does a baseball team have on the field on defense? | 9 | 10 | 11 | 8
Judo was created in which country? | Japan | China | Korea | Brazil
How many players per team are on the ice in hockey, including the goalie? | 6 | 5 | 7 | 11
In golf, what is one stroke under par called? | Birdie | Eagle | Bogey | Albatross
In golf, what is one stroke over par called? | Bogey | Birdie | Eagle | Par plus
How many yards are between the goal lines on a football field? | 100 | 120 | 110 | 90
What is the name of the coffee shop in Friends? | Central Perk | Java Joe's | The Grind | Monk's Cafe
What is the name of Captain Jack Sparrow's ship? | Black Pearl | Flying Dutchman | Queen Anne's Revenge | Jolly Roger
Which instrument does Lisa Simpson play? | Saxophone | Trumpet | Violin | Flute
In Back to the Future, how fast must the time machine go? | 88 mph | 100 mph | 77 mph | 121 mph
Which of these country singers grew up in Georgia? | Luke Bryan | Garth Brooks | Blake Shelton | Tim McGraw
Which Disney princess has a pet tiger named Rajah? | Jasmine | Mulan | Pocahontas | Moana
The Teenage Mutant Ninja Turtles are named after what? | Renaissance artists | Roman emperors | Greek gods | Famous chefs
Who turned the letters on Wheel of Fortune for decades? | Vanna White | Pat Sajak | Alex Trebek | Betty White
How many squares are on a chessboard? | 64 | 81 | 100 | 49
What is the main ingredient in hummus? | Chickpeas | Lentils | Black beans | Peanuts
Which nut is used to make marzipan? | Almond | Cashew | Walnut | Hazelnut
What is the main ingredient in classic pesto? | Basil | Spinach | Parsley | Mint
What are hushpuppies mainly made from? | Cornmeal | Potatoes | Flour and eggs | Rice
What is Georgia's official state crop? | Peanut | Cotton | Corn | Pecan
Vidalia, Georgia is famous for what? | Sweet onions | Peaches | Pecans | Peanuts
Waffle House was founded in which state? | Georgia | Florida | South Carolina | Tennessee
Paella comes from which country? | Spain | Italy | Mexico | Portugal
Sauerkraut is made from which vegetable? | Cabbage | Lettuce | Onion | Cucumber
Which of these peppers is the hottest? | Carolina Reaper | Habanero | Jalapeño | Serrano
What was Jesus' first miracle in the Gospel of John? | Turning water into wine | Walking on water | Feeding the 5,000 | Healing a blind man
Esau sold his birthright for a bowl of what? | Stew | Bread | Figs | Milk
Who is the oldest person in the Bible? | Methuselah | Noah | Abraham | Adam
What is the longest book of the Bible by chapters? | Psalms | Genesis | Isaiah | Jeremiah
Who is traditionally credited with writing most of the Psalms? | David | Solomon | Moses | Asaph
Who was the mother of John the Baptist? | Elizabeth | Mary | Anna | Martha
Which apostle was a tax collector? | Matthew | Peter | Andrew | Luke
On what mountain did Moses receive the Ten Commandments? | Mount Sinai | Mount Zion | Mount Ararat | Mount of Olives
What was the apostle Paul's name before his conversion? | Saul | Simon | Silas | Stephen
Who was the first king of Israel? | Saul | David | Solomon | Samuel
Who climbed a sycamore tree to see Jesus? | Zacchaeus | Nicodemus | Bartimaeus | Lazarus
Who was Ruth's mother-in-law? | Naomi | Orpah | Deborah | Hannah
Which queen risked her life to save her people in Persia? | Esther | Sheba | Jezebel | Vashti
How many seconds are in an hour? | 3,600 | 360 | 6,000 | 1,200
How many feet are in a mile? | 5,280 | 5,000 | 3,280 | 1,760
What is the Roman numeral for 50? | L | C | D | X
How many sides does a dodecagon have? | 12 | 10 | 20 | 8
How many cups are in a pint? | 2 | 4 | 1 | 3
How many inches are in a yard? | 36 | 12 | 24 | 48
What is the fastest bird in a dive? | Peregrine falcon | Bald eagle | Ostrich | Hummingbird
What is a baby goat called? | Kid | Calf | Lamb | Foal
What is a butterfly's resting stage called? | Chrysalis | Larva | Nymph | Cocoon
Which of these mammals lays eggs? | Platypus | Beaver | Otter | Armadillo
Who was the British prime minister for most of World War II? | Winston Churchill | Neville Chamberlain | Clement Attlee | Anthony Eden
Which ancient city was buried by Mount Vesuvius in 79 AD? | Pompeii | Rome | Athens | Carthage
Who brought movable-type printing to Europe? | Johannes Gutenberg | Leonardo da Vinci | Martin Luther | Galileo Galilei
Who wrote "On the Origin of Species"? | Charles Darwin | Isaac Newton | Gregor Mendel | Louis Pasteur
Who painted "The Starry Night"? | Vincent van Gogh | Claude Monet | Pablo Picasso | Salvador Dalí
Which part of a cell is known as its powerhouse? | Mitochondria | Nucleus | Ribosome | Cell wall
Which gas makes up about 21% of Earth's air? | Oxygen | Nitrogen | Carbon dioxide | Argon
Which bird lays the largest eggs? | Ostrich | Emu | Bald eagle | Swan
Who was Moses' brother? | Aaron | Joshua | Caleb | Levi
What is the national dish of Scotland? | Haggis | Fish and chips | Shepherd's pie | Bangers and mash
Which planet was reclassified as a dwarf planet in 2006? | Pluto | Neptune | Mercury | Ceres
Which desert covers much of Mongolia? | Gobi | Sahara | Kalahari | Atacama
As of 2025, what is the tallest building in the world? | Burj Khalifa | Shanghai Tower | One World Trade Center | Taipei 101
What is the longest-running American animated TV series? | The Simpsons | Family Guy | South Park | SpongeBob SquarePants
In which sport would you perform a "clean and jerk"? | Weightlifting | Gymnastics | Wrestling | Rowing
In what year did Atlanta host the Summer Olympics? | 1996 | 1992 | 2000 | 1988
Which US president was from Georgia? | Jimmy Carter | Lyndon Johnson | Andrew Jackson | James Polk
In what year did the first iPhone come out? | 2007 | 2005 | 2008 | 2010
How many lines are on a music staff? | 5 | 4 | 6 | 7
How many sides does a heptagon have? | 7 | 6 | 8 | 9
What is the next prime number after 7? | 11 | 9 | 13 | 10
In triathlon, what is the swim-to-bike transition called? | T1 | T2 | The pit | The swap
How many legs does a crab have, counting its claws? | 10 | 8 | 6 | 12
What is the largest kind of penguin? | Emperor penguin | King penguin | Adélie penguin | Gentoo penguin
What is the capital of Portugal? | Lisbon | Porto | Madrid | Seville
What is the capital of Greece? | Athens | Sparta | Thessaloniki | Corinth
What is the capital of Norway? | Oslo | Bergen | Stockholm | Copenhagen
What is the capital of Sweden? | Stockholm | Oslo | Gothenburg | Helsinki
What is the capital of Denmark? | Copenhagen | Oslo | Aarhus | Amsterdam
What is the capital of the Netherlands? | Amsterdam | Rotterdam | Utrecht | Brussels
What is the capital of Belgium? | Brussels | Antwerp | Bruges | Amsterdam
What is the capital of Austria? | Vienna | Salzburg | Munich | Prague
What is the capital of Poland? | Warsaw | Kraków | Gdańsk | Prague
What is the capital of Hungary? | Budapest | Prague | Vienna | Bucharest
What is the capital of the Czech Republic? | Prague | Brno | Bratislava | Budapest
What is the capital of Finland? | Helsinki | Oslo | Tallinn | Stockholm
What is the capital of India? | New Delhi | Mumbai | Kolkata | Bangalore
What is the capital of Thailand? | Bangkok | Phuket | Chiang Mai | Hanoi
What is the capital of the Philippines? | Manila | Cebu City | Davao City | Makati
What is the capital of Peru? | Lima | Cusco | Quito | Bogotá
What is the capital of Colombia? | Bogotá | Medellín | Cali | Cartagena
What is the capital of Chile? | Santiago | Valparaíso | Lima | Buenos Aires
What is the capital of Cuba? | Havana | Santiago de Cuba | San Juan | Kingston
What is the capital of Jamaica? | Kingston | Montego Bay | Nassau | Havana
What is the capital of Kenya? | Nairobi | Mombasa | Addis Ababa | Kampala
What is the capital of Saudi Arabia? | Riyadh | Jeddah | Mecca | Dubai
What is the capital of Iran? | Tehran | Baghdad | Isfahan | Kabul
What is the capital of Iraq? | Baghdad | Basra | Tehran | Damascus
What is the capital of Scotland? | Edinburgh | Glasgow | Aberdeen | Inverness
What is the capital of Wales? | Cardiff | Swansea | Newport | Bristol
What is the capital of Iceland? | Reykjavík | Oslo | Nuuk | Helsinki
What is the capital of Ukraine? | Kyiv | Lviv | Odesa | Kharkiv
What is the capital of Ohio? | Columbus | Cleveland | Cincinnati | Dayton
What is the capital of Michigan? | Lansing | Detroit | Grand Rapids | Ann Arbor
What is the capital of Pennsylvania? | Harrisburg | Philadelphia | Pittsburgh | Scranton
What is the capital of Virginia? | Richmond | Virginia Beach | Norfolk | Arlington
What is the capital of Louisiana? | Baton Rouge | New Orleans | Shreveport | Lafayette
What is the capital of Mississippi? | Jackson | Biloxi | Tupelo | Hattiesburg
What is the capital of Arizona? | Phoenix | Tucson | Flagstaff | Mesa
What is the capital of Colorado? | Denver | Colorado Springs | Boulder | Aspen
What is the capital of Massachusetts? | Boston | Worcester | Cambridge | Springfield
What is the capital of Oregon? | Salem | Portland | Eugene | Bend
What is the capital of Utah? | Salt Lake City | Provo | Ogden | Park City
What is the capital of Minnesota? | Saint Paul | Minneapolis | Duluth | Rochester
What is the capital of Missouri? | Jefferson City | St. Louis | Kansas City | Springfield
What is the capital of Arkansas? | Little Rock | Fayetteville | Fort Smith | Hot Springs
What is the capital of Oklahoma? | Oklahoma City | Tulsa | Norman | Lawton
What is the capital of Hawaii? | Honolulu | Hilo | Lahaina | Kailua
What is the capital of Alaska? | Juneau | Anchorage | Fairbanks | Sitka
What is the capital of West Virginia? | Charleston | Morgantown | Wheeling | Huntington
Which state is the Land of Lincoln? | Illinois | Kentucky | Indiana | Ohio
Which state is the Show-Me State? | Missouri | Montana | Kansas | Iowa
Which state is the Bluegrass State? | Kentucky | Tennessee | Virginia | West Virginia
Which state is the Empire State? | New York | Pennsylvania | New Jersey | Massachusetts
Which state is the Palmetto State? | South Carolina | North Carolina | Florida | Georgia
Which state is the Tar Heel State? | North Carolina | South Carolina | Virginia | Tennessee
Which state is the Golden State? | California | Nevada | Colorado | Arizona
Which state is nicknamed the Last Frontier? | Alaska | Montana | Wyoming | Hawaii
Which of these states borders the most other states? | Tennessee | Georgia | Kentucky | Ohio
How many states border Georgia? | 5 | 4 | 6 | 3
Which state is directly west of Georgia? | Alabama | Mississippi | Tennessee | South Carolina
Which South American country has the most people? | Brazil | Argentina | Colombia | Peru
In which country is Mount Fuji? | Japan | China | South Korea | Nepal
Which US city is nicknamed the Big Easy? | New Orleans | Las Vegas | Miami | Memphis
Which US city is the City of Brotherly Love? | Philadelphia | Boston | Baltimore | Pittsburgh
The Alamo is in which Texas city? | San Antonio | Austin | Houston | Dallas
Which strait separates Asia from North America? | Bering Strait | Strait of Gibraltar | Strait of Hormuz | Drake Passage
Which country does Greenland belong to? | Denmark | Canada | Norway | Iceland
Niagara Falls sits on the border of the US and which country? | Canada | Mexico | Greenland | Cuba
Mount Everest sits on the border of Nepal and which country? | China | India | Bhutan | Pakistan
What is the chemical symbol for carbon? | C | Ca | Co | Cr
What is the chemical symbol for helium? | He | H | Hl | Hm
What is the chemical symbol for copper? | Cu | Co | Cp | Cr
Which planet is second from the Sun? | Venus | Mercury | Earth | Mars
What is the largest muscle in the human body? | Gluteus maximus | Quadriceps | Biceps | Latissimus dorsi
Carrots are famous for which vitamin? | Vitamin A | Vitamin C | Vitamin D | Vitamin K
What is the traditional normal human body temperature? | 98.6°F | 96.8°F | 100.4°F | 99.9°F
Which organs filter your blood and make urine? | Kidneys | Lungs | Liver | Spleen
What kind of energy is stored in a battery? | Chemical | Nuclear | Solar | Thermal
What is the unit of electrical resistance? | Ohm | Volt | Watt | Amp
Light bulbs are often rated in which unit of power? | Watt | Volt | Ohm | Joule
Which part of a plant soaks up water from the soil? | Roots | Leaves | Petals | Stem
What process do plants use to make food from sunlight? | Photosynthesis | Respiration | Germination | Pollination
What do you call animals that are active at night? | Nocturnal | Diurnal | Crepuscular | Arboreal
Which scientist is famous for the falling-apple story about gravity? | Isaac Newton | Albert Einstein | Galileo Galilei | Charles Darwin
Who famously flew a kite in a storm to study electricity? | Benjamin Franklin | Thomas Edison | Nikola Tesla | Alexander Graham Bell
Who developed the first widely used polio vaccine? | Jonas Salk | Louis Pasteur | Edward Jenner | Marie Curie
Who was the first woman to win a Nobel Prize? | Marie Curie | Rosalind Franklin | Jane Goodall | Ada Lovelace
What is a group of stars forming a named pattern called? | Constellation | Galaxy | Nebula | Comet
About how long does the Moon take to orbit Earth? | About a month | About a week | About a year | About a day
What is the Sun mostly made of? | Hydrogen | Helium | Oxygen | Carbon
Which metal is liquid at room temperature? | Mercury | Lead | Tin | Aluminum
Who was the second President of the United States? | John Adams | Thomas Jefferson | James Madison | John Quincy Adams
Who was the third President of the United States? | Thomas Jefferson | James Madison | John Adams | James Monroe
Whose face is on the penny? | Abraham Lincoln | George Washington | Thomas Jefferson | Benjamin Franklin
Whose face is on the quarter? | George Washington | Abraham Lincoln | John F. Kennedy | Thomas Jefferson
Which president was assassinated in Dallas in 1963? | John F. Kennedy | Lyndon Johnson | Robert Kennedy | Richard Nixon
Which president was a Hollywood actor before politics? | Ronald Reagan | Richard Nixon | Gerald Ford | Jimmy Carter
Who was the youngest person ever elected president? | John F. Kennedy | Theodore Roosevelt | Bill Clinton | Barack Obama
Which war was fought from 1950 to 1953? | Korean War | Vietnam War | World War II | Gulf War
In what year did the American Civil War begin? | 1861 | 1860 | 1865 | 1858
Who made the first solo nonstop flight across the Atlantic? | Charles Lindbergh | Amelia Earhart | Howard Hughes | Orville Wright
Which civilization built Machu Picchu? | The Inca | The Maya | The Aztec | The Olmec
Which Egyptian queen allied with Mark Antony? | Cleopatra | Nefertiti | Hatshepsut | Nefertari
Who crowned himself Emperor of the French in 1804? | Napoleon Bonaparte | Louis XIV | Charlemagne | Louis XVI
Which country was ruled by czars? | Russia | Poland | Germany | Austria
Which document declared freedom for slaves in Confederate states? | Emancipation Proclamation | Bill of Rights | Gettysburg Address | Missouri Compromise
Who said "Give me liberty, or give me death!"? | Patrick Henry | Paul Revere | Samuel Adams | Nathan Hale
Who made the famous midnight ride in 1775? | Paul Revere | Patrick Henry | John Hancock | Benedict Arnold
The Boston Tea Party protested a tax on what? | Tea | Sugar | Stamps | Coffee
Which city was the first capital under the US Constitution? | New York City | Philadelphia | Washington, D.C. | Boston
Who was the first person in space? | Yuri Gagarin | Alan Shepard | John Glenn | Neil Armstrong
Who was the first American woman in space? | Sally Ride | Christa McAuliffe | Mae Jemison | Valentina Tereshkova
What was the first artificial satellite? | Sputnik 1 | Explorer 1 | Vostok 1 | Telstar
Who refused to give up her bus seat in Montgomery in 1955? | Rosa Parks | Harriet Tubman | Coretta Scott King | Ruby Bridges
Who led enslaved people to freedom on the Underground Railroad? | Harriet Tubman | Frederick Douglass | Sojourner Truth | Rosa Parks
In which city was Martin Luther King Jr. born? | Atlanta | Montgomery | Birmingham | Memphis
Who wrote the "Star-Spangled Banner"? | Francis Scott Key | Thomas Jefferson | Betsy Ross | Paul Revere
Who is said to have sewn the first American flag? | Betsy Ross | Martha Washington | Abigail Adams | Dolley Madison
Which was NOT one of Columbus's ships in 1492? | Mayflower | Niña | Pinta | Santa María
How many players per team are on a volleyball court? | 6 | 5 | 7 | 4
How many periods are in an NHL hockey game? | 3 | 4 | 2 | 5
How long is an NBA quarter? | 12 minutes | 10 minutes | 15 minutes | 20 minutes
How many minutes is a regulation soccer match? | 90 | 80 | 60 | 100
In which country were modern soccer rules first written down? | England | Brazil | Italy | Spain
In which country did the ancient Olympic Games begin? | Greece | Italy | Egypt | Turkey
Which sport is nicknamed "the sweet science"? | Boxing | Fencing | Chess | Golf
Which golfer was nicknamed the Golden Bear? | Jack Nicklaus | Arnold Palmer | Tiger Woods | Gary Player
Who holds the MLB record for most career home runs? | Barry Bonds | Hank Aaron | Babe Ruth | Willie Mays
Hank Aaron broke Babe Ruth's home run record playing for which team? | Atlanta Braves | Milwaukee Brewers | New York Mets | Chicago Cubs
In which sport do you bowl strikes and spares? | Bowling | Cricket | Curling | Golf
The Masters golf tournament is played in which Georgia city? | Augusta | Atlanta | Savannah | Macon
Which college football team is called the Yellow Jackets? | Georgia Tech | Georgia | Clemson | Auburn
Uga the bulldog is the mascot of which school? | University of Georgia | Georgia Tech | Mississippi State | Yale
In which sport do players often score a "hat trick"? | Ice hockey | Tennis | Golf | Swimming
In tennis scoring, what comes after 30? | 40 | 45 | 35 | 50
How many Grand Slam tournaments are there in tennis each year? | 4 | 3 | 5 | 6
Which NFL team plays at Lambeau Field? | Green Bay Packers | Chicago Bears | Minnesota Vikings | Detroit Lions
Which NFL team is nicknamed "America's Team"? | Dallas Cowboys | New York Giants | Green Bay Packers | Pittsburgh Steelers
What color jersey does the Tour de France leader wear? | Yellow | Green | Red | Polka dot
Who played Jack in the 1997 movie Titanic? | Leonardo DiCaprio | Brad Pitt | Matt Damon | Johnny Depp
Who directed E.T. the Extra-Terrestrial? | Steven Spielberg | George Lucas | Ron Howard | Robert Zemeckis
In The Sound of Music, what is the family's last name? | von Trapp | Schmidt | Müller | von Braun
What is the name of the kingdom in Frozen? | Arendelle | Corona | Agrabah | Atlantica
In The Lion King, what kind of animal is Timon? | Meerkat | Warthog | Mongoose | Lemur
In The Lion King, what kind of animal is Pumbaa? | Warthog | Boar | Hippo | Rhino
What town is the setting of It's a Wonderful Life? | Bedford Falls | Mayberry | Hill Valley | Stars Hollow
What town did Sheriff Andy Taylor watch over? | Mayberry | Bedford Falls | Hazzard | Hooterville
Which TV show starred the Tanner family in San Francisco? | Full House | Family Matters | Growing Pains | Step by Step
"Live long and prosper" comes from which show? | Star Trek | Star Wars | Doctor Who | Battlestar Galactica
Which instrument did Louis Armstrong famously play? | Trumpet | Saxophone | Clarinet | Trombone
Which band recorded "Bohemian Rhapsody"? | Queen | The Who | Led Zeppelin | The Rolling Stones
Who sang "Respect" in 1967? | Aretha Franklin | Diana Ross | Tina Turner | Gladys Knight
Which singer was known as the Man in Black? | Johnny Cash | Willie Nelson | Merle Haggard | Waylon Jennings
Who sang "Jolene"? | Dolly Parton | Reba McEntire | Loretta Lynn | Patsy Cline
In the first Home Alone, where is the family flying? | Paris | London | Rome | New York
What is the name of Dorothy's dog in The Wizard of Oz? | Toto | Benji | Lassie | Spot
Which Pixar movie stars a rat who dreams of being a chef? | Ratatouille | Up | Cars | Coco
Which Pixar movie takes place inside a girl's mind? | Inside Out | Soul | Luca | Brave
Which Pixar movie stars a little robot cleaning up Earth? | WALL-E | Up | Toy Story | Big Hero 6
Who voiced Woody in Toy Story? | Tom Hanks | Tim Allen | Billy Crystal | Robin Williams
Who voiced the Genie in the 1992 Aladdin? | Robin Williams | Eddie Murphy | Billy Crystal | Will Smith
What is the name of Han Solo's ship? | Millennium Falcon | Death Star | X-Wing | Enterprise
Who is Harry Potter's red-haired best friend? | Ron Weasley | Neville Longbottom | Draco Malfoy | Seamus Finnigan
What is the name of the wizarding school in Harry Potter? | Hogwarts | Durmstrang | Beauxbatons | Ilvermorny
What is Michael Scott's job title on The Office? | Regional manager | Salesman | Accountant | CEO
Which game show's announcer says "Come on down!"? | The Price Is Right | Wheel of Fortune | Family Feud | Jeopardy!
Who hosted Jeopardy! from 1984 to 2020? | Alex Trebek | Pat Sajak | Bob Barker | Ken Jennings
In chess, which piece can never move backward? | Pawn | Knight | Bishop | Rook
How many pieces does each player start with in chess? | 16 | 12 | 18 | 20
What is the name of the lion in The Chronicles of Narnia? | Aslan | Mufasa | Simba | Leo
Gazpacho is a cold soup from which country? | Spain | Italy | Mexico | Greece
What is tofu made from? | Soybeans | Rice | Wheat | Chickpeas
Besides basil, which nut goes in classic pesto? | Pine nuts | Walnuts | Almonds | Cashews
Besides coconut, which fruit is in a piña colada? | Pineapple | Mango | Banana | Orange
Which meat is in a Reuben sandwich? | Corned beef | Turkey | Ham | Roast beef
Feta cheese comes from which country? | Greece | Italy | France | Spain
What is the main ingredient in tzatziki? | Yogurt | Sour cream | Mayonnaise | Cream cheese
Pickles are usually made from which vegetable? | Cucumbers | Zucchini | Carrots | Okra
Georgia and which other state both claim to have invented Brunswick stew? | Virginia | Alabama | Texas | Tennessee
Which Georgia city is known for its historic squares and Spanish moss? | Savannah | Macon | Athens | Augusta
Who was Isaac's father? | Abraham | Jacob | Noah | Lot
Who were Isaac's twin sons? | Jacob and Esau | Cain and Abel | Peter and Andrew | James and John
Who committed the first murder in the Bible? | Cain | Abel | Lamech | Esau
What new name did God give Jacob? | Israel | Abraham | Judah | Joshua
How many sons did Jacob have? | 12 | 10 | 7 | 14
Who interpreted Pharaoh's dreams? | Joseph | Daniel | Moses | Aaron
What food did God provide the Israelites in the wilderness? | Manna | Figs | Fish | Locusts
Who was King Solomon's father? | David | Saul | Samuel | Absalom
Which king asked God for wisdom? | Solomon | David | Saul | Hezekiah
Which prophet faced the prophets of Baal on Mount Carmel? | Elijah | Elisha | Jeremiah | Isaiah
Who was the mother of the prophet Samuel? | Hannah | Sarah | Rachel | Deborah
What did Peter and Andrew do for a living? | Fishermen | Tax collectors | Carpenters | Tentmakers
What was the apostle Paul's trade? | Tentmaker | Fisherman | Carpenter | Tax collector
Which disciple doubted Jesus had risen until he saw the wounds? | Thomas | Peter | John | Philip
In which garden did Jesus pray before his arrest? | Gethsemane | Eden | Babylon | Galilee
Which Roman governor washed his hands at Jesus' trial? | Pontius Pilate | Herod | Caesar Augustus | Felix
What is the shortest verse in most English Bibles? | Jesus wept. | God is love. | Pray continually. | Rejoice always.
Whom did Jesus raise from the dead after four days? | Lazarus | Jairus | Bartimaeus | Nicodemus
Which parable tells of a son who wastes his inheritance? | The prodigal son | The good Samaritan | The sower | The lost sheep
Which Gospel writer was a physician? | Luke | Mark | Matthew | John
Which city did God send Jonah to preach to? | Nineveh | Tarshish | Babylon | Joppa
What is 13 squared? | 169 | 156 | 196 | 144
What is the square root of 144? | 12 | 14 | 11 | 16
What is 25% of 80? | 20 | 25 | 40 | 16
How many degrees are in a circle? | 360 | 180 | 90 | 400
The angles of a triangle add up to how many degrees? | 180 | 360 | 90 | 270
What is the Roman numeral for 1,000? | M | D | C | K
How many sides does an octagon have? | 8 | 6 | 10 | 12
How many millimeters are in a centimeter? | 10 | 100 | 1,000 | 5
How many grams are in a kilogram? | 1,000 | 100 | 10,000 | 500
How many feet are in a yard? | 3 | 2 | 4 | 12
What is 1/4 as a decimal? | 0.25 | 0.4 | 0.14 | 0.75
What is 3/4 as a percent? | 75% | 34% | 25% | 70%
What comes next: 2, 4, 8, 16...? | 32 | 24 | 20 | 18
How many years are in a millennium? | 1,000 | 100 | 10,000 | 500
What is a word that reads the same backward and forward called? | Palindrome | Anagram | Homonym | Acronym
Which Greek god ruled the sea? | Poseidon | Zeus | Hades | Apollo
`),
    hard: parse(`
What is the capital of Australia? | Canberra | Sydney | Melbourne | Perth
Counting cold deserts, what is the largest desert in the world? | Antarctica | Sahara | Gobi | Arabian
What is the capital of the COUNTRY of Georgia? | Tbilisi | Yerevan | Baku | Atlanta
Which country has the longest coastline? | Canada | Russia | Australia | Norway
Mount Kilimanjaro is in which country? | Tanzania | Kenya | Uganda | Ethiopia
What is the capital of Brazil? | Brasília | Rio de Janeiro | São Paulo | Salvador
What is the capital of Turkey? | Ankara | Istanbul | Izmir | Antalya
What is the capital of Switzerland? | Bern | Zurich | Geneva | Basel
What is the capital of New Zealand? | Wellington | Auckland | Christchurch | Queenstown
Which was the first state to ratify the Constitution? | Delaware | Pennsylvania | New Jersey | Georgia
What is the capital of Kentucky? | Frankfort | Louisville | Lexington | Bowling Green
What is the capital of Washington State? | Olympia | Seattle | Tacoma | Spokane
Which African country has the most people? | Nigeria | Egypt | Ethiopia | South Africa
The Taj Mahal is in which city? | Agra | New Delhi | Mumbai | Jaipur
Which blood type is the universal donor? | O negative | AB positive | A negative | B positive
What is the smallest bone in the human body? | Stapes, in the ear | Coccyx | Pinky toe bone | Kneecap
Which planet spins on its side? | Uranus | Neptune | Saturn | Venus
Whose face is on the dime? | Franklin D. Roosevelt | John F. Kennedy | Thomas Jefferson | Theodore Roosevelt
Who was the first Roman emperor? | Augustus | Julius Caesar | Nero | Caligula
In Brazilian jiu-jitsu, which adult belt comes right after blue? | Purple | Brown | Green | Black
How long is the swim in a full Ironman triathlon? | 2.4 miles | 1.2 miles | 3.1 miles | 0.9 miles
How long is the bike leg in a full Ironman triathlon? | 112 miles | 56 miles | 100 miles | 140 miles
In Finding Nemo, what kind of fish is Dory? | Blue tang | Clownfish | Angelfish | Pufferfish
In Scrabble, how many points is the letter Q worth? | 10 | 8 | 5 | 12
Which pasta is shaped like little bow ties? | Farfalle | Penne | Fusilli | Orzo
A sesquicentennial celebrates how many years? | 150 | 100 | 125 | 200
Which planet has the most known moons, as of 2025? | Saturn | Jupiter | Uranus | Neptune
What is the chemical symbol for potassium? | K | P | Po | Pt
What is the chemical symbol for silver? | Ag | Si | Sv | Au
What is the chemical symbol for lead? | Pb | Le | Ld | Pd
Which letter does not appear anywhere on the periodic table? | J | Q | X | Z
What is the largest moon in our solar system? | Ganymede | Titan | Callisto | Europa
What is the longest river in Europe? | Volga | Danube | Rhine | Dnieper
What is the largest lake in Africa? | Lake Victoria | Lake Tanganyika | Lake Malawi | Lake Chad
What is the capital of British Columbia? | Victoria | Vancouver | Kelowna | Surrey
What is the capital of Morocco? | Rabat | Casablanca | Marrakesh | Fez
What is the capital of Vietnam? | Hanoi | Ho Chi Minh City | Da Nang | Hue
What is the capital of Pakistan? | Islamabad | Karachi | Lahore | Peshawar
What is the capital of Nigeria? | Abuja | Lagos | Kano | Ibadan
What is the capital of Kazakhstan? | Astana | Almaty | Tashkent | Bishkek
What is the capital of Myanmar? | Naypyidaw | Yangon | Mandalay | Bangkok
Which US state has the most counties? | Texas | Georgia | Kentucky | Virginia
Georgia has the second most counties of any state. How many? | 159 | 120 | 99 | 254
What is the highest point in Georgia? | Brasstown Bald | Stone Mountain | Kennesaw Mountain | Blood Mountain
Which river forms much of the border between Georgia and South Carolina? | Savannah River | Chattahoochee River | Altamaha River | Flint River
Lake Lanier was created by damming which river? | Chattahoochee | Savannah | Etowah | Oconee
Who was the first Vice President of the United States? | John Adams | Thomas Jefferson | Aaron Burr | John Jay
Who was president when the US bought Alaska? | Andrew Johnson | Abraham Lincoln | Ulysses S. Grant | Rutherford B. Hayes
Which president served the shortest time in office? | William Henry Harrison | James Garfield | Zachary Taylor | Warren Harding
In what year did the Berlin Wall go up? | 1961 | 1945 | 1953 | 1968
Which treaty officially ended World War I? | Treaty of Versailles | Treaty of Paris | Treaty of Ghent | Treaty of Utrecht
In what year was the Magna Carta sealed? | 1215 | 1066 | 1492 | 1314
The Hundred Years' War was fought between England and which country? | France | Spain | Scotland | The Netherlands
Who composed the "Moonlight Sonata"? | Ludwig van Beethoven | Wolfgang Amadeus Mozart | Johann Sebastian Bach | Frédéric Chopin
Who wrote "Pride and Prejudice"? | Jane Austen | Charlotte Brontë | Emily Brontë | Mary Shelley
Who wrote "1984"? | George Orwell | Aldous Huxley | Ray Bradbury | H.G. Wells
Who wrote "The Great Gatsby"? | F. Scott Fitzgerald | Ernest Hemingway | John Steinbeck | William Faulkner
How many players are on the field for one team in rugby union? | 15 | 13 | 11 | 12
Which country has won the most men's FIFA World Cups? | Brazil | Germany | Italy | Argentina
How long is an Olympic swimming pool? | 50 meters | 25 meters | 100 meters | 75 meters
What is the diameter of a regulation basketball hoop? | 18 inches | 16 inches | 20 inches | 24 inches
In Brazilian jiu-jitsu, what is the red-and-black belt above black called? | Coral belt | Gold belt | Master belt | Ruby belt
Which family is credited with developing Brazilian jiu-jitsu? | The Gracie family | The Machado family | The Ribeiro family | The Mendes family
How long is a marathon in kilometers? | 42.195 km | 40 km | 42 km | 41.6 km
What is the smallest prime number? | 2 | 1 | 3 | 0
What is pi rounded to four decimal places? | 3.1416 | 3.1415 | 3.1428 | 3.1406
What is 2 to the 10th power? | 1,024 | 1,000 | 512 | 2,048
What is the Roman numeral for 500? | D | C | M | L
How many bones are in the human hand and wrist? | 27 | 19 | 32 | 22
What is the largest artery in the human body? | Aorta | Carotid artery | Femoral artery | Pulmonary artery
Which part of the brain mainly controls balance and coordination? | Cerebellum | Cerebrum | Brain stem | Hypothalamus
About how fast does sound travel through air at sea level? | 767 mph | 186 mph | 1,500 mph | 3,000 mph
Which blood type is the rarest in the United States? | AB negative | O negative | B negative | A negative
What is the hardest substance in the human body? | Tooth enamel | Bone | Fingernails | Cartilage
Which planet's day is longer than its year? | Venus | Mercury | Mars | Neptune
What was the supercontinent that existed about 300 million years ago? | Pangaea | Gondwana | Laurasia | Rodinia
What is the study of fungi called? | Mycology | Botany | Entomology | Virology
What does a herpetologist study? | Reptiles and amphibians | Insects | Birds | Fish
How many books are in the Old Testament of the Protestant Bible? | 39 | 27 | 46 | 66
How many books are in the New Testament? | 27 | 39 | 21 | 30
Who was the father of John the Baptist? | Zechariah | Joseph | Simeon | Eli
Who was the first Christian martyr in the book of Acts? | Stephen | Peter | James | Paul
In Acts, which sorcerer tried to buy the power of the Holy Spirit? | Simon | Elymas | Demetrius | Felix
Which prophet was taken up to heaven in a whirlwind? | Elijah | Elisha | Enoch | Isaiah
Which left-handed judge of Israel killed King Eglon? | Ehud | Gideon | Samson | Othniel
What was the name of Abraham's nephew who lived in Sodom? | Lot | Laban | Nahor | Terah
How many years did the Israelites wander in the wilderness? | 40 | 30 | 70 | 12
Which book of the Bible never mentions God by name? | Esther | Ruth | Jonah | Job
Which of Jesus' disciples was called "the Zealot"? | Simon | Thomas | Jude | Bartholomew
On which island was the book of Revelation written? | Patmos | Crete | Cyprus | Malta
What does "Pentateuch" refer to? | The first five books of the Bible | The four Gospels | The Psalms | The minor prophets
Which country produces the most coffee? | Brazil | Vietnam | Colombia | Ethiopia
What is gnocchi? | Potato dumplings | Rice balls | A cheese pastry | Fried dough
What does "RSVP" stand for? | Répondez s'il vous plaît | Reply soon, very politely | Return signature via post | Respond so we prepare
What does "e.g." stand for? | Exempli gratia | Et genus | Ergo gratia | Exemplum generale
Which country has the most ancient pyramids? | Sudan | Egypt | Mexico | Peru
Which mountain range is traditionally the border between Europe and Asia? | Ural Mountains | Alps | Carpathian Mountains | Himalayas
What is the largest island in the world that isn't a continent? | Greenland | New Guinea | Borneo | Madagascar
Which is the only continent in all four hemispheres? | Africa | Asia | Europe | South America
What does HTTP stand for? | Hypertext Transfer Protocol | High Tech Text Process | Hyperlink Text Transfer Page | Home Tool Transfer Protocol
Who co-founded Microsoft with Bill Gates? | Paul Allen | Steve Jobs | Steve Wozniak | Larry Page
What was Disney's first full-length animated feature film? | Snow White and the Seven Dwarfs | Pinocchio | Cinderella | Fantasia
Which film won the first Academy Award for Best Picture? | Wings | Sunrise | The Jazz Singer | Ben-Hur
In what year did the first Star Wars movie come out? | 1977 | 1980 | 1975 | 1983
By land area, what is the largest state east of the Mississippi River? | Georgia | Michigan | Florida | New York
What is the capital of Vermont? | Montpelier | Burlington | Rutland | Stowe
What is the capital of South Dakota? | Pierre | Sioux Falls | Rapid City | Aberdeen
What is the capital of North Dakota? | Bismarck | Fargo | Grand Forks | Minot
What is the capital of Delaware? | Dover | Wilmington | Newark | Lewes
What is the capital of New Jersey? | Trenton | Newark | Jersey City | Princeton
What is the capital of Maine? | Augusta | Portland | Bangor | Bar Harbor
What is the capital of Wyoming? | Cheyenne | Casper | Jackson | Laramie
What is the capital of Montana? | Helena | Billings | Missoula | Bozeman
What is the capital of Idaho? | Boise | Idaho Falls | Pocatello | Coeur d'Alene
What is the capital of Nebraska? | Lincoln | Omaha | Grand Island | Kearney
What is the capital of Kansas? | Topeka | Wichita | Kansas City | Lawrence
What is the capital of Iowa? | Des Moines | Cedar Rapids | Iowa City | Davenport
What is the capital of Wisconsin? | Madison | Milwaukee | Green Bay | Kenosha
What is the capital of New Hampshire? | Concord | Manchester | Nashua | Portsmouth
What is the capital of Connecticut? | Hartford | New Haven | Stamford | Bridgeport
What is the capital of Maryland? | Annapolis | Baltimore | Bethesda | Frederick
What is the capital of New Mexico? | Santa Fe | Albuquerque | Las Cruces | Taos
What is the capital of the Canadian province of Ontario? | Toronto | Ottawa | Hamilton | London
What is the capital of the Canadian province of Quebec? | Quebec City | Montreal | Gatineau | Laval
What is the capital of Ethiopia? | Addis Ababa | Nairobi | Asmara | Mogadishu
What is the capital of Ghana? | Accra | Kumasi | Lagos | Lomé
What is the capital of Venezuela? | Caracas | Maracaibo | Bogotá | Quito
What is the capital of Ecuador? | Quito | Guayaquil | Lima | Cuenca
What is the capital of Uruguay? | Montevideo | Asunción | Buenos Aires | Punta del Este
What is the capital of Paraguay? | Asunción | Montevideo | La Paz | Sucre
What is the capital of Mongolia? | Ulaanbaatar | Astana | Bishkek | Hohhot
What is the capital of Nepal? | Kathmandu | Pokhara | Thimphu | Dhaka
What is the capital of Bangladesh? | Dhaka | Chittagong | Kolkata | Kathmandu
What is the capital of Romania? | Bucharest | Budapest | Cluj-Napoca | Sofia
What is the capital of Bulgaria? | Sofia | Bucharest | Belgrade | Varna
What is the capital of Croatia? | Zagreb | Split | Belgrade | Ljubljana
What is the capital of Serbia? | Belgrade | Zagreb | Sarajevo | Sofia
What is the capital of Slovenia? | Ljubljana | Zagreb | Bratislava | Maribor
What is the capital of Slovakia? | Bratislava | Prague | Košice | Budapest
What is the capital of Lithuania? | Vilnius | Riga | Tallinn | Kaunas
What is the capital of Latvia? | Riga | Vilnius | Tallinn | Minsk
What is the capital of Estonia? | Tallinn | Riga | Helsinki | Tartu
What is the capital of Cambodia? | Phnom Penh | Siem Reap | Vientiane | Bangkok
What is the capital of Laos? | Vientiane | Luang Prabang | Phnom Penh | Hanoi
What is the official capital of Malaysia? | Kuala Lumpur | Penang | Singapore | Jakarta
Which country was once called Abyssinia? | Ethiopia | Eritrea | Somalia | Sudan
Which country was once called Siam? | Thailand | Cambodia | Myanmar | Laos
Which country was once called Persia? | Iran | Iraq | Turkey | Syria
Which country was once called Ceylon? | Sri Lanka | Bangladesh | Myanmar | Maldives
What is the driest non-polar desert on Earth? | Atacama | Sahara | Gobi | Mojave
What is the highest mountain in North America? | Denali | Mount Whitney | Mount Logan | Mount Rainier
What is the tallest waterfall in the world? | Angel Falls | Niagara Falls | Victoria Falls | Iguazu Falls
What is the deepest lake in the world? | Lake Baikal | Lake Superior | Lake Tanganyika | Crater Lake
Which US state has the longest coastline? | Alaska | Florida | California | Hawaii
As of 2025, which state has the most national parks? | California | Alaska | Utah | Colorado
Which US state has the fewest people? | Wyoming | Vermont | Alaska | North Dakota
What is the most abundant element in Earth's crust? | Oxygen | Silicon | Iron | Aluminum
What is the atomic number of carbon? | 6 | 12 | 8 | 4
What is the atomic number of hydrogen? | 1 | 2 | 0 | 8
About what temperature is absolute zero in Celsius? | -273°C | -100°C | -459°C | -180°C
What is the SI unit of force? | Newton | Joule | Pascal | Watt
What is the SI unit of pressure? | Pascal | Newton | Bar | Joule
What is the chemical formula for table salt? | NaCl | KCl | NaOH | CaCl2
What is the chemical formula for ozone? | O3 | O2 | CO2 | H2O2
Which particle in an atom has no electric charge? | Neutron | Proton | Electron | Positron
Who proposed in the 1500s that Earth orbits the Sun? | Nicolaus Copernicus | Galileo Galilei | Ptolemy | Johannes Kepler
Who discovered the electron? | J.J. Thomson | Ernest Rutherford | Niels Bohr | John Dalton
Who is known as the father of genetics? | Gregor Mendel | Charles Darwin | Louis Pasteur | James Watson
What is the long bone of the upper arm called? | Humerus | Radius | Ulna | Femur
How many pairs of chromosomes do humans usually have? | 23 | 46 | 22 | 24
Which pigment gives human skin its color? | Melanin | Chlorophyll | Keratin | Hemoglobin
Which organ produces insulin? | Pancreas | Liver | Kidney | Spleen
A lack of which vitamin causes scurvy? | Vitamin C | Vitamin D | Vitamin A | Vitamin B12
What is the farthest planet from the Sun? | Neptune | Uranus | Pluto | Saturn
What is the largest moon of Saturn? | Titan | Enceladus | Europa | Ganymede
What is the larger of Mars' two moons? | Phobos | Deimos | Io | Europa
About how many Earths would fit across the Sun's diameter? | 109 | 10 | 1,000 | 50
What is the brightest star in the night sky? | Sirius | Polaris | Betelgeuse | Vega
Which planet has the fastest winds in the solar system? | Neptune | Jupiter | Saturn | Earth
Which mineral is the next hardest after diamond on the Mohs scale? | Corundum | Quartz | Topaz | Feldspar
What type of rock forms when lava cools? | Igneous | Sedimentary | Metamorphic | Limestone
In what year was the Statue of Liberty dedicated? | 1886 | 1876 | 1901 | 1865
What was the name of the plane that dropped the first atomic bomb? | Enola Gay | Bockscar | Spirit of St. Louis | Memphis Belle
What was the name of Charles Lindbergh's plane? | Spirit of St. Louis | Enola Gay | Kitty Hawk | Lady Liberty
Which Spanish explorer was the first European to see the Pacific from the Americas? | Vasco Núñez de Balboa | Hernán Cortés | Francisco Pizarro | Juan Ponce de León
Who was president during the War of 1812? | James Madison | Thomas Jefferson | James Monroe | John Adams
Which president made the Louisiana Purchase? | Thomas Jefferson | James Madison | John Adams | James Monroe
Before Donald Trump, who was the only president to serve two non-consecutive terms? | Grover Cleveland | Benjamin Harrison | Ulysses S. Grant | Andrew Jackson
Whose face is on the $50 bill? | Ulysses S. Grant | Andrew Jackson | Benjamin Franklin | Alexander Hamilton
Whose face is on the $2 bill? | Thomas Jefferson | John Adams | James Madison | George Washington
Which future president commanded the Allied D-Day invasion? | Dwight D. Eisenhower | Harry Truman | John F. Kennedy | George H.W. Bush
In what year did the 19th Amendment give women the vote nationwide? | 1920 | 1919 | 1924 | 1912
Which amendment abolished slavery? | 13th | 14th | 15th | 19th
Which city was the Confederate capital for most of the Civil War? | Richmond | Atlanta | Montgomery | Charleston
Which Union general led the March to the Sea through Georgia? | William T. Sherman | Ulysses S. Grant | George McClellan | Philip Sheridan
What was Georgia's state capital before Atlanta? | Milledgeville | Savannah | Macon | Augusta
Who founded the colony of Georgia? | James Oglethorpe | William Penn | John Smith | Roger Williams
In what year was the colony of Georgia founded? | 1733 | 1607 | 1776 | 1692
Genghis Khan founded which empire? | Mongol Empire | Ottoman Empire | Persian Empire | Mughal Empire
Who was the first queen crowned to rule England in her own right? | Mary I | Elizabeth I | Victoria | Anne
Which queen ruled Britain for most of the 1800s? | Victoria | Elizabeth I | Anne | Mary II
In what year did the French Revolution begin? | 1789 | 1776 | 1812 | 1799
Who was the last czar of Russia? | Nicholas II | Alexander III | Peter the Great | Ivan the Terrible
Who was the first emperor of a unified China? | Qin Shi Huang | Kublai Khan | Sun Yat-sen | Confucius
In what year was the Battle of Hastings? | 1066 | 1215 | 1415 | 1588
Who was the Roman god of war? | Mars | Jupiter | Neptune | Mercury
Who has won the most Olympic gold medals? | Michael Phelps | Usain Bolt | Carl Lewis | Mark Spitz
How many Olympic gold medals did Michael Phelps win? | 23 | 18 | 28 | 20
What is the maximum break in snooker? | 147 | 155 | 100 | 180
What is the highest score possible with three darts? | 180 | 150 | 200 | 171
How many players per team are on the field in men's field lacrosse? | 10 | 11 | 12 | 9
Which country won the first FIFA World Cup in 1930? | Uruguay | Brazil | Argentina | Italy
In golf, what is three strokes under par on one hole called? | Albatross | Eagle | Condor | Birdie
As of 2025, who has won the most Wimbledon men's singles titles? | Roger Federer | Novak Djokovic | Pete Sampras | Björn Borg
In what year did the Atlanta Braves win their first World Series in Atlanta? | 1995 | 1991 | 1999 | 2005
Under IBJJF rules, how many points is a mount worth? | 4 | 2 | 3 | 6
Under IBJJF rules, how many points is a guard pass worth? | 3 | 2 | 4 | 1
How long is the bike leg of an Olympic-distance triathlon? | 40 km | 20 km | 90 km | 180 km
How long is the run in a full Ironman triathlon? | 26.2 miles | 13.1 miles | 20 miles | 31 miles
Who painted "The Last Supper"? | Leonardo da Vinci | Michelangelo | Raphael | Caravaggio
Who painted "The Persistence of Memory," with its melting clocks? | Salvador Dalí | René Magritte | Pablo Picasso | Joan Miró
Who sculpted the statue of David in Florence? | Michelangelo | Donatello | Bernini | Rodin
Who wrote "Moby-Dick"? | Herman Melville | Mark Twain | Nathaniel Hawthorne | Edgar Allan Poe
Who wrote "To Kill a Mockingbird"? | Harper Lee | Truman Capote | John Steinbeck | Flannery O'Connor
Which Atlanta author wrote "Gone with the Wind"? | Margaret Mitchell | Flannery O'Connor | Alice Walker | Carson McCullers
Who wrote "Frankenstein"? | Mary Shelley | Bram Stoker | Edgar Allan Poe | Jane Austen
Who wrote "Dracula"? | Bram Stoker | Mary Shelley | Oscar Wilde | H.G. Wells
Who composed "The Four Seasons"? | Antonio Vivaldi | Johann Sebastian Bach | George Frideric Handel | Wolfgang Amadeus Mozart
Who composed the "Messiah," with its Hallelujah chorus? | George Frideric Handel | Johann Sebastian Bach | Wolfgang Amadeus Mozart | Joseph Haydn
How many symphonies did Beethoven complete? | 9 | 5 | 7 | 12
Which Shakespeare play features Shylock? | The Merchant of Venice | Othello | Hamlet | King Lear
Which Shakespeare character says "To be, or not to be"? | Hamlet | Macbeth | Romeo | King Lear
Which 1927 film was the first feature with synchronized spoken dialogue? | The Jazz Singer | Wings | Metropolis | The General
The Prado Museum is in which city? | Madrid | Barcelona | Lisbon | Rome
Who was the high priest at Jesus' trial? | Caiaphas | Melchizedek | Eli | Zadok
What was the name of the place where Jesus was crucified? | Golgotha | Mount Moriah | Mount Zion | Mount Nebo
Who replaced Judas as one of the twelve apostles? | Matthias | Barnabas | Silas | Timothy
Which Roman centurion did Peter baptize in Acts 10? | Cornelius | Julius | Longinus | Marcus
What was Esther's Hebrew name? | Hadassah | Miriam | Naomi | Leah
Who was the mother of King Solomon? | Bathsheba | Abigail | Michal | Tamar
Who is traditionally credited with writing Lamentations? | Jeremiah | Isaiah | Ezekiel | Daniel
How many psalms are in the book of Psalms? | 150 | 120 | 100 | 176
What is the longest chapter in the Bible? | Psalm 119 | Isaiah 53 | Genesis 1 | John 17
What was the name of Moses' wife? | Zipporah | Miriam | Rebekah | Deborah
Which of these women served as a judge of Israel? | Deborah | Ruth | Hannah | Miriam
Whom did Ruth marry after returning with Naomi? | Boaz | Obed | Elimelech | Jesse
Which son of Abraham has a name meaning "he laughs"? | Isaac | Ishmael | Jacob | Samuel
Which disciple was called Didymus, meaning "twin"? | Thomas | Andrew | Philip | James
When Jonah fled from God, where was his ship headed? | Tarshish | Nineveh | Joppa | Babylon
What is a group of geese on the ground called? | Gaggle | Skein | Flock | Murder
What is a baby swan called? | Cygnet | Gosling | Duckling | Eaglet
What is a male honeybee called? | Drone | Worker | Queen | Buck
Which fish is usually called the fastest in the ocean? | Sailfish | Great white shark | Bluefin tuna | Swordfish
What is the largest species of shark? | Whale shark | Great white shark | Megalodon | Basking shark
Which land mammal has the longest pregnancy? | African elephant | Giraffe | Rhinoceros | Horse
What do the interior angles of a hexagon add up to? | 720° | 540° | 360° | 1,080°
What is 17 times 6? | 102 | 96 | 112 | 108
What is the cube root of 27? | 3 | 9 | 6 | 4
What fraction is 0.125? | 1/8 | 1/6 | 1/4 | 1/12
How many edges does a cube have? | 12 | 8 | 6 | 10
How many faces does a dodecahedron have? | 12 | 20 | 10 | 8
What year is MCMXC in Roman numerals? | 1990 | 1890 | 2010 | 1940
What is the square root of 225? | 15 | 25 | 14 | 16
How many zeros are in one billion? | 9 | 6 | 12 | 8
`),
  },
  adult: {
    easy: parse(`
What spirit is a margarita made with? | Tequila | Vodka | Rum | Gin
What spirit is a mojito made with? | Rum | Vodka | Tequila | Gin
What spirit is in a White Russian? | Vodka | Rum | Whiskey | Gin
Guinness beer comes from which country? | Ireland | Scotland | England | Belgium
Corona beer comes from which country? | Mexico | Spain | Brazil | United States
Which beer used the slogan "This Bud's for you"? | Budweiser | Coors | Miller | Pabst
Besides champagne, what's in a mimosa? | Orange juice | Peach juice | Cranberry juice | Pineapple juice
Whose catchphrase is "shaken, not stirred"? | James Bond | Don Draper | Jay Gatsby | Austin Powers
Which actor famously said "I'll be back"? | Arnold Schwarzenegger | Sylvester Stallone | Bruce Willis | Mel Gibson
Which movie made "I'm the king of the world!" famous? | Titanic | Gladiator | The Lion King | Braveheart
Which show is set in Hawkins, Indiana? | Stranger Things | Riverdale | The Wonder Years | Twin Peaks
Walter White is the main character of which show? | Breaking Bad | Ozark | The Sopranos | Better Call Saul
In Seinfeld, what is the name of Jerry's wacky neighbor? | Kramer | Newman | George | Puddy
Who sang "Like a Virgin"? | Madonna | Cyndi Lauper | Whitney Houston | Janet Jackson
Who played Forrest Gump? | Tom Hanks | Kevin Costner | Robin Williams | Bill Murray
What are Taylor Swift's fans called? | Swifties | Taylorites | Swifters | T-Swizzlers
Who was Kim Kardashian married to from 2014 to 2022? | Kanye West | Pete Davidson | Kris Humphries | Drake
"Will you accept this rose?" is a line from which reality show? | The Bachelor | Love Island | Survivor | Big Brother
Who sang "Margaritaville"? | Jimmy Buffett | Kenny Chesney | Zac Brown | Alan Jackson
Who sang "Friends in Low Places"? | Garth Brooks | George Strait | Alan Jackson | Toby Keith
Who hosted The Tonight Show for 30 years? | Johnny Carson | Jay Leno | David Letterman | Jimmy Fallon
Which president was impeached by the House in 1998? | Bill Clinton | Richard Nixon | George W. Bush | Ronald Reagan
Which president said "I am not a crook"? | Richard Nixon | Bill Clinton | Lyndon Johnson | Warren Harding
Which English king had six wives? | Henry VIII | Richard III | George III | Edward VI
Where is your gluteus maximus? | Your butt | Your thigh | Your back | Your neck
What does APR stand for? | Annual percentage rate | Average payment rate | Annual payment return | Applied principal rate
In most years, what is the US tax filing deadline? | April 15 | April 1 | March 15 | May 1
What does ROI stand for? | Return on investment | Rate of interest | Revenue over income | Risk of insolvency
On a roulette wheel, what color is the zero? | Green | Red | Black | White
Which city is nicknamed Sin City? | Las Vegas | New Orleans | Atlantic City | Miami
Which country does Champagne have to come from? | France | Italy | Spain | Germany
Which TV family lived at 742 Evergreen Terrace? | The Simpsons | The Griffins | The Bundys | The Tanners
Which singer is known for "Sweet Caroline"? | Neil Diamond | Billy Joel | Elton John | Barry Manilow
What spirit is a Bloody Mary made with? | Vodka | Gin | Rum | Tequila
What color is a classic Cosmopolitan? | Pink | Blue | Green | Orange
Which famous beer is brewed in St. Louis? | Budweiser | Coors | Miller | Yuengling
Which state is most famous for bourbon? | Kentucky | Tennessee | Texas | Virginia
Sangria comes from which country? | Spain | Mexico | Italy | Portugal
What do you call a cocktail with no alcohol? | Mocktail | Spritzer | Shandy | Chaser
Most beer is brewed mainly from which grain? | Barley | Corn | Rice | Oats
Green beer is a tradition on which holiday? | St. Patrick's Day | Fourth of July | Halloween | New Year's Eve
Which fruit usually garnishes a margarita? | Lime | Lemon | Orange | Cherry
Which actress played Rachel on Friends? | Jennifer Aniston | Courteney Cox | Lisa Kudrow | Jennifer Garner
Who played Captain Jack Sparrow? | Johnny Depp | Orlando Bloom | Keanu Reeves | Brad Pitt
"Here's looking at you, kid" is from which movie? | Casablanca | Gone with the Wind | Citizen Kane | The Maltese Falcon
Who sang "Purple Rain"? | Prince | Michael Jackson | David Bowie | Stevie Wonder
Which band sang "Sweet Home Alabama"? | Lynyrd Skynyrd | The Allman Brothers Band | ZZ Top | Alabama
Who sang "Old Town Road"? | Lil Nas X | Post Malone | Kane Brown | Sam Hunt
Who is known as the King of Pop? | Michael Jackson | Elvis Presley | Prince | Justin Timberlake
Which singer married Blake Shelton in 2021? | Gwen Stefani | Miranda Lambert | Carrie Underwood | Kelly Clarkson
What was Taylor Swift's record-breaking 2023-2024 tour called? | The Eras Tour | The Reputation Tour | The Red Tour | The 1989 World Tour
Which sitcom follows the Dunphy and Pritchett families? | Modern Family | Arrested Development | The Middle | Blue Bloods
What does "LOL" stand for? | Laughing out loud | Lots of love | Living our lives | Left on line
What does "FOMO" stand for? | Fear of missing out | Free online movie offer | Friends of my office | Finally over Monday
What does "TGIF" stand for? | Thank God it's Friday | Time to get in formation | The game is finished | Take good illustrated files
What does "BYOB" usually stand for? | Bring your own bottle | Buy your own burger | Be your own boss | Bring your old blanket
What is Kim Kardashian's mother's name? | Kris Jenner | Kylie Jenner | Khloé Kardashian | Kourtney Kardashian
In poker, what is the best possible hand? | Royal flush | Four of a kind | Full house | Straight
How many cards is each player dealt in Texas Hold'em? | 2 | 5 | 3 | 7
In which city is the Kentucky Derby run? | Louisville | Lexington | Frankfort | Bowling Green
What is the traditional gift for a 50th wedding anniversary? | Gold | Silver | Diamond | Ruby
What is the famous casino-lined street in Las Vegas called? | The Strip | The Boulevard | The Loop | The Mile
`),
    medium: parse(`
What spirit is a classic martini made with? | Gin | Vodka | Whiskey | Rum
A Moscow Mule is traditionally served in a mug made of what? | Copper | Pewter | Glass | Tin
What is sake made from? | Rice | Barley | Potatoes | Wheat
Bourbon is made mostly from which grain? | Corn | Barley | Rye | Wheat
Prosecco comes from which country? | Italy | France | Spain | Portugal
Which ingredient is NOT in a Long Island Iced Tea? | Iced tea | Vodka | Gin | Rum
Which US state produces the most wine? | California | Oregon | Washington | New York
What is the signature drink of the Kentucky Derby? | Mint julep | Old fashioned | Bourbon sour | Hurricane
Which amendment repealed Prohibition? | 21st | 18th | 19th | 25th
Which amendment started Prohibition? | 18th | 21st | 16th | 19th
Which 1987 movie has the line "Nobody puts Baby in a corner"? | Dirty Dancing | Footloose | Flashdance | Grease 2
"Here's Johnny!" is a famous line from which horror movie? | The Shining | Psycho | Halloween | Misery
"Where everybody knows your name" is the theme song of which show? | Cheers | Frasier | Friends | Taxi
Which band released "Livin' on a Prayer"? | Bon Jovi | Def Leppard | Journey | Poison
Tyler Durden is a character in which movie? | Fight Club | The Matrix | Seven | American Psycho
"Say hello to my little friend!" is from which movie? | Scarface | The Godfather | Goodfellas | Casino
In The Godfather, what does the movie producer find in his bed? | A horse's head | A dead fish | A snake | A ransom note
"Show me the money!" is from which movie? | Jerry Maguire | Wall Street | The Wolf of Wall Street | Moneyball
Ron Burgundy is the main character in which comedy? | Anchorman | Step Brothers | Talladega Nights | Elf
Which Spice Girl married David Beckham? | Victoria (Posh Spice) | Mel B (Scary Spice) | Emma (Baby Spice) | Geri (Ginger Spice)
Who sang "Before He Cheats"? | Carrie Underwood | Miranda Lambert | Shania Twain | Faith Hill
In Top Gun, what is the call sign of Maverick's best friend? | Goose | Iceman | Viper | Jester
In Risky Business, Tom Cruise famously dances in his what? | Underwear | Pajamas | Tuxedo | Bathrobe
"I'll have what she's having" is from which movie? | When Harry Met Sally | Sleepless in Seattle | Pretty Woman | You've Got Mail
Which 90s sitcom starred Tim "The Tool Man" Taylor? | Home Improvement | Full House | Family Matters | Step by Step
Who sang "Baby Got Back"? | Sir Mix-a-Lot | Vanilla Ice | MC Hammer | Coolio
In Sex and the City, which character writes a newspaper column? | Carrie | Samantha | Charlotte | Miranda
"The Dude" is the main character of which movie? | The Big Lebowski | Fargo | Dazed and Confused | Office Space
Which magazine names a "Sexiest Man Alive" every year? | People | Time | GQ | Esquire
In The Hangover, who goes missing in Las Vegas? | The groom | The best man | The bride | The dentist
Who starred as a male stripper in Magic Mike? | Channing Tatum | Ryan Reynolds | Chris Pratt | Zac Efron
Who shot Alexander Hamilton in a duel? | Aaron Burr | Thomas Jefferson | James Madison | John Adams
Which gangster was finally convicted of tax evasion? | Al Capone | John Dillinger | Bugsy Siegel | Lucky Luciano
What weapon was Lizzie Borden accused of using? | An axe | A knife | A pistol | Poison
What is the largest organ inside the human body? | Liver | Lungs | Brain | Stomach
About what percent of an adult's body is water? | 60% | 30% | 85% | 45%
What is the traditional gift for a 25th wedding anniversary? | Silver | Gold | Pearl | Crystal
What is the traditional gift for a 1st wedding anniversary? | Paper | Cotton | Leather | Wood
In poker, which hand beats a full house? | Four of a kind | Flush | Straight | Three of a kind
In blackjack, a "blackjack" is an ace plus what? | A 10-value card | Another ace | A 9 | Any face card or 9
Which Las Vegas hotel has a half-size Eiffel Tower? | Paris Las Vegas | Caesars Palace | The Venetian | Bellagio
Which Las Vegas hotel is famous for its dancing fountains? | Bellagio | Wynn | MGM Grand | Mirage
What liquor is the base of a Manhattan? | Whiskey | Gin | Rum | Brandy
What's the term for a drink served with no ice? | Neat | Dry | Straight up only | Bare
What beer style does "IPA" stand for? | India Pale Ale | Imperial Porter Ale | Irish Pale Ale | International Premium Ale
Which sitcom dad sold women's shoes? | Al Bundy | Ray Barone | Phil Dunphy | Danny Tanner
In what year did Prohibition end? | 1933 | 1929 | 1945 | 1920
Besides tequila and lime, what goes in a classic margarita? | Orange liqueur | Amaretto | Coffee liqueur | Irish cream
Which liqueur is coffee-flavored? | Kahlúa | Frangelico | Chambord | Cointreau
Which liqueur is hazelnut-flavored? | Frangelico | Kahlúa | Chambord | Midori
What kind of liqueur is Baileys? | Irish cream | Coffee | Orange | Hazelnut
What spirit is in a Tom Collins? | Gin | Vodka | Rum | Whiskey
What spirit is in a Mai Tai? | Rum | Gin | Vodka | Tequila
What spirit is in a Cosmopolitan? | Vodka | Gin | Rum | Tequila
What spirit is in a Paloma? | Tequila | Rum | Gin | Vodka
What is the main spirit in a classic Sazerac? | Rye whiskey | Gin | Vodka | Rum
What does "on the rocks" mean? | Served over ice | Served warm | Served with salt | Served in a tall glass
Chardonnay is usually what color of wine? | White | Red | Rosé | Orange
Pinot Noir is what color of wine? | Red | White | Rosé | Orange
Which famous wine region is in California? | Napa Valley | Bordeaux | Tuscany | Rioja
Chianti comes from which country? | Italy | France | Spain | Portugal
Rioja wine comes from which country? | Spain | Italy | France | Argentina
Which beer is brewed in Golden, Colorado? | Coors | Budweiser | Miller | Pabst
Heineken comes from which country? | The Netherlands | Germany | Belgium | Denmark
Stella Artois comes from which country? | Belgium | France | The Netherlands | Germany
What is a beer "growler"? | A jug for carrying beer | A shot of whiskey | A bar fight | A loud drunk
"You can't handle the truth!" is from which movie? | A Few Good Men | The Firm | Jerry Maguire | Top Gun
"I feel the need... the need for speed!" is from which movie? | Top Gun | Days of Thunder | Fast and Furious | Speed
"Life is like a box of chocolates" is from which movie? | Forrest Gump | Big | Cast Away | Sleepless in Seattle
"Houston, we have a problem" is from which movie? | Apollo 13 | Armageddon | The Right Stuff | Interstellar
Who played Rocky Balboa? | Sylvester Stallone | Arnold Schwarzenegger | Mickey Rourke | Robert De Niro
Who played Ferris Bueller? | Matthew Broderick | Michael J. Fox | John Cusack | Emilio Estevez
In Dirty Dancing, what is Baby's real name? | Frances | Penny | Lisa | Vivian
Which show is set in Pawnee, Indiana? | Parks and Recreation | The Office | Community | Brooklyn Nine-Nine
Winterfell and King's Landing are places in which show? | Game of Thrones | The Witcher | Vikings | The Crown
Which country singer was known as "The Gambler"? | Kenny Rogers | Willie Nelson | Johnny Cash | George Jones
Who sang "Islands in the Stream" with Kenny Rogers? | Dolly Parton | Reba McEntire | Crystal Gayle | Tammy Wynette
Which band sang "Don't Stop Believin'"? | Journey | Boston | Foreigner | REO Speedwagon
Which band sang "Sweet Child o' Mine"? | Guns N' Roses | Bon Jovi | Def Leppard | Mötley Crüe
Who sang "Livin' la Vida Loca"? | Ricky Martin | Enrique Iglesias | Marc Anthony | Shakira
Which group sang "I Want It That Way"? | Backstreet Boys | NSYNC | 98 Degrees | New Kids on the Block
Who hosted The Daily Show before Trevor Noah? | Jon Stewart | Stephen Colbert | John Oliver | Craig Kilborn
Which Atlanta duo released "Hey Ya!"? | OutKast | Kris Kross | TLC | Goodie Mob
Which stock index tracks 30 large US companies? | Dow Jones Industrial Average | S&P 500 | Nasdaq Composite | Russell 2000
What does "IRS" stand for? | Internal Revenue Service | Interstate Revenue System | Internal Records Service | Income Return Service
What does "GDP" stand for? | Gross domestic product | General debt percentage | Government deficit plan | Gross daily profit
What is a "bear market"? | When stock prices fall a lot | When stock prices rise a lot | When the market closes | When trading stays flat
What is the traditional 10th wedding anniversary gift? | Tin | Silver | Paper | Wood
What is the traditional 5th wedding anniversary gift? | Wood | Paper | Tin | Crystal
What is the traditional 40th wedding anniversary gift? | Ruby | Pearl | Emerald | Sapphire
What is the traditional 30th wedding anniversary gift? | Pearl | Ruby | Silver | Coral
Which casino game uses a spinning wheel and a ball? | Roulette | Craps | Baccarat | Keno
In blackjack, what is it called when you go over 21? | Bust | Push | Fold | Burn
What is the medical name for the kneecap? | Patella | Tibia | Fibula | Clavicle
What is the medical name for the collarbone? | Clavicle | Scapula | Sternum | Patella
What does a cardiologist specialize in? | The heart | The skin | The brain | The bones
What does a dermatologist treat? | Skin | Feet | Eyes | Teeth
`),
    hard: parse(`
Calvados is a brandy made from which fruit? | Apples | Grapes | Pears | Cherries
By law, Scotch whisky must be aged at least how many years? | 3 | 2 | 5 | 10
What is the main flavor of absinthe? | Anise | Mint | Juniper | Cinnamon
A magnum of wine holds how many standard bottles? | 2 | 3 | 4 | 6
Which Real Housewives city came first? | Orange County | New York City | Atlanta | Beverly Hills
What is the name of the hotel in The Shining? | The Overlook | The Bates Motel | The Grand Budapest | The Stanley
In Wedding Crashers, who plays John Beckwith? | Owen Wilson | Vince Vaughn | Bradley Cooper | Will Ferrell
How many of Henry VIII's wives were beheaded? | 2 | 1 | 3 | 4
Which Titanic survivor became known as "The Unsinkable"? | Molly Brown | Rose DeWitt | Edith Evans | Ida Straus
The 1969 Woodstock festival was actually held in which town? | Bethel, New York | Woodstock, New York | Albany, New York | Kingston, New York
The "funny bone" is actually which nerve? | Ulnar nerve | Sciatic nerve | Radial nerve | Vagus nerve
What is the medical term for a hangover? | Veisalgia | Vertigo | Halitosis | Dysphagia
What is "borborygmi"? | Stomach growling | Hiccups | Sneezing | Snoring
What is the medical term for burping? | Eructation | Flatulence | Emesis | Singultus
About how long is the adult small intestine? | 20 feet | 5 feet | 50 feet | 100 feet
The 401(k) gets its name from what? | A section of the tax code | Its founder's address | A 1940s bank account | The number of original members
How many pockets are on an American roulette wheel? | 38 | 36 | 37 | 40
In wine terms, what does "brut" champagne mean? | Very dry | Very sweet | Pink | Aged ten years
What was the name of the bar in How I Met Your Mother? | MacLaren's | Paddy's Pub | Moe's | The Regal Beagle
What grain is single malt Scotch made from? | Malted barley | Corn | Rye | Wheat
Which liqueur is mixed with white wine to make a Kir? | Crème de cassis | Chambord | Amaretto | Triple sec
Peru and Chile both claim which grape brandy as their national spirit? | Pisco | Mezcal | Cachaça | Aguardiente
What is the main spirit in a caipirinha? | Cachaça | Rum | Tequila | Pisco
A Jeroboam of Champagne holds how many standard bottles? | 4 | 2 | 6 | 8
What is the minimum alcohol content to be sold as whiskey in the US? | 40% | 35% | 45% | 30%
Which film won Best Picture at the Oscars in 1995? | Forrest Gump | Pulp Fiction | The Shawshank Redemption | Four Weddings and a Funeral
What was the first music video ever played on MTV? | Video Killed the Radio Star | Thriller | Take On Me | Billie Jean
On Cheers, what was Norm's last name? | Peterson | Clavin | Crane | Malone
Which show's characters worked at the ad agency Sterling Cooper? | Mad Men | Suits | Billions | The West Wing
Who played Hannibal Lecter in The Silence of the Lambs? | Anthony Hopkins | Jack Nicholson | Gene Hackman | Robert De Niro
In what year did the stock market crash that started the Great Depression? | 1929 | 1933 | 1919 | 1937
In poker, what is five cards in sequence, all the same suit? | Straight flush | Full house | Royal pair | Four of a kind
In craps, which come-out rolls win immediately? | 7 or 11 | 2 or 3 | 6 or 8 | 12 only
What is "rhinorrhea"? | A runny nose | A nosebleed | Snoring | Sneezing
What is "singultus"? | Hiccups | Burping | Yawning | Coughing
What is "sternutation"? | Sneezing | Snoring | Sweating | Stuttering
Slivovitz is a brandy made from which fruit? | Plums | Cherries | Pears | Apricots
What is the base spirit of a Negroni? | Gin | Vodka | Whiskey | Rum
Which bitter red liqueur goes in a classic Negroni? | Campari | Limoncello | Frangelico | Galliano
What plant is mezcal made from? | Agave | Corn | Sugarcane | Potatoes
Which of these Champagne styles is the sweetest? | Doux | Brut | Extra Brut | Brut Nature
Along with Pinot Noir and Pinot Meunier, which grape is used in Champagne? | Chardonnay | Riesling | Merlot | Sauvignon Blanc
What is the main grape in a Left Bank red Bordeaux? | Cabernet Sauvignon | Pinot Noir | Syrah | Zinfandel
Which country is most famous for Malbec wine? | Argentina | Chile | Spain | Australia
What do hops mainly add to beer? | Bitterness | Sweetness | Color | Alcohol
Who played Jack Torrance in The Shining? | Jack Nicholson | Jack Lemmon | Robert De Niro | Al Pacino
Which film won Best Picture for 2003, its trilogy's final chapter? | The Lord of the Rings: The Return of the King | Master and Commander | Mystic River | Seabiscuit
Who directed Pulp Fiction? | Quentin Tarantino | Martin Scorsese | Guy Ritchie | David Fincher
Who directed The Godfather? | Francis Ford Coppola | Martin Scorsese | Brian De Palma | Sidney Lumet
Stevie Nicks and Lindsey Buckingham were members of which band? | Fleetwood Mac | Eagles | The Mamas and the Papas | Heart
Which Atlanta producer founded So So Def Recordings? | Jermaine Dupri | Ludacris | Usher | Lil Jon
On Cheers, which bartender was played by Woody Harrelson? | Woody | Sam | Cliff | Norm
In poker, what does it mean to have "the nuts"? | The best possible hand at that moment | A very weak hand | A bluff | The small blind
In blackjack, what does "doubling down" mean? | Doubling your bet for exactly one more card | Splitting a pair | Taking insurance | Giving up half your bet
What does "APY" stand for? | Annual percentage yield | Average payment year | Annual principal yield | Adjusted payment yearly
The Roth IRA is named after a what? | US senator | Bank | City | Economist
What is the medical term for a black eye? | Periorbital hematoma | Conjunctivitis | Blepharitis | Orbital fracture
What is "halitosis"? | Bad breath | Hair loss | Hiccups | Heartburn
What is the medical term for hair loss? | Alopecia | Psoriasis | Eczema | Vitiligo
What is "bruxism"? | Teeth grinding | Sleepwalking | Snoring | Nail biting
`),
  },
};
