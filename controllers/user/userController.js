import User from "../../models/userSchema.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer"
const loadHomePage = async (req, res) => {
  try {
    res.render("home", { user: true });
  } catch (error) {
    console.error("Error loading home page:", error);
    res.status(500).render("error/500");
  }
};

const signupPage = async (req, res) => {
  try {
    res.render("user/signup", { hideHeader: true });
  } catch (error) {
    console.error("Error loading signup page:", error);
    res.status(500).render("error/500");
  }
};

const userLogin = async (req, res) => {
  try {
    res.render("user/login", { hideHeader: true });
  } catch (error) {
    console.error("Error loading login page:", error);
    res.status(500).render("error/500");
  }
};

export default {
  loadHomePage,
  signupPage,
  userLogin
};
