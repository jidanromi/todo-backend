const app = require("./src/app");

const PORT = process.env.PORT || 2300;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
