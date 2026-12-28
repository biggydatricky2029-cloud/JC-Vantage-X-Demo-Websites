// El Rinconcito Salvadoreño, Salvadoran cooking on Calles Street in East Austin. The pages: custom/el-rinconcito-salvadoreno/site.mjs
// Menu and prices come from its DoorDash page, December 2026. Hours and phone: Restaurant Guru, MenuWeb and Yelp.
import page from '../../custom/el-rinconcito-salvadoreno/site.mjs';
// key, name, [what it is in English, in Spanish], price, photo
const food = {
  pupusas: ['Pupusas', 'Pupusas', [
    ['revuelta', 'Pupusa revuelta', ['Pork and cheese, mixed. The one to start with.', 'Chicharrón y queso, revueltos. Empiece por esta.'], 4, '@er-revuelta'],
    ['frijol', 'Pupusa de frijol con queso', ['Beans and cheese', 'Frijoles y queso'], 4, '@er-frijol'],
    ['queso', 'Pupusa de queso', ['Just cheese, and plenty of it', 'Puro queso, y bastante'], 4, '@er-queso'],
    ['loroco', 'Pupusa de queso con loroco', ['Cheese with loroco, a flower bud from home', 'Queso con loroco, la flor de nuestra tierra'], 4, '@er-loroco']]],
  antojitos: ['Snacks', 'Antojitos', [
    ['tamal', 'Tamal de pollo o puerco', ['Chicken or pork, steamed in a banana leaf', 'De pollo o de puerco, en hoja de plátano'], 4.25, '@tamales'],
    ['empanada', 'Empanada de plátano', ['Sweet plantain, fried', 'De plátano maduro, frita'], 3.6, '@er-empanada'],
    ['pastelito', 'Pastelito de carne molida', ['A crisp little pocket of ground beef', 'Crujiente, relleno de carne molida'], 3.6, '@er-pastelito'],
    ['platanos', 'Plátanos fritos', ['Fried plantains with cream and beans', 'Con crema y frijoles'], 11, '@platano'],
    ['yuca', 'Yuca con carne de puerco', ['Cassava, fried or boiled, with pork', 'Frita o sancochada'], 17, '@en-yuca']]],
  platos: ['Plates', 'Platos', [
    ['tajadas', 'Pollo con tajadas', ['Fried chicken over green plantain chips', 'Pollo frito sobre tajadas de plátano verde'], 20.5, '@er-pollo'],
    ['encebollado', 'Pollo encebollado', ['Chicken with grilled onions, rice and beans', 'Con cebolla asada, arroz y frijoles'], 20.5, '@shpollo'],
    ['salpicon', 'Salpicón', ['Chopped beef with rice, beans and guacamole', 'Carne picada con arroz, frijoles y guacamole'], 20.5, '@er-salpicon'],
    ['mojarra', 'Mojarra frita', ['A whole fried tilapia', 'Tilapia entera, frita'], 22.8, '@bo-mojarra']]],
  mar: ['From the sea', 'Del mar', [
    ['mariscada', 'Mariscada con crema', ['Seafood soup with cream', 'Sopa de mariscos con crema'], 24, '@er-mariscada'],
    ['pescado', 'Sopa de pescado', ['Fish soup', 'Con pescado y verduras'], 21.6, '@er-pescado'],
    ['plancha', 'Camarones a la plancha', ['Grilled shrimp with onions', 'Asados, con cebolla'], 21.6, '@bo-mojo'],
    ['empanizados', 'Camarones empanizados', ['Breaded shrimp', 'Fritos y crujientes'], 21.6, '@er-empanizado'],
    ['coctel', 'Cóctel de camarón', ['Shrimp cocktail', 'Bien frío'], 17.5, '@bo-coctel']]]
};
export {page};
export const site = {
  slug: 'el-rinconcito-salvadoreno', name: 'El Rinconcito Salvadoreño', cuisine: 'Salvadoran', type: 'Restaurant', area: 'East Austin', tag: '¡Hay pupusas!',
  about: 'El Rinconcito Salvadoreño makes pupusas, tamales, soups and Salvadoran plates on Calles Street in East Austin. Pupusas are $4.',
  address: [['', '642 Calles St, Austin, TX 78702']], phone: [['', '(512) 474-7749']], social: [['Facebook', 'https://www.facebook.com/elsunzalaustin/']],
  order: ['https://www.doordash.com/store/el-rinconcito-salvadoreno---642-calles-st-austin-37627703/', 'Order on DoorDash'],
  hours: ['Mon: 10 AM – 9 PM', 'Wed–Sat: 10 AM – 9 PM', 'Sun: 10 AM – 5 PM'],
  food, menu: Object.values(food).map(([en, , l]) => [en, l.map(([, n, [t], p]) => [n, t, p])])
};
export const layout = {pal: ['#8ed3f2', '#1f1730', '#ffc728', '#1f1730'], card: 'card', title: ['¡Hay pupusas!', 'El Rinconcito Salvadoreño']};
export const drawing = {};
