import { Schema, model, models, Types, HydratedDocument } from "mongoose";
import { Event } from "./event.model";

/**
 * Booking document shape
 */
export type BookingDocument = HydratedDocument<{
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}>;

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BookingSchema = new Schema<BookingDocument>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => EMAIL_REGEX.test(value),
        message: "Invalid email format",
      },
    },
  },
  {
    timestamps: true, // auto-manage createdAt & updatedAt
  }
);

/**
 * Pre-save:
 * - Ensure referenced Event exists
 */
BookingSchema.pre("save", async function () {
  const exists = await Event.exists({ _id: this.eventId });
  if (!exists) {
    throw new Error("Referenced event does not exist");
  }
});

// Index for faster event-based lookups
BookingSchema.index({ eventId: 1 });

export const Booking =
  models.Booking || model<BookingDocument>("Booking", BookingSchema);
