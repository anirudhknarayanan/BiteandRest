import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import expHbs from "express-handlebars";
import userRouter from "./routes/user.js";
import adminRouter from "./routes/admin.js";

dotenv.config();
connectDb().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== Handlebars Setup =====
app.engine(
  "hbs",
  expHbs.engine({
    extname: "hbs",
    defaultLayout: "layout", // layout.hbs in views/layouts/
    layoutsDir: path.join(__dirname, "views", "layouts"),
    partialsDir: [
      path.join(__dirname, "/views/partials/admin"),
      path.join(__dirname, "/views/partials/user"),
    ],
  })
);

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// ===== Static Files =====
app.use(express.static(path.join(__dirname, "public")));

// ===== Routes =====
app.use("/", userRouter);
app.use("/admin", adminRouter);

// ===== Server =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0',() => {
  console.log(`server runnin on ${PORT}`);

})