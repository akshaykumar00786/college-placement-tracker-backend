import mongoose from 'mongoose';

const placedSchema = new mongoose.Schema(
  {
    photoURL: String,
    name: { type: String, required: true },
    branch: String,
    company: String,
    jobTitle: String,
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default mongoose.model('PlacedStudent', placedSchema);
