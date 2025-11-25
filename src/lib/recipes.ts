export type Recipe = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  cuisine: string;
  cookingTime: number; // in minutes
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  ingredients: { item: string; amount: string }[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
};

export const recipes: Recipe[] = [
  {
    id: 'grilled-chicken-with-roasted-vegetables',
    title: 'Grilled Chicken with Roasted Vegetables',
    description: 'A healthy and flavorful dish perfect for a weeknight dinner.',
    imageId: 'recipe-1',
    cuisine: 'Mediterranean',
    cookingTime: 45,
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { item: 'Chicken breast', amount: '2' },
      { item: 'Broccoli florets', amount: '1 cup' },
      { item: 'Bell pepper, sliced', amount: '1' },
      { item: 'Zucchini, sliced', amount: '1' },
      { item: 'Olive oil', amount: '2 tbsp' },
      { item: 'Herbs de Provence', amount: '1 tsp' },
      { item: 'Salt and pepper', amount: 'to taste' },
    ],
    instructions: [
      'Preheat oven to 400°F (200°C).',
      'Toss vegetables with 1 tbsp olive oil, salt, and pepper. Spread on a baking sheet.',
      'Roast vegetables for 20-25 minutes.',
      'Season chicken with Herbs de Provence, salt, and pepper.',
      'Grill chicken for 6-8 minutes per side, until cooked through.',
      'Serve grilled chicken with roasted vegetables.',
    ],
    nutrition: {
      calories: 450,
      protein: 40,
      carbs: 20,
      fat: 22,
    },
  },
  {
    id: 'avocado-toast-with-poached-egg',
    title: 'Avocado Toast with Poached Egg',
    description: 'A classic, nutritious, and satisfying breakfast.',
    imageId: 'recipe-2',
    cuisine: 'American',
    cookingTime: 15,
    difficulty: 'Easy',
    servings: 1,
    ingredients: [
      { item: 'Whole-wheat bread slice', amount: '1' },
      { item: 'Avocado, ripe', amount: '1/2' },
      { item: 'Egg', amount: '1' },
      { item: 'Red pepper flakes', amount: 'pinch' },
      { item: 'Lemon juice', amount: '1 tsp' },
      { item: 'Salt and pepper', amount: 'to taste' },
    ],
    instructions: [
      'Toast the bread slice to your liking.',
      'Mash the avocado with lemon juice, salt, and pepper.',
      'Poach the egg for 3-4 minutes for a runny yolk.',
      'Spread the mashed avocado on the toast.',
      'Top with the poached egg and a sprinkle of red pepper flakes.',
    ],
    nutrition: {
      calories: 350,
      protein: 15,
      carbs: 30,
      fat: 20,
    },
  },
  {
    id: 'quinoa-salad-with-fresh-vegetables',
    title: 'Quinoa Salad with Fresh Vegetables',
    description: 'A light and refreshing salad packed with nutrients.',
    imageId: 'recipe-3',
    cuisine: 'Vegetarian',
    cookingTime: 20,
    difficulty: 'Easy',
    servings: 4,
    ingredients: [
      { item: 'Quinoa, cooked', amount: '1 cup' },
      { item: 'Cucumber, diced', amount: '1' },
      { item: 'Cherry tomatoes, halved', amount: '1 cup' },
      { item: 'Feta cheese, crumbled', amount: '1/2 cup' },
      { item: 'Lemon juice', amount: '2 tbsp' },
      { item: 'Olive oil', amount: '1 tbsp' },
      { item: 'Fresh parsley, chopped', amount: '1/4 cup' },
    ],
    instructions: [
      'In a large bowl, combine cooked quinoa, cucumber, and cherry tomatoes.',
      'In a small bowl, whisk together lemon juice and olive oil for the dressing.',
      'Pour the dressing over the salad and toss to combine.',
      'Gently stir in the feta cheese and fresh parsley.',
      'Serve chilled or at room temperature.',
    ],
    nutrition: {
      calories: 280,
      protein: 10,
      carbs: 35,
      fat: 12,
    },
  },
  {
    id: 'hearty-spaghetti-bolognese',
    title: 'Hearty Spaghetti Bolognese',
    description: 'A classic Italian comfort food that is rich and satisfying.',
    imageId: 'recipe-4',
    cuisine: 'Italian',
    cookingTime: 60,
    difficulty: 'Medium',
    servings: 4,
    ingredients: [
      { item: 'Spaghetti', amount: '400g' },
      { item: 'Ground beef', amount: '500g' },
      { item: 'Onion, chopped', amount: '1' },
      { item: 'Carrot, chopped', amount: '1' },
      { item: 'Celery, chopped', amount: '1 stalk' },
      { item: 'Garlic cloves, minced', amount: '2' },
      { item: 'Crushed tomatoes', amount: '800g can' },
      { item: 'Red wine', amount: '1/2 cup' },
      { item: 'Beef broth', amount: '1/2 cup' },
      { item: 'Olive oil', amount: '2 tbsp' },
      { item: 'Parmesan cheese, grated', amount: 'for serving' },
    ],
    instructions: [
      'Heat olive oil in a large pot. Sauté onion, carrot, and celery until softened.',
      'Add garlic and cook for another minute.',
      'Add ground beef and cook until browned, breaking it up with a spoon.',
      'Pour in the red wine and cook until it has evaporated.',
      'Stir in crushed tomatoes and beef broth. Season with salt and pepper.',
      'Bring to a simmer, then reduce heat and let it cook for at least 30 minutes.',
      'Meanwhile, cook spaghetti according to package directions.',
      'Serve the bolognese sauce over spaghetti, topped with Parmesan cheese.',
    ],
    nutrition: {
      calories: 650,
      protein: 35,
      carbs: 70,
      fat: 25,
    },
  },
];
