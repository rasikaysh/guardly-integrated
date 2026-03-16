const app = require('./src/app');
const { PORT, MONGO_URI } = require('./src/config/env');
const mongoose = require('mongoose');

// Connect to MongoDB (optional for demo mode)
if (typeof MONGO_URI === "string" && MONGO_URI.trim().length > 0) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
} else {
  console.warn("MONGO_URI not set; running without database (demo mode).");
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
