const express = require("express");
const path = require("path");

// import the document scanner backend
const docScanApp = require("./doc-scan/src/server");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount document scanner
app.use("/doc-scan", docScanApp);

// React build folder
const reactDist = path.join(__dirname, "dist");

// Serve React static files
app.use(express.static(reactDist));

// Handle React routes like /dashboard
app.use((req, res) => {
  res.sendFile(path.join(reactDist, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Root server listening on http://localhost:${PORT}`);
  console.log(`React app at http://localhost:${PORT}/`);
  console.log(`Document scanner UI/API at http://localhost:${PORT}/doc-scan/`);
});