// 8 escalating levels. Each: scenery, speed, oven temp, hazard mix, mission set.
export const LEVELS = [
  { n: 1, name: 'MAPLE INN COOP', sub: 'FARMYARD', temp: 0, speed: 1.0, hector: 150, dist: 120, oven: false, knives: 0, missions: ['Run to the fence', 'Flutter over the fence', 'Hide from Farmer Thatch', 'Toss a corn cob'], plan: 'Escape the coop' },
  { n: 2, name: 'HARVEST PUMPKIN MARKET', sub: 'FARMYARD', temp: 0, speed: 1.12, hector: 165, dist: 140, oven: false, knives: 1, missions: ['Dodge the harvest carts', 'Cross the cranberry mud', 'Grab 3 corn cobs', 'Reach the market gate'], plan: 'Cross the market' },
  { n: 3, name: 'CANDLELIT CIDER BARN', sub: 'BARN', temp: 0, speed: 1.2, hector: 180, dist: 150, oven: false, knives: 1, missions: ['Stay QUIET in the barn', 'Hide behind the hay', 'Slip past the lantern', 'Reach the barn door'], plan: 'Sneak through the barn' },
  { n: 4, name: 'WOODEN WATERMILL LANE', sub: 'FARMHOUSE', temp: 0, speed: 1.32, hector: 195, dist: 160, oven: false, knives: 2, missions: ['Dodge the rolling casks', 'Slide under the first knife', 'Cross the gravy slicks', 'Reach the mill bridge'], plan: 'Cross the mill lane' },
  { n: 5, name: 'JAM & SPICE CELLAR', sub: 'FARMHOUSE', temp: 0, speed: 1.42, hector: 210, dist: 170, oven: false, knives: 2, missions: ['Weave the pantry aisles', 'Dodge the falling pots', 'Hide twice in the cellar', 'Find the cellar stairs'], plan: 'Escape the cellar' },
  { n: 6, name: 'BRICK PIE BAKERY', sub: 'KITCHEN', temp: 410, speed: 1.52, hector: 225, dist: 180, oven: true, knives: 2, missions: ['Past the 410°F oven', 'Dodge the wall-rack knives', 'Grab the pie-shop corn', 'Reach the bakery door'], plan: 'Past the oven' },
  { n: 7, name: 'GRAND INN KITCHEN', sub: 'KITCHEN', temp: 425, speed: 1.65, hector: 245, dist: 200, oven: true, knives: 3, missions: ['Survive the 425°F blast', 'Close shave a carving knife', 'Lure Thatch with corn', 'Reach the Maple Woods door'], plan: 'Past the oven' },
  { n: 8, name: 'SUNSET VERANDA & MAPLE WOODS', sub: 'WOODS', temp: 450, speed: 1.8, hector: 265, dist: 220, oven: true, knives: 3, missions: ['Dodge twin 450°F blasts', 'Outrun the double knives', 'One last close shave', 'EXIT: MAPLE WOODS'], plan: 'Run for the woods' },
];
export const TRACK = ['FARMYARD', 'BARN', 'FARMHOUSE', 'KITCHEN', 'WOODS'];
export const PERKS = [
  { id: 'feather', name: 'Feather Charm', desc: '+1 feather life', need: 'Clear Level 1' },
  { id: 'corn', name: 'Corn Pouch', desc: '+2 corn cobs', need: 'Score 5,000' },
  { id: 'stamina', name: 'Harvest Stamina', desc: 'Stamina drains slower', need: 'Clear Level 3' },
  { id: 'quiet', name: 'Soft Steps', desc: 'Noise rises slower', need: '3 close shaves' },
  { id: 'dash', name: 'Maple Dash', desc: 'Dash recharges faster', need: 'Clear Level 5' },
  { id: 'gold', name: 'Golden Ribbon', desc: 'Score ×1.25', need: 'Escape all 8 levels' },
];
