import User from "../../models/userSchema.js"
import bcrypt, { compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import helpers from "../../helpers/userHelpers.js"


const loadHomePage = async (req, res) => {
  try {
    res.render("home", { showHeader: true });
  } catch (error) {
    console.error("Error loading home page:", error);

  }
};

const signupPage = async (req, res) => {
  try {
    res.render("user/signup", { showHeader: false });
  } catch (error) {
    console.error("Error loading signup page:", error);
    res.status(500).render("error/500");
  }
};

const userLogin = async (req, res) => {
  try {
    res.render("user/login", { showHeader: false });
  } catch (error) {
    console.error("Error loading login page:", error);
    res.status(500).render("error/500");
  }
};

const signin = async (req, res) => {
  try {

    console.log(req.body)

    const { name, email, phone, password, confirmPassword } = req.body
    if (password !== confirmPassword) {
      return res.render("user/signup", {
        message: "Passwords do not match",
        hideHeader: true
      });
    }
    const existingEmail = await User.findOne({ email })
    const existingPhone = await User.findOne({ phone })

    if (existingEmail || existingPhone) {
      let message = "User already exists with ";
      if (existingEmail && existingPhone) {
        message += "this email and phone.";
      } else if (existingEmail) {
        message += "this email.";
      } else {
        message += "this phone.";
      }
      return res.render("user/signup", {
        message, showHeader: false
      })
    }

    const otp = helpers.generateOtp()

    const emailSent = await helpers.sendVerificationMail(email, otp)


    if (!emailSent) {
      return res.render("user/signup", { message: "email sending problem", showHeader: false })
    }



    // 5️⃣ Create a JWT token with OTP
    const token = jwt.sign({ name, email, phone, password, otp }, process.env.JWT_SECRET, { expiresIn: "10m" });

    res.render("user/verify-otp", { showHeader: false, token })

    console.log("otp send", otp);

  } catch (error) {
    console.error("Signup error:", error);
    // res.status(500).render("error/500");
  }

}
const verifyOtp = async (req, res) => {
  try {
    const { otp, token } = req.body
    console.log(otp, token)

    // 1️⃣ If token missing
    if (!token) {
      return res.render("user/verify-otp", {
        message: "Session expired. Please sign up again.",
        hideHeader: true
      });
    }

    let decode;
    try {
      decode = jwt.verify(token, process.env.JWT_SECRET)

    } catch (error) {
      return res.render("user/verify-otp", {
        message: "OTP expired. Please resend OTP.",
        hideHeader: true
      });
    }

    const { name, email, phone, password, otp: storedOtp } = decode;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.redirect("/login");
    }
    // 3️⃣ Compare OTP
    if (otp !== storedOtp) {
      return res.render("user/verify-otp", {
        message: "Invalid OTP",
        token,
        hideHeader: true
      });
    }


    // 4️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Save user to database
    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();

    return res.redirect("/login")

  } catch (error) {
    console.error("Verify OTP error:", error);
    // res.status(500).render("error/500");
  }
}

const resendOtp = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.json({ success: false, message: "Session expired. Please sign up again." });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.json({ success: false, message: "Session expired. Please sign up again." });
    }

    const { name, email, phone, password } = decoded;

    const newOtp = helpers.generateOtp();
    const emailSent = await helpers.sendVerificationMail(email, newOtp);

    if (!emailSent) {
      return res.json({ success: false, message: "Failed to resend OTP" });
    }

    const newToken = jwt.sign(
      { name, email, phone, password, otp: newOtp },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    console.log("Resent OTP:", newOtp);

    return res.json({
      success: true,
      message: "OTP resent successfully",
      token: newToken
    });

  } catch (error) {
    console.error("Resend OTP error:", error);
    return res.json({ success: false, message: "Something went wrong" });
  }
};

const postLogin = async (req, res) => {

  try {
    console.log(req.body)
    const { password, email } = req.body

    const user = await User.findOne({ email })

    if (!user) {
      return res.render("user/login", { message: "invalid email or password", hideHeader: true })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.render("user/login", {
        message: "Invalid email or password",
        showHeader: false
      });
    }

    const token = jwt.sign({ _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }, process.env.JWT_SECRET,
      { expiresIn: "30m" }
    )

    // 4️⃣ Send token as cookie (HTTP-only for security)
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 30, // 30 minutes

    });

   return res.redirect("/");

  } catch (error) {
    console.error("Login error:", error);
    return res.render("user/login", {
      message: "Something went wrong. Try again.",
      showHeader: false
    });
  }



}
const logout = (req, res) => {
  res.clearCookie("token");


  res.redirect("/login");
}


export default {
  loadHomePage,
  signupPage,
  userLogin,
  signin,
  verifyOtp,
  resendOtp,
  postLogin,
  logout
};
