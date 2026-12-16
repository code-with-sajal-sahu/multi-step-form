import { Schema } from "mongoose";

export const educationSchema = new Schema(
  {
    degree: {
      type: String,
      required: true,
      trim: true,
    },
    university: {
      type: String,
      required: true,
      trim: true,
    },
    passingYear: {
      type: Number,
      required: true,
    },
  },
  { _id: true },
);
