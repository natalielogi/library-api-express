import mongoose from 'mongoose';
const { Schema } = mongoose;

const bookSchema = new Schema({
  title:  { type: String, required: true, minlength: 2, trim: true },
  author: { type: String, required: true, minlength: 2, trim: true },
  year:   { type: Number, required: true }
}, { timestamps: true });

export const Book = mongoose.model('Book', bookSchema);
