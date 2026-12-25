// How each site is laid out. Its styling is in looks/<slug>.css and its artwork in art.mjs.
//
// pal:   [page, text, accent, text on accent, second, text on second, third, text on third]
// font:  'Headline font|Body font' (Google Fonts). weight: set it when the headline font needs bold.
// head:  bar, pill, mid, tabs, rail, chips, sign, blocks, dock      band: run, duo, tilt, facts, torn, awning, none
// menu:  circles, stickers, accordion, bento, carousel, paper, index, zigzag, arched, boats, trays, spots,
//        shelf, tickets, checker, rails, spotlight, strips, polaroid, hex, stack, sticky, flow, drawers, trail,
//        foil, wheel, labels, planks, domino (12 or 24 dishes fill every row), slant, posters, flags, signs, keys (8 looks like an octave),
//        panels (comic pages, rows of two and three), flyer (grocery ad with the price in a burst)
//        paper, index, trays, spots, shelf, rails, stack, sticky, drawers and slant show the menu's section headings. sections: true does the same
//        for accordion, stickers, tickets, checker, spotlight, strips, polaroid and hex.
// about: statement, split, collage, overlap, timeline, wide, facts
// visit: split, cards, ticket, photo, big, postcard, board      form: basic, table, cater, quote      foot: name, row, seal, crop
// flow:  the order of the sections             cart: 'drawer' adds ordering, 'inline' leaves it to the feature
// h1: the name in pieces, for sites that place something between them.
// Text pairs are [English, Spanish]; the Spanish only shows on sites with a language switch.
// Photos are [name, description], named the same way as in sites.mjs.

export const design = {
'cafe-americano': {
  pal: ['#ffd9d0', '#2a0f0a', '#c42f1a', '#ffffff', '#2a0f0a', '#ffd9d0', '#ffb02e', '#2a0f0a'], font: 'Fraunces|Karla', weight: 700,
  head: 'pill', band: 'run', menu: 'trays', about: 'split', visit: 'split', form: 'basic', foot: 'name', flow: ['try', 'menu', 'visit', 'about'],
  shots: [['@tacobreak', 'Breakfast tacos'], ['@coffee3', 'Black coffee in a white cup']], card: '@proteintoast', pics: [['@mabry', 'The old entrance to Camp Mabry']],
  feature: 'line', title: ['Slide down the lunch line'], lead: ['Here are the regulars. The line changes every day, so ask what’s on.'], link: ['Lunch line']},
'taqueria-el-buen-sazon': {
  pal: ['#ffcf33', '#3a0a1e', '#c81053', '#ffffff', '#0b6e53', '#ffffff', '#ff7a2f', '#2a0a10'], font: 'Bowlby One|Work Sans',
  head: 'bar', band: 'duo', menu: 'stickers', sections: true, about: 'split', visit: 'big', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@pastor', 'Tacos al pastor']], pics: [['@carnitas', 'Tacos with onion and cilantro']],
  feature: 'taco', title: ['Taco, sope or gordita?', '¿Taco, sope o gordita?'], lead: ['Pick one, then pick your meat.', 'Escoge uno y luego la carne.'], link: ['Pick your meat', 'Tu carne']},
'taqueria-premium-atx': {
  pal: ['#0d2b26', '#f7f3df', '#ffc93c', '#0d2b26', '#ff6a4d', '#1f0702', '#35b89a', '#04211b'], font: 'Anton|Barlow',
  head: 'sign', band: 'tilt', menu: 'accordion', sections: true, about: 'statement', visit: 'ticket', form: 'cater', foot: 'name', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@quesabirria', 'Quesabirria tacos with dipping broth']], pics: [['@birriatorta', 'A torta in red broth']],
  feature: 'crowd', title: ['How many tacos?', '¿Cuántos tacos?'], lead: ['Feeding the crew? We’ll do the math.', '¿Vienen todos? Nosotros hacemos la cuenta.'], link: ['Taco math', 'Calcula']},
'lady-bird-kitchen-bar': {
  pal: ['#cfe3ff', '#1b1f5e', '#c92a3f', '#ffffff', '#1b1f5e', '#ffffff', '#ffb3c0', '#2a0a2e'], font: 'DM Serif Display|DM Sans',
  head: 'mid', band: 'none', menu: 'spots', about: 'split', visit: 'split', form: 'table', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@chickenwaffle', 'Fried chicken on a waffle'], ['@cocktail', 'A cocktail'], ['@burger2', 'A burger with fries'], ['@avotoast', 'Avocado toast']], pics: [['@austinnight', 'The Texas Capitol at night']],
  feature: 'sky', title: ['Any hour downtown'], lead: ['Drag through the day to see what the kitchen’s serving.'], link: ['Pick a time']},
'sandys': {
  pal: ['#ffe14d', '#3b130b', '#c81b17', '#ffffff', '#5a2216', '#ffe14d', '#ffffff', '#3b130b'], font: 'Lobster|Nunito Sans',
  head: 'tabs', band: 'run', menu: 'paper', about: 'timeline', visit: 'split', form: 'basic', foot: 'name', flow: ['try', 'menu', 'about', 'visit'], cart: 'inline',
  shots: [['stand', 'Sandy’s at dusk, with motorcycles out front']], pics: [['cone', 'A vanilla cone held up to the Sandy’s sign'], ['twist', 'Chocolate and vanilla cones'], ['sign', 'The Sandy’s sign with downtown behind it']],
  feature: 'receipt', title: ['Order at the window'], lead: ['Tap a few favorites and watch the ticket print.'], link: ['Order']},
'besame': {
  pal: ['#ffb8d2', '#4b0633', '#c90f55', '#ffffff', '#4b0633', '#ffb8d2', '#c8f560', '#2c0a22'], font: 'Chango|Quicksand',
  head: 'pill', band: 'run', menu: 'stickers', about: 'statement', visit: 'cards', form: 'cater', foot: 'name', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['@chocice', 'A chocolate ice cream cone'], ['@rainbow', 'Ice cream with rainbow sprinkles']], pics: [['@cookie', 'Chocolate chip cookies']],
  feature: 'scoop', title: ['Compose a scoop'], lead: ['Up to three scoops, then pile it on.'], link: ['Compose a scoop']},
