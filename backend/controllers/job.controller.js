exports.getJobs = (req, res) => {
  res.json([
    { id: 1, title: "Frontend Developer", company: "ABC Pvt Ltd", location: "Remote" },
    { id: 2, title: "Backend Developer", company: "XYZ Pvt Ltd", location: "Bangalore" }
  ]);
};
