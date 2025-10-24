import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: "admin@sritamilnaduhotel"  // fixed role for all admins
  },
  adminId: {
    type: Number,
    required: true,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
