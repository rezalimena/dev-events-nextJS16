export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Next.js Global Conference",
    slug: "nextjs-global-conference",
    location: "New York City, NY",
    date: "2025-06-18",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "Frontend Dev Festival Asia",
    slug: "frontend-dev-festival-asia",
    location: "Singapore",
    date: "2025-08-22",
    time: "09:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "JavaScript World Congress",
    slug: "javascript-world-congress",
    location: "Berlin, Germany",
    date: "2025-09-12",
    time: "08:45 AM",
  },
  {
    image: "/images/event5.png",
    title: "AI & Web Engineering Expo",
    slug: "ai-web-engineering-expo",
    location: "Tokyo, Japan",
    date: "2025-10-05",
    time: "10:15 AM",
  },
];