'mian-and-bao': {
  pal: ['#c91f1b', '#ffffff', '#ffd23f', '#3a0505', '#3a0505', '#ffe9c9', '#ff8a5c', '#2d0503'], font: 'Zen Antique|Noto Sans',
  head: 'chips', band: 'none', menu: 'carousel', about: 'overlap', visit: 'ticket', form: 'basic', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@xlb', 'Soup dumplings in a bamboo steamer']], pics: [['@sjb', 'Pan-fried buns with scallion and sesame']],
  feature: 'steamers', title: ['Lift a lid'], lead: ['Six steamers, six dishes. See what’s inside.'], link: ['Lift a lid']},
'jeffreys': {
  pal: ['#12302a', '#f4ecd8', '#d8b36a', '#12302a', '#0a211c', '#f4ecd8', '#5b1420', '#f8e9d6'], font: 'Cormorant Garamond|Jost', weight: 700,
  head: 'mid', band: 'none', menu: 'index', about: 'collage', visit: 'photo', form: 'table', foot: 'row', flow: ['about', 'menu', 'try', 'visit'],
  shots: [['steak', 'Sliced grilled steak with roasted garlic']], pics: [['room', 'The dining room and bar'], ['bites', 'Small plates and cocktails'], ['cart', 'The bar cart by the window']], visitPic: ['cart', ''],
  feature: 'doneness', title: ['How do you like it?'], lead: ['Pick a cut, then slide from rare to well done.'], link: ['Steaks']},
'marathon-lawn': {
  pal: ['#dff26b', '#12331d', '#1f7038', '#ffffff', '#12331d', '#dff26b', '#ff8f3f', '#241000'], font: 'Archivo Black|Archivo',
  head: 'bar', band: 'run', menu: 'zigzag', about: 'statement', visit: 'split', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@lawn', 'A mower on a green lawn']], pics: [['@garden', 'A planted front yard']],
  feature: 'mow', title: ['Go ahead, mow it'], lead: ['Drag across the yard. It’s oddly satisfying.'], link: ['Mow the lawn']},
