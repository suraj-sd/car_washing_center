const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();

app.use(bodyParser.json());
app.use(cors());

require("./src/routes/index")(app);

app.get("/", (req, res) => {
  res.send("BulkMed API Running");
});

module.exports = app;
