import { cols } from '../core.js';

// QUIZ SHOWDOWN. Each line: question | CORRECT answer | wrong | wrong | wrong
// The correct answer always goes first; the game shuffles the order.
const parse = (s) => cols(s).filter((x) => x.length === 5).map(([q, ...c]) => ({ q, c }));

export const TRIVIA = {
  family: parse(`
What is the largest planet in our solar system? | Jupiter | Saturn | Neptune | Earth
How many sides does a hexagon have? | 6 | 5 | 7 | 8
Which is the largest ocean? | Pacific | Atlantic | Indian | Arctic
What is the capital of Australia? | Canberra | Sydney | Melbourne | Perth
Who painted the Mona Lisa? | Leonardo da Vinci | Michelangelo | Raphael | Vincent van Gogh
What is the hardest natural substance? | Diamond | Quartz | Granite | Titanium
How many players does one soccer team have on the field? | 11 | 10 | 9 | 12
What is the chemical symbol for gold? | Au | Ag | Gd | Go
Which planet is called the Red Planet? | Mars | Venus | Jupiter | Mercury
In what year did the Titanic sink? | 1912 | 1905 | 1920 | 1898
What is the smallest US state by area? | Rhode Island | Delaware | Connecticut | New Jersey
How many bones are in the adult human body? | 206 | 186 | 212 | 250
What is the tallest mountain on Earth above sea level? | Mount Everest | K2 | Kilimanjaro | Denali
What is the largest animal on Earth? | Blue whale | African elephant | Sperm whale | Giraffe
Which language has the most native speakers? | Mandarin Chinese | English | Spanish | Hindi
Who wrote "Romeo and Juliet"? | William Shakespeare | Charles Dickens | Christopher Marlowe | Jane Austen
In what year did astronauts first land on the Moon? | 1969 | 1965 | 1972 | 1959
What is the capital of Canada? | Ottawa | Toronto | Montreal | Vancouver
Which US state has the most people? | California | Texas | Florida | New York
What is the main ingredient in guacamole? | Avocado | Tomato | Lime | Green pepper
Which gas do plants take in from the air to make food? | Carbon dioxide | Oxygen | Nitrogen | Hydrogen
Which Beatle was the drummer? | Ringo Starr | Paul McCartney | John Lennon | George Harrison
How many minutes are in a full day? | 1,440 | 1,240 | 1,560 | 2,400
What is the capital of Georgia? | Atlanta | Savannah | Augusta | Macon
Which country gave the Statue of Liberty to the United States? | France | England | Spain | Italy
What is the fastest land animal? | Cheetah | Lion | Pronghorn | Greyhound
At what temperature does water freeze in Fahrenheit? | 32°F | 0°F | 12°F | 40°F
Who was the first President of the United States? | George Washington | John Adams | Thomas Jefferson | Benjamin Franklin
How many books are in the Protestant Bible? | 66 | 72 | 39 | 73
Who was swallowed by a great fish? | Jonah | Elijah | Daniel | Noah
Which disciple denied Jesus three times? | Peter | Judas | Thomas | John
What was the first plague of Egypt in Exodus? | Water turned to blood | Frogs | Locusts | Darkness
What is the first book of the New Testament? | Matthew | Mark | Acts | Romans
Which sport is played at Wimbledon? | Tennis | Golf | Cricket | Polo
How many strings does a standard guitar have? | 6 | 4 | 5 | 7
Counting cold deserts, what is the largest desert in the world? | Antarctica | Sahara | Gobi | Arabian
In which country are the Pyramids of Giza? | Egypt | Mexico | Sudan | Jordan
What is the largest US state by area? | Alaska | Texas | California | Montana
How many Great Lakes are there? | 5 | 4 | 6 | 7
Which Great Lake is entirely inside the United States? | Lake Michigan | Lake Superior | Lake Huron | Lake Erie
What is a baby kangaroo called? | Joey | Kit | Cub | Calf
Who received the first US patent for the telephone? | Alexander Graham Bell | Thomas Edison | Nikola Tesla | Samuel Morse
What is the currency of Japan? | Yen | Won | Yuan | Ringgit
What does "www" stand for in a web address? | World Wide Web | World Web Window | Wide World Web | Web Works Worldwide
Which planet is best known for its rings? | Saturn | Uranus | Mars | Venus
What is the longest bone in the human body? | Femur | Tibia | Humerus | Spine
Which state's nickname is the Peach State? | Georgia | South Carolina | Alabama | California
What is the capital of Spain? | Madrid | Barcelona | Seville | Lisbon
In the 1939 movie, what color are Dorothy's slippers? | Ruby red | Silver | Gold | Emerald green
How many teaspoons are in a tablespoon? | 3 | 2 | 4 | 5
How many ounces are in a pound? | 16 | 12 | 10 | 20
What is the largest organ of the human body? | Skin | Liver | Brain | Lungs
At sea level, water boils at what temperature in Fahrenheit? | 212°F | 200°F | 180°F | 100°F
As of 2023, which country has the most people? | India | China | United States | Indonesia
How many players per team are on a basketball court at once? | 5 | 6 | 7 | 4
What is the name of the cowboy in Toy Story? | Woody | Buzz | Jessie | Bullseye
Which fruit wears its seeds on the outside? | Strawberry | Raspberry | Kiwi | Blueberry
What is the capital of Texas? | Austin | Houston | Dallas | San Antonio
How many points is a touchdown worth, before the extra point? | 6 | 7 | 3 | 5
Which instrument usually has 88 keys? | Piano | Organ | Accordion | Harpsichord
In what year did World War II end? | 1945 | 1944 | 1946 | 1918
What is a group of lions called? | A pride | A pack | A herd | A troop
Who wrote "The Cat in the Hat"? | Dr. Seuss | Shel Silverstein | Roald Dahl | Maurice Sendak
Which vitamin does your skin make from sunlight? | Vitamin D | Vitamin C | Vitamin A | Vitamin B12
Which state is home to Mount Rushmore? | South Dakota | North Dakota | Wyoming | Montana
How many cards are in a standard deck, without jokers? | 52 | 54 | 48 | 56
How many days are in a leap year? | 366 | 365 | 364 | 367
Which chess piece can only move diagonally? | Bishop | Rook | Knight | Queen
What is the closest star to Earth? | The Sun | Proxima Centauri | Sirius | Polaris
Which city is nicknamed the Big Apple? | New York City | Chicago | Boston | Philadelphia
How many sides does a stop sign have? | 8 | 6 | 7 | 10
Who wrote the Harry Potter books? | J.K. Rowling | C.S. Lewis | Suzanne Collins | Rick Riordan
What is the capital of the COUNTRY of Georgia? | Tbilisi | Yerevan | Baku | Atlanta
How many time zones does the contiguous United States have? | 4 | 3 | 5 | 6
Which chess piece moves in an L shape? | Knight | Bishop | Rook | King
Who wrote "The Chronicles of Narnia"? | C.S. Lewis | J.R.R. Tolkien | Roald Dahl | Madeleine L'Engle
What is the only mammal that can truly fly? | Bat | Flying squirrel | Sugar glider | Colugo
How many legs does a spider have? | 8 | 6 | 10 | 12
Which ocean lies between the US and Europe? | Atlantic | Pacific | Indian | Arctic
What is the capital of Japan? | Tokyo | Kyoto | Osaka | Seoul
Which country has the longest coastline? | Canada | Russia | Australia | Norway
What is the largest country by area? | Russia | Canada | China | United States
What is the smallest country in the world? | Vatican City | Monaco | San Marino | Liechtenstein
Which river flows through London? | Thames | Seine | Danube | Rhine
Which river flows through Paris? | Seine | Thames | Rhône | Loire
Mount Kilimanjaro is in which country? | Tanzania | Kenya | Uganda | Ethiopia
What is the capital of Brazil? | Brasília | Rio de Janeiro | São Paulo | Salvador
What is the capital of Egypt? | Cairo | Alexandria | Giza | Luxor
What is the capital of Turkey? | Ankara | Istanbul | Izmir | Antalya
What is the capital of Switzerland? | Bern | Zurich | Geneva | Basel
What is the capital of New Zealand? | Wellington | Auckland | Christchurch | Queenstown
What is the capital of South Korea? | Seoul | Busan | Pyongyang | Incheon
What is the capital of Ireland? | Dublin | Cork | Belfast | Galway
What is the capital of Argentina? | Buenos Aires | Córdoba | Santiago | Lima
Which country is shaped like a boot? | Italy | Greece | Portugal | Croatia
On which continent is the Sahara Desert? | Africa | Asia | Australia | South America
The Grand Canyon is in which state? | Arizona | Utah | Nevada | Colorado
Which state is the Sunshine State? | Florida | California | Arizona | Hawaii
Which state is the Lone Star State? | Texas | Oklahoma | Montana | Nevada
Which state is the Volunteer State? | Tennessee | Kentucky | Virginia | North Carolina
Which was the last state to join the United States? | Hawaii | Alaska | Arizona | New Mexico
Which was the first state to ratify the Constitution? | Delaware | Pennsylvania | New Jersey | Georgia
What is the capital of Florida? | Tallahassee | Miami | Orlando | Tampa
What is the capital of California? | Sacramento | Los Angeles | San Francisco | San Diego
What is the capital of New York State? | Albany | New York City | Buffalo | Rochester
What is the capital of Tennessee? | Nashville | Memphis | Knoxville | Chattanooga
What is the capital of North Carolina? | Raleigh | Charlotte | Greensboro | Durham
What is the capital of South Carolina? | Columbia | Charleston | Greenville | Myrtle Beach
What is the capital of Alabama? | Montgomery | Birmingham | Mobile | Huntsville
What is the capital of Kentucky? | Frankfort | Louisville | Lexington | Bowling Green
What is the capital of Washington State? | Olympia | Seattle | Tacoma | Spokane
What is the capital of Nevada? | Carson City | Las Vegas | Reno | Henderson
What is the capital of Illinois? | Springfield | Chicago | Peoria | Naperville
Which city is home to the Golden Gate Bridge? | San Francisco | Los Angeles | Seattle | San Diego
Which US city is nicknamed the Windy City? | Chicago | Boston | Denver | Cleveland
Which city is nicknamed the Motor City? | Detroit | Cleveland | Pittsburgh | Indianapolis
Which city is home to the Space Needle? | Seattle | Portland | Vancouver | San Francisco
The Gateway Arch is in which city? | St. Louis | Kansas City | Chicago | Denver
The Blue Ridge Mountains are part of which mountain range? | Appalachian | Rocky | Ozark | Sierra Nevada
Which is the largest Great Lake by area? | Lake Superior | Lake Michigan | Lake Huron | Lake Ontario
What is the deepest known point in the ocean? | Mariana Trench | Puerto Rico Trench | Java Trench | Tonga Trench
Which African country has the most people? | Nigeria | Egypt | Ethiopia | South Africa
Machu Picchu is in which country? | Peru | Chile | Bolivia | Ecuador
Stonehenge is in which country? | England | Ireland | Scotland | Wales
The Taj Mahal is in which city? | Agra | New Delhi | Mumbai | Jaipur
Which country has a maple leaf on its flag? | Canada | Lebanon | Switzerland | Norway
How many stripes are on the US flag? | 13 | 50 | 12 | 15
Which is the only US state named after a president? | Washington | Lincoln | Jefferson | Madison
The Panama Canal connects the Atlantic Ocean to which ocean? | Pacific | Indian | Arctic | Southern
Which planet is closest to the Sun? | Mercury | Venus | Mars | Earth
What is the most common gas in Earth's air? | Nitrogen | Oxygen | Carbon dioxide | Argon
What gives plants their green color? | Chlorophyll | Melanin | Carotene | Iron
How many planets are in our solar system? | 8 | 9 | 7 | 10
Which planet is the hottest? | Venus | Mercury | Mars | Jupiter
What is the center of an atom called? | Nucleus | Proton | Electron | Core
Which blood type is the universal donor? | O negative | AB positive | A negative | B positive
How many chambers does the human heart have? | 4 | 2 | 3 | 6
What is the smallest bone in the human body? | Stapes, in the ear | Coccyx | Pinky toe bone | Kneecap
What does a seismograph measure? | Earthquakes | Wind | Rainfall | Air pressure
What is dry ice made of? | Carbon dioxide | Nitrogen | Frozen water | Helium
At what Celsius temperature does water boil at sea level? | 100°C | 90°C | 212°C | 50°C
Which element has the symbol Fe? | Iron | Fluorine | Lead | Francium
Which element has the symbol Na? | Sodium | Nitrogen | Neon | Nickel
What is the most common element in the universe? | Hydrogen | Oxygen | Helium | Carbon
What kind of animal is a Komodo dragon? | Lizard | Snake | Crocodile | Dinosaur
Which of these is a mammal? | Dolphin | Shark | Octopus | Salmon
How many legs does an insect have? | 6 | 8 | 4 | 10
What is a baby frog called? | Tadpole | Froglet | Polliwig | Kit
What is a group of wolves called? | A pack | A pride | A herd | A flock
What do giant pandas mostly eat? | Bamboo | Fish | Berries | Insects
What is the largest bird in the world? | Ostrich | Emu | Albatross | Bald eagle
What is the largest species of cat? | Tiger | Lion | Jaguar | Leopard
Which of these can live the longest? | Giant tortoise | Elephant | Horse | Dog
How many teeth does a typical adult human have, including wisdom teeth? | 32 | 28 | 30 | 36
What is Earth's outer layer called? | Crust | Mantle | Core | Shell
Who came up with the theory of relativity? | Albert Einstein | Isaac Newton | Nikola Tesla | Stephen Hawking
Who discovered penicillin? | Alexander Fleming | Louis Pasteur | Marie Curie | Jonas Salk
Who described the three laws of motion? | Isaac Newton | Galileo | Albert Einstein | Copernicus
What does DNA stand for? | Deoxyribonucleic acid | Dinitrogen acid | Dynamic nucleic acid | Double nucleus acid
Which planet has the Great Red Spot? | Jupiter | Mars | Saturn | Neptune
Which planet spins on its side? | Uranus | Neptune | Saturn | Venus
What is the name of our galaxy? | Milky Way | Andromeda | Sombrero | Whirlpool
What does a light-year measure? | Distance | Time | Brightness | Speed
Who was the 16th President of the United States? | Abraham Lincoln | Andrew Johnson | Ulysses S. Grant | James Buchanan
Whose face is on the $1 bill? | George Washington | Abraham Lincoln | Thomas Jefferson | Benjamin Franklin
Whose face is on the $5 bill? | Abraham Lincoln | Alexander Hamilton | Andrew Jackson | Ulysses S. Grant
Whose face is on the $10 bill? | Alexander Hamilton | Benjamin Franklin | Andrew Jackson | Abraham Lincoln
Whose face is on the $20 bill? | Andrew Jackson | Ulysses S. Grant | Alexander Hamilton | George Washington
Whose face is on the $100 bill? | Benjamin Franklin | George Washington | Ulysses S. Grant | Thomas Jefferson
Whose face is on the nickel? | Thomas Jefferson | Abraham Lincoln | Franklin D. Roosevelt | George Washington
Whose face is on the dime? | Franklin D. Roosevelt | John F. Kennedy | Thomas Jefferson | Theodore Roosevelt
In what year was the Declaration of Independence adopted? | 1776 | 1789 | 1775 | 1812
Who was the main author of the Declaration of Independence? | Thomas Jefferson | John Adams | Benjamin Franklin | James Madison
In what year did Columbus first reach the Americas? | 1492 | 1592 | 1412 | 1500
What ship carried the Pilgrims to America in 1620? | Mayflower | Santa Maria | Endeavour | Pinta
Who was the first person to walk on the Moon? | Neil Armstrong | Buzz Aldrin | John Glenn | Yuri Gagarin
Who was the first woman to fly solo across the Atlantic? | Amelia Earhart | Bessie Coleman | Sally Ride | Harriet Quimby
The Wright brothers' first flight was in which state? | North Carolina | Ohio | Virginia | South Carolina
Who gave the "I Have a Dream" speech? | Martin Luther King Jr. | Malcolm X | John F. Kennedy | Frederick Douglass
Which president resigned after the Watergate scandal? | Richard Nixon | Gerald Ford | Lyndon Johnson | Jimmy Carter
Which president served more than two terms? | Franklin D. Roosevelt | Theodore Roosevelt | Ulysses S. Grant | Dwight Eisenhower
Which wall fell in 1989? | Berlin Wall | Great Wall | Hadrian's Wall | Western Wall
Which ancient empire built the Colosseum? | Roman | Greek | Egyptian | Persian
Who was the first Roman emperor? | Augustus | Julius Caesar | Nero | Caligula
Which ancient Wonder of the World is still standing? | Great Pyramid of Giza | Colossus of Rhodes | Hanging Gardens of Babylon | Lighthouse of Alexandria
The United States bought Alaska from which country? | Russia | Canada | Britain | Spain
The Louisiana Purchase was bought from which country? | France | Spain | Britain | Mexico
In what year did Pearl Harbor bring the US into World War II? | 1941 | 1939 | 1942 | 1944
Who was the first woman on the US Supreme Court? | Sandra Day O'Connor | Ruth Bader Ginsburg | Sonia Sotomayor | Elena Kagan
Who was known as the Maid of Orléans? | Joan of Arc | Marie Antoinette | Queen Elizabeth I | Florence Nightingale
Which document begins with "We the People"? | The Constitution | Declaration of Independence | Bill of Rights | Gettysburg Address
How many amendments are in the Bill of Rights? | 10 | 12 | 5 | 27
In what year did the Civil War end? | 1865 | 1861 | 1870 | 1863
What was the first permanent English settlement in America? | Jamestown | Plymouth | Roanoke | Boston
Who painted the ceiling of the Sistine Chapel? | Michelangelo | Leonardo da Vinci | Raphael | Donatello
Whose expedition was the first to sail around the world? | Ferdinand Magellan | Christopher Columbus | Vasco da Gama | Francis Drake
How many holes are in a standard round of golf? | 18 | 9 | 12 | 24
How many innings are in a regulation MLB game? | 9 | 7 | 10 | 8
Which sport uses a puck? | Ice hockey | Lacrosse | Curling | Polo
How long is a marathon? | 26.2 miles | 24 miles | 13.1 miles | 30 miles
In tennis, what is a score of zero called? | Love | Nil | Zip | Duck
What is a perfect score in bowling? | 300 | 100 | 200 | 250
How many players does a baseball team have on the field on defense? | 9 | 10 | 11 | 8
Michael Jordan won six championships with which team? | Chicago Bulls | Los Angeles Lakers | Boston Celtics | Washington Wizards
Babe Ruth is most famous for playing for which team? | New York Yankees | Boston Red Sox | Chicago Cubs | Atlanta Braves
How many points is a field goal worth in football? | 3 | 2 | 1 | 6
In Brazilian jiu-jitsu, which adult belt comes right after blue? | Purple | Brown | Green | Black
How often are the Summer Olympics held? | Every 4 years | Every 2 years | Every 3 years | Every 5 years
Judo was created in which country? | Japan | China | Korea | Brazil
How many players per team are on the ice in hockey, including the goalie? | 6 | 5 | 7 | 11
In golf, what is one stroke under par called? | Birdie | Eagle | Bogey | Albatross
In golf, what is one stroke over par called? | Bogey | Birdie | Eagle | Par plus
How many yards are between the goal lines on a football field? | 100 | 120 | 110 | 90
What is the order of a triathlon? | Swim, bike, run | Bike, swim, run | Run, bike, swim | Swim, run, bike
How long is the swim in a full Ironman triathlon? | 2.4 miles | 1.2 miles | 3.1 miles | 0.9 miles
How long is the bike leg in a full Ironman triathlon? | 112 miles | 56 miles | 100 miles | 140 miles
What MLB team plays in Atlanta? | Braves | Falcons | Hawks | United
What is the name of Mickey Mouse's dog? | Pluto | Goofy | Max | Butch
Who lives in a pineapple under the sea? | SpongeBob SquarePants | Patrick Star | Squidward | Mr. Krabs
What color is the Grinch? | Green | Red | Blue | Brown
What is the name of the snowman in Frozen? | Olaf | Sven | Kristoff | Hans
In The Lion King, what is Simba's father's name? | Mufasa | Scar | Rafiki | Zazu
Which movie has the line "There's no place like home"? | The Wizard of Oz | E.T. | Home Alone | Mary Poppins
Which band sang "Hey Jude"? | The Beatles | The Rolling Stones | The Beach Boys | The Who
Who is known as the King of Rock and Roll? | Elvis Presley | Chuck Berry | Little Richard | Johnny Cash
What is the name of the coffee shop in Friends? | Central Perk | Java Joe's | The Grind | Monk's Cafe
Which TV show features the Dunder Mifflin paper company? | The Office | Parks and Recreation | Seinfeld | 30 Rock
Who directed the movie Jaws? | Steven Spielberg | George Lucas | James Cameron | Martin Scorsese
In Star Wars, who is Luke Skywalker's father? | Darth Vader | Obi-Wan Kenobi | Han Solo | Emperor Palpatine
What is the name of Harry Potter's owl? | Hedwig | Errol | Pigwidgeon | Hermes
What kind of animal is Bambi? | Deer | Rabbit | Skunk | Fox
In Toy Story, what is the name of the space ranger? | Buzz Lightyear | Zurg | Rex | Hamm
What is the name of Captain Jack Sparrow's ship? | Black Pearl | Flying Dutchman | Queen Anne's Revenge | Jolly Roger
Which instrument does Lisa Simpson play? | Saxophone | Trumpet | Violin | Flute
What is the name of Fred Flintstone's wife? | Wilma | Betty | Pebbles | Thelma
What kind of creature is Shrek? | Ogre | Troll | Giant | Goblin
In Finding Nemo, what kind of fish is Dory? | Blue tang | Clownfish | Angelfish | Pufferfish
In Back to the Future, what car is the time machine? | DeLorean | Mustang | Corvette | Camaro
In Back to the Future, how fast must the time machine go? | 88 mph | 100 mph | 77 mph | 121 mph
Who sang "Thriller"? | Michael Jackson | Prince | Lionel Richie | Stevie Wonder
Which of these country singers grew up in Georgia? | Luke Bryan | Garth Brooks | Blake Shelton | Tim McGraw
What is the name of the dinosaur in Toy Story? | Rex | Dino | Spike | Littlefoot
In The Wizard of Oz, what does the Tin Man want? | A heart | A brain | Courage | A home
Which movie features the song "Let It Go"? | Frozen | Moana | Tangled | Encanto
What is the name of the hobbit Elijah Wood plays in The Lord of the Rings? | Frodo | Sam | Bilbo | Pippin
The Rocky movies take place in which city? | Philadelphia | New York | Boston | Chicago
Bruce Wayne is the secret identity of which superhero? | Batman | Superman | Iron Man | Green Lantern
Which superhero comes from the planet Krypton? | Superman | Thor | Green Lantern | Martian Manhunter
Which Disney princess has a pet tiger named Rajah? | Jasmine | Mulan | Pocahontas | Moana
What does "hakuna matata" mean? | No worries | Good luck | Be happy | Let's go
The Teenage Mutant Ninja Turtles are named after what? | Renaissance artists | Roman emperors | Greek gods | Famous chefs
Which board game features Colonel Mustard? | Clue | Monopoly | Risk | Life
Which board game has Park Place and Boardwalk? | Monopoly | Clue | Sorry! | Life
Who turned the letters on Wheel of Fortune for decades? | Vanna White | Pat Sajak | Alex Trebek | Betty White
How many squares are on a chessboard? | 64 | 81 | 100 | 49
In Scrabble, how many points is the letter Q worth? | 10 | 8 | 5 | 12
What is the main ingredient in hummus? | Chickpeas | Lentils | Black beans | Peanuts
Sushi comes from which country? | Japan | China | Korea | Thailand
Which nut is used to make marzipan? | Almond | Cashew | Walnut | Hazelnut
What is the main ingredient in classic pesto? | Basil | Spinach | Parsley | Mint
Brie is a type of what? | Cheese | Bread | Wine | Sausage
Which pasta is shaped like little bow ties? | Farfalle | Penne | Fusilli | Orzo
Raisins are dried what? | Grapes | Plums | Cranberries | Figs
Prunes are dried what? | Plums | Grapes | Apricots | Dates
What are hushpuppies mainly made from? | Cornmeal | Potatoes | Flour and eggs | Rice
What is Georgia's official state fruit? | Peach | Blueberry | Apple | Watermelon
What is Georgia's official state crop? | Peanut | Cotton | Corn | Pecan
Vidalia, Georgia is famous for what? | Sweet onions | Peaches | Pecans | Peanuts
Which drink was invented in Atlanta in 1886? | Coca-Cola | Pepsi | Dr Pepper | Root beer
Chick-fil-A was founded in which state? | Georgia | Alabama | Tennessee | Texas
Waffle House was founded in which state? | Georgia | Florida | South Carolina | Tennessee
Kimchi comes from which country? | Korea | Japan | China | Vietnam
Paella comes from which country? | Spain | Italy | Mexico | Portugal
What makes bread rise? | Yeast | Salt | Sugar | Butter
Sauerkraut is made from which vegetable? | Cabbage | Lettuce | Onion | Cucumber
Which of these peppers is the hottest? | Carolina Reaper | Habanero | Jalapeño | Serrano
Who was the first man, according to Genesis? | Adam | Abel | Noah | Seth
Who killed Goliath? | David | Saul | Samson | Jonathan
In Genesis, on which day did God rest? | The seventh | The sixth | The first | The eighth
Who led the Israelites out of Egypt? | Moses | Aaron | Joshua | Abraham
Who was thrown into the lions' den? | Daniel | Jonah | Elijah | Shadrach
What was Jesus' first miracle in the Gospel of John? | Turning water into wine | Walking on water | Feeding the 5,000 | Healing a blind man
In what town was Jesus born? | Bethlehem | Nazareth | Jerusalem | Capernaum
How many disciples did Jesus choose? | 12 | 10 | 7 | 70
Who betrayed Jesus? | Judas Iscariot | Peter | Thomas | Pontius Pilate
Esau sold his birthright for a bowl of what? | Stew | Bread | Figs | Milk
Whose strength was in his hair? | Samson | Goliath | David | Gideon
Who is the oldest person in the Bible? | Methuselah | Noah | Abraham | Adam
What is the last book of the Bible? | Revelation | Jude | Malachi | Acts
What is the longest book of the Bible by chapters? | Psalms | Genesis | Isaiah | Jeremiah
Who is traditionally credited with writing most of the Psalms? | David | Solomon | Moses | Asaph
Who was the mother of John the Baptist? | Elizabeth | Mary | Anna | Martha
Which apostle was a tax collector? | Matthew | Peter | Andrew | Luke
Whose walls fell after the Israelites marched around it? | Jericho | Babylon | Nineveh | Jerusalem
Who was sold into slavery by his brothers? | Joseph | Benjamin | Jacob | Isaac
On what mountain did Moses receive the Ten Commandments? | Mount Sinai | Mount Zion | Mount Ararat | Mount of Olives
Who wrote most of the New Testament letters? | Paul | Peter | John | James
What was the apostle Paul's name before his conversion? | Saul | Simon | Silas | Stephen
Who was Abraham's wife? | Sarah | Rebekah | Rachel | Leah
How many loaves did Jesus use to feed the 5,000? | 5 | 7 | 2 | 12
Who was the first king of Israel? | Saul | David | Solomon | Samuel
Who climbed a sycamore tree to see Jesus? | Zacchaeus | Nicodemus | Bartimaeus | Lazarus
Who was Ruth's mother-in-law? | Naomi | Orpah | Deborah | Hannah
Which queen risked her life to save her people in Persia? | Esther | Sheba | Jezebel | Vashti
How many sides does a pentagon have? | 5 | 6 | 4 | 8
What is 12 times 12? | 144 | 124 | 132 | 156
What is the square root of 81? | 9 | 8 | 7 | 18
How many seconds are in an hour? | 3,600 | 360 | 6,000 | 1,200
How many zeros are in one million? | 6 | 5 | 7 | 9
How many feet are in a mile? | 5,280 | 5,000 | 3,280 | 1,760
What is the Roman numeral for 50? | L | C | D | X
How many degrees are in a right angle? | 90 | 45 | 180 | 100
How many is a baker's dozen? | 13 | 12 | 14 | 24
A sesquicentennial celebrates how many years? | 150 | 100 | 125 | 200
What is the plural of "moose"? | Moose | Meese | Mooses | Moosen
What is the opposite of an antonym? | Synonym | Homonym | Acronym | Pseudonym
How many vowels are in the English alphabet, not counting Y? | 5 | 6 | 4 | 7
How many continents are there? | 7 | 6 | 5 | 8
How many weeks are in a year? | 52 | 48 | 50 | 56
At what Celsius temperature does water freeze? | 0°C | 32°C | -10°C | 10°C
What is 15% of 200? | 30 | 15 | 20 | 35
How many sides does a dodecagon have? | 12 | 10 | 20 | 8
How many quarts are in a gallon? | 4 | 2 | 8 | 3
How many cups are in a pint? | 2 | 4 | 1 | 3
How many inches are in a yard? | 36 | 12 | 24 | 48
What is the fastest bird in a dive? | Peregrine falcon | Bald eagle | Ostrich | Hummingbird
How many arms does an octopus have? | 8 | 6 | 10 | 12
What is a baby goat called? | Kid | Calf | Lamb | Foal
What is a butterfly's resting stage called? | Chrysalis | Larva | Nymph | Cocoon
What is the largest land animal? | African elephant | Hippopotamus | White rhino | Giraffe
What is the tallest animal? | Giraffe | Elephant | Ostrich | Moose
How many humps does a Bactrian camel have? | 2 | 1 | 3 | 0
Which of these mammals lays eggs? | Platypus | Beaver | Otter | Armadillo
What do bees collect from flowers to make honey? | Nectar | Pollen | Sap | Dew
What is a female deer called? | Doe | Hen | Mare | Sow
`),
  adult: parse(`
What spirit is a margarita made with? | Tequila | Vodka | Rum | Gin
What spirit is a mojito made with? | Rum | Vodka | Tequila | Gin
What spirit is a classic martini made with? | Gin | Vodka | Whiskey | Rum
What spirit is in a White Russian? | Vodka | Rum | Whiskey | Gin
A Moscow Mule is traditionally served in a mug made of what? | Copper | Pewter | Glass | Tin
Calvados is a brandy made from which fruit? | Apples | Grapes | Pears | Cherries
What is sake made from? | Rice | Barley | Potatoes | Wheat
Guinness beer comes from which country? | Ireland | Scotland | England | Belgium
Bourbon is made mostly from which grain? | Corn | Barley | Rye | Wheat
By law, Scotch whisky must be aged at least how many years? | 3 | 2 | 5 | 10
What is the main flavor of absinthe? | Anise | Mint | Juniper | Cinnamon
Prosecco comes from which country? | Italy | France | Spain | Portugal
Which ingredient is NOT in a Long Island Iced Tea? | Iced tea | Vodka | Gin | Rum
Corona beer comes from which country? | Mexico | Spain | Brazil | United States
Which beer used the slogan "This Bud's for you"? | Budweiser | Coors | Miller | Pabst
Which US state produces the most wine? | California | Oregon | Washington | New York
What is the signature drink of the Kentucky Derby? | Mint julep | Old fashioned | Bourbon sour | Hurricane
Besides champagne, what's in a mimosa? | Orange juice | Peach juice | Cranberry juice | Pineapple juice
Whose catchphrase is "shaken, not stirred"? | James Bond | Don Draper | Jay Gatsby | Austin Powers
A magnum of wine holds how many standard bottles? | 2 | 3 | 4 | 6
Which amendment repealed Prohibition? | 21st | 18th | 19th | 25th
Which amendment started Prohibition? | 18th | 21st | 16th | 19th
Which 1987 movie has the line "Nobody puts Baby in a corner"? | Dirty Dancing | Footloose | Flashdance | Grease 2
"Here's Johnny!" is a famous line from which horror movie? | The Shining | Psycho | Halloween | Misery
Which actor famously said "I'll be back"? | Arnold Schwarzenegger | Sylvester Stallone | Bruce Willis | Mel Gibson
Which movie made "I'm the king of the world!" famous? | Titanic | Gladiator | The Lion King | Braveheart
Which show is set in Hawkins, Indiana? | Stranger Things | Riverdale | The Wonder Years | Twin Peaks
"Where everybody knows your name" is the theme song of which show? | Cheers | Frasier | Friends | Taxi
Walter White is the main character of which show? | Breaking Bad | Ozark | The Sopranos | Better Call Saul
In Seinfeld, what is the name of Jerry's wacky neighbor? | Kramer | Newman | George | Puddy
Which band released "Livin' on a Prayer"? | Bon Jovi | Def Leppard | Journey | Poison
Who sang "Like a Virgin"? | Madonna | Cyndi Lauper | Whitney Houston | Janet Jackson
Tyler Durden is a character in which movie? | Fight Club | The Matrix | Seven | American Psycho
"Say hello to my little friend!" is from which movie? | Scarface | The Godfather | Goodfellas | Casino
In The Godfather, what does the movie producer find in his bed? | A horse's head | A dead fish | A snake | A ransom note
Who played Forrest Gump? | Tom Hanks | Kevin Costner | Robin Williams | Bill Murray
"Show me the money!" is from which movie? | Jerry Maguire | Wall Street | The Wolf of Wall Street | Moneyball
Ron Burgundy is the main character in which comedy? | Anchorman | Step Brothers | Talladega Nights | Elf
What are Taylor Swift's fans called? | Swifties | Taylorites | Swifters | T-Swizzlers
Who was Kim Kardashian married to from 2014 to 2022? | Kanye West | Pete Davidson | Kris Humphries | Drake
Which Spice Girl married David Beckham? | Victoria (Posh Spice) | Mel B (Scary Spice) | Emma (Baby Spice) | Geri (Ginger Spice)
"Will you accept this rose?" is a line from which reality show? | The Bachelor | Love Island | Survivor | Big Brother
Which Real Housewives city came first? | Orange County | New York City | Atlanta | Beverly Hills
Who sang "Margaritaville"? | Jimmy Buffett | Kenny Chesney | Zac Brown | Alan Jackson
Who sang "Friends in Low Places"? | Garth Brooks | George Strait | Alan Jackson | Toby Keith
Who sang "Before He Cheats"? | Carrie Underwood | Miranda Lambert | Shania Twain | Faith Hill
Who hosted The Tonight Show for 30 years? | Johnny Carson | Jay Leno | David Letterman | Jimmy Fallon
In Top Gun, what is the call sign of Maverick's best friend? | Goose | Iceman | Viper | Jester
What is the name of the hotel in The Shining? | The Overlook | The Bates Motel | The Grand Budapest | The Stanley
In Risky Business, Tom Cruise famously dances in his what? | Underwear | Pajamas | Tuxedo | Bathrobe
"I'll have what she's having" is from which movie? | When Harry Met Sally | Sleepless in Seattle | Pretty Woman | You've Got Mail
Which 90s sitcom starred Tim "The Tool Man" Taylor? | Home Improvement | Full House | Family Matters | Step by Step
Who sang "Baby Got Back"? | Sir Mix-a-Lot | Vanilla Ice | MC Hammer | Coolio
In Sex and the City, which character writes a newspaper column? | Carrie | Samantha | Charlotte | Miranda
"The Dude" is the main character of which movie? | The Big Lebowski | Fargo | Dazed and Confused | Office Space
Which magazine names a "Sexiest Man Alive" every year? | People | Time | GQ | Esquire
In The Hangover, who goes missing in Las Vegas? | The groom | The best man | The bride | The dentist
In Wedding Crashers, who plays John Beckwith? | Owen Wilson | Vince Vaughn | Bradley Cooper | Will Ferrell
Who starred as a male stripper in Magic Mike? | Channing Tatum | Ryan Reynolds | Chris Pratt | Zac Efron
Which president was impeached by the House in 1998? | Bill Clinton | Richard Nixon | George W. Bush | Ronald Reagan
Which president said "I am not a crook"? | Richard Nixon | Bill Clinton | Lyndon Johnson | Warren Harding
Who shot Alexander Hamilton in a duel? | Aaron Burr | Thomas Jefferson | James Madison | John Adams
Which English king had six wives? | Henry VIII | Richard III | George III | Edward VI
How many of Henry VIII's wives were beheaded? | 2 | 1 | 3 | 4
Which Titanic survivor became known as "The Unsinkable"? | Molly Brown | Rose DeWitt | Edith Evans | Ida Straus
Which gangster was finally convicted of tax evasion? | Al Capone | John Dillinger | Bugsy Siegel | Lucky Luciano
The 1969 Woodstock festival was actually held in which town? | Bethel, New York | Woodstock, New York | Albany, New York | Kingston, New York
What weapon was Lizzie Borden accused of using? | An axe | A knife | A pistol | Poison
The "funny bone" is actually which nerve? | Ulnar nerve | Sciatic nerve | Radial nerve | Vagus nerve
What is the largest organ inside the human body? | Liver | Lungs | Brain | Stomach
What is the medical term for a hangover? | Veisalgia | Vertigo | Halitosis | Dysphagia
About what percent of an adult's body is water? | 60% | 30% | 85% | 45%
What is "borborygmi"? | Stomach growling | Hiccups | Sneezing | Snoring
What is the medical term for burping? | Eructation | Flatulence | Emesis | Singultus
About how long is the adult small intestine? | 20 feet | 5 feet | 50 feet | 100 feet
Where is your gluteus maximus? | Your butt | Your thigh | Your back | Your neck
What does APR stand for? | Annual percentage rate | Average payment rate | Annual payment return | Applied principal rate
The 401(k) gets its name from what? | A section of the tax code | Its founder's address | A 1940s bank account | The number of original members
In most years, what is the US tax filing deadline? | April 15 | April 1 | March 15 | May 1
What does ROI stand for? | Return on investment | Rate of interest | Revenue over income | Risk of insolvency
What is the traditional gift for a 25th wedding anniversary? | Silver | Gold | Pearl | Crystal
What is the traditional gift for a 1st wedding anniversary? | Paper | Cotton | Leather | Wood
In poker, which hand beats a full house? | Four of a kind | Flush | Straight | Three of a kind
In blackjack, a "blackjack" is an ace plus what? | A 10-value card | Another ace | A 9 | Any face card or 9
On a roulette wheel, what color is the zero? | Green | Red | Black | White
How many pockets are on an American roulette wheel? | 38 | 36 | 37 | 40
Which Las Vegas hotel has a half-size Eiffel Tower? | Paris Las Vegas | Caesars Palace | The Venetian | Bellagio
Which Las Vegas hotel is famous for its dancing fountains? | Bellagio | Wynn | MGM Grand | Mirage
Which city is nicknamed Sin City? | Las Vegas | New Orleans | Atlantic City | Miami
What liquor is the base of a Manhattan? | Whiskey | Gin | Rum | Brandy
What's the term for a drink served with no ice? | Neat | Dry | Straight up only | Bare
In wine terms, what does "brut" champagne mean? | Very dry | Very sweet | Pink | Aged ten years
Which country does Champagne have to come from? | France | Italy | Spain | Germany
What beer style does "IPA" stand for? | India Pale Ale | Imperial Porter Ale | Irish Pale Ale | International Premium Ale
Which TV family lived at 742 Evergreen Terrace? | The Simpsons | The Griffins | The Bundys | The Tanners
Which sitcom dad sold women's shoes? | Al Bundy | Ray Barone | Phil Dunphy | Danny Tanner
What was the name of the bar in How I Met Your Mother? | MacLaren's | Paddy's Pub | Moe's | The Regal Beagle
Which singer is known for "Sweet Caroline"? | Neil Diamond | Billy Joel | Elton John | Barry Manilow
In what year did Prohibition end? | 1933 | 1929 | 1945 | 1920
`),
};