'zeds': {
  pal: ['#143049', '#ffffff', '#ff6a5a', '#1a0a08', '#ffd6df', '#143049', '#7fe0d2', '#0b2a33'], font: 'Rubik Mono One|Rubik',
  head: 'chips', band: 'duo', menu: 'circles', about: 'timeline', visit: 'cards', form: 'cater', foot: 'name', flow: ['try', 'menu', 'visit', 'about'],
  shots: [['cone', 'A cone with sprinkles against blue tile'], ['brownie', 'A loaded cup of ice cream'], ['machine', 'A swirl coming out of the machine'], ['swirl', 'Two fruit swirl cones']], pics: [['sign', 'The Zeds sign'], ['shop', 'Three cups in front of the Zeds counter'], ['cups', 'Cups of ice cream seen from above']],
  feature: 'swirl', title: ['Make a swirl'], lead: ['Choose the fruit, then pull the lever.'], link: ['Make a swirl']},
'home-slice-pizza': {
  pal: ['#c4241a', '#fff8e8', '#ffe0a0', '#6a0d07', '#17402f', '#ffffff', '#ffb52e', '#3a0d05'], font: 'Alfa Slab One|Libre Franklin',
  head: 'sign', band: 'run', menu: 'paper', about: 'collage', visit: 'cards', form: 'cater', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: 'stand',
  shots: [['@mushpizza', 'A whole pepperoni pizza'], ['@mushpizza', '']], pics: [['storefront', 'A vintage blue car outside Home Slice'], ['crust', 'Dough tossing under the In Crust We Trust sign'], ['wall', 'Framed art on red wallpaper']],
  feature: 'pie', title: ['Build your own pie'], lead: ['Real toppings, real prices, straight off the menu.'], link: ['Build a pie']},
'raw-republic': {
  pal: ['#e3ffb8', '#0e3b24', '#ff6b45', '#240800', '#0e3b24', '#e3ffb8', '#ff9ecb', '#33071e'], font: 'Syne|Inter', weight: 800,
  head: 'pill', band: 'none', menu: 'carousel', about: 'split', visit: 'big', form: 'basic', foot: 'name', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['@greenjuice', 'Green juice'], ['@carrot', 'Carrot juice'], ['@redjuice', 'Beet juice'], ['@bluejuice', 'A bright smoothie'], ['@bsmoothie', 'Blueberry smoothie']], pics: [['shop', 'The Raw Republic shop on North Lamar']],
  feature: 'bottle', title: ['Blend a bottle'], lead: ['Mix up to five ingredients and see the color you get.'], link: ['Blend a bottle']},
'cipollina': {
  pal: ['#f3e6ff', '#3b1140', '#8b1e6e', '#ffffff', '#c9e265', '#2c1030', '#ff9a76', '#33101f'], font: 'Playfair Display|Lato', weight: 700,
  head: 'mid', band: 'facts', menu: 'bento', about: 'split', visit: 'ticket', form: 'table', foot: 'row', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['classico', 'The Classico pizza']], pics: [['alfredo', 'Tagliatelle Alfredo with arugula']],
  feature: 'happyhour', title: ['Happy hour countdown'], lead: ['Four afternoons a week, pizza gets a little cheaper.'], link: ['Happy hour']},
'lin-asian-bar': {
  pal: ['#190f2b', '#ffeede', '#ff7566', '#250604', '#0f6464', '#ffffff', '#ffcf70', '#2b1605'], font: 'Marcellus|Mulish',
  head: 'bar', band: 'none', menu: 'arched', about: 'collage', visit: 'split', form: 'table', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['dumplings', 'Soup dumplings in a wooden steamer'], ['chicken', 'Sesame chicken with grilled pineapple'], ['room', 'The dining room, hung with red lanterns'], ['beef', 'Beef with bell peppers'], ['crispy', 'Crispy dumplings in a bowl']], pics: [['room', 'The dining room, hung with red lanterns'], ['crispy', 'Crispy dumplings in a bowl'], ['beef', 'Beef with bell peppers']],
  feature: 'checklist', title: ['Mark your slip'], lead: ['Just like at the table. Tap once for one, twice for two.'], link: ['Dim sum slip']},
