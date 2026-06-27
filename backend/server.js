const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

const path = require("path");


dotenv.config();

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

/* =========================
   STATIC FOLDER
========================= */

app.use(
  "/uploads",

  express.static(path.join(__dirname, "uploads")),
);

/* =========================
   ROUTES IMPORT
========================= */

const authRoutes = require("./routes/authRoutes");

const universityRoutes = require("./routes/universityRoutes");

const programRoutes = require("./routes/programRoutes");

const admissionRoutes = require("./routes/admissionRoutes");

const profileRoutes = require("./routes/profileRoutes");

const applicationRoutes = require( "./routes/applicationRoutes");

/* =========================
   ROUTES
========================= */

app.use("/api/auth", authRoutes);

app.use(
  "/api/universities",
  universityRoutes,
);

app.use(
  "/api/programs",
  programRoutes,
);

app.use(
  "/api/admissions",
  admissionRoutes,
);

app.use(
  "/api/profile",
  profileRoutes,
);

app.use(
  "/api/applications",
  applicationRoutes
);

/* =========================
   DEFAULT ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("Study Abroad Backend Running");
});

/* =========================
   DATABASE CONNECTION
========================= */

mongoose
  .connect(
    process.env.MONGO_URI,

    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  )

  .then(() => {
    console.log("MongoDB Connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })

  .catch((error) => {
    console.log("MongoDB Error:", error);
  });