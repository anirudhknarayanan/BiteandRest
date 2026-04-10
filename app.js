import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import expHbs from "express-handlebars";
import cookieParser from "cookie-parser";
import { userOptional } from "./middlewares/auth.js";
import hbsHelpers from "./helpers/hbsHelpers.js"

import userRouter from "./routes/user.js";
import adminRouter from "./routes/admin.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middlewares =====
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(userOptional);


// ===== Fix __dirname for ES Modules =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== Handlebars Setup =====
app.engine(
  "hbs",
  expHbs.engine({
    extname: "hbs",
    defaultLayout: "layout",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: [
      path.join(__dirname, "views/partials/admin"),
      path.join(__dirname, "views/partials/user"),
    ],
     helpers: hbsHelpers,
  })
);

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// ===== Static Files =====
app.use(express.static(path.join(__dirname, "public")));

// ===== Routes =====
app.use("/admin", adminRouter);
app.use("/", userRouter);

app.use('/uploads', express.static('public/uploads'));


// ===== Start Server AFTER DB =====
connectDb()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Failed", err);
  });
