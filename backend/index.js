const express = require("express");
const jobRoutes = require("./routes/job.routes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Job Portal Backend Running");
});

app.use("/api/jobs", jobRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
