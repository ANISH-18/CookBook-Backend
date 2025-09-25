import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Running Prisma seed...');

  // // ---------- FETCH EXISTING USERS ----------
  // const allUsers = await prisma.user.findMany();
  // if (allUsers.length < 3) {
  //   throw new Error('❌ Need at least 3 users in the database to seed recipes');
  // }

  // // ---------- RECIPES ----------
  // const recipes = await Promise.all([
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Spaghetti Carbonara',
  //       description: 'Classic Italian pasta with eggs, cheese, and pancetta.',
  //       cuisine: 'Italian',
  //       prepTime: 15,
  //       cookTime: 20,
  //       servings: 2,
  //       userId: allUsers[0].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Spaghetti', quantity: '200g' },
  //           { name: 'Eggs', quantity: '2' },
  //           { name: 'Parmesan Cheese', quantity: '50g' },
  //           { name: 'Pancetta', quantity: '100g' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Boil spaghetti until al dente.' },
  //           { stepNumber: 2, description: 'Fry pancetta until crispy.' },
  //           { stepNumber: 3, description: 'Mix eggs and cheese together.' },
  //           { stepNumber: 4, description: 'Combine pasta with pancetta and egg-cheese mixture.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Grilled Chicken',
  //       description: 'Juicy grilled chicken with BBQ sauce.',
  //       cuisine: 'American',
  //       prepTime: 10,
  //       cookTime: 30,
  //       servings: 4,
  //       userId: allUsers[1].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Chicken Breast', quantity: '500g' },
  //           { name: 'BBQ Sauce', quantity: '100ml' },
  //           { name: 'Olive Oil', quantity: '2 tbsp' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Marinate chicken in BBQ sauce.' },
  //           { stepNumber: 2, description: 'Preheat grill to medium heat.' },
  //           { stepNumber: 3, description: 'Grill chicken 6–7 minutes each side.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Vegetable Curry',
  //       description: 'Spicy vegetarian curry with mixed veggies.',
  //       cuisine: 'Indian',
  //       prepTime: 20,
  //       cookTime: 40,
  //       servings: 3,
  //       userId: allUsers[2].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Mixed Vegetables', quantity: '400g' },
  //           { name: 'Onion', quantity: '1 large' },
  //           { name: 'Garlic', quantity: '3 cloves' },
  //           { name: 'Curry Powder', quantity: '2 tbsp' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Chop all vegetables.' },
  //           { stepNumber: 2, description: 'Fry onions and garlic until golden.' },
  //           { stepNumber: 3, description: 'Add vegetables and curry powder.' },
  //           { stepNumber: 4, description: 'Simmer with water until cooked.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Pancakes',
  //       description: 'Fluffy pancakes perfect for breakfast.',
  //       cuisine: 'American',
  //       prepTime: 10,
  //       cookTime: 15,
  //       servings: 4,
  //       userId: allUsers[0].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Flour', quantity: '200g' },
  //           { name: 'Milk', quantity: '250ml' },
  //           { name: 'Egg', quantity: '1' },
  //           { name: 'Sugar', quantity: '2 tbsp' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Mix flour, milk, egg, and sugar.' },
  //           { stepNumber: 2, description: 'Pour batter on hot pan.' },
  //           { stepNumber: 3, description: 'Cook until golden on both sides.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Caesar Salad',
  //       description: 'Fresh romaine lettuce with creamy dressing.',
  //       cuisine: 'Mediterranean',
  //       prepTime: 15,
  //       cookTime: 0,
  //       servings: 2,
  //       userId: allUsers[1].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Romaine Lettuce', quantity: '1 head' },
  //           { name: 'Croutons', quantity: '50g' },
  //           { name: 'Caesar Dressing', quantity: '50ml' },
  //           { name: 'Parmesan Cheese', quantity: '20g' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Wash and chop lettuce.' },
  //           { stepNumber: 2, description: 'Mix with croutons and dressing.' },
  //           { stepNumber: 3, description: 'Sprinkle parmesan on top.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Tomato Soup',
  //       description: 'Warm tomato soup with herbs.',
  //       cuisine: 'French',
  //       prepTime: 10,
  //       cookTime: 25,
  //       servings: 3,
  //       userId: allUsers[2].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Tomatoes', quantity: '500g' },
  //           { name: 'Onion', quantity: '1' },
  //           { name: 'Garlic', quantity: '2 cloves' },
  //           { name: 'Basil', quantity: '1 tsp' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Chop tomatoes and onion.' },
  //           { stepNumber: 2, description: 'Fry onion and garlic.' },
  //           { stepNumber: 3, description: 'Add tomatoes and simmer.' },
  //           { stepNumber: 4, description: 'Blend soup and serve with basil.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Fried Rice',
  //       description: 'Quick stir-fried rice with vegetables and soy sauce.',
  //       cuisine: 'Chinese',
  //       prepTime: 15,
  //       cookTime: 15,
  //       servings: 2,
  //       userId: allUsers[0].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Cooked Rice', quantity: '2 cups' },
  //           { name: 'Carrots', quantity: '1' },
  //           { name: 'Peas', quantity: '50g' },
  //           { name: 'Soy Sauce', quantity: '2 tbsp' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Heat oil in a wok.' },
  //           { stepNumber: 2, description: 'Add vegetables and stir fry.' },
  //           { stepNumber: 3, description: 'Add rice and soy sauce.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Beef Tacos',
  //       description: 'Mexican style beef tacos with salsa.',
  //       cuisine: 'Mexican',
  //       prepTime: 20,
  //       cookTime: 15,
  //       servings: 4,
  //       userId: allUsers[1].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Ground Beef', quantity: '300g' },
  //           { name: 'Taco Shells', quantity: '6' },
  //           { name: 'Cheddar Cheese', quantity: '50g' },
  //           { name: 'Salsa', quantity: '100g' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Cook ground beef with spices.' },
  //           { stepNumber: 2, description: 'Fill taco shells with beef and salsa.' },
  //           { stepNumber: 3, description: 'Top with cheese.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Margherita Pizza',
  //       description: 'Classic pizza with tomato, mozzarella, and basil.',
  //       cuisine: 'Italian',
  //       prepTime: 20,
  //       cookTime: 15,
  //       servings: 2,
  //       userId: allUsers[2].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Pizza Dough', quantity: '1 base' },
  //           { name: 'Tomato Sauce', quantity: '100ml' },
  //           { name: 'Mozzarella', quantity: '100g' },
  //           { name: 'Basil', quantity: '5 leaves' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Spread tomato sauce on dough.' },
  //           { stepNumber: 2, description: 'Add mozzarella and basil.' },
  //           { stepNumber: 3, description: 'Bake at 220°C for 10–12 minutes.' },
  //         ],
  //       },
  //     },
  //   }),
  //   prisma.recipe.create({
  //     data: {
  //       title: 'Chocolate Cake',
  //       description: 'Rich chocolate cake with frosting.',
  //       cuisine: 'French',
  //       prepTime: 25,
  //       cookTime: 35,
  //       servings: 6,
  //       userId: allUsers[0].id_user,
  //       ingredients: {
  //         create: [
  //           { name: 'Flour', quantity: '200g' },
  //           { name: 'Cocoa Powder', quantity: '50g' },
  //           { name: 'Sugar', quantity: '150g' },
  //           { name: 'Eggs', quantity: '3' },
  //         ],
  //       },
  //       instructions: {
  //         create: [
  //           { stepNumber: 1, description: 'Mix flour, cocoa, sugar, and eggs.' },
  //           { stepNumber: 2, description: 'Bake at 180°C for 30–35 minutes.' },
  //           { stepNumber: 3, description: 'Let cool and frost.' },
  //         ],
  //       },
  //     },
  //   }),
  // ]);

  console.log('✅ Inserted 10 recipes with ingredients & instructions');

  // ---------- COMMENTS ----------
  // await prisma.comment.createMany({
  //   data: [
  //     {
  //       recipeId: recipes[0].id_recipe,
  //       userId: allUsers[1].id_user,
  //       commentText: 'Loved this pasta!',
  //     },
  //     {
  //       recipeId: recipes[1].id_recipe,
  //       userId: allUsers[2].id_user,
  //       commentText: 'Chicken was juicy and flavorful!',
  //     },
  //     {
  //       recipeId: recipes[2].id_recipe,
  //       userId: allUsers[0].id_user,
  //       commentText: 'Great curry recipe.',
  //     },
  //     {
  //       recipeId: recipes[9].id_recipe,
  //       userId: allUsers[1].id_user,
  //       commentText: 'Cake was soft and delicious.',
  //     },
  //   ],
  // });

  // await prisma.rating.createMany({
  //   data: [
  //     // ✅ Recipe 1 ratings
  //     { recipeId: 1, userId: 1, rating: 5 },
  //     { recipeId: 1, userId: 2, rating: 4 },
  //     { recipeId: 1, userId: 3, rating: 3 },
  //     { recipeId: 1, userId: 4, rating: 5 },
  //     { recipeId: 1, userId: 5, rating: 4 },

  //     // ✅ Recipe 2 ratings
  //     { recipeId: 2, userId: 1, rating: 4 },
  //     { recipeId: 2, userId: 2, rating: 5 },
  //     { recipeId: 2, userId: 3, rating: 4 },
  //     { recipeId: 2, userId: 4, rating: 3 },
  //     { recipeId: 2, userId: 5, rating: 5 },

  //     // ✅ Recipe 3 ratings
  //     { recipeId: 3, userId: 1, rating: 3 },
  //     { recipeId: 3, userId: 2, rating: 4 },
  //     { recipeId: 3, userId: 3, rating: 5 },
  //     { recipeId: 3, userId: 4, rating: 4 },
  //     { recipeId: 3, userId: 5, rating: 5 },

  //     // ✅ Recipe 4 ratings
  //     { recipeId: 4, userId: 1, rating: 5 },
  //     { recipeId: 4, userId: 2, rating: 5 },
  //     { recipeId: 4, userId: 3, rating: 4 },
  //     { recipeId: 4, userId: 4, rating: 3 },
  //     { recipeId: 4, userId: 5, rating: 4 },

  //     // ✅ Recipe 5 ratings
  //     { recipeId: 5, userId: 1, rating: 4 },
  //     { recipeId: 5, userId: 2, rating: 4 },
  //     { recipeId: 5, userId: 3, rating: 5 },
  //     { recipeId: 5, userId: 4, rating: 5 },
  //     { recipeId: 5, userId: 5, rating: 3 },

  //     // ✅ Recipe 6 ratings
  //     { recipeId: 6, userId: 1, rating: 5 },
  //     { recipeId: 6, userId: 2, rating: 3 },
  //     { recipeId: 6, userId: 3, rating: 4 },
  //     { recipeId: 6, userId: 4, rating: 5 },
  //     { recipeId: 6, userId: 5, rating: 4 },

  //     // ✅ Recipe 7 ratings
  //     { recipeId: 7, userId: 1, rating: 3 },
  //     { recipeId: 7, userId: 2, rating: 5 },
  //     { recipeId: 7, userId: 3, rating: 4 },
  //     { recipeId: 7, userId: 4, rating: 4 },
  //     { recipeId: 7, userId: 5, rating: 5 },

  //     // ✅ Recipe 8 ratings
  //     { recipeId: 8, userId: 1, rating: 4 },
  //     { recipeId: 8, userId: 2, rating: 3 },
  //     { recipeId: 8, userId: 3, rating: 5 },
  //     { recipeId: 8, userId: 4, rating: 4 },
  //     { recipeId: 8, userId: 5, rating: 5 },

  //     // ✅ Recipe 9 ratings
  //     { recipeId: 9, userId: 1, rating: 5 },
  //     { recipeId: 9, userId: 2, rating: 5 },
  //     { recipeId: 9, userId: 3, rating: 4 },
  //     { recipeId: 9, userId: 4, rating: 3 },
  //     { recipeId: 9, userId: 5, rating: 4 },

  //     // ✅ Recipe 10 ratings
  //     { recipeId: 10, userId: 1, rating: 4 },
  //     { recipeId: 10, userId: 2, rating: 5 },
  //     { recipeId: 10, userId: 3, rating: 3 },
  //     { recipeId: 10, userId: 4, rating: 5 },
  //     { recipeId: 10, userId: 5, rating: 4 },
  //   ],
  //   skipDuplicates: true, // avoids error if already seeded
  // });

  // const userIds = [1, 2, 3, 4, 5];
  // const follows: any = [];

  // // Try a bunch of random pairs
  // for (let i = 0; i < 15; i++) {
  //   const followerId = userIds[Math.floor(Math.random() * userIds.length)];
  //   const followingId = userIds[Math.floor(Math.random() * userIds.length)];

  //   // skip self-follow
  //   if (followerId === followingId) continue;

  //   // skip duplicates
  //   if (follows.some(f => f.followerId === followerId && f.followingId === followingId)) continue;

  //   follows.push({ followerId, followingId });
  // }

  // if (follows.length === 0) {
  //   console.log('⚠️ No valid follow pairs generated.');
  //   return;
  // }

  // await prisma.follow.createMany({
  //   data: follows,
  //   skipDuplicates: true,
  // });

  console.log('✅ Inserted sample comments');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('🎉 Seeding completed');
  })
  .catch(async (e) => {
    console.error('❌ Error while seeding:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
