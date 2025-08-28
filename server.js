const express = require("express");
const exphbs = require("express-handlebars");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));

// Setup Handlebars
app.engine("handlebars", exphbs.engine());
app.set("view engine", "handlebars");
app.set("views", "./views");

// Route: Show form
app.get("/", (req, res) => {
  res.render("form");
});

// Route: Handle form submission
app.post("/submit", (req, res) => {
  const formData = req.body;

  // Save data as JSON
  fs.writeFileSync("data.json", JSON.stringify(formData, null, 2));

  // Redirect to display page
  res.redirect("/display");
});

// Route: Display JSON data
app.get("/display", (req, res) => {
  let data = {};
  if (fs.existsSync("data.json")) {
    data = JSON.parse(fs.readFileSync("data.json", "utf8"));
  }
  res.render("display", { data });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
