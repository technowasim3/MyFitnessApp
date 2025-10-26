AI Fitness + Diet + Recipe Backend (Node.js / Express)

Quickstart:
1. Copy this folder to your machine.
2. Create a .env file based on .env.example and fill your keys.
3. Install dependencies: npm install
4. Run in development: npm run dev
5. Start production: npm start

Endpoints:
- POST /user/create        (create/update user profile)
- POST /fitness/plan       (generate fitness plan)
- POST /diet/plan          (generate diet plan)
- POST /recipes/find       (find recipes by ingredients)
- GET  /recipes/:id        (get recipe details)

Deploy:
- Push to GitHub and deploy to Render/Railway/Heroku.
- Set environment vars in the platform dashboard.

Notes:
- Replace placeholders in .env before running.
- OpenAI and Spoonacular calls depend on valid API keys.
