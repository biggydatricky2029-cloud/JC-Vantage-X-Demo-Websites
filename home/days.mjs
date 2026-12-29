// The work days: every Austin restaurant with an address, grouped by how close they are, in the order to visit them.
// Each day has 5 to 10 stops. The order starts with the first to open and ends with the last to open, along one path, so nobody's closed when you get there.
// `on` is the weekday it's planned for: do them in order from a Wednesday and every stop is open. `legs` are the miles and minutes to each stop from the one before.
// `also` are service shops close to that day's route. Drive times are OpenStreetMap's, plus a quarter for traffic.
export const DAYS = [
  {name: 'East Cesar Chavez', on: 3, stops: ['juan-in-a-million', 'el-rinconcito-salvadoreno', 'bread-boat', 'angies', 'las-trancas', 'oye-taquito', 'taqueria-premium-atx', 'taqueria-johnny-tacos', 'ben-and-lynns', 'rays-street-bites'],
    legs: [[0.79, 2.8], [0.65, 1.6], [0.45, 0.9], [0.5, 1.8], [0.39, 1.4], [0.0, 0.0], [0.14, 0.6], [0.59, 1.9], [0.23, 0.8]], also: ['raquels-party-land', 'metro-body-and-paint', 'nt-muffler-auto-and-tire']},
  {name: 'East 12th and East 6th', on: 4, stops: ['cachitos512', 'real-thai-food', 'tonys-jamaican-food', 'suerte', 'halal-time'],
    legs: [[0.0, 0.0], [0.3, 1.2], [0.75, 2.7], [0.32, 1.8]], also: []},
  {name: 'North Lamar', on: 5, stops: ['baguette-house', 'lilys', 'african-market', 'selam-mart-and-cafe', 'el-habanero'],
    legs: [[0.0, 0.0], [0.07, 0.3], [0.58, 1.2], [0.47, 1.5]], also: ['jcs-window-tint-and-car-audio', 'jims-top-shop', 'modas-angel']},
  {name: 'Ohlen to Cameron Road', on: 6, stops: ['tan-my', 'el-buen-sazon-nica', 'f-and-f-fruit-cups', 'elofrut-2', 'the-southern-soul-bowl'],
    legs: [[1.36, 3.8], [3.21, 8.2], [0.45, 1.2], [1.46, 4.5]], also: ['alterations-tailored-by-lidia', 'yvelises-hair-braiding', 'anderson-lane-barber-shop', 'wilson-plumbing', 'limey-bikes', 'togis-tiny-trucks']},
  {name: '35th to 45th Street', on: 1, stops: ['cafe-americano', 'mian-and-bao', 'gyro-center', 'kuways-banh-mi', 'besame'],
    legs: [[2.51, 7.3], [0.63, 2.1], [0.0, 0.0], [3.32, 6.5]], also: ['cardenas-upholstery']},
  {name: 'Campus to downtown', on: 2, stops: ['taqueria-el-buen-sazon', 'tintaraa', 'chat-patta-austin', 'sammies-italian', 'taste-from-india'],
    legs: [[0.11, 0.5], [0.6, 2.0], [1.78, 6.4], [1.26, 4.0]], also: []},
  {name: 'Lamar and Clarksville', on: 3, stops: ['24-diner', 'raw-republic', 'shoal-creek-saloon', 'cipollina', 'jeffreys'],
    legs: [[0.08, 0.4], [0.19, 1.3], [0.77, 2.8], [0.04, 0.1]], also: []},
  {name: 'Downtown to Westlake', on: 4, stops: ['lady-bird-kitchen-bar', 'la-sangucheria', 'wu-chow', 'lin-asian-bar', 'saffron-south'],
    legs: [[0.4, 1.2], [0.72, 2.6], [0.75, 2.6], [3.49, 9.4]], also: []},
  {name: 'South Congress', on: 5, stops: ['sandys', 'home-slice-pizza', 'big-vinnys-bbq', 'oragon-atx', 'craft-nori'],
    legs: [[0.79, 2.7], [0.26, 1.1], [0.55, 2.0], [1.2, 4.0]], also: ['sharp-brothers-locksmith']},
  {name: 'South 1st and South Lamar', on: 1, stops: ['austinmed-break', 'los-galanes-birrias-and-tacos', 'highway-hibachi', 'wrigleyville-south', 'odd-duck'],
    legs: [[0.07, 0.2], [0.0, 0.0], [1.28, 4.4], [0.1, 0.7]], also: ['michael-a-laundromat']},
  {name: 'East Riverside', on: 2, stops: ['rositas-al-pastor', 'sabor-a-honduras', 'los-mangos-ice-cream', 'tea-cup-boba-house', 'whatakabob'],
    legs: [[0.71, 2.4], [0.81, 2.6], [1.14, 3.9], [3.16, 8.9]], also: []},
  {name: 'St. Elmo to Menchaca', on: 3, stops: ['birrieria-lopez-cabrera', 'el-borrego-de-oro', 'el-sazon-catracho', 'reems', 'andinos-venezuelan-food', 'el-marisquero-seafood', 'midway-dogs'],
    legs: [[1.63, 3.7], [0.43, 0.9], [0.4, 1.9], [3.26, 8.2], [0.37, 0.9], [5.74, 13.0]], also: ['sandro-cocco-violin-studio']},
  {name: 'Menchaca and William Cannon', on: 4, stops: ['arandas-tacos-and-deli', 'el-grandpa-mexican-bbq', 'taqueria-morales', 'el-pinolero', 'mousam-spice-house'],
    legs: [[0.44, 0.9], [3.54, 7.7], [2.23, 5.4], [2.45, 5.9]], also: ['ar-mar-jewelry']},
  {name: 'Southeast Austin', on: 5, stops: ['tamales-y-antojitos-veracruz', 'ceviche-love', 'tu-rincon', 'sems-turkish-cafe', 'hibachi-512'],
    legs: [[5.56, 10.9], [3.34, 8.7], [0.0, 0.0], [4.55, 13.4]], also: []},
  {name: 'Chicon to Manor Road', on: 1, stops: ['figure-8-coffee', 'sams-bar-b-que', 'mamas-momos', 'el-pachango', 'abo-youssef'],
    legs: [[0.55, 1.8], [0.5, 1.8], [0.35, 1.3], [0.65, 2.0]], also: ['sammies-shoe-repair']},
  {name: 'Airport and Springdale', on: 2, stops: ['s-h-donuts', 'terrys-seafood-and-chicken', 'zeds', 'lucky-halal', 'creole-taste'],
    legs: [[2.26, 5.8], [0.25, 0.8], [1.27, 2.8], [0.54, 1.3]], also: ['leals-tire-shop']},
  {name: 'Wells Branch', on: 3, stops: ['atx-donut', 'megenagna-mart-and-cafe', 'shahi-cafe', 'zzim', 'dominican-delights'],
    legs: [[0.13, 0.3], [2.61, 5.9], [2.07, 4.1], [0.33, 1.0]], also: []},
  {name: 'Parmer to Anderson Mill', on: 4, stops: ['don-felix-bakery', 'taqueria-sabor-a-mexico', 'chatpatti-chaat', 'lumis-crepes', 'afrogrill-atx'],
    legs: [[6.37, 12.4], [0.0, 0.0], [5.1, 9.5], [4.07, 9.3]], also: ['q-alterations-and-cleaners', 'marathon-lawn']},
];
// No street address, or too far from every route. Call or write to these.
export const NONE = ['a-lizeth-cleaning-services', 'ace-marine', 'aguilar-moran-weldings', 'all-city-sewing-machine', 'atomic-tube', 'e-and-m-tree-services', 'james-handyman-services', 'matts-mobile-car-detailing', 'millers-small-engine-works', 'moontower-bakery', 'ninos-clock-service', 'nohas-painting-and-home-repairs', 'psychic-readings-by-raven', 'robert-flowers-piano-technician', 'sipps-on-wheels', 'southpaw-bladeworks', 'triple-v-fence-and-deck'];
// Hours for planning only. These places' demos don't list hours, because the listings disagree or there's only one. Call first.
export const HEARD = {
  'el-grandpa-mexican-bbq': ['Mon–Fri: 8 AM – 3 PM', 'Sat–Sun: 8 AM – 2 PM'],
  'midway-dogs': ['Mon: Closed', 'Tue–Wed: 6 PM – 12 AM', 'Thu: 6 PM – 2 AM', 'Fri–Sat: 12 PM – 2 AM'],
  'mian-and-bao': ['Daily: 11 AM – 9 PM'],
  'mousam-spice-house': ['Daily: 12 PM – 12 AM'],
  'los-galanes-birrias-and-tacos': ['Daily: 11 AM – 7:40 PM'],
  'odd-duck': ['Daily: 5 – 9 PM']
};
// The demo's own hours, with a closing time where it only says “from 5 PM”
export const FULL = {
  'lin-asian-bar': ['Lunch, Mon–Fri: 11 AM – 2 PM', 'Dim sum brunch, Sat–Sun: 10:30 AM – 3 PM', 'Dinner, Daily: 4:30 – 10 PM'],
  'wu-chow': ['Lunch, Mon–Fri: 11 AM – 2 PM', 'Dinner, Mon–Thu: 5 – 10 PM', 'Dinner, Fri–Sat: 5 – 11 PM', 'Dim sum brunch, Sun: 11 AM – 3 PM'],
  'lady-bird-kitchen-bar': ['Breakfast, Daily: 7 – 11 AM', 'Dinner, Daily: 4 – 11 PM'],
  'zeds': ['Daily: 12 – 10 PM']
};
// Call these before you drive
export const CALL = ['lady-bird-kitchen-bar', 'cafe-americano', 'halal-time', 'f-and-f-fruit-cups'];
