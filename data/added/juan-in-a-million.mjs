// Juan in a Million, breakfast and lunch on East Cesar Chavez since 1980. The pages: custom/juan-in-a-million/site.mjs
// Menu, prices, hours, story, team and records come from the restaurant's own website, juaninamillion.com.
import page from '../../custom/juan-in-a-million/site.mjs';
// The menu is five lotería boards of eight. Each dish: [key, name, what's in it, price, photo, what the photo shows, what the caller says].
// A photo starting with @ is a credited stand-in. The others are the restaurant's own.
const boards = [
  {key: 'tacos', name: 'Tacos', line: 'Most extra ingredients are 70 cents.', dishes: [
    ['donjuan', 'Don Juan El Taco Grande', 'Potatoes, eggs, bacon and shredded cheese on a hot flour tortilla', 9.75, 'donjuan', 'A mountain of potatoes, eggs, bacon and cheese on a flour tortilla', 'Nobody has seen the other side of him.'],
    ['eggtaco', 'Egg Taco', 'With bacon, potato, chorizo, sausage or beans', 5, '@jm-withegg', 'Two folded flour tortillas with scrambled egg and cheese inside', 'The egg and all of its friends.'],
    ['migastaco', 'Migas Taco', 'With tomato and onion. Add cheese, $5.25', 4.75, '@jm-migastaco', 'Tacos with egg, tomato and a lot of shredded cheese', 'The crunchy one, under a blanket.'],
    ['nopalitos', 'Nopalitos with Egg', 'Cactus, scrambled with egg', 5, '@jm-nopalitos', 'Green strips of cactus scrambled with egg', 'Al nopal lo van a ver, nomás cuando tiene tunas.'],
    ['guisadataco', 'Carne Guisada Taco', 'Beef tips and gravy', 5.5, '@jm-guisadataco', 'A flour tortilla wrapped around stewed beef', 'Slow to arrive, slow to leave.'],
    ['barbacoa', 'Barbacoa Taco', 'The simple one', 5.25, '@jm-barbacoa', 'Shredded barbacoa on a flour tortilla with pickled onion', 'Sunday’s favorite, any day.'],
    ['fajitataco', 'Fajita Taco', 'Certified Angus beef or chicken, with lettuce, cheese and tomato', 6.35, '@jm-fajitataco', 'A fajita taco with avocado and tomato', 'All dressed up for lunch.'],
    ['groundtaco', 'Ground Beef or Chicken Taco', 'With lettuce, cheese and tomato', 5, '@jm-groundtaco', 'Two tacos on flour tortillas with tomato and lettuce', 'Lettuce on top, trouble below.']],
  also: [['Machacado, egg, tomato, onion and jalapeño', 5.5], ['Guacamole taco', 5], ['Potato with beef', 5], ['Chorizo with potato or beans', 4.95], ['Beans with cheese', 4.75]]},
  {key: 'breakfast', name: 'Breakfast', line: 'All day. Every plate comes with refried beans, potatoes and two tortillas, flour or corn.', dishes: [
    ['clasico', 'El Desayuno Clásico', 'Two fresh eggs, any style', 11, '@jm-clasico', 'Two fried eggs with refried beans and salsa', 'The one that wakes the rooster.'],
    ['machacado', 'Machacado con Huevo', 'Two eggs scrambled with dried shredded beef, onion, tomato and jalapeño', 14.95, '@jm-machacado', 'Shredded beef scrambled with egg, peppers and onion', 'Dried, shredded and wide awake.'],
    ['rancheros', 'Huevos Rancheros', 'Two eggs, any style, with ranchero sauce. With one egg, $13.50', 14.75, '@jm-rancheros', 'Eggs under bright red ranchero sauce on a yellow table', 'Two suns over a red field.'],
    ['migas', 'Migas', 'Two eggs scrambled with tortilla chips, onion and tomato. With cheese, $15.50', 14.75, '@jm-migas', 'A tall plate of eggs and cheese beside a coffee mug', 'Yesterday’s tortillas, up early.'],
    ['mexicana', 'Huevos a la Mexicana', 'Two eggs scrambled with jalapeño, tomato and onion', 14.75, '@jm-mexicana', 'Scrambled eggs with bits of red', 'Red, white and green before nine.'],
    ['conqueso', 'Con Queso Breakfast', 'Two eggs, any style, with chile con queso and carne guisada', 15.95, '@jm-conqueso', 'Eggs and beef under melted cheese, with crisp potatoes', 'The one in the yellow blanket.'],
    ['chorizo', 'Chorizo con Huevo', 'Two eggs scrambled with chorizo', 14.95, '@jm-chorizo', 'A plate of red chorizo scramble with flour tortillas', 'Good morning, in red.'],
    ['steak', 'Texas Rib Steak Breakfast', 'A 6 oz ribeye with two eggs, any style, and ranchero sauce', 17.5, '@jm-steak', 'A grilled ribeye steak with two fried eggs', 'Breakfast with its boots on.']],
  also: [['Bacon or sausage', 3.75], ['Carne guisada on the side', 5.25], ['Chorizo on the side', 4.95], ['Ranchero sauce', 3.15], ['One more egg', 3.15]]},
  {key: 'lunch', name: 'Lunch plates', line: 'Weekdays from 11 to 3 there’s a lunch special for $13.95, with tea. Charro beans are a weekday thing, too.', dishes: [
    ['enchiladas', 'Enchiladas', 'Two, beef or cheese, with charro beans, rice, salad and three corn tortillas', 15.25, 'enchiladas', 'Two enchiladas in red sauce and melted cheese, with rice, beans and salad', 'Two of them, tucked in.'],
    ['verdes', 'Chicken Enchiladas', 'Two, in tomatillo sauce, with charro beans, rice, salad and three corn tortillas', 15.25, 'verdes', 'Enchiladas in green tomatillo sauce with rice and beans, carried to the table', 'The same two, dressed in green.'],
    ['fajitas', 'Fajitas', 'Beef or chicken, with charro beans, rice, guacamole and two flour tortillas', 17.5, 'fajitas', 'A plate of beef fajitas with grilled onion, rice, guacamole and lime', 'It brings its own tortillas.'],
    ['flautas', 'Flautas', 'Two, ground beef or chicken, topped with guacamole and sour cream, with charro beans, rice and salad', 15.25, '@jm-flautas', 'Crisp rolled tortillas with beans, guacamole and sour cream', 'The flute nobody plays.'],
    ['chalupas', 'Chalupas', 'Two crispy tostadas with refried beans, lettuce, tomato and cheese. With beef or guacamole, $13.50. With both, $14.50', 12.6, '@jm-chalupas', 'Chalupas at Juan in a Million, piled with lettuce, cheese, avocado and guacamole', 'A little boat, loaded.'],
    ['guisada', 'Carne Guisada', 'Tender beef tips and gravy, with charro beans, rice, salad and three corn tortillas', 15.5, '@jm-guisada', 'Stewed beef in gravy over white rice', 'Save the last tortilla.'],
    ['tacodinner', 'Taco Dinner', 'Two tacos, beef or chicken, crispy corn or flour, with charro beans, rice and salad. With guacamole, $14.65', 13.6, '@jm-tacodinner', 'Two tacos with lettuce and cheese beside a scoop of rice', 'Two tacos, and company.'],
    ['ribeye', 'Texas Rib Steak Dinner', 'A 6 oz ribeye with rice, beans, salad, ranchero sauce and two flour tortillas', 16.75, '@jm-ribeye', 'Two ribeye steaks on a grill', 'It’s lunch. They call it dinner.']],
  also: [['Rice, beans or potatoes', 3.1], ['One enchilada or one flauta', 4.5], ['Pico de gallo', 3.5], ['Cheese', 3.5], ['Sour cream', 2.5]]},
  {key: 'soups', name: 'Soups & snacks', line: 'Ask for chips. With a meal, the first basket is free.', dishes: [
    ['menudo', 'Menudo', 'With onion, lime and tortillas. Large, $13.60', 10.45, '@jm-menudo', 'A bowl of bright red menudo', 'For the morning after.'],
    ['caldo', 'Caldo de Res', 'Beef tips and fresh vegetables, with corn tortillas. Large, $13.60, comes with rice', 10.45, '@jm-caldo', 'Beef and vegetable soup in a blue-rimmed bowl', 'What your grandmother would say.'],
    ['nachos', 'Nachos', 'Refried beans, cheese and jalapeño. With beef or guacamole, $14.75', 12.5, '@jm-nachos', 'Nachos with jalapeños, avocado and sour cream', 'The first one is always the best one.'],
    ['quesadillas', 'Quesadillas', 'On flour tortillas, with sour cream, guacamole and pico de gallo. With fajita, $14.95', 12, '@jm-quesadillas', 'Four toasted quesadilla wedges on a white plate', 'Folded like a letter.'],
    ['queso', 'Chile con Queso', 'Eight ounces. Large, $13.60', 7.85, '@jm-queso', 'A crock of melted cheese and chile with tortilla chips', 'Mind your shirt.'],
    ['guacamole', 'Guacamole', 'Eight ounces', 7.85, '@jm-guacamole', 'A bowl of chunky guacamole with tomato', 'Green, and then gone.'],
    ['tacosalad', 'Taco Salad', 'Ground beef or chicken, greens, tomato and cheese in a crispy shell', 12.35, '@jm-tacosalad', 'A salad in a crisp tortilla bowl', 'You can eat the bowl.'],
    ['fajitasalad', 'Fajita Salad', 'Beef or chicken fajita, greens, tomato and cheese in a crispy shell. With guacamole, $16', 15.5, '@jm-fajitasalad', 'A fajita salad with lettuce, tomato and tortilla strips', 'You can eat this bowl, too.']],
  also: [['Chips and hot sauce', 4.15], ['Guacamole salad, with chips', 13.35], ['Small garden salad', 5]]},
  {key: 'drinks', name: 'Drinks & sweets', line: 'Refills of coffee and tea are free.', dishes: [
    ['coffee', 'Coffee', 'Free refills', 3.75, '@jm-cafe', 'A white mug of black coffee from above', 'The one that keeps coming back.'],
    ['horchata', 'Horchata', 'Rice and cinnamon, poured cold', 4.25, '@jm-horchata', 'A tall glass of horchata beside a basket of chips', 'Rice. Who knew?'],
    ['soda', 'Mexican Soda', 'Jarritos, Mexican Coke, Mexican Sprite or Topo Chico', 4.25, 'soda', 'A bottle of fruit punch Jarritos on the table', 'It comes in its own glass.'],
    ['lemonade', 'Lemonade', 'Tall and cold', 4.25, '@jm-lemonade', 'A jar of lemonade over ice', 'If life gives you lemons.'],
    ['margarita', 'Margarita', 'Tell us about the salt', 7.5, '@jm-margarita', 'A margarita on the rocks', 'It’s five o’clock somewhere.'],
    ['bmary', 'Bloody Mary', 'Goes well with menudo', 7.5, '@jm-bmary', 'A Bloody Mary with celery', 'Breakfast, if you squint.'],
    ['flan', 'Flan', 'Custard under caramel', 7.5, '@jm-flan', 'A flan in a pool of caramel', 'The one that trembles.'],
    ['tres', 'Tres Leches', 'Cake soaked in three milks', 7.5, '@jm-tres', 'A square of tres leches cake with a strawberry', 'Three milks and no regrets.']],
  also: [['Iced or hot tea', 3.95], ['Milk, chocolate milk, hot chocolate or juice', 3.75], ['Canned soft drink', 3.5], ['Fanta', 4.6], ['Domestic beer', 5.15], ['Imported beer', 6]]}];
