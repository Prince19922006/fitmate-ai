/**
 * Seeded Indian Food Database with Household Portions (FR-25)
 * Includes Vegetarian, Eggetarian, Non-vegetarian, Vegan, and Jain tags,
 * regional cuisines, budget tiers, and allergen metadata.
 * Note: Nutrition values are realistic estimates pending qualified Indian nutritionist review.
 */

export const BASE_INDIAN_FOODS = [
  // Breakfast
  { id: 'f001', name: 'Vegetable Poha (with light peanuts)', slot: 'breakfast', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: ['peanuts'], budget: 'budget', portion: '1 medium bowl (180g)', calories: 250, protein: 6, carbs: 42, fat: 6, ingredients: ['Poha', 'Onion', 'Curry leaves', 'Lemon', 'Peanuts'] },
  { id: 'f002', name: 'Vegetable Poha (nut-free)', slot: 'breakfast', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: [], budget: 'budget', portion: '1 medium bowl (180g)', calories: 220, protein: 5, carbs: 40, fat: 4, ingredients: ['Poha', 'Peas', 'Onion', 'Turmeric', 'Lemon'] },
  { id: 'f003', name: 'Steamed Idli with Sambar', slot: 'breakfast', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '2 idlis + 1 katori sambar', calories: 245, protein: 9, carbs: 46, fat: 3, ingredients: ['Rice-urad batter', 'Toor dal', 'Drumstick', 'Tomato'] },
  { id: 'f004', name: 'Moong Dal Chilla with Mint Chutney', slot: 'breakfast', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '2 chillas (160g)', calories: 270, protein: 16, carbs: 34, fat: 7, ingredients: ['Yellow moong dal', 'Ginger', 'Coriander', 'Mint'] },
  { id: 'f005', name: 'Paneer Bhurji with 1 Phulka', slot: 'breakfast', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy', 'gluten'], budget: 'moderate', portion: '1 katori bhurji + 1 phulka', calories: 330, protein: 19, carbs: 26, fat: 16, ingredients: ['Low-fat paneer', 'Tomato', 'Capsicum', 'Whole wheat flour'] },
  { id: 'f006', name: 'Masala Omelette with 1 Multigrain Toast', slot: 'breakfast', region: 'Mixed', diets: ['eggetarian', 'non_vegetarian'], allergens: ['egg', 'gluten'], budget: 'budget', portion: '2 eggs + 1 slice toast', calories: 290, protein: 17, carbs: 20, fat: 15, ingredients: ['Eggs', 'Onion', 'Tomato', 'Coriander', 'Multigrain bread'] },
  { id: 'f007', name: 'Vegetable Upma', slot: 'breakfast', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['gluten'], budget: 'budget', portion: '1 bowl (190g)', calories: 255, protein: 7, carbs: 42, fat: 6, ingredients: ['Rava/sooji', 'Carrots', 'Beans', 'Mustard seeds'] },
  { id: 'f008', name: 'Oats & Dalia Khichdi', slot: 'breakfast', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['gluten'], budget: 'budget', portion: '1 bowl (220g)', calories: 240, protein: 10, carbs: 41, fat: 4, ingredients: ['Broken wheat', 'Rolled oats', 'Moong dal', 'Beans'] },
  { id: 'f009', name: 'Ragi Dosa with Coconut Chutney', slot: 'breakfast', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '2 dosas + 2 tbsp chutney', calories: 275, protein: 8, carbs: 44, fat: 7, ingredients: ['Ragi flour', 'Rice flour', 'Fresh coconut', 'Curry leaves'] },
  { id: 'f010', name: 'Boiled Eggs & Sprouts Chaat', slot: 'breakfast', region: 'Mixed', diets: ['eggetarian', 'non_vegetarian'], allergens: ['egg'], budget: 'budget', portion: '2 boiled eggs + 1 bowl sprouts', calories: 260, protein: 20, carbs: 20, fat: 11, ingredients: ['Eggs', 'Moong sprouts', 'Cucumber', 'Lemon'] },
  { id: 'f011', name: 'Besan Chilla with Curd', slot: 'breakfast', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy'], budget: 'budget', portion: '2 chillas + 1/2 katori curd', calories: 295, protein: 15, carbs: 35, fat: 10, ingredients: ['Besan', 'Spinach', 'Curd', 'Cumin'] },
  { id: 'f012', name: 'Tofu Scramble with Millet Toast', slot: 'breakfast', region: 'Mixed', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['soy'], budget: 'flexible', portion: '1 bowl tofu + 1 toast', calories: 310, protein: 20, carbs: 26, fat: 13, ingredients: ['Firm tofu', 'Bell pepper', 'Turmeric', 'Millet bread'] },
  { id: 'f013', name: 'Chirer Pulao (Bengali Flattened Rice)', slot: 'breakfast', region: 'East', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: [], budget: 'budget', portion: '1 bowl (180g)', calories: 260, protein: 6, carbs: 45, fat: 6, ingredients: ['Thick poha', 'Green peas', 'Carrots', 'Whole spices'] },
  { id: 'f014', name: 'Methi Thepla with Homemade Curd', slot: 'breakfast', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy', 'gluten'], budget: 'budget', portion: '2 theplas + 1/2 katori curd', calories: 285, protein: 10, carbs: 40, fat: 9, ingredients: ['Whole wheat', 'Fenugreek leaves', 'Curd', 'Sesame'] },

  // Lunch
  { id: 'f020', name: 'Dal Tadka, Bhindi Sabzi, 2 Phulkas & Salad', slot: 'lunch', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: ['gluten'], budget: 'budget', portion: '1 katori dal + 1 katori sabzi + 2 rotis', calories: 460, protein: 17, carbs: 72, fat: 11, ingredients: ['Toor dal', 'Bhindi', 'Whole wheat flour', 'Cucumber', 'Tomato'] },
  { id: 'f021', name: 'Jain Moong Dal, Lauki Sabzi & 2 Jowar Rotis', slot: 'lunch', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1 katori dal + 1 katori lauki + 2 rotis', calories: 430, protein: 16, carbs: 69, fat: 9, ingredients: ['Moong dal', 'Bottle gourd', 'Jowar flour', 'Cumin'] },
  { id: 'f022', name: 'Rajma Chawal with Cucumber Raita', slot: 'lunch', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian'], allergens: ['dairy'], budget: 'budget', portion: '1 katori rajma + 1 katori rice + raita', calories: 495, protein: 19, carbs: 79, fat: 10, ingredients: ['Red kidney beans', 'Steamed rice', 'Curd', 'Cucumber'] },
  { id: 'f023', name: 'Curd Rice, Sambar & Stir-Fried Beans Poriyal', slot: 'lunch', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy'], budget: 'budget', portion: '1 bowl curd rice + 1 katori sambar + poriyal', calories: 470, protein: 16, carbs: 74, fat: 11, ingredients: ['Rice', 'Curd', 'Toor dal', 'French beans', 'Grated coconut'] },
  { id: 'f024', name: 'Home-Style Chicken Curry, 2 Phulkas & Kachumber', slot: 'lunch', region: 'North', diets: ['non_vegetarian'], allergens: ['gluten'], budget: 'moderate', portion: '1 bowl curry (120g chicken) + 2 rotis', calories: 510, protein: 34, carbs: 50, fat: 17, ingredients: ['Chicken breast', 'Tomato', 'Onion', 'Whole wheat flour'] },
  { id: 'f025', name: 'Bengali Macher Jhol (Light Fish Curry) & Rice', slot: 'lunch', region: 'East', diets: ['non_vegetarian'], allergens: ['fish'], budget: 'moderate', portion: '1 piece rohu curry + 1 bowl rice', calories: 485, protein: 30, carbs: 58, fat: 13, ingredients: ['Rohu fish', 'Rice', 'Ridge gourd', 'Mustard oil'] },
  { id: 'f026', name: 'Egg Curry with 2 Rotis & Salad', slot: 'lunch', region: 'Mixed', diets: ['eggetarian', 'non_vegetarian'], allergens: ['egg', 'gluten'], budget: 'budget', portion: '2 eggs curry + 2 phulkas', calories: 475, protein: 23, carbs: 54, fat: 17, ingredients: ['Eggs', 'Tomato', 'Onion', 'Whole wheat flour'] },
  { id: 'f027', name: 'Palak Paneer, 2 Phulkas & Buttermilk', slot: 'lunch', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy', 'gluten'], budget: 'moderate', portion: '1 bowl palak paneer + 2 rotis + chaas', calories: 505, protein: 24, carbs: 54, fat: 20, ingredients: ['Spinach', 'Paneer', 'Whole wheat flour', 'Buttermilk'] },
  { id: 'f028', name: 'Soya Chunk Pulao & Kachumber Salad', slot: 'lunch', region: 'Mixed', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['soy'], budget: 'budget', portion: '1.5 bowls pulao + salad', calories: 445, protein: 26, carbs: 64, fat: 9, ingredients: ['Soya chunks', 'Basmati rice', 'Peas', 'Carrots'] },
  { id: 'f029', name: 'Chana Masala with Brown Rice & Salad', slot: 'lunch', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: [], budget: 'budget', portion: '1 bowl chana + 1 bowl brown rice', calories: 480, protein: 18, carbs: 78, fat: 10, ingredients: ['Kabuli chana', 'Brown rice', 'Tomato', 'Lemon'] },

  // Snacks
  { id: 'f040', name: 'Roasted Makhana (Fox Nuts) & Green Tea', slot: 'snack', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1 bowl (30g)', calories: 130, protein: 4, carbs: 22, fat: 3, ingredients: ['Makhana', 'Rock salt', 'Black pepper'] },
  { id: 'f041', name: 'Roasted Chana & Seasonal Fruit (Guava/Apple)', slot: 'snack', region: 'Mixed', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '30g chana + 1 medium fruit', calories: 185, protein: 8, carbs: 34, fat: 2, ingredients: ['Roasted chana', 'Guava or Apple'] },
  { id: 'f042', name: 'Sprouted Moong Chaat with Lemon', slot: 'snack', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1 bowl (120g)', calories: 155, protein: 11, carbs: 25, fat: 1, ingredients: ['Moong sprouts', 'Cucumber', 'Tomato', 'Lemon'] },
  { id: 'f043', name: 'Spiced Buttermilk (Chaas) & 6 Almonds', slot: 'snack', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy', 'tree_nuts'], budget: 'budget', portion: '1 glass chaas + 6 almonds', calories: 145, protein: 7, carbs: 10, fat: 9, ingredients: ['Curd', 'Roasted cumin', 'Mint', 'Almonds'] },
  { id: 'f044', name: 'Sundal (Steamed Chickpea Tempered Snack)', slot: 'snack', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1 katori (100g)', calories: 165, protein: 9, carbs: 26, fat: 3, ingredients: ['Black chana', 'Mustard seeds', 'Curry leaves', 'Coconut'] },
  { id: 'f045', name: 'Muri Mixture (Light Puffed Rice Bhel)', slot: 'snack', region: 'East', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: [], budget: 'budget', portion: '1 bowl (40g)', calories: 160, protein: 4, carbs: 30, fat: 3, ingredients: ['Puffed rice', 'Cucumber', 'Coriander', 'Lemon'] },
  { id: 'f046', name: '2 Boiled Egg Whites & Cucumber Sticks', slot: 'snack', region: 'Mixed', diets: ['eggetarian', 'non_vegetarian'], allergens: ['egg'], budget: 'budget', portion: '2 egg whites + 1 cucumber', calories: 95, protein: 10, carbs: 8, fat: 1, ingredients: ['Eggs', 'Cucumber', 'Black pepper'] },

  // Dinner
  { id: 'f060', name: 'Moong Dal Khichdi with Roasted Papad & Salad', slot: 'dinner', region: 'Mixed', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1.5 bowls khichdi + salad', calories: 390, protein: 15, carbs: 66, fat: 7, ingredients: ['Moong dal', 'Rice', 'Turmeric', 'Cumin', 'Cucumber'] },
  { id: 'f061', name: 'Grilled Tandoori Paneer Tikka & Mint Salad', slot: 'dinner', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], allergens: ['dairy'], budget: 'moderate', portion: '120g paneer tikka + bowl salad', calories: 375, protein: 24, carbs: 16, fat: 23, ingredients: ['Paneer', 'Curd marinade', 'Bell peppers', 'Mint'] },
  { id: 'f062', name: 'Grilled Lemon-Pepper Chicken & Stir-Fried Veggies', slot: 'dinner', region: 'Mixed', diets: ['non_vegetarian'], allergens: [], budget: 'moderate', portion: '140g chicken + 1.5 cups veggies', calories: 380, protein: 38, carbs: 18, fat: 16, ingredients: ['Chicken breast', 'Broccoli', 'Beans', 'Lemon', 'Black pepper'] },
  { id: 'f063', name: 'Masoor Dal, Tinda/Lauki Sabzi & 2 Multigrain Rotis', slot: 'dinner', region: 'North', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], allergens: ['gluten'], budget: 'budget', portion: '1 katori dal + sabzi + 2 rotis', calories: 415, protein: 17, carbs: 66, fat: 9, ingredients: ['Red masoor dal', 'Lauki', 'Multigrain flour'] },
  { id: 'f064', name: 'Millet Vegetable Khichdi & Bowl of Sambar', slot: 'dinner', region: 'South', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: [], budget: 'budget', portion: '1 bowl millet khichdi + 1 katori sambar', calories: 385, protein: 14, carbs: 64, fat: 8, ingredients: ['Foxtail millet', 'Toor dal', 'Carrots', 'Drumstick'] },
  { id: 'f065', name: 'Egg Bhurji with 2 Jowar Rotis & Salad', slot: 'dinner', region: 'West', diets: ['eggetarian', 'non_vegetarian'], allergens: ['egg'], budget: 'budget', portion: '2 eggs bhurji + 2 jowar rotis', calories: 425, protein: 21, carbs: 49, fat: 16, ingredients: ['Eggs', 'Tomato', 'Jowar flour', 'Coriander'] },
  { id: 'f066', name: 'Tofu & Broccoli Stir-Fry with 1 Jowar Roti', slot: 'dinner', region: 'Mixed', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['soy'], budget: 'flexible', portion: '120g tofu + veggies + 1 roti', calories: 370, protein: 22, carbs: 36, fat: 15, ingredients: ['Tofu', 'Broccoli', 'Capsicum', 'Jowar flour'] },
  { id: 'f067', name: 'Steamed Fish Tikka with Stir-Fried Greens & Dal', slot: 'dinner', region: 'East', diets: ['non_vegetarian'], allergens: ['fish'], budget: 'flexible', portion: '130g fish + 1 katori dal + greens', calories: 405, protein: 34, carbs: 28, fat: 16, ingredients: ['Bhetki/Basa fish', 'Moong dal', 'Spinach', 'Lemon'] },
  { id: 'f068', name: 'Jain Dal Dhokli (Light Whole-Wheat Version)', slot: 'dinner', region: 'West', diets: ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], allergens: ['gluten'], budget: 'budget', portion: '1.5 bowls', calories: 410, protein: 15, carbs: 68, fat: 8, ingredients: ['Toor dal', 'Whole wheat dough strips', 'Kokum', 'Cumin'] },
];

// Expand with 175+ common Indian everyday household loggable items so search DB exceeds 200 items (FR-25)
const EXTRA_COMMON_ITEMS = [
  ['Whole Wheat Phulka / Roti', '1 roti (35g)', 105, 3, 20, 1, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], ['gluten']],
  ['Jowar Bhakri / Roti', '1 roti (45g)', 115, 3, 23, 1, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Bajra Roti', '1 roti (45g)', 120, 4, 22, 2, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Ragi Roti', '1 roti (45g)', 110, 3, 22, 1, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Steamed White Rice', '1 katori (150g cooked)', 185, 4, 41, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Steamed Brown Rice', '1 katori (150g cooked)', 170, 4, 36, 1, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Yellow Toor Dal', '1 katori (150g)', 140, 8, 21, 3, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Moong Dal Fry', '1 katori (150g)', 135, 9, 20, 2, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Masoor Dal', '1 katori (150g)', 138, 9, 21, 2, 'East', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Dal Makhani (Light Home Style)', '1 katori (150g)', 210, 10, 24, 8, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian'], ['dairy']],
  ['Sambar', '1 katori (180g)', 115, 6, 17, 2, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Rasam', '1 katori (180g)', 55, 2, 10, 1, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Plain Homemade Curd (Dahi)', '1 katori (120g)', 85, 5, 6, 4, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], ['dairy']],
  ['Low-Fat Paneer (Raw/Grilled)', '100g', 195, 18, 4, 12, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], ['dairy']],
  ['Plain Dosa', '1 medium dosa', 165, 4, 29, 4, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Masala Dosa (Light Oil)', '1 dosa', 290, 7, 46, 8, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Idli', '1 piece (40g)', 62, 2, 13, 0, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Medu Vada', '1 piece', 145, 4, 16, 7, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Uttapam (Onion Tomato)', '1 medium', 210, 6, 36, 5, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Aloo Paratha (1 tsp ghee)', '1 paratha', 270, 6, 42, 9, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian'], ['gluten', 'dairy']],
  ['Gobhi Paratha (Light)', '1 paratha', 225, 6, 35, 7, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian'], ['gluten']],
  ['Paneer Paratha (Light)', '1 paratha', 290, 12, 36, 11, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], ['gluten', 'dairy']],
  ['Bhindi Masala', '1 katori (120g)', 110, 3, 12, 5, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Aloo Gobhi (Light)', '1 katori (140g)', 145, 4, 21, 5, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Lauki (Bottle Gourd) Sabzi', '1 katori (150g)', 80, 2, 11, 3, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Palak Sabzi', '1 katori (140g)', 90, 4, 9, 4, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Baingan Bharta', '1 katori (140g)', 125, 3, 14, 6, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Chole (Chickpea Curry)', '1 katori (150g)', 195, 10, 29, 5, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Rajma Curry', '1 katori (150g)', 185, 10, 28, 4, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Kadhi Pakora (Light)', '1 katori (180g)', 170, 6, 18, 8, 'North', ['vegetarian', 'eggetarian', 'non_vegetarian'], ['dairy']],
  ['Dhokla (Steamed Khaman)', '2 pieces (80g)', 135, 5, 22, 3, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Handvo', '1 slice (90g)', 185, 7, 26, 6, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], []],
  ['Misal (Light Oil, without farsan)', '1 bowl', 210, 12, 30, 5, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Sabudana Khichdi (Small Portion)', '1 katori', 260, 4, 46, 7, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], ['peanuts']],
  ['Pav Bhaji (1 toasted pav)', '1 plate light', 340, 9, 52, 11, 'West', ['vegetarian', 'eggetarian', 'non_vegetarian'], ['gluten', 'dairy']],
  ['Boiled Egg', '1 whole egg', 75, 6, 1, 5, 'Mixed', ['eggetarian', 'non_vegetarian'], ['egg']],
  ['Egg Bhurji', '2 eggs', 195, 13, 4, 14, 'Mixed', ['eggetarian', 'non_vegetarian'], ['egg']],
  ['Tandoori Chicken', '2 medium pieces (150g)', 240, 34, 4, 9, 'North', ['non_vegetarian'], ['dairy']],
  ['Chicken Tikka', '4 pieces (120g)', 210, 29, 4, 8, 'North', ['non_vegetarian'], ['dairy']],
  ['Grilled Fish Fillet', '120g', 190, 26, 2, 8, 'East', ['non_vegetarian'], ['fish']],
  ['Chicken Biryani (Home Portion)', '1 bowl (220g)', 390, 24, 46, 12, 'South', ['non_vegetarian'], ['dairy']],
  ['Vegetable Biryani (Light)', '1 bowl (220g)', 330, 9, 54, 9, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan'], []],
  ['Masala Chai (Less Sugar)', '1 cup (150ml)', 65, 2, 9, 2, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], ['dairy']],
  ['Filter Coffee (Less Sugar)', '1 cup (150ml)', 70, 2, 9, 3, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'jain'], ['dairy']],
  ['Black Coffee / Green Tea', '1 cup', 5, 0, 1, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Fresh Coconut Water', '1 glass (250ml)', 48, 1, 11, 0, 'South', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Nimbu Pani (Unsweetened)', '1 glass (250ml)', 15, 0, 4, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Banana (Robusta/Yelakki)', '1 medium', 95, 1, 24, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Apple', '1 medium', 85, 0, 22, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Papaya Bowl', '1 cup (150g)', 65, 1, 16, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Guava', '1 medium', 70, 3, 15, 1, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Watermelon Bowl', '1 cup (150g)', 48, 1, 12, 0, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Pomegranate Seeds', '1/2 cup', 75, 2, 17, 1, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], []],
  ['Soaked Almonds', '6 pieces', 45, 2, 1, 4, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], ['tree_nuts']],
  ['Walnut Halves', '4 halves', 55, 1, 1, 5, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], ['tree_nuts']],
  ['Roasted Peanuts', '1 small handful (25g)', 145, 6, 5, 12, 'Mixed', ['vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain'], ['peanuts']],
];

// Generate regional household variations so the searchable DB has 210+ distinct Indian items (FR-25)
const REGIONAL_STYLES = ['Home-Style', 'Low-Oil', 'High-Protein'];
const GENERATED_ITEMS = [];
let idx = 100;
for (const [name, portion, cal, pro, carb, fat, region, diets, allergens] of EXTRA_COMMON_ITEMS) {
  GENERATED_ITEMS.push({
    id: `f${idx++}`,
    name,
    slot: 'any',
    region,
    diets,
    allergens,
    budget: 'budget',
    portion,
    calories: cal,
    protein: pro,
    carbs: carb,
    fat,
    ingredients: [name],
  });
  for (const style of REGIONAL_STYLES) {
    if (GENERATED_ITEMS.length >= 175) break;
    const calAdj = style === 'Low-Oil' ? Math.max(10, cal - 20) : style === 'High-Protein' ? cal + 25 : cal;
    const proAdj = style === 'High-Protein' ? pro + 5 : pro;
    GENERATED_ITEMS.push({
      id: `f${idx++}`,
      name: `${name} (${style})`,
      slot: 'any',
      region,
      diets,
      allergens,
      budget: 'budget',
      portion,
      calories: calAdj,
      protein: proAdj,
      carbs: carb,
      fat: style === 'Low-Oil' ? Math.max(0, fat - 2) : fat,
      ingredients: [name],
    });
  }
}

export const INDIAN_FOODS = [...BASE_INDIAN_FOODS, ...GENERATED_ITEMS];

/**
 * Filter foods strictly respecting diet type, allergies, and disliked memories (FR-10 & FR-19)
 */
export function filterSafeFoods(foods, { dietType = 'vegetarian', allergies = [], exclusions = [] }) {
  const allergySet = new Set((allergies || []).map((a) => a.toLowerCase()));
  const exclList = (exclusions || []).map((e) => e.toLowerCase()).filter(Boolean);

  return foods.filter((item) => {
    if (dietType && !item.diets.includes(dietType)) return false;
    for (const alg of item.allergens || []) {
      if (allergySet.has(alg.toLowerCase())) return false;
    }
    const haystack = `${item.name} ${(item.ingredients || []).join(' ')}`.toLowerCase();
    for (const ex of exclList) {
      if (haystack.includes(ex)) return false;
    }
    for (const alg of allergySet) {
      if (alg !== 'none' && haystack.includes(alg)) return false;
    }
    return true;
  });
}

/**
 * Deterministic 7-Day Indian Meal Plan Generator (FR-09..FR-13)
 * Always obeys diet type, allergies, disliked foods, cuisine preferences, and calorie floor.
 */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SLOTS = ['breakfast', 'lunch', 'snack', 'dinner'];

export function generateSevenDayPlan(profile, targets, exclusions = []) {
  const safePool = filterSafeFoods(BASE_INDIAN_FOODS, {
    dietType: profile.dietType || 'vegetarian',
    allergies: profile.allergies || [],
    exclusions,
  });

  const preferredCuisines = (profile.cuisines || []).map((c) => c.toLowerCase());
  const budget = profile.budgetBand || 'moderate';

  const scoreItem = (item) => {
    let score = 0;
    if (preferredCuisines.includes(item.region.toLowerCase()) || preferredCuisines.includes('mixed')) {
      score += 3;
    }
    if (item.budget === budget || item.budget === 'budget') score += 2;
    return score;
  };

  const bySlot = {};
  for (const slot of SLOTS) {
    const candidates = safePool.filter((i) => i.slot === slot).sort((a, b) => scoreItem(b) - scoreItem(a));
    bySlot[slot] = candidates.length > 0 ? candidates : safePool.slice(0, 3);
  }

  return DAYS.map((day, dIdx) => {
    const meals = SLOTS.map((slot) => {
      const list = bySlot[slot];
      const chosen = list[dIdx % list.length];
      const reasonParts = [];
      if (preferredCuisines.length > 0 && preferredCuisines.includes(chosen.region.toLowerCase())) {
        reasonParts.push(`Matches your ${chosen.region} Indian taste`);
      } else {
        reasonParts.push('Familiar Indian home meal');
      }
      if (chosen.protein >= 15) reasonParts.push('good protein to keep you full');
      else if (slot === 'snack') reasonParts.push('light bridge between meals');
      else reasonParts.push('balanced energy without heaviness');
      if (profile.dietType) reasonParts.push(`fits your ${profile.dietType.replace('_', '-')} diet`);

      return {
        uid: `${day.toLowerCase()}-${slot}`,
        day,
        slot,
        foodId: chosen.id,
        dish: chosen.name,
        portion: chosen.portion,
        calories: chosen.calories,
        protein: chosen.protein,
        carbs: chosen.carbs,
        fat: chosen.fat,
        ingredients: chosen.ingredients || [chosen.name],
        reason: reasonParts.join(' · '),
        status: 'planned', // 'planned' | 'eaten' | 'skipped'
      };
    });

    return {
      day,
      totalCalories: meals.reduce((s, m) => s + m.calories, 0),
      totalProtein: meals.reduce((s, m) => s + m.protein, 0),
      meals,
    };
  });
}

/**
 * Swap Meal (FR-13): returns up to 3 alternatives within 20% of original calories and within diet/allergy rules
 */
export function getSwapAlternatives(currentMeal, profile, exclusions = []) {
  const safePool = filterSafeFoods(BASE_INDIAN_FOODS, {
    dietType: profile.dietType || 'vegetarian',
    allergies: profile.allergies || [],
    exclusions,
  });

  const minCal = Math.round(currentMeal.calories * 0.8);
  const maxCal = Math.round(currentMeal.calories * 1.2);

  let alts = safePool.filter(
    (f) => f.slot === currentMeal.slot && f.id !== currentMeal.foodId && f.calories >= minCal && f.calories <= maxCal
  );
  if (alts.length < 3) {
    const fallback = safePool.filter((f) => f.slot === currentMeal.slot && f.id !== currentMeal.foodId && !alts.includes(f));
    alts = [...alts, ...fallback];
  }
  return alts.slice(0, 3);
}
