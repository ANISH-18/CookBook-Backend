CookBook Connect - Backend Developer Challenge

CookBook Connect is a recipe-sharing backend application built with NestJS, GraphQL, PostgreSQL, and Prisma ORM.
It enables users to share recipes, follow other cooks, rate and comment on dishes, and receive real-time updates — forming a vibrant cooking community backend.


CookBook Connect is a backend service for a recipe-sharing platform with features such as:

User registration, authentication, and profiles

Recipe creation with ingredients and step-by-step instructions

Rating and commenting on recipes

Following other users and getting personalized recipe feeds

Real-time updates for comments, ratings, and new recipes

Features

✅ User Management – Register, login, update profile
✅ Recipe CRUD – Create, read, update, delete recipes
✅ Ingredients & Instructions – Add rich details to recipes
✅ Ratings & Comments – Interact with community recipes
✅ Follow System – Follow users and see their content
✅ Complex Queries – Average ratings, most-followed recipes, etc.
✅ Real-Time Updates – Live notifications for comments, ratings, and follows
✅ Scalable Architecture – Built with TypeScript, GraphQL, Prisma ORM

| Technology     | Purpose                                 |
| -------------- | --------------------------------------- |
| **NestJS**     | Backend framework                       |
| **GraphQL**    | API query language (Apollo Server)      |
| **Prisma ORM** | Database ORM for PostgreSQL             |
| **PostgreSQL** | Relational database                     |
| **Docker**     | Containerized services (Postgres, etc.) |
| **Redis / WS** | Real-time event delivery                |
| **TypeScript** | Strongly-typed development              |
| **JWT**        | Authentication & Authorization          |


⚙️ Setup & Installation
1. Clone the Repository
git clone https://github.com/ANISH-18/CookBook-Backend
cd cookbook-connect-backend


2. Install Dependencies
yarn install

3. Environment Variables

Create a .env file in the project root:

# PostgreSQL connection (remote)
DATABASE_URL=postgresql://user:password@<REMOTE_IP>:5432/cookbook

# JWT secret for authentication
JWT_SECRET=your_jwt_secret

# Redis connection (remote)
REDIS_URL=redis://<REMOTE_IP>:6379


3. GraphQL Schema Overview

The backend exposes a fully typed GraphQL API.
Main types:

UserPublic – Public user profile

Recipe – Recipe with ingredients & instructions

RatingModel, CommentModel – Community interactions

FollowModel – Social relationships

You can explore the full schema directly in the GraphQL Playground or src/schema.graphql


4. API Features
👤 User Operations

registerInput, loginUser, updateUser

getUsers, myProfile

🍲 Recipe Operations

createRecipe, updateRecipe, deleteRecipe

getAllRecipes, getRecipe

⭐ Ratings & Comments

submitRating, getRatings

createComment, getComments

👥 Social

followUser, getFollowers, getFollowing

Personalized user feed


Real-time Subscriptions

Real-time features are implemented with GraphQL Subscriptions over WebSockets/Redis:

| Subscription   | Trigger                                 |
| -------------- | --------------------------------------- |
| `newComment`   | Fires when a comment is added           |
| `newRating`    | Fires when a recipe receives a rating   |
| `newRecipe`    | Fires when a user posts a new recipe    |
| `activityFeed` | Combined stream of all real-time events |
