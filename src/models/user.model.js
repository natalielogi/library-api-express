import mongoose from 'mongoose';
const { Schema } = mongoose;

const userSchema = new Schema({
  firstName: { type: String, required: true, minlength: 2, trim: true },
  lastName:  { type: String, required: true, minlength: 2, trim: true },
  username:  { type: String, required: true, minlength: 5, unique: true, trim: true },
  borrowedBooks: [{ type: Schema.Types.ObjectId, ref: 'Book' }]
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
