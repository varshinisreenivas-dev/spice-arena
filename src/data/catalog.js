export const STORAGE_KEY = 'passline.restaurant.v4';

export const baseCatalog = [
  ['Hyderabadi biryani', 'హైదరాబాదీ బిర్యానీ', 'Mains', 320, 'biryani', 0, 'Dum-cooked chicken and fragrant basmati.'],
  ['Ghee masala dosa', 'నెయ్యి మసాలా దోసె', 'Tiffins', 145, 'dosa', 1, 'Crisp rice crêpe with potato masala.'],
  ['Paneer butter masala', 'పనీర్ బటర్ మసాలా', 'Mains', 265, 'paneer', 1, 'Cottage cheese in a rich tomato gravy.'],
  ['Filter coffee', 'ఫిల్టర్ కాఫీ', 'Drinks', 85, 'coffee', 1, 'Freshly brewed South Indian coffee.'],
  ['Mango lassi', 'మామిడి లస్సీ', 'Drinks', 110, 'lassi', 1, 'Chilled yoghurt blended with mango.'],
  ['Gulab jamun', 'గులాబ్ జామున్', 'Desserts', 95, 'dessert', 1, 'Soft milk dumplings in rose syrup.'],
  ['Garlic naan', 'గార్లిక్ నాన్', 'Breads', 65, 'naan', 1, 'Tandoor-baked bread with garlic butter.'],
  ['Steamed idli', 'ఇడ్లీ', 'Tiffins', 90, 'idli', 1, 'Steamed rice cakes with coconut chutney.']
];

export const spiceDishes = [
  ['Samosa with chutney', 'సమోసా', 'Starters', 95, 'samosa', true, 'Two crisp potato samosas with mint chutney.'],
  ['Chicken 65', 'చికెన్ 65', 'Starters', 245, 'chicken65', false, 'Fiery fried chicken tossed with curry leaves.'],
  ['Dal tadka', 'దాల్ తడ్కా', 'Mains', 185, 'dal', true, 'Yellow lentils finished with cumin and garlic.'],
  ['Chole bhature', 'ఛోలే భటూరే', 'Tiffins', 210, 'chole', true, 'Spiced chickpeas served with two fluffy bhature.'],
  ['Iced masala chai', 'మసాలా ఐస్ చాయ్', 'Drinks', 125, 'chai', true, 'Chilled black tea with milk and warming spices.'],
  ['Rasmalai', 'రసమలై', 'Desserts', 135, 'rasmalai', true, 'Soft milk dumplings in saffron milk with pistachios.']
];

export const catalog = [...baseCatalog, ...spiceDishes];

export const teDesc = {
  biryani: 'సువాసన బాస్మతి బియ్యంతో దమ్ చికెన్ బిర్యానీ.',
  dosa: 'బంగాళదుంప మసాలాతో కరకరలాడే దోసె.',
  paneer: 'టమాటా గ్రేవీలో మెత్తని పనీర్.',
  coffee: 'తాజాగా తయారు చేసిన ఫిల్టర్ కాఫీ.',
  lassi: 'మామిడి పండు, పెరుగుతో చల్లని పానీయం.',
  dessert: 'గులాబీ పాకంలో మెత్తని జామున్.',
  naan: 'వెల్లుల్లి వెన్నతో తందూరీ నాన్.',
  idli: 'కొబ్బరి చట్నీతో ఆవిరి ఇడ్లీ.'
};

export const stages = ['New', 'Preparing', 'Ready', 'Served'];
export const methods = ['UPI', 'Cash', 'Card'];
export const types = ['Dine-in', 'Takeaway', 'Delivery'];
export const roles = ['Owner', 'Customer', 'Waiter', 'Kitchen', 'Cashier'];

export const homes = {
  Owner: 'Overview',
  Customer: 'Digital menu',
  Waiter: 'Floor plan',
  Kitchen: 'Kitchen display',
  Cashier: 'Billing desk'
};

export const navs = {
  Owner: [
    ['Workspace', [['Overview', 'overview'], ['Orders', 'orders'], ['Floor plan', 'tables'], ['Menu manager', 'menu']]],
    ['Management', [['Inventory', 'stock'], ['Team', 'team'], ['Growth studio', 'growth'], ['Reports', 'report'], ['Settings', 'settings']]]
  ],
  Customer: [['Your visit', [['Digital menu', 'menu'], ['My orders', 'orders'], ['Rewards', 'star'], ['Games', 'growth']]]],
  Waiter: [['Service', [['Floor plan', 'tables'], ['Orders', 'orders'], ['Service requests', 'bell']]]],
  Kitchen: [['Kitchen', [['Kitchen display', 'fire'], ['Served tickets', 'orders']]]],
  Cashier: [['Counter', [['Billing desk', 'wallet'], ['Orders', 'orders'], ['Payment summary', 'report'], ['Split bills', 'wallet']]]]
};

export const pairings = { 1: 5, 2: 4, 3: 7, 4: 6, 5: 8, 6: 4, 7: 3, 8: 4 };

export const recipes = {
  biryani: [[1, 0.16]],
  paneer: [[2, 0.14], [4, 0.03]],
  coffee: [[3, 0.014], [4, 0.12]],
  lassi: [[4, 0.1], [5, 0.09]],
  dessert: [[4, 0.05]]
};

export const labelPages = {
  'Digital menu': 'డిజిటల్ మెనూ',
  'My orders': 'నా ఆర్డర్లు',
  'Rewards': 'రివార్డులు',
  'Games': 'ఆటలు'
};

export const winLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];