'suerte': {
  pal: ['#ff8357', '#33063a', '#4a0d67', '#ffffff', '#f9d65c', '#33063a', '#0b6f66', '#ffffff'], font: 'Abril Fatface|Manrope',
  head: 'chips', band: 'run', menu: 'zigzag', about: 'statement', visit: 'split', form: 'table', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@suadero', 'Tacos topped with onion and cilantro']], pics: [['@tlayuda', 'A tlayuda on a pink cloth']],
  feature: 'loteria', title: ['Try your luck'], lead: ['Suerte means luck. Draw a card and let it order for you.'], link: ['Try your luck']},
'craft-nori': {
  pal: ['#eef3ec', '#10201c', '#10201c', '#eef3ec', '#bcd9c4', '#10201c', '#ff8f79', '#2a0c06'], font: 'Shippori Mincho|IBM Plex Sans', weight: 700,
  head: 'rail', band: 'none', menu: 'index', about: 'overlap', visit: 'split', form: 'basic', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['bar', 'The sushi bar at Craft Nori'], ['nigiri', 'A row of nigiri'], ['skewer', 'A grilled skewer'], ['plate', 'A plated small dish']], pics: [['bar', 'The long sushi bar']],
  feature: 'handroll', title: ['Roll your own'], lead: ['Pick a fish, some greens and a finish. Then roll.'], link: ['Roll one']},
'tintaraa': {
  pal: ['#07566b', '#ffffff', '#ff9f2e', '#2d1400', '#ffe2c2', '#5c1f0a', '#ff6f8d', '#33060f'], font: 'Yeseva One|Hind',
  head: 'mid', band: 'run', menu: 'arched', about: 'collage', visit: 'split', form: 'table', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'],
  card: '@biryani', shots: [['@gobi', 'Gobi Manchurian'], ['mural', 'Tintaraa’s mural of the Austin skyline'], ['@biryani', 'Biryani in a copper pot'], ['room', 'The painted dining room'], ['@butterch', 'Butter chicken']], pics: [['room', 'The painted dining room'], ['outside', 'Tintaraa on Guadalupe'], ['mural', 'The Austin skyline mural']],
  feature: 'thali', title: ['Fill your thali'], lead: ['Pick up to five dishes. Switch to vegetarian any time.'], link: ['Build a thali']},
'moontower-bakery': {
  pal: ['#1b1d52', '#fff6d6', '#ffe27a', '#171a4a', '#4b3fc4', '#ffffff', '#ff9d6c', '#2b0f14'], font: 'Gloock|Figtree',
  head: 'chips', band: 'none', menu: 'carousel', about: 'collage', visit: 'ticket', form: 'basic', foot: 'name', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['sesame', 'A round sesame sourdough loaf']], pics: [['boules', 'Scored multigrain loaves'], ['loaf', 'A sliced sourdough loaf'], ['morning', 'Sugared morning buns']],
  feature: 'moonbake', title: ['Bake by moonlight'], lead: ['Choose a pickup night. We’ll tell you when to order.'], link: ['Plan a pickup']},
'odd-duck': {
  pal: ['#f6c945', '#1d3321', '#1d5b3a', '#ffffff', '#f77a42', '#220a00', '#fff3cf', '#1d3321'], font: 'Bitter|Cabin', weight: 700,
  head: 'pill', band: 'none', menu: 'zigzag', about: 'split', visit: 'big', form: 'table', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['@cornbread', 'Cornbread in a cast iron pan'], ['@ceviche2', 'Ceviche'], ['@quail', 'A plated small dish']], pics: [['@burger3', 'A burger']],
  feature: 'season', title: ['What’s in season?'], lead: ['Turn the wheel through the Texas growing year.'], link: ['In season']},
