// Importing the necessary modules
import express from "express"; // Express framework to build the application
import bodyParser from "body-parser"; // Middleware to parse incoming request bodies

const app = express(); // Creating an instance of the Express application

// Middleware
app.use(express.static("public")); // Serves static files from the "public" directory
app.use(bodyParser.urlencoded({ extended: true })); // Parses URL-encoded data (form submissions)

const port = 3000; // Defines the port number on which the server will run
const posts = []; // Array to store blog posts in memory

// Route to handle the home page
app.get("/", (req, res) => {
  // Renders the "home.ejs" view and passes the `posts` array for display
  res.render("home.ejs", { posts });
});

// Route to render the form for creating a new blog post
app.get("/new", (req, res) => {
  // Renders the "new-blog-page.ejs" view for creating a new post
  res.render("new-blog-page.ejs");
});

// Route to handle the submission of the new blog post form
app.post('/new', (req, res) => {
  const { title, content } = req.body; // Extracting title and content from the request body
  if (title && content) {
    posts.push({ title, content }); // Adds the new post (title and content) to the `posts` array
  }
  res.redirect('/'); // Redirects the user to the home page after submission
});

// Starting the server
app.listen(port, () => {
  // Logs a message when the server starts successfully
  console.log(`Listening on port ${port}`);
});
