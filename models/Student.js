import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  course: { type: String, required: true },
  batch: { type: String, required: true },
  grade: { type: String, required: true },
  dateOfAdmission: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Student', StudentSchema);