'el-sazon-catracho': {
  pal: ['#5cc8f2', '#04203a', '#04316b', '#ffffff', '#ffffff', '#04316b', '#ffd84d', '#2b1c00'], font: 'Paytone One|Open Sans',
  head: 'chips', band: 'run', menu: 'stickers', about: 'statement', visit: 'ticket', form: 'basic', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@baleada', 'An open baleada with egg and avocado'], ['@guisado', 'Stewed chicken'], ['@platano2', 'Fried plantains']], pics: [['@quesillo', 'Folded tortillas with cheese']],
  feature: 'baleada', title: ['Build a baleada', 'Arma tu baleada'], lead: ['Fill it, fold it, eat it with your hands.', 'Rellénala, dóblala y cómetela con las manos.'], link: ['Build one', 'Arma una']},
'el-rinconcito-salvadoreno': {
  pal: ['#1746a2', '#ffffff', '#ffd23e', '#10244f', '#eaf2ff', '#10244f', '#ff7a66', '#2d0a08'], font: 'Bree Serif|Asap',
  head: 'bar', band: 'duo', menu: 'circles', about: 'split', visit: 'split', form: 'cater', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@pupusas', 'A pupusa with curtido and salsa']], pics: [['@tamales', 'Tamales wrapped in banana leaf']],
  feature: 'pupusa', title: ['Make a pupusa', 'Haz una pupusa'], lead: ['Choose the filling, then put it on the griddle.', 'Escoge el relleno y ponla en la plancha.'], link: ['Make one', 'Haz una']},
'mamas-momos': {
  pal: ['#ffe0ea', '#5a0b3c', '#c91d63', '#ffffff', '#5b2a9d', '#ffffff', '#ffc44d', '#33104a'], font: 'Baloo 2|Nunito', weight: 700,
  head: 'pill', band: 'run', menu: 'arched', about: 'statement', visit: 'split', form: 'cater', foot: 'name', flow: ['menu', 'try', 'about', 'visit'],
  cart: 'drawer',
  shots: [['@momos', 'Steaming momos'], ['@khana1', 'Chicken curry with rice'], ['@jhol', 'Momos in broth']], pics: [['@khana2', 'A Nepali plate of rice, greens and curries']],
  feature: 'match', title: ['Match the momos'], lead: ['Six pairs. How few turns can you do it in?'], link: ['Play']},
'mousam-spice-house': {
  pal: ['#3a0d3f', '#ffe9c7', '#ff961f', '#2a0a05', '#c41a52', '#ffffff', '#ffd54a', '#3a1204'], font: 'Rozha One|Poppins',
  head: 'bar', band: 'none', menu: 'accordion', about: 'overlap', visit: 'cards', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@biryani2', 'Biryani'], ['@momos2', 'Momos'], ['@butterch2', 'Butter chicken']], pics: [['@spices', 'Bins of colorful spices at a market']],
  feature: 'spicebox', title: ['Open the spice box'], lead: ['Seven spices at home in Indian and Nepali kitchens. Tap one.'], link: ['Spice box']},
'figure-8-coffee': {
  pal: ['#f2f3ee', '#111111', '#f26a3d', '#160500', '#2450b5', '#ffffff', '#f7b32b', '#1a0f00'], font: 'Space Grotesk|Space Grotesk', weight: 700,
  head: 'bar', band: 'facts', menu: 'index', about: 'overlap', visit: 'cards', form: 'basic', foot: 'name', flow: ['try', 'menu', 'visit', 'about'], cart: 'drawer',
  shots: [['shop', 'A red sports car outside Figure 8'], ['@espresso', 'Espresso in a white cup']], pics: [['inside', 'Inside a Figure 8 cafe']],
  feature: 'roast', title: ['Find your coffee'], lead: ['What do you like to taste? These notes are the ones printed on the bags.'], link: ['Find a roast']},
'wu-chow': {
  pal: ['#0c4a3e', '#f8efd6', '#f4b942', '#10241f', '#a81c26', '#ffffff', '#ff9e80', '#2d0b06'], font: 'Cinzel|Raleway', weight: 700,
  head: 'sign', band: 'facts', menu: 'bento', about: 'collage', visit: 'split', form: 'table', foot: 'row', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['table', 'Shared dishes on a Wu Chow table'], ['prawns', 'Honey pecan prawns'], ['eggplant', 'Sichuan braised eggplant']], pics: [['room', 'The dining room'], ['tiki', 'Tiki cocktails'], ['spread', 'A table of dishes from above']],
  feature: 'susan', title: ['Spin the table'], lead: ['Drag to turn the lazy Susan. Tap a dish to bring it to you.'], link: ['Spin the table']},
