// What each site says. Looks and layout live in design.mjs. After editing, run: node build.mjs
//
// menu:   [section name, [items]]
// item:   [name, description, price, photo, more]
//   price  a number, or [['Cup', 9], ['Bowl', 16]] when there is a choice, or '' to leave it off
//   photo  'name' is a file in photos/<slug>/, '@name' is a file in photos/stock/
//   more   optional: {tags: 'v vg gf n', zh: 'Chinese name', es: ['Spanish name', 'Spanish description']}
//          tags: v vegetarian, vg vegan, gf gluten free, n contains nuts (only where the business says so)
// es:     Spanish text for sites with a language switch

export const sites = [
{
  slug: 'cafe-americano', name: 'Cafe Americano', cuisine: 'Breakfast, deli, coffee', type: 'Cafe', area: 'Camp Mabry',
  tag: 'Weekday breakfast and hot lunch inside Camp Mabry.',
  about: 'Cafe Americano feeds Camp Mabry on weekdays. Mornings are for toasts and breakfast tacos. At 11 the hot lunch line opens, and what’s on it changes every day.',
  address: [['', '2200 W 35th St, Austin, TX 78703']],
  phone: [['', '(512) 382-5999']], email: 'cafeamericano.fs@gmail.com',
  social: ['https://www.facebook.com/cafeamericano.fs/', 'https://www.instagram.com/cafe_americano/'],
  hours: ['Mon–Fri: 7:30 AM – 2 PM'],
  // Camp Mabry is a military base, so the page explains how visitors get in.
  entry: ['Getting on base',
    ['Come to the 35th Street gate', 'Visitors check in at the Visitor Control Center, Monday to Friday, 7 AM to 3 PM.'],
    ['Show your ID', 'Everyone 18 and older needs a REAL ID or a U.S. passport, and there’s a background check.'],
    ['Driving in?', 'Bring your registration and insurance, and know your plate number.']],
  note: 'The hot lunch line changes every day. Today’s dishes are on our Facebook and Instagram.',
  menu: [
    ['Breakfast and toasts', [
      ['The Protein Toast', '22g protein toast, peanut butter, strawberries, bananas, blueberries, local honey', '', '@proteintoast'],
      ['The Elvis Presley', 'Toasted brioche, peanut butter, banana, bacon, local honey', '', '@elvis'],
      ['Breakfast tacos', 'Made daily. Try the 8-hour barbacoa', '', '@tacobreak'],
      ['Breakfast sandwich', 'Egg on an English muffin', '', '@muffinegg'],
      ['Eggs on toast', 'Over-easy eggs, multigrain toast, fresh pico de gallo', '', '@eggtoast'],
      ['Fruit cups', 'Cut fresh', '', '@fruitcup'],
      ['Yogurt parfait', 'Layered and ready to go', '', '@parfait']], '7:30 to 10 AM'],
    ['Sandwiches and to go', [
      ['The Monte Cristo', 'Griddled, with a drizzle of raspberry sauce', '', '@montecristo'],
      ['The Clarissa', 'Pesto Caprese with fresh mozzarella and greenhouse tomatoes, over mixed greens', '', '@clarissa'],
      ['Custom sandwiches and wraps', 'Roast beef, turkey or ham, made to order', '', '@wrap'],
      ['Grilled chicken penne', 'Tossed in basil pesto', '', '@pestopasta'],
      ['Charcuterie bowl', 'Salami, coppa, prosciutto, brie, mozzarella, sharp cheddar, olives, fruit, nuts, crackers', 5.99, '@charcuterie'],
      ['Orange chicken to go', 'White rice, spring rolls, ginger-soy dipping sauce', '', '@orangechicken'],
      ['Greek salad', 'Packed fresh', '', '@greek2']]],
    ['Hot lunch line', [
      ['Crispy fried chicken', '', '', '@friedchicken'],
      ['Rotisserie chicken', '', '', '@rotisserie'],
      ['Pulled pork sandwich', '', '', '@pulledpork'],
      ['Loaded baked potato', 'Topped with pulled pork', '', '@loadedpotato'],
      ['Salisbury steak', '', '', '@salisbury'],
      ['Grilled pork chops', '6 oz', '', '@porkchop'],
      ['Beef fajitas', 'With rice and beans', '', '@fajitas'],
      ['Chicken mole', 'With rice and beans', '', '@mole'],
      ['Mac and cheese', '', '', '@mac'],
      ['Coleslaw', '', '', '@slaw'],
      ['Baked beans', '', '', '@bakedbeans']], '11 AM to 1:30 PM'],
    ['Baked goods and drinks', [
      ['Peach cobbler', 'Served warm', '', '@cobbler'],
      ['Zucchini bread', 'Baked from scratch', '', '@zucchini'],
      ['Pumpkin bread', 'Baked from scratch', '', '@pumpkin'],
      ['Chocolate chip cookies', 'Freshly baked', '', '@cookies3'],
      ['Hot chocolate', '', '', '@cocoa'],
      ['Fresh coffee', 'Or grab a bottled drink', '', '@coffee3']]]]
},
{
  slug: 'taqueria-el-buen-sazon', name: 'Taqueria El Buen Sazon', cuisine: 'Mexican, tacos', type: 'Food truck', area: 'Near UT',
  tag: 'Birria, pastor and campechano by the UT campus.',
  about: 'Taqueria El Buen Sazón de Mi Tierra Caliente is a food truck on Fruth Street, near the UT campus. It opens at 9 in the morning Monday to Saturday, and serves until midnight or later every night.',
  es: {tag: 'Birria, pastor y campechano cerca de UT.', about: 'Taqueria El Buen Sazón de Mi Tierra Caliente es un food truck en Fruth Street, cerca del campus de UT. Abre a las 9 de la mañana de lunes a sábado, y sirve hasta la medianoche o más tarde todos los días.'},
  address: [['', '2906 Fruth St, Austin, TX 78705']],
  phone: [['', '(737) 393-3602']],
  order: ['https://www.doordash.com/store/taqueria-el-buen-saz%C3%B3n-de-mi-tierra-caliente-austin-35418262/', 'Order on DoorDash', 'Pedir por DoorDash'],
  hours: ['Mon–Wed: 9 AM – 12 AM', 'Thu: 9 AM – 1 AM', 'Fri–Sat: 9 AM – 1:30 AM', 'Sun: 4 PM – 12:30 AM'],
  menu: [
    ['Tacos', [
      ['Quesabirrias', 'Birria and melted cheese', 4.5, '@quesabirria2', {es: ['Quesabirrias', 'Birria con queso fundido']}],
      ['Al pastor', 'Marinated pork, grilled pineapple, onion, cilantro, cabbage and lime', 4.5, '@pastor', {es: ['Al pastor', 'Cerdo marinado, piña asada, cebolla, cilantro, repollo y limón']}],
      ['Campechano', 'Beef and pork together, with onion, cilantro and salsa', 4.5, '@campechano', {es: ['Campechano', 'Res y cerdo juntos, con cebolla, cilantro y salsa']}],
      ['Chicken fajita', 'Grilled chicken, peppers, onion, cabbage, cilantro, radish and lime', 4.5, '@fajitataco', {es: ['Fajita de pollo', 'Pollo asado, pimiento, cebolla, repollo, cilantro, rábano y limón']}],
      ['Steak', 'Grilled bistec on corn tortillas', 4.5, '@asada', {es: ['Bistec', 'Asado, en tortilla de maíz']}],
      ['Chorizo', 'With cilantro, lettuce, radish and two salsas', 4.5, '@chorizotaco', {es: ['Chorizo', 'Con cilantro, lechuga, rábano y dos salsas']}],
      ['Lengua', 'Beef tongue', 4.5, '@barbacoa', {es: ['Lengua', 'De res']}]]],
    ['Breakfast tacos', [
      ['Huevo a la mexicana', 'Mexican-style scrambled eggs in a soft tortilla', 3.5, '@btacos', {es: ['Huevo a la mexicana', 'En tortilla suave']}],
      ['Chorizo and egg', 'With avocado and cilantro in a soft tortilla', 3.5, '@eggtaco', {es: ['Chorizo con huevo', 'Con aguacate y cilantro en tortilla suave']}],
      ['Ham and egg', 'With bell pepper, onion and cilantro on corn tortillas', 3.5, '@hamegg', {es: ['Jamón con huevo', 'Con pimiento, cebolla y cilantro en tortilla de maíz']}]]],
    ['Antojitos', [
      ['Sope', 'Thick fried masa with the meat you choose', 5.99, '@sopes', {es: ['Sope', 'Masa gruesa y frita con la carne que quieras']}],
      ['Gordita', 'Thick corn pocket with the meat you choose', 5.99, '@gordita', {es: ['Gordita', 'Rellena de la carne que quieras']}],
      ['Flautas', 'With lettuce, tomato, crumbled cheese and crema', 12, '@dorados', {es: ['Flautas', 'Con lechuga, tomate, queso y crema']}],
      ['Quesadillas', 'Melted cheese, cabbage, creamy sauce and green salsa', 12, '@quesadilla', {es: ['Quesadillas', 'Queso fundido, repollo, salsa cremosa y salsa verde']}],
      ['Pambazos', 'Chorizo, potato, lettuce and cheese in guajillo sauce', 12, '@pambazo', {es: ['Pambazos', 'Chorizo, papa, lechuga y queso en salsa de guajillo']}],
      ['Tostadas', 'Refried beans, ground meat, lettuce, tomato, cheese and sour cream', 12, '@tostadas', {es: ['Tostadas', 'Frijoles refritos, carne molida, lechuga, tomate, queso y crema']}]]],
    ['Plates', [
      ['Chilaquiles', 'With steak, two eggs, rice, beans and salad', 15, '@chila2', {es: ['Chilaquiles', 'Con bistec, dos huevos, arroz, frijoles y ensalada']}],
      ['Asada plate', 'With rice, beans, salad and tortilla', 15, '@roastplate', {es: ['Plato de asada', 'Con arroz, frijoles, ensalada y tortilla']}],
      ['Gringa plate', 'Meat and cheese with rice and beans', 15, '@gringa', {es: ['Plato de gringa', 'Carne y queso con arroz y frijoles']}],
      ['Flautas plate', 'With rice, beans and salad', 15, '@quesadorada', {es: ['Plato de flautas', 'Con arroz, frijoles y ensalada']}],
      ['Chorizo and egg plate', 'With rice, beans, salad and flour or corn tortillas', 15, '@scramble', {es: ['Plato de chorizo con huevo', 'Con arroz, frijoles, ensalada y tortilla de harina o maíz']}]]],
    ['Drinks', [
      ['Aguas frescas', 'Ask for today’s flavors', 5, '@sandia', {es: ['Aguas frescas', 'Pregunta por los sabores de hoy']}],
      ['Sodas and water', 'Jarritos, Sidral, Sangría Señorial, Squirt and Topo Chico', [['Soda', 3], ['Glass-bottle Coke or Fanta', 4], ['Water', 2]], '@sodas', {es: ['Refrescos y agua', 'Jarritos, Sidral, Sangría Señorial, Squirt y Topo Chico']}]]]]
},
{
  slug: 'taqueria-premium-atx', name: 'Taqueria Premium ATX', cuisine: 'Mexican, tacos', type: 'Taqueria', area: 'East Cesar Chavez',
  tag: 'Birria, alambres and street tacos.',
  about: 'Birria with broth for dipping, alambres under melted cheese and street tacos on corn tortillas, on East Cesar Chavez.',
  es: {tag: 'Birria, alambres y tacos.', about: 'Birria con consomé para mojar, alambres con queso fundido y tacos en tortilla de maíz, en East Cesar Chavez.'},
  address: [['', '1710 E Cesar Chavez St, Austin, TX 78702']],
  phone: [['', '(737) 202-1269']],
  order: ['https://www.doordash.com/store/taqueria-premium-atx-austin-43247019/', 'Order on DoorDash', 'Pedir por DoorDash'],
  menu: [
    ['Birria', [
      ['Quesabirrias (4)', 'Cheesy beef birria tacos with broth for dipping', 17.99, '@quesabirria', {es: ['Quesabirrias (4)', 'Tacos de birria de res con queso y consomé para mojar']}],
      ['Birria pizza quesadilla', 'Nine-inch crispy flour tortilla filled with birria and melted cheese', 17.99, '@birriapizza', {es: ['Pizza quesadilla de birria', 'Tortilla de harina crujiente de 9 pulgadas con birria y queso fundido']}],
      ['Birria torta', 'Toasted bread, slow-cooked birria, melted cheese and consommé', 16.99, '@birriatorta', {es: ['Torta de birria', 'Pan tostado, birria, queso fundido y consomé']}]]],
    ['Alambres and favorites', [
      ['Alambre Premier', 'Steak, pastor, ham, chorizo and melted cheese', 17.99, '@alambre1', {es: ['Alambre Premier', 'Bistec, pastor, jamón, chorizo y queso fundido']}],
      ['Alambre Original', 'Steak, bacon, peppers, onion and melted cheese', 15.99, '@alambre2', {es: ['Alambre Original', 'Bistec, tocino, pimiento, cebolla y queso fundido']}],
      ['Alambre Hawaiano', 'Steak, bacon, pineapple, peppers, onion and melted cheese', 15.99, '@alambre3', {es: ['Alambre Hawaiano', 'Bistec, tocino, piña, pimiento, cebolla y queso fundido']}],
      ['Papas locas', 'Loaded fries with meat, cheese, bacon and creamy house sauce', 16.99, '@papaslocas', {es: ['Papas locas', 'Papas con carne, queso, tocino y salsa cremosa de la casa']}],
      ['El Mata Niño', 'Loaded Mexican hot dog with black sauce', 9.5, '@matanino', {es: ['El Mata Niño', 'Hot dog mexicano bien preparado, con salsa negra']}],
      ['Gordita', 'Stuffed corn pocket', 9.5, '@gordita2', {es: ['Gordita', 'Rellena']}],
      ['Volcán', 'Crispy tostada with steak or pastor', 6.99, '@volcan', {es: ['Volcán', 'Tostada crujiente con bistec o pastor']}]]],
    ['Tacos and platters', [
      ['Street tacos', 'Corn tortilla, onion and cilantro. Also chorizo, carnitas, barbacoa and campechano', [['Al pastor', 4.5], ['Steak', 4.5], ['Chicken fajita', 4.5], ['Beef fajita', 4.5], ['Birria', 5.5]], '@bistec', {es: ['Tacos', 'Tortilla de maíz, cebolla y cilantro. También chorizo, carnitas, barbacoa y campechano']}],
      ['Mini gringas (4)', '', 15.99, '@minigringas', {es: ['Mini gringas (4)', '']}],
      ['6 mini tacos', '', 18.99, '@minitacos', {es: ['6 mini tacos', '']}],
      ['6 mini tacos and agua fresca', 'With a 32 oz drink', 19.99, '@aguafresca', {es: ['6 mini tacos y agua fresca', 'Con bebida de 32 oz']}]]]]
},
{
  slug: 'lady-bird-kitchen-bar', name: 'Ladybird Kitchen + Bar', cuisine: 'American, breakfast, cocktails', type: 'Restaurant', area: 'Downtown',
  tag: 'Breakfast and dinner inside Hotel Indigo.',
  about: 'Ladybird sits inside Hotel Indigo at the corner of Red River and 9th Street. Breakfast runs from 7 to 11. The kitchen and bar open again at 4.',
  address: [['', '810 Red River St, Austin, TX 78701']],
  phone: [['Hotel Indigo', '(512) 481-1000']],
  email: 'brandon.kitchen@hotelindigoaustin.com', social: 'https://www.facebook.com/ATXladybird/',
  hours: ['Breakfast, daily: 7 – 11 AM', 'Dinner, daily: 4 – 11 PM'],
  tagNote: 'Tell your server about any allergies.',
  menu: [
    ['Breakfast', [
      ['Chicken and Texas waffle', 'Crispy buttermilk chicken, Texas-shaped waffle, chorizo country gravy, spiced bourbon maple syrup', '', '@chickenwaffle'],
      ['Harvest omelette', 'Spinach, tomatoes, mushrooms, goat’s milk cheese, herbs, breakfast potatoes', '', '@omelette', {tags: 'v'}],
      ['Huevos rancheros tacos', 'Crispy shells, chorizo, black beans, scrambled eggs, ranchero sauce, avocado', '', '@huevostaco'],
      ['Texas honey avocado toast', 'Sourdough, tomatoes, everything spice, pea tendrils. Add egg $3 or smoked salmon $11', '', '@avotoast', {tags: 'v'}],
      ['Fried green tomato Benedict', 'Poached eggs, pulled pork, hollandaise, ranchero sauce, breakfast potatoes', '', '@benedict'],
      ['Smoked salmon toast', 'Herb cream cheese, capers, dill, egg, pickled red onion, sourdough', '', '@salmontoast'],
      ['Texas brisket bowl', 'Pulled brisket, roasted potatoes, poblanos, aged cheddar, two eggs your way', '', '@brisketbowl'],
      ['Buttermilk pancakes', 'Whipped honey butter', '', '@pancakes', {tags: 'v'}],
      ['Berry French toast', 'Buttery brioche, vanilla whip, mixed berry compote', '', '@frenchtoast', {tags: 'v'}],
      ['Fresh fruit bowl', 'Melons, grapes, berries, mint', '', '@fruitbowl'],
      ['Berries and granola bowl', '', '', '@granola'],
      ['Smoothies', 'Strawberry banana, or mixed berry coconut', '', '@smoothie'],
      ['Breakfast sides', 'Applewood bacon, chicken apple or country pork sausage, potatoes, toast and preserves', '', '@bacon']], '7 to 11 AM'],
    ['Starters and greens', [
      ['Baja fish tacos', 'Grilled white fish, pico de gallo, jalapeño coleslaw, chipotle aioli', 17, '@fishtacos'],
      ['Wings your way', 'Buffalo, lemon pepper, garlic parmesan or honey BBQ', 17, '@wings'],
      ['Indigo chicken tenders', 'Hand-breaded, with ranch, honey mustard or bourbon BBQ. Add fries $3', 16, '@tenders'],
      ['Short rib sliders', 'Cajun remoulade, pickles, BBQ sauce, crispy onion strings', 19, '@sliders'],
      ['Brussels sprouts', 'Sweet chili sauce, dried cranberries, mixed greens', 14, '@brussels'],
      ['Spinach and artichoke dip', 'Three cheeses, toasted crostini', 14, '@spinachdip'],
      ['Strawberry Fields', 'Spinach, strawberries, almonds, cranberries, bleu cheese, raspberry vinaigrette. Add chicken $5', 14, '@strawsalad'],
      ['Classic Caesar', 'Romaine, parmesan, croutons. Add chicken $5, salmon or shrimp $8', 14, '@caesar2']], '4 to 11 PM'],
    ['Mains', [
      ['Ribeye', '13 oz with potato, and au poivre sauce or demi butter', 36, '@ribeye2'],
      ['Smashed burger', 'Two patties, cheese, house sauce, brioche bun, seasoned fries. Add bacon $2', 19, '@burger2'],
      ['French dip', 'Prime rib, caramelized onions, provolone, baguette, au jus, fries', 19, '@frenchdip'],
      ['Grilled salmon', 'Warm heirloom tomatoes, basil caper vinaigrette, broccolini, rice pilaf', 26, '@salmon'],
      ['Chicken sandwich', 'Grilled chicken, pesto, tomato, brie, fries', 17, '@chicksand'],
      ['Tortellini pasta', 'Creamy vodka sauce, sundried tomatoes, spinach. Add chicken $5 or shrimp $8', 17, '@tortellini'],
      ['Urban Pour Reuben', 'Corned beef, coleslaw, Swiss, Russian dressing, toasted rye, fries', 18, '@reuben']], '4 to 11 PM'],
    ['Desserts and bar', [
      ['Cocktails, beer and wine', 'From the full bar', '', '@cocktail'],
      ['Limoncello cake', '', 13, '@lemoncake'],
      ['New York cheesecake', '', 13, '@cheesecake2']]]]
},
{
  slug: 'sandys', name: 'Sandy’s Hamburgers', cuisine: 'Burgers, frozen custard', type: 'Restaurant', area: 'Barton Springs',
  tag: 'Burgers, shakes and cones since 1946.',
  about: 'Andy and Goldie Harris moved to Austin from Akron, Ohio, and built the stand themselves with their partner Glen Teter. They named it after their daughter, Sandy.',
  story: [['1946', 'Sandy’s opens in May on Barton Springs Road'], ['1979', 'Jearl Ledbetter, the current owner, buys the stand'], ['Today', 'Still flipping old fashioned hamburgers, every day']],
  address: [['', '603 Barton Springs Rd, Austin, TX 78704']],
  phone: [['', '(512) 478-6322']], email: 'sandys.5609.210@gmail.com',
  hours: ['Daily: 10 AM – 10:30 PM'], site: 'https://sandysaustin.com',
  menu: [
    ['Hamburgers', [
      ['Old fashioned hamburger', 'Lettuce, tomato, pickles, onions, mustard', 5.39, '@burger'],
      ['Cheeseburger', 'The original, with cheese', 5.99, '@cheeseburger'],
      ['Bacon cheeseburger', 'Cheese and bacon', 7.69, '@baconburger'],
      ['Double meat and cheese', 'Twice the beef', 8.29, '@doubleburger'],
      ['Hamburger combo', 'With fries and a drink', 8.69, '@combo']]],
    ['Stand favorites', [
      ['BLT sandwich', 'Lettuce, tomato, mayonnaise', 8.49, '@blt'],
      ['Hot dog', 'Add chili, cheese and onion for $4.39', 2.99, '@hotdog'],
      ['Corn dog', '', 3.09, '@corndog'],
      ['French fries', '', 2.49, '@fries']]],
    ['Sweet window', [
      ['Cone', 'Vanilla or chocolate', [['Small', 2.79], ['Large', 3.29]], 'cone'],
      ['Waffle cone', 'Chocolate rimmed for $4.29', 4.09, 'twist'],
      ['Malts and shakes', 'Vanilla, chocolate, strawberry, butterscotch, pineapple, Oreo', [['16 oz', 4.29], ['20 oz', 4.79]], '@milkshake'],
      ['Root beer float', '20 oz', 3.59, '@float'],
      ['Sundae', 'Chocolate, strawberry, butterscotch, pineapple, Oreo, hot fudge', 3.69, '@sundae']]]]
},
{
  slug: 'besame', name: 'Bésame', cuisine: 'Ice cream', type: 'Dessert', area: 'Tarrytown and Southeast Austin',
  tag: 'Composed scoops, piled high.',
  about: 'Bésame builds its scoops like plated desserts. Seasonal flavors rotate alongside the classics, and presale pints are sold on Hotplate for weekend pickup at the window.',
  address: [['Tarrytown', '2401 Winsted Ln, Austin, TX'], ['Southeast', '3901 Promontory Point Dr, Austin, TX']],
  email: 'besametx@gmail.com', order: 'https://www.hotplate.com/besame',
  menu: [
    ['The classics', [
      ['Painted Black', 'Horlicks malt ice cream, Oreos, brownie chunks', '', '@chocice'],
      ['Over the Rainbow', 'Vanilla, rainbow sprinkles, snickerdoodle cookies', '', '@rainbow'],
      ['Bésame Mucho cookie', 'From the baked goods', '', '@cookie']]],
    ['Seasonal, past favorites', [
      ['Earl gray', 'With wildflower honey meringue', '', '@earlgrey'],
      ['Lavender and blueberry', 'With Fruity Pebbles', '', '@blueberry'],
      ['Presale pints', 'Order on Hotplate, pick up Friday to Sunday', '', '@pint']]]]
},
{
  slug: 'mian-and-bao', name: 'Mian & Bao', cuisine: 'Chinese, Shanghai and Sichuan', type: 'Restaurant', area: 'The Triangle',
  tag: 'Shanghai dumplings meet Sichuan heat.',
  about: 'Handcrafted bao and noodles, made fresh daily at the Triangle. The kitchen pairs Shanghai comfort dishes with the peppery heat of Sichuan.',
  address: [['', '4700 W Guadalupe St, Ste A5, Austin, TX 78751']],
  phone: [['', '(512) 382-0088']], email: 'mianandbao2024@gmail.com', site: 'https://linktr.ee/mianandbaoatx',
  menu: [
    ['Bao', [
      ['Xiao long bao', 'Shanghai soup dumplings', '', '@xlb', {zh: '小笼包'}],
      ['Pan-fried pork buns', 'Crisp underneath, soft on top', '', '@sjb', {zh: '生煎包'}],
      ['Chili oil wontons', 'Sichuan style', '', '@wonton', {zh: '红油抄手'}]]],
    ['Noodles', [
      ['Dan dan noodles', 'Minced pork, mala spice', '', '@dandan', {zh: '担担面'}],
      ['Scallion oil noodles', 'A Shanghai classic', '', '@scallion', {zh: '葱油拌面'}],
      ['Spicy beef noodle soup', 'Rich broth, tender beef', '', '@beefnoodle', {zh: '牛肉面'}]]]]
},
{
  slug: 'jeffreys', name: 'Jeffrey’s', cuisine: 'Steakhouse, fine dining', type: 'Restaurant', area: 'Clarksville',
  tag: 'Austin fine dining since 1975.',
  about: 'A neighborhood restaurant in Clarksville, serving dry-aged prime beef and French American classics. Steaks and chops are grilled over local live oak, then finished in a 1200° broiler. Jeffrey’s is listed in the Michelin Guide.',
  address: [['', '1204 W Lynn St, Austin, TX 78703']],
  phone: [['', '(512) 477-5584']], email: 'info@jeffreysofaustin.com',
  hours: ['Daily: 4:30 – 11 PM'], site: 'https://jeffreysofaustin.com',
  menu: [
    ['To begin', [
      ['Truffled deviled eggs', 'Shaved truffles', 15, '@deviled'],
      ['Tarts of beef tartare', 'Horseradish, smoked trout roe', 14, 'bites'],
      ['Crispy fried oysters', 'Spicy melted leeks, apple cider emulsion', 25, '@oysters'],
      ['Little gem Caesar', 'White anchovy, Parmigiano Reggiano, sourdough crumbs', 24, '@caesar'],
      ['Caviar service', 'Sourdough blini, classic accompaniments', 'from $125', '@caviar']]],
    ['From the grill', [
      ['Tenderloin filet, 8 oz', 'Dean & Peeler, Floresville, Texas', 75, '@filet'],
      ['Bone-in strip, 24 oz', 'Niman Ranch, dry aged 32 days', 160, '@strip'],
      ['Bone-in ribeye, 26 oz', 'Niman Ranch, dry aged 32 days', 175, '@ribeye'],
      ['Porterhouse, 42 oz', 'Niman Ranch, dry aged 32 days', 225, '@porterhouse']]],
    ['Specialties', [
      ['Dover sole Véronique', 'Scallop mousseline, roasted grapes, tarragon beurre blanc', 70, '@sole'],
      ['Braised short rib', 'Bone marrow toast, root vegetables, horseradish', 62, '@shortrib'],
      ['Long Island duck breast', 'Le Puy lentils, pear brown butter, radicchio', 64, '@duck'],
      ['Yukon gold pommes purée', '', 15, '@puree']]]]
},
{
  slug: 'marathon-lawn', name: 'Marathon Lawn Care & Services', cuisine: 'Lawn care, landscaping', type: 'Home services', area: 'North Austin', service: true,
  tag: 'A yard that’s ready before you are.',
  about: 'Full-service lawn maintenance and landscaping for Austin homes, from regular mowing to landscape design.',
  address: [['', '4600 Everest Ln, Austin, TX 78727']],
  phone: [['', '(512) 589-8363']], email: 'zach@marathonlawncareandservices.com', social: 'https://www.facebook.com/marathonlcs/',
  menu: [
    ['Services', [
      ['Residential lawn care', 'Regular mowing that keeps the whole yard even and green', '', '@lawn'],
      ['Landscape design', 'Beds, borders and plantings planned around your home', '', '@garden'],
      ['Outdoor property maintenance', 'Trimming, cleanup and the jobs that pile up', '', '@hedge']]]]
},
{
  slug: 'zeds', name: 'Zeds Real Fruit Ice Cream', cuisine: 'Ice cream', type: 'Dessert', area: 'East Austin, Tarrytown and Westlake',
  tag: 'Real fruit, blended while you wait.',
  about: 'It started with a trip to New Zealand and a first taste of fresh fruit blended straight into ice cream. A 1966 Chevy van came next. Today Zeds has three shops around Austin, each meant to be a neighborhood gathering place.',
  story: [['2015', 'A trip to New Zealand, then a 1966 Chevy van'], ['2016', 'Zeds opens in Southeast Portland'], ['2022', 'New owners Mack and TJ start growing Zeds across Austin']],
  address: [['East Side', '1814 Harvey St, Austin, TX 78702'], ['Tarrytown', '2727 Exposition Blvd #128, Austin, TX'], ['Westlake', '3736 Bee Caves Rd, Ste 8, West Lake Hills, TX 78746']],
  phone: [['East Side', '(512) 316-5580'], ['Tarrytown', '(512) 665-7583'], ['Westlake', '(512) 269-3944']],
  email: 'hello@zedsicecream.com', hours: ['East Side: 12 – 10 PM'], site: 'https://www.zedsicecream.com',
  menu: [
    ['Blended with vanilla ice cream', [
      ['Strawberry', 'Real strawberries', '', '@strawberry'],
      ['Raspberry', 'Real raspberries', '', '@raspberry'],
      ['Blueberry', 'Real blueberries', '', '@blueberry'],
      ['Mango', 'Real mango', '', '@mango'],
      ['Build your own', 'Pick your fruit, cone or cup', '', 'cone']]]]
},
{
  slug: 'home-slice-pizza', name: 'Home Slice Pizza', cuisine: 'Pizza, New York style', type: 'Restaurant', area: 'South Congress and North Loop',
  tag: 'New York pies on South Congress.',
  about: 'Righteous pizza and friendly service, on South Congress since 2005. The dough is just water, salt, olive oil, yeast and flour, fermented for 72 hours. More Home Slice is right across the parking lot at 1421.',
  address: [['South Congress', '1415 S Congress Ave, Austin, TX 78704'], ['North Loop', '501 E 53rd St, Austin, TX']],
  phone: [['South Congress', '(512) 444-7437'], ['North Loop', '(512) 707-7437']],
  hours: ['Sun–Thu: 11 AM – 11 PM', 'Fri–Sat: 11 AM – 12 AM'], site: 'https://homeslicepizza.com',
  menu: [
    ['Pies', [
      ['Cheese pie', 'Build it up from here', [['Medium 16″', 19.75], ['Large 18″', 23.25]], 'stand'],
      ['Margherita', 'Fresh mozzarella, diced Roma tomatoes, olive oil, garlic, basil', [['Medium', 24.75], ['Large', 28.75]], '@margherita'],
      ['Pepperoni and mushroom', 'The classic of all classics', [['Medium', 24.75], ['Large', 28.75]], 'mushroom'],
      ['Eggplant pie', 'A New York staple, like eggplant parmesan on a pie', [['Medium', 24.75], ['Large', 28.75]], '@eggplantp'],
      ['White clam', 'Chopped clams, olive oil, garlic, oregano, Pecorino Romano', [['Medium', 27.75], ['Large', 32.75]], '@clam']]],
    ['Slices and subs', [
      ['Cheese slice', 'On a paper plate, until 6:30 PM and after 9:30 PM', 4.5, '@cheeseslice'],
      ['Meatball sub', 'Marinara, provolone, mozzarella, parmesan', [['Half', 12.5], ['Whole', 23]], '@meatballsub'],
      ['Italian assorted sub', 'Ham, dry salami, capicola, Genoa salami, provolone', [['Half', 12.5], ['Whole', 23]], '@hoagie'],
      ['Calzone', 'Ricotta, mozzarella, a side of marinara', 14.5, 'calzone']]],
    ['Salads and sweets', [
      ['Garlic knots (4)', 'With marinara', 7, '@knots'],
      ['Greek salad', 'Romaine, feta, Kalamata olives, green pepper, cucumber', [['Half', 8], ['Full', 12]], '@greek'],
      ['NY cheesecake', 'Baked right here with love', 7.25, 'cheesecake']]]]
},
{
  slug: 'raw-republic', name: 'Raw Republic', cuisine: 'Juice, smoothies', type: 'Juice bar', area: 'North Lamar',
  tag: 'Think. Live. Juice.',
  about: 'Raw Republic opened its first juice shop on Magazine Street in New Orleans in 2013 and came to North Lamar in 2021. Expect organic cold-pressed juices, smoothies and a small wellness shop.',
  story: [['2013', 'The first shop opens on Magazine Street, New Orleans'], ['2021', 'Raw Republic comes to North Lamar']],
  address: [['', '724 N Lamar Blvd, Austin, TX 78703']],
  phone: [['', '(512) 888-1873']], email: 'info@rawrepublicjuice.com',
  hours: ['Mon–Fri: 9 AM – 5:30 PM', 'Sat–Sun: 9 AM – 4:30 PM'], site: 'https://www.rawrepublicjuice.com',
  menu: [
    ['Cold-pressed', [
      ['Pop Your Collard', 'Cold-pressed juice', '', '@greenjuice'],
      ['Spirulina in the Sky', 'Cold-pressed juice', '', '@bluejuice'],
      ['G.L.A.M.', 'Cold-pressed juice', '', '@redjuice']]],
    ['Blended', [
      ['Carrot Coco', 'A house favorite', '', '@carrot'],
      ['Blueberry smoothie', 'Thick and cold', '', '@bsmoothie']]]]
},
{
  slug: 'cipollina', name: 'Cipollina', cuisine: 'Italian, pizza', type: 'Restaurant', area: 'Clarksville',
  tag: 'The West Austin bistro, since 1999.',
  about: 'Cipollina’s wood-burning pizza oven is one of the oldest in Austin, and it never goes out. Clarksville regulars walk over for thin-crust pies and house pasta in a room that is special but not stuffy.',
  address: [['', '1213 W Lynn St, Austin, TX 78703']],
  phone: [['', '(512) 477-5211']], email: 'cipollina@cipollina-austin.com',
  hours: ['Mon–Sat: 11 AM – 9 PM', 'Happy hour, Mon–Thu: 3 – 6 PM'], site: 'https://www.cipollina-austin.com',
  menu: [
    ['Pizza', [
      ['Classico pizza', 'Sausage, pepperoni, green peppers, red onions, mushrooms', 24, 'classico'],
      ['Margherita pizza', 'Roma tomatoes, fresh mozzarella, basil', 16, '@margherita2'],
      ['Prosciutto pizza', 'Fresh mozzarella, parmesan, rosemary, olive oil', 21, '@prosciutto']]],
    ['Pasta', [
      ['Bolognese', 'Tagliatelle, brisket, bacon, tomatoes, parmesan', 26, 'bolognese'],
      ['Spaghetti and meatballs', 'Pork, veal and beef meatballs, marinara', 26, 'meatballs'],
      ['Tagliatelle Alfredo', 'Crimini mushrooms, garlic, shallots, arugula', 24, 'alfredo'],
      ['Shrimp scampi', 'Linguini, shrimp stock, butter, cherry tomatoes', 27, '@scampi'],
      ['Gnocchi', 'Tomatoes, spinach, white wine, chevre', 25, '@gnocchi']]],
    ['Starters', [
      ['Garlic knots', 'Roasted garlic butter, marinara', 10, 'knots'],
      ['Chopped salad', 'Provolone, salami, chickpeas, pickled peppers', [['Small', 12], ['Large', 20]], 'salad'],
      ['Shishito and burrata', 'Cherry tomatoes, basil, Maldon salt', 18, '@burrata'],
      ['Mussels', 'Garlic, shallots, white wine, butter', 16, '@mussels']]],
    ['Dessert', [
      ['Tiramisu', 'Lady fingers, marsala, espresso, mascarpone', 10, '@tiramisu'],
      ['Crème brûlée', 'Traditional vanilla', 9, '@brulee']]]]
},
{
  slug: 'lin-asian-bar', name: 'Lin Asian Bar + Dim Sum', cuisine: 'Chinese, dim sum', type: 'Restaurant', area: 'West 6th',
  tag: 'Soup dumplings on West 6th.',
  about: 'Chef Ling grew up on her grandmother’s cooking in Fuzhou, China, and learned the art of dim sum from chef William Wong. She cooks traditional Chinese dishes with ingredients from local suppliers.',
  address: [['', '1203 W 6th St, Austin, TX 78703']],
  phone: [['', '(512) 474-5107']], email: 'linasianbar@gmail.com',
  hours: ['Lunch, Mon–Fri: 11 AM – 2 PM', 'Dim sum brunch, Sat–Sun: 10:30 AM – 3 PM', 'Dinner, Sun–Thu: 4:30 – 10 PM', 'Dinner, Fri–Sat: from 4:30 PM'],
  site: 'https://www.linasianbar.com',
  menu: [
    ['Dim sum', [
      ['Ling’s soup dumplings', 'The signature: pork dumplings, pork broth, five pieces', '', 'dumplings'],
      ['Shrimp har gow', 'Translucent wrapper, seasoned shrimp', '', '@hargow'],
      ['Chicken sui mai', 'Chicken and shiitake', '', '@siumai'],
      ['Akaushi beef potstickers', 'Crisp bottom, tender top', '', '@potsticker'],
      ['Chao shou', 'Sichuan shrimp wontons, chives, chili sauce', '', '@wonton2'],
      ['Steamed spinach dumplings', 'Spinach, ginger, carrot, glass noodle', '', '@vegdumpling', {tags: 'vg'}]]],
    ['Small plates', [
      ['Roasted duck pancake', 'Scallion pancake, minced duck, hoisin', '', '@duckpancake'],
      ['Szechuan spicy cucumbers', 'Fresh pickled, chili oil', '', '@cucumber', {tags: 'vg gf'}],
      ['Grilled char siu', 'Cantonese pork, soy glaze', '', '@charsiu']]],
    ['Mains', [
      ['Hawaii sesame chicken', 'Honey sesame sauce, grilled pineapple', '', 'chicken'],
      ['Akaushi rainbow beef', 'Bell peppers, black bean sauce', '', 'beef'],
      ['Dan dan noodles', 'Cucumber, spicy peanut sauce, chili oil', '', '@dandan2', {tags: 'vg n'}]]]]
},
{
  slug: 'suerte', name: 'Suerte', cuisine: 'Mexican', type: 'Restaurant', area: 'East 6th',
  tag: 'Good luck, great tacos.',
  about: 'Chef Fermín Núñez leads the kitchen at this Michelin Guide-listed restaurant on East 6th, home of the suadero taco.',
  address: [['', '1800 E 6th St, Austin, TX 78702']],
  phone: [['', '(512) 522-3031']], email: 'hola@suerteatx.com',
  hours: ['Mon–Thu: 5 – 10 PM', 'Fri: 5 – 11 PM', 'Sat: 11 AM – 11 PM', 'Sun: 11 AM – 10 PM'], site: 'https://suerteatx.com',
  menu: [
    ['Dinner', [
      ['Suadero tacos', 'Confit wagyu brisket, avocado crudo, onion, cilantro', '', '@suadero'],
      ['Tlayuda', 'White bean aligot', '', '@tlayuda'],
      ['Ceviche', 'Bright with lime', '', '@ceviche']]],
    ['Weekend brunch', [
      ['Chilaquiles verdes', 'Saturday and Sunday', '', '@chilaquiles']]]]
},
{
  slug: 'craft-nori', name: 'Craft Nori', cuisine: 'Japanese, sushi', type: 'Restaurant', area: 'South 1st',
  tag: 'High standards, good prices. No reservations.',
  about: 'A casual sushi spot from the creators of Craft Omakase. Pull up a seat at the long bar and order à la carte: sushi, sashimi, temaki, skewers and small plates.',
  address: [['', '3715 S 1st St, Ste A, Austin, TX 78704']],
  phone: [['', '(512) 887-8890']], email: 'info@craftnori.com',
  hours: ['Tue–Thu: 4:30 – 9 PM', 'Fri–Sat: 4:30 – 10 PM', 'Sun–Mon: Closed'], site: 'https://craftnori.com',
  menu: [
    ['The bar', [
      ['Nigiri', 'One bite at a time', '', 'nigiri'],
      ['Sashimi', 'Sliced to order', '', '@sashimi'],
      ['Temaki', 'Handrolls, eaten the moment they’re made', '', '@temaki']]],
    ['The grill', [
      ['Skewers', 'Hot off the grill', '', 'skewer'],
      ['Vegetables', 'Small plates to share', '', 'salad'],
      ['Cold dishes', 'Bright and light', '', 'plate']]]]
},
{
  slug: 'tintaraa', name: 'Tintaraa Indian Cuisine', cuisine: 'Indian', type: 'Restaurant', area: 'Near UT',
  tag: 'Classic favorites near UT Austin.',
  about: 'Traditional Indian cooking with a young, modern energy, a few steps from campus. Come for a casual lunch, a celebratory dinner or a quick bite. Walk-ins are welcome.',
  address: [['', '2915 Guadalupe St, Austin, TX 78705']],
  phone: [['', '(512) 992-0100'], ['Or', '(512) 992-0101']],
  hours: ['Tue–Thu, Sun: 11:30 AM – 10 PM', 'Fri–Sat: 11:30 AM – 11 PM', 'Mon: Closed'], site: 'https://www.tintaraa.com',
  menu: [
    ['Starters', [
      ['Gobi Manchurian', 'Crisp cauliflower', '', '@gobi', {tags: 'v'}],
      ['Chilli paneer', 'Paneer and peppers', '', '@chillipaneer', {tags: 'v'}],
      ['Chicken 65', 'Wet or dry', '', '@c65']]],
    ['Tandoor', [
      ['Paneer tikka kabab', 'From the clay oven', '', '@ptikka', {tags: 'v'}],
      ['Tandoor chicken', 'Full or half', '', '@tandoori'],
      ['Garlic naan', 'Hot and blistered', '', '@naan2']]],
    ['Biryani', [
      ['Hyderabadi chicken dum biryani', 'Slow-steamed rice and chicken', '', '@biryani'],
      ['Veg biryani', 'Vegetables and spiced rice', '', '@vegbiryani', {tags: 'v'}]]],
    ['Curries', [
      ['Butter chicken', 'Tomato, cream, butter', '', '@butterch'],
      ['Paneer butter masala', 'Paneer in a rich tomato gravy', '', '@paneer', {tags: 'v'}],
      ['Channa masala', 'Spiced chickpeas', '', '@channa', {tags: 'v'}],
      ['Yellow dal', 'Simmered lentils', '', '@dal', {tags: 'v'}]]],
    ['Indo-Chinese', [
      ['Hakka noodles', 'Wok-tossed', '', '@hakka'],
      ['Paneer kati roll', 'Wrapped and ready to go', '', '@kati', {tags: 'v'}]]]]
},
{
  slug: 'moontower-bakery', name: 'Moontower Bakery', cuisine: 'Bakery, sourdough', type: 'Bakery',
  tag: 'Long-fermented sourdough, baked to order.',
  about: 'Yam Tolan started Moontower in 2020 after retiring as an art professor at Austin Community College. The bakery makes sourdough and other bakes from organic, freshly milled ancient grains, with a menu that changes weekly.',
  note: 'Order at least two days ahead, then pick up at a set place and time.',
  email: 'moontowerbakeryatx@gmail.com', site: 'https://www.moontowerbakery.com',
  menu: [
    ['Loaves', [
      ['Sourdough country loaf', '', 8, 'country'],
      ['Olive garlic sourdough', '', 12, 'olive'],
      ['Sesame sourdough', '', 12, 'sesame'],
      ['Marbled sourdough deli rye', '', 12, 'marbled'],
      ['Bacon cheddar sourdough', '', 15, 'bacon'],
      ['Chocolate coffee stout sourdough', '', 15, 'stout']]],
    ['Bagels and more', [
      ['Sourdough bagels', '', 12, 'bagels'],
      ['Sourdough baguettes', '', 10, 'baguettes'],
      ['Sourdough focaccia', '', 12, 'focaccia'],
      ['Sourdough pizza dough', '', 3, 'dough'],
      ['Moontower sourdough crisps', '', 15, 'crisps']]],
    ['Sweet', [
      ['Mesquite cinnamon rolls', '', 12, 'cinnamon'],
      ['Sourdough morning buns', '', 12, 'morning'],
      ['Sourdough carrot cake muffins', '', 15, 'carrotcake'],
      ['Miso peanut butter chocolate chip cookies', '', 12, 'cookies', {tags: 'n'}]]]]
},
{
  slug: 'odd-duck', name: 'Odd Duck', cuisine: 'Farm to table, small plates', type: 'Restaurant', area: 'South Lamar',
  tag: 'Local, seasonal and a little odd.',
  about: 'Chef Bryce Gilmore’s South Lamar restaurant serves shareable plates that follow what Texas farms are growing. It’s a Michelin Bib Gourmand pick.',
  address: [['', '1201 S Lamar Blvd, Austin, TX 78704']],
  phone: [['', '(512) 433-6521']], email: 'foh@odduckaustin.com', site: 'https://www.odduckaustin.com',
  menu: [
    ['Usually on, always changing', [
      ['Cast iron cornbread', 'A regular that never sits still', '', '@cornbread'],
      ['Ceviche', 'Changes with the season', '', '@ceviche2'],
      ['Goat', 'The one people talk about', '', '@goat'],
      ['Burger', 'Brisket and chuck eye roll', '', '@burger3'],
      ['Stuffed quail', 'Dirty rice', '', '@quail']]]]
},
{
  slug: 'el-sazon-catracho', name: 'El Sazón Catracho', cuisine: 'Honduran', type: 'Restaurant', area: 'South Congress',
  tag: 'Honduran flavor on South Congress.',
  about: 'Traditional Honduran cooking on South Congress, from baleadas to stewed chicken.',
  es: {tag: 'Sabor hondureño en South Congress.', about: 'Cocina hondureña tradicional en South Congress, desde baleadas hasta pollo guisado.'},
  address: [['', '4329 S Congress Ave, Austin, TX 78745']],
  email: 'restaurantsazoncatracho@gmail.com', social: 'https://www.instagram.com/sazoncatrachoatx/',
  menu: [
    ['Antojitos', [
      ['Baleadas', 'Flour tortilla folded over beans, cheese and cream', '', '@baleada', {es: ['Baleadas', 'Tortilla de harina con frijoles, queso y mantequilla']}],
      ['Tortillas con quesillo', 'Tortillas with melted cheese', '', '@quesillo', {es: ['Tortillas con quesillo', 'Tortillas con queso fundido']}]]],
    ['Plates', [
      ['Pollo guisado', 'Stewed chicken', '', '@guisado', {es: ['Pollo guisado', 'Pollo en su salsa']}],
      ['Chuleta a la plancha', 'Griddled pork chop', '', '@chuleta', {es: ['Chuleta a la plancha', 'Chuleta de cerdo a la plancha']}],
      ['Plátano maduro', 'Sweet fried plantain', '', '@platano2', {es: ['Plátano maduro', 'Plátano maduro frito']}]]]]
},
{
  slug: 'el-rinconcito-salvadoreno', name: 'El Rinconcito Salvadoreño', cuisine: 'Salvadoran', type: 'Restaurant', area: 'East Austin',
  tag: 'Pupusas and more in East Austin.',
  about: 'Salvadoran and Mexican cooking on Calles Street in East Austin, known for its pupusas.',
  es: {tag: 'Pupusas y más en East Austin.', about: 'Cocina salvadoreña y mexicana en Calles Street, en East Austin, conocida por sus pupusas.'},
  address: [['', '642 Calles St, Austin, TX 78702']],
  email: 'jimmy5123@hotmail.com', social: 'https://www.facebook.com/elsunzalaustin/',
  menu: [
    ['From the griddle', [
      ['Pupusas', 'Stuffed, griddled and served with curtido', '', '@pupusas', {es: ['Pupusas', 'Rellenas, a la plancha y con curtido']}],
      ['Fried plantains', 'Sweet and golden', '', '@platano', {es: ['Plátanos fritos', 'Dulces y dorados']}]]],
    ['Also try', [
      ['Banana-leaf tamales', 'Steamed in the leaf', '', '@tamales', {es: ['Tamales en hoja de plátano', 'Cocidos al vapor en la hoja']}],
      ['Horchata', 'Sweet, spiced and cold', '', '@horchata2', {es: ['Horchata', 'Dulce, con especias y bien fría']}]]]]
},
{
  slug: 'mamas-momos', name: 'Mama’s Momos', cuisine: 'Nepali, momos', type: 'Food spot', area: 'East Austin',
  tag: 'Momos the way Mama makes them.',
  about: 'Nepalese momos, khana sets and chowmein, cooked inside the Cedar Corner Store in East Austin. Open noon to 11, every day.',
  address: [['Cedar Corner Store', '1401 Cedar Ave, Austin, TX 78702']],
  social: ['https://www.instagram.com/mamas_momos1/', 'https://www.tiktok.com/@mamasmomos1'],
  hours: ['Daily: 12 PM – 11 PM'],
  menu: [
    ['Momos', [
      ['Chicken jhol mo:mo', 'Steamed dumplings in a savory, spiced tomato broth', 13.99, '@jhol'],
      ['Chicken mo:mo', 'Ground chicken and vegetables, steamed, with a tomato dipping sauce', 12.99, '@momos'],
      ['Veg jhol mo:mo', 'Steamed vegetable dumplings in a spiced broth', 12.99, '@vegjhol', {tags: 'v'}],
      ['Veg mo:mo', 'Spinach, shiitake, glass noodles, cabbage, red onion and carrot', 11.99, '@vegmomo', {tags: 'v'}]]],
    ['Khana sets', [
      ['Chicken khana set', 'Rice, chicken curry, black lentil dal, saag, pickles, papad, salad and dessert', 18.99, '@khana1'],
      ['Veg khana set', 'Basmati rice, vegetable curry, lentils, saag, potato pickle, chutney, papad and salad', 15.99, '@khana2', {tags: 'v'}]]],
    ['Chowmein, rice and chili', [
      ['Chicken chili', 'Boneless chicken with green chili, bell pepper, onion and Himalayan spices', 13.99, '@chickenchili'],
      ['Chicken chowmein', 'Stir-fried noodles with tender chicken', 12.99, '@chickenchow'],
      ['Egg chowmein', 'Stir-fried noodles with egg and seasonal vegetables', 12.99, '@eggchow'],
      ['Veg chowmein', 'Wok-tossed noodles with cabbage, carrot and onion', 11.99, '@chowmein', {tags: 'v'}],
      ['Egg fried rice', 'With scrambled egg and fresh vegetables', 12.99, '@eggrice'],
      ['Veg fried rice', 'Mixed vegetables and seasoned rice', 11.99, '@vegrice', {tags: 'v'}]]],
    ['Snacks and drinks', [
      ['Samosa', 'Fried pastry with spiced potatoes and peas', 5.99, '@samosa', {tags: 'v'}],
      ['Pakauda', 'Mixed vegetables fried in spiced chickpea batter', 5.99, '@pakora', {tags: 'v'}],
      ['Mango lassi', '', 5.99, '@lassi'],
      ['Tea and water', '', [['Milk tea', 3.99], ['Lemon tea', 3.99], ['Black tea', 2.99], ['Mineral water', 1]], '@tea']]]]
},
{
  slug: 'mousam-spice-house', name: 'Mousam Spice House', cuisine: 'Indian, Nepali', type: 'Food truck', area: 'South Lamar and Guadalupe',
  tag: 'Momos, biryani and late-night spice.',
  about: 'Indian and Nepali food from two Austin spots, one on South Lamar and one on Guadalupe near campus.',
  address: [['South Lamar', '4545 S Lamar Blvd, Austin, TX 78745'], ['Guadalupe', '2819 Guadalupe St, Austin, TX 78705']],
  phone: [['South Lamar', '(737) 770-9352'], ['Guadalupe', '(737) 770-9351']],
  social: 'https://www.facebook.com/mousamspicehouse/',
  menu: [
    ['House favorites', [
      ['Momos', 'Nepali dumplings with achar', '', '@momos2'],
      ['Butter chicken', 'Creamy tomato curry', '', '@butterch2'],
      ['Biryani', 'Layered spiced rice', '', '@biryani2'],
      ['Kathi roll', 'Wrapped in flatbread', '', '@kati2'],
      ['Naan', 'Straight from the oven', '', '@naan']]]]
},
{
  slug: 'figure-8-coffee', name: 'Figure 8 Coffee Purveyors', cuisine: 'Coffee roaster', type: 'Cafe', area: 'East Austin',
  tag: 'Roasted and poured on Chicon.',
  about: 'Figure 8 roasts its coffee at the Chicon Street cafe and pours it there and at a second shop on Airport Boulevard. Both carry the full range of roasted beans.',
  address: [['Cafe and roastery', '1111 Chicon St, Austin, TX 78702'], ['Airport Blvd', '4631 Airport Blvd, Austin, TX']],
  phone: [['', '(512) 953-1061']],
  hours: ['Daily: 7 AM – 7 PM'], site: 'https://www.figure8coffeepurveyors.com',
  menu: [
    ['Beans', [
      ['Supergroup blend', 'Cacao, plum, pastry crust, macadamia nut', [['Bag, from', 22]], 'supergroup'],
      ['Guatemala, San Lorenzo', 'Tangerine, milk chocolate, zippy citrus peel', [['Bag, from', 25]], 'guatemala'],
      ['Mexico, Finca Fatima', 'Caramel, marmalade, lemon curd', [['Bag, from', 25]], 'mexico'],
      ['El Salvador, Finca Anarquia', 'Peach, nectarine, blackberry, caramel', [['Bag, from', 28]], 'elsalvador'],
      ['Ethiopia, Benti Nenka', 'Strawberry, blackberry, orange blossom', [['Bag, from', 28]], 'nenka'],
      ['Ethiopia, Alo Hamasho', 'Blackberry juice, kiwi, orange marmalade', [['Bag, from', 30]], 'hamasho'],
      ['Decaf Colombia', 'Caramel, chocolate, dried fruit', [['Bag, from', 25]], 'decaf']]],
    ['At the bar', [
      ['Espresso drinks', 'At both cafes', '', '@espresso']]]]
},
{
  slug: 'wu-chow', name: 'Wu Chow', cuisine: 'Chinese, dim sum', type: 'Restaurant', area: 'Downtown',
  tag: 'Farm-fresh, modern Chinese food.',
  about: 'Chef Ji Peng Chen brought his family’s recipes to downtown Austin after more than 40 years in professional kitchens. The menu draws on the eight styles of Chinese cooking, with ingredients from local farms and ranches.',
  address: [['', '500 W 5th St, #168, Austin, TX 78701']],
  phone: [['', '(512) 476-2469']],
  hours: ['Lunch, Mon–Fri: 11 AM – 2 PM', 'Dinner, Mon–Thu: from 5 PM', 'Dinner, Fri–Sat: 5 – 11 PM', 'Dim sum brunch, Sun: 11 AM – 3 PM'],
  site: 'https://www.wuchowaustin.com', tagNote: 'Marked dishes are, or can be made, vegetarian or gluten free.',
  menu: [
    ['Dumplings', [
      ['Shanghai pork soup dumplings', 'Five pieces', 14, '@xlb2', {zh: '小籠包'}],
      ['Beef potstickers', 'Five pieces', 13, '@potsticker2', {zh: '牛肉鍋貼'}],
      ['Pork and shrimp shumai', 'Four pieces', 10, '@siumai2', {zh: '燒賣'}],
      ['Vegetable dumplings', 'Five pieces', 13, '@vegdumpling2', {zh: '三色蔬菜餃', tags: 'v'}]]],
    ['Small plates', [
      ['Sichuan deep-fried chicken', 'Dried chiles and scallion', 13, 'crispychicken', {zh: '辣子雞'}],
      ['Spicy local cucumbers', 'Marinated', 6, '@cucumber2', {zh: '辣拌黃瓜', tags: 'v gf'}],
      ['Lion’s head meatballs', '', 17, '@lionhead', {zh: '獅子頭'}]]],
    ['To share', [
      ['Honey pecan Gulf prawns', '', 26, 'prawns', {zh: '核桃蝦', tags: 'gf n'}],
      ['Sichuan braised eggplant', '', 16, 'eggplant', {zh: '魚香茄子', tags: 'v'}],
      ['Tangerine peel beef', '', 26, '@tangerine', {zh: '陳皮牛'}],
      ['Mapo dofu with minced pork', '', 17, '@mapo', {zh: '麻婆豆腐'}]]],
    ['Rice and noodles', [
      ['Two-faced crispy noodles', 'With seafood', 31, 'noodles', {zh: '兩面黃'}],
      ['Wu Chow special fried rice', '', 23, '@friedrice', {zh: '炒飯', tags: 'gf'}]]]]
},
{
  slug: 'sammies-italian', name: 'Sammie’s Italian', cuisine: 'Italian-American', type: 'Restaurant', area: 'West 6th',
  tag: 'A little taste of old Italy in Austin, Texas.',
  about: 'Red walls, red sauce and a neon sign on Sixth Street. Mildred’s Room, the raised dining space off the main floor, is named for the matriarch of the Joseph family, the building’s original owners.',
  address: [['', '807 W 6th St, Austin, TX 78703']],
  phone: [['', '(512) 474-2054']],
  hours: ['Sun–Mon: 5 – 10 PM', 'Tue–Wed: 5 – 11 PM', 'Thu, Sat: 5 PM – 12 AM', 'Fri: 12 PM – 12 AM'], site: 'https://sammiesitalian.com',
  menu: [
    ['Antipasti', [
      ['Housemade mozzarella sticks', 'Arrabbiata and basil ranch', 18, '@mozz'],
      ['Sammie’s meatballs', 'Whipped ricotta', 20, 'meatballs'],
      ['Crispy calamari', 'Lemon and arrabbiata', 21, '@calamari']]],
    ['Pasta', [
      ['Lumache alla vodka', 'Ricotta, sesame garlic breadcrumbs', 34, '@vodka'],
      ['Campanelle cacio e pepe', 'Lemon and bottarga', 32, '@cacio'],
      ['Linguini vongole', 'Manila clams, garlic, Calabrian chili, white wine', 38, 'vongole'],
      ['Sammie’s lasagna', 'Bolognese, fresh mozzarella, arrabbiata', 38, '@lasagna']]],
    ['Sammie’s classics', [
      ['Spaghetti with meatballs', '“Chef Nick’s family recipe”', 36, '@spagmeat'],
      ['Chicken parmigiana', '“The worst thing on the menu”', 46, '@chparm'],
      ['Eggplant parmigiana', '', 38, '@eggparm'],
      ['Veal marsala', '', 50, '@veal']]],
    ['Dolci', [
      ['Cannoli', 'Pistachio or stracciatella', 10, '@cannoli'],
      ['Tiramisu', 'Mascarpone, espresso, dark rum', 16, '@tiramisu2'],
      ['New York cheesecake', 'Graham cracker, raspberry, chocolate sauce', 16, '@cheesecake']]]]
},
{
  slug: '24-diner', name: '24 Diner', cuisine: 'American, diner', type: 'Restaurant', area: 'Downtown',
  tag: 'Come hungry, day or night.',
  about: 'Inspired by the classic diners of the ’50s, minus the chrome and the jukebox. Chef Andrew Curren’s comfort food leans on seasonal, local ingredients, and breakfast never stops.',
  address: [['', '600 N Lamar Blvd, Ste 200, Austin, TX 78703']],
  phone: [['', '(512) 472-5400']], email: 'info@24diner.com',
  hours: ['Mon–Tue: 7 AM – 11 PM', 'Wed: 7 AM – open all night', 'Thu–Sat: Open 24 hours', 'Sun: 12 AM – 11 PM'], site: 'https://www.24diner.com',
  menu: [
    ['Breakfast, any time', [
      ['Chicken and waffle', 'Fried chicken, yeast-risen waffle, brown sugar butter', [['Small', 16.95], ['Large', 19.95]], 'chicken'],
      ['Waffle breakfast', 'Two eggs, bacon or sausage, skillet fries', 17.95, 'morning'],
      ['Biscuit and gravy', 'Buttermilk biscuit, two eggs, sausage gravy', 16.95, 'biscuit'],
      ['Veggie hash', 'Mushrooms, broccoli, spinach, avocado, swiss', 17.95, 'hash', {tags: 'v gf'}],
      ['French toast platter', 'Seasonal fruit, citrus cream, candied nuts', 19.95, 'frenchtoast', {tags: 'n'}]]],
    ['Lunch and late', [
      ['Bacon avocado burger', 'Brioche, charred poblanos, smoked aioli', 20.95, 'burger'],
      ['24 meatloaf', 'Mashed potatoes, braised greens, sweet onion gravy', 24.95, 'meatloaf'],
      ['Corn fritters', 'Bacon, cheddar, jalapeño remoulade', 15.95, 'fritters']]],
    ['Sweet', [
      ['Milkshakes', 'Vanilla, chocolate, maple, strawberry, roasted banana', 9.95, 'shake'],
      ['Buttermilk pie', 'Custard, lemon, vanilla', 7.95, '@pie']]]]
},
{
  slug: 'shoal-creek-saloon', name: 'Shoal Creek Saloon', cuisine: 'Cajun, bar', type: 'Bar and grill', area: 'North Lamar',
  tag: 'The best Cajun joint in town.',
  about: 'Cajun and Southern cooking on the bank of Shoal Creek, with a covered creekside patio and more than 30 TVs. It’s the Austin home for New Orleans Saints and LSU Tigers fans.',
  story: [['2015', 'The Memorial Day flood hits. The saloon reopens within five days'], ['2016', 'Named Business of the Year by the Shoal Creek Conservancy'], ['2018', 'Celebrates its 25th anniversary']],
  address: [['', '909 N Lamar Blvd, Austin, TX 78703']],
  phone: [['', '(512) 474-0805']], email: 'info@shoalcreeksaloon.com',
  hours: ['Daily: 11 AM – 10 PM'], site: 'https://www.shoalcreeksaloon.com',
  menu: [
    ['Cajun classics', [
      ['Crawfish étouffée', 'Blonde roux over white rice', [['Cup', 9], ['Bowl', 16]], '@etouffee'],
      ['Shrimp gumbo', 'Gulf shrimp in a dark roux', [['Cup', 9], ['Bowl', 16]], '@gumbo'],
      ['Acadian jambalaya', 'Chicken, Gulf shrimp, andouille', [['Cup', 9], ['Bowl', 16]], '@jambalaya'],
      ['Redfish Pontchartrain', 'Shrimp, crab and mushroom cream sauce', 24, '@redfish']]],
    ['Bayou bites', [
      ['Crawfish boudin balls', 'Pepper jack, housemade remoulade', 13, '@boudin'],
      ['Fried pickles', 'Buttermilk ranch', 12, '@pickles']]],
    ['Sammies and burgers', [
      ['Fried seafood po’ boy', 'Shrimp, catfish, oysters, soft-shell crab or crawfish', [['Small', 10], ['Large', 18]], '@poboy'],
      ['Muffuletta', 'Mortadella, ham, Genoa salami, Swiss, provolone, olive tapenade', [['¼ loaf', 12], ['½ loaf', 20], ['Full', 35]], '@muffuletta'],
      ['Saloon burger', 'Half-pound patty, choice of cheese', 16, '@burger4']]]]
},
{
  slug: 'bread-boat', name: 'Bread Boat', cuisine: 'Georgian, khachapuri', type: 'Restaurant', area: 'East 7th',
  tag: 'Cheese. Egg. Butter. Bread boat.',
  about: 'Texas had barbecue and breakfast tacos. It didn’t have khachapuri. Chef Kopaliani cooks the way her family cooks in Georgia, and every boat is shaped by hand and baked to order. Order at the counter, sit on the patio, stir the egg in yourself.',
  address: [['', '1912 E 7th St, Ste D, Austin, TX 78702']],
  phone: [['', '(512) 284-9195']], email: 'info@breadboattx.com',
  hours: ['Tue–Thu: 11 AM – 8 PM', 'Fri: 11 AM – 9 PM', 'Sat: 10 AM – 9 PM', 'Sun: 10 AM – 8 PM', 'Mon: Closed'], site: 'https://www.breadboattx.com/austin',
  menu: [
    ['Bread boats', [
      ['Adjaruli khachapuri', 'Cheese, egg and butter. Start here', 17.9, '@adjaruli'],
      ['Beef boat', 'Half traditional, half slow-braised beef', 19.9, 'boats'],
      ['Chicken boat', 'Half traditional, half chicken with garlic and herbs', 17.9, 'chicken'],
      ['Veggie boat', 'Spiced tomato and bell pepper stew with eggs', 17.9, 'spread', {tags: 'v'}]]],
    ['Round pies', [
      ['Kubdari', 'Spiced ground beef, onions, herbs, from Svaneti', 22.9, '@kubdari'],
      ['Imeruli', 'Golden, filled with melted cheese', 18.9, '@imeruli'],
      ['Lobiani', 'Kidney beans, smoky bacon, onions, herbs', 18.9, '@lobiani']]],
    ['On the side', [
      ['Kharcho', 'Beef stew with house-baked bread', 14.5, '@kharcho'],
      ['Pkhali platter', 'Green beans, beetroot, carrots, walnut paste, pomegranate', 12.5, '@pkhali', {tags: 'vg n'}],
      ['Georgian lemonade', 'Tarragon, pear, lemon or mandarin', 4, '@lemonade']]]]
},
{
  slug: 'wilson-plumbing', name: 'Wilson Plumbing', cuisine: 'Plumbing', type: 'Home services', area: 'Hyde Park', service: true,
  tag: 'Taking care of Texans since 1947.',
  about: 'C.O. Wilson opened the Wilson Company in College Station in 1947. The third generation brought Wilson Plumbing to Hyde Park in 1985, and the team has looked after Austin kitchens, baths and buildings ever since, including the historic Paramount Theatre.',
  story: [['1947', 'C.O. Wilson opens the Wilson Company in College Station'], ['1985', 'The third generation opens Wilson Plumbing in Hyde Park'], ['Today', 'Homes, businesses and under-slab repairs across Austin']],
  address: [['', '906 E 47th St, Austin, TX 78751']],
  phone: [['', '(512) 452-8223']], email: 'info@wilsonplumbingaustin.com', site: 'https://www.wilsonplumbingaustin.com',
  menu: [
    ['Services', [
      ['Residential plumbing', 'Repairs, remodels and new homes', '', '@plumber'],
      ['Commercial plumbing', 'New construction to contract maintenance', '', '@pipes'],
      ['Under-slab drain replacement', 'Diagnosis and repair of below-grade leaks', '', '@drain'],
      ['Kitchens and baths', 'Leaky faucets, fixtures and full remodels', '', '@faucet']]]]
}
];
