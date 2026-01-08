
const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const jobsRoutes = require("./routes/jobs");
const applicationsRoutes = require("./routes/applications");

const app = express();
app.use(bodyParser.json());

app.use("/jobs", jobsRoutes);
app.use("/applications", applicationsRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
