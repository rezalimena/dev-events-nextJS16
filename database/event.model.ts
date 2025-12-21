import { Schema, model, models, HydratedDocument } from "mongoose";

/**
 * Event document shape (strict typing)
 */
export type EventDocument = HydratedDocument<{
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}>;

/**
 * Create URL-safe slug from title
 */
const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

/**
 * Normalize time to HH:mm (24h)
 */
const normalizeTime = (value: string): string => {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!match) throw new Error("Invalid time format (expected HH:mm)");
  return value;
};

const EventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String },
    description: { type: String, required: true },
    overview: { type: String, required: true },
    image: { type: String, required: true },
    venue: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: {
      type: String,
      required: true,
      enum: ["online", "offline", "hybrid"],
    },
    audience: { type: String, required: true },
    agenda: {
      type: [String],
      required: true,
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: "Agenda must contain at least one item",
      },
    },
    organizer: { type: String, required: true },
    tags: {
      type: [String],
      required: true,
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: "Tags must contain at least one item",
      },
    },
  },
  {
    timestamps: true, // auto-manage createdAt & updatedAt
  }
);

/**
 * Pre-save:
 * - Generate slug only if title changes
 * - Normalize date to ISO (YYYY-MM-DD)
 * - Normalize time format
 * - Ensure required string fields are non-empty
 */
EventSchema.pre("save", async function () {
  if (this.isModified("title")) {
    this.slug = slugify(this.title);
  }

  const parsedDate = new Date(this.date);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Invalid date format");
  }
  this.date = parsedDate.toISOString().split("T")[0];

  this.time = normalizeTime(this.time);

  const requiredFields: (keyof EventDocument)[] = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "audience",
    "organizer",
  ];

  for (const field of requiredFields) {
    const value = this[field];
    if (!value || String(value).trim() === "") {
      throw new Error(`Field "${field}" is required`);
    }
  }
});

// Unique index for slug
EventSchema.index({ slug: 1 }, { unique: true });

export const Event = models.Event || model<EventDocument>("Event", EventSchema);
