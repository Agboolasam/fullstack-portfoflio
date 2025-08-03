const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 5000;

// Serve static files from the React app
app.use(express.static(path.join(__dirname, "/client/dist")));

// Handle React routing, return all requests to React app
app.get("/{*splat}", (req, res) => {
  try {
    res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
  } catch (error) {
    console.error("Error serving index.html:", error);
    res.status(500).send("Server Error");
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
