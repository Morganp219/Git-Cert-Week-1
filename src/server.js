const express = require("express");
const routes = require("./routes");

const app = express();
app.use(express.json());
app.use("/", routes);

const PORT = process.env.PORT || 9677;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
