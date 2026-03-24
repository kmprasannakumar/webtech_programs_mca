program 1
Step-by-Step Setup Guide (Without Code)
🔹 Step 1: Create Project Folder
Open VS Code.

Create a new folder for your project (e.g., secure-session-app).

Open this folder in VS Code.

🔹 Step 2: Initialize Node.js Project
Open the integrated terminal in VS Code (Ctrl + ~).

Run the following command to create a package.json file:

npm init -y
🔹 Step 3: Install Required Dependencies
Install the packages needed for the server, session, and environment configuration:



npm install express express-session dotenv helmet
🔹 Step 4: Create Required Files
Create a file named: app.js → This is the main server file.

Create a file named: .env → This will store your secret keys and environment settings.

🔹 Step 5: Add .env Variables
Add secure variables to your .env file:

ini

SESSION_SECRET=your_secure_secret_key
NODE_ENV=development
PORT=3000
Use a strong secret for SESSION_SECRET. Do not hardcode it in your code.

🔹 Step 6: Set Up Express Server
In app.js, set up your Express server.

Load environment variables.

Enable JSON parsing middleware.

Set up session middleware using express-session.


🔹 Step 8: Create Routes
Define basic routes in your app:

/ → Public home page

/login → Set session (simulate user login)

/dashboard → Protected route (only accessible if logged in)

/logout → Destroy session and log out


node app.js
Open http://localhost:3000 in your browser to test.

🔹 Step 12: Test Routes
Visit the following URLs in your browser or use Postman:

http://localhost:3000/login → Creates a session.

http://localhost:3000/dashboard → Shows protected content if session exists.

http://localhost:3000/logout → Destroys the session.
