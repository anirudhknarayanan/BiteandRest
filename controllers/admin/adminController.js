
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/userSchema.js";

const loadDashboard = async(req,res)=>{
    try {
        res.render("admin/dashBoard")
    } catch (error) {
        
    }
}
const adminLogin = async (req,res)=>{
    try {
        res.render("admin/adminLogin")
    } catch (error) {
        
    }
}

 const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email, isAdmin: true });

    if (!admin) {
      return res.render("admin/adminLogin", {
        message: "Invalid admin credentials",
        showHeader: false
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.render("admin/adminLogin", {
        message: "Invalid admin credentials",
        showHeader: false
      });
    }

    const token = jwt.sign(
      {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        isAdmin: true
      },
      process.env.JWT_SECRET,
      { expiresIn: "30m" }
    );

    // 🛠️ ADMIN TOKEN
    res.cookie("adminToken", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 30,
      sameSite: "strict"
    });

    return res.redirect("/admin");
  } catch (error) {
    console.error(error);
    return res.render("admin/adminLogin", {
      message: "Something went wrong",
      showHeader: false
    });
  }
};
    



export default {
    loadDashboard,
    adminLogin,
    postLogin
}