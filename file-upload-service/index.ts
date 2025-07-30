import app from "./src/app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`File upload service listening https://localhost:${PORT}`);
});