'sammies-italian': {
  pal: ['#7a0c1e', '#ffeeda', '#ffb8a8', '#4a0510', '#fff4ec', '#4a0510', '#17704a', '#ffffff'], font: 'Limelight|Josefin Sans',
  head: 'mid', band: 'none', menu: 'paper', about: 'collage', visit: 'photo', form: 'table', foot: 'name', flow: ['about', 'menu', 'try', 'visit'],
  shots: [['window', 'Sammie’s front window under a red and white awning'], ['room', 'A waiter setting tables under red lamps']], card: 'sign', pics: [['dining', 'The dining room, lined with framed photos'], ['meatballs', 'Spaghetti and meatballs'], ['feast', 'A table covered in pasta']], visitPic: ['bar', ''],
  feature: 'reserve', title: ['Save a table'], lead: ['Times follow the restaurant’s hours, night by night.'], link: ['Reserve']},
'24-diner': {
  pal: ['#0f4f4a', '#ffffff', '#ff8a66', '#240a00', '#0a3531', '#ffffff', '#ffd166', '#2b1700'], font: 'Oswald|Source Sans 3', weight: 700,
  head: 'tabs', band: 'run', menu: 'bento', about: 'collage', visit: 'split', form: 'basic', foot: 'name', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['24', 'Diner'], shots: [['breakfast', 'Eggs, bacon and a waffle']], pics: [['counter', 'The counter at 24 Diner'], ['dog', 'A dog in a cowboy hat eyeing a burger'], ['kitchen', 'The open kitchen']],
  feature: 'dial', title: ['Hungry at 3 AM?'], lead: ['Drag the hand to any hour and see if they’re open.'], link: ['What’s open']},
'shoal-creek-saloon': {
  pal: ['#4b1d82', '#ffffff', '#ffcc33', '#2a0d4d', '#1a7446', '#ffffff', '#ff7a59', '#2d0a02'], font: 'Rye|Roboto Slab',
  head: 'sign', band: 'duo', menu: 'paper', about: 'timeline', visit: 'split', form: 'cater', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['outside', 'The painted wall at Shoal Creek Saloon']], pics: [['creek', 'Shoal Creek'], ['@etouffee', 'Crawfish étouffée']],
  feature: 'boil', title: ['Plan a crawfish boil'], lead: ['Slide to your headcount and the pot fills up.'], link: ['Plan a boil']},
'bread-boat': {
  pal: ['#ff9356', '#2b0d00', '#1c1413', '#ffffff', '#ffe9bd', '#2b0d00', '#8f1d2c', '#ffffff'], font: 'Titan One|Outfit',
  head: 'pill', band: 'run', menu: 'boats', about: 'overlap', visit: 'ticket', form: 'cater', foot: 'name', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['chicken', 'A chicken boat with egg and herbs'], ['boats', 'Four bread boats on wooden boards'], ['spread', 'A table of khachapuri']], pics: [['spread', 'Bread boats and round pies covering a table']],
  feature: 'stir', title: ['How to eat a bread boat'], lead: ['Three steps. Start stirring.'], link: ['How to eat it']},
'wilson-plumbing': {
  pal: ['#0b3c8c', '#ffffff', '#ff9d3b', '#1d0d00', '#dcedff', '#0b2a5e', '#35c3e6', '#04203a'], font: 'Zilla Slab|Public Sans', weight: 700,
  head: 'sign', band: 'facts', menu: 'accordion', about: 'timeline', visit: 'big', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@plumber', 'A plumber working under a kitchen sink'], ['@faucet', 'A faucet']], pics: [],
  feature: 'leak', title: ['Where’s the trouble?'], lead: ['Tap the spot and we’ll write the message for you.'], link: ['Find the leak']}
};