// The people on the restaurant's own page, longest first: [photo, name, what they do, since]
const team = [['maria-garcia', 'Maria Garcia', 'Executive Chef', 1988], ['juan-meza', 'Juan Meza Jr.', 'General Manager', 1992], ['elia-montoya', 'Elia Montoya', 'Head Waitress', 1994], ['maura-saucedo', 'Maura Saucedo', 'Head of Service', 1997], ['maria-del-carmen-guerrero', 'Maria del Carmen Guerrero', 'Head Chef', 2000], ['luz-dominguez', 'Luz Dominguez', 'Kitchen', 2006], ['margarita-jaimes', 'Margarita Jaimes', 'Senior Chef', 2007], ['liz-murrieta', 'Liz Murrieta', 'Executive Office', 2010], ['leslie-lopez', 'Leslie Lopez', 'Cashier & Manager', 2011], ['christina-kim', 'Christina Kim', 'Media Relations', 2013], ['cecilia-meza', 'Cecilia Meza', 'Cashier', 2015], ['christina-gallardo', 'Christina Gallardo', 'Kitchen', 2018], ['dayana-solis', 'Dayana Solis', 'Waitress', 2018], ['arturo-lopez', 'Arturo Lopez', 'Chef', 2019], ['melchor-flores', 'Melchor Flores', 'Kitchen', 2021]];
export {page};
export const site = {
  slug: 'juan-in-a-million', name: 'Juan in a Million', cuisine: 'Tex-Mex breakfast', type: 'Restaurant', area: 'East Cesar Chavez', tag: 'Say when',
  about: 'Juan in a Million is a family breakfast and lunch place on East Cesar Chavez, open since July 1980 and home of the Don Juan El Taco Grande. Breakfast is served all day, every day, from 7 AM to 3 PM.',
  address: [['', '2300 E Cesar Chavez St, Austin, TX 78702']], phone: [['', '(512) 472-3872']], mail: 'juaninamil@gmail.com',
  order: ['https://order.toasttab.com/online/juan-in-a-million-2300-e-cesar-chavez-st', 'Order online'], gifts: 'https://order.toasttab.com/egiftcards/juan-in-a-million-2300-e-cesar-chavez-st',
  social: [['Instagram', 'https://www.instagram.com/juaninamillionrestaurant'], ['Facebook', 'https://www.facebook.com/126104164122245']],
  hours: ['Daily: 7 AM – 3 PM'],
  // Weekday lunch specials, 11 AM to 3 PM, with tea. Monday is 1.
  special: 13.95, specials: {1: ['Enchiladas', 'enchiladas'], 2: ['Flautas', '@jm-flautas'], 3: ['Taco Dinner', '@jm-tacodinner'], 4: ['Enchiladas', 'enchiladas'], 5: ['Flautas', '@jm-flautas']},
  // Don Juans eaten at one sitting, and how long the women's record took, in seconds
  record: {men: 9, women: 5, celebrity: 4, pace: 51 * 60 + 43},
  boards, team, menu: boards.map(b => [b.name, [...b.dishes.map(([, n, t, p]) => [n, t, p]), ...b.also.map(([n, p]) => [n, '', p])]]),
};
export const layout = {pal: ['#8ad8d0', '#24130c', '#c3231a', '#fff6df'], card: 'card', title: ['Say when', 'Juan in a Million']};
export const drawing = {};
