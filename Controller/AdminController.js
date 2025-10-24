import Admin from "../Models/Adminschema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Admin Signup Controller
export const adminSignup = async (req, res) => {
  try {
    const { name, username, password, adminId } = req.body;

    // Check if username or adminId already exists
    const existingAdmin = await Admin.findOne({ $or: [{ username }, { adminId }] });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin username or ID already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = new Admin({
      name,
      username,
      password: hashedPassword,
      role: "admin@sritamilnaduhotel",
      adminId
    });

    const savedAdmin = await newAdmin.save();

    const token = jwt.sign({ id: savedAdmin._id }, process.env.JWT_SECRET, { expiresIn: "8h" });

    res.status(201).json({
      message: "Admin created successfully",
      admin: {
        id: savedAdmin._id,
        name: savedAdmin.name,
        username: savedAdmin.username,
        role: savedAdmin.role,
        adminId: savedAdmin.adminId
      },
      token
    });

  } catch (error) {
    res.status(500).json({ message: "Error creating admin", error: error.message });
  }
};

// Admin Login Controller
export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check if admin exists
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    // Return admin details along with token
    res.status(200).json({
      message: "Admin login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        username: admin.username,
        role: admin.role,
        adminId: admin.adminId
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

