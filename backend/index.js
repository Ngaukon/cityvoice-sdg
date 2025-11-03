const express = require("express");
const userRouter = require("./routes/user.route.js")
const issueRouter = require("./routes/issue.route.js")
const uploadRoutes = require("./routes/upload.route.js");
const dotenv = require('dotenv')
const cors = require('cors')
const connectDb = require("./config/db.js")

dotenv.config();

// set app to use as express
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// database connection
connectDb();

app.get("/", (req, res) => {
  console.log("Hello from CityVoice");
});

// API Routes
app.use('/api/users', userRouter);
app.use('/api/issues', issueRouter);
app.use("/api/upload", uploadRoutes);
app.use("/uploads", express.static("uploads")); // serve uploaded files

// start Server
const PORT = process.env.PORT || 3000
app.listen(3000, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});


// Api's for issues
app.get('/api/issues', (req, res) => {

})
