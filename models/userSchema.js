import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        default: null
    },

    // Login support
    googleId: {
        type: String,

        unique: true,

        sparse: true
    },
    password: { type: String },  // Empty for Google login

    // Role
    isAdmin: { type: Boolean, default: false },

    // Wishlist embedded in user
    wishlist: [
        {
            type: { type: String, enum: ["food", "room"], required: true },
            foodId: { type: Schema.Types.ObjectId, ref: "Food" },
            roomId: { type: Schema.Types.ObjectId, ref: "Room" },
            createdAt: { type: Date, default: Date.now }
        }
    ],

    createdOn: { type: Date, default: Date.now },
    userImage: { type: String }
});

const User = mongoose.model("User", userSchema);
export default User
