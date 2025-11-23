const DUMMY_EVENTS = [
  {
    id: "e1",
    title: "Beginner Web Development Workshop",
    description:
      "New to coding? Come and learn the fundamentals of web development using HTML and CSS in a fun, interactive workshop. No prior experience is required!",
    location: "Conference Hall 201, Silicon Valley Tech Hub",
    date: "2024-10-18",
    image: "images/1.jpg",
    isFeatured: false,
  },
  {
    id: "e2",
    title: "Global AI & UX Design Summit",
    description:
      "We invite leaders and User Experience (UX) designers to explore how Artificial Intelligence is revolutionizing design. Featuring world-class speakers and interactive sessions.",
    location: "New York City Convention Center",
    date: "2025-02-10",
    image: "images/2.jpg",
    isFeatured: true,
  },
  {
    id: "e3",
    title: "Stargazing Night and Astronomy Discussion",
    description:
      "Enjoy a quiet evening under the stars. We will observe planets and galaxies through available telescopes, followed by a discussion on the latest astronomical discoveries.",
    location: "Remote Desert Observatory, Arizona",
    date: "2025-07-30",
    image: "images/3.jpg",
    isFeatured: true,
  },
  {
    id: "e4",
    title: "Mobile App Development Hackathon",
    description:
      "Join us for a 48-hour sprint to build innovative mobile applications. This is a great opportunity to learn, network, and win valuable prizes!",
    location: "Innovation Technology Center, London",
    date: "2024-11-20",
    image: "images/4.jpg",
    isFeatured: false,
  },
];

/**
 * Returns an array containing all events.
 * @returns {Array} An array of all event objects.
 */
export function getAllEvents() {
  return DUMMY_EVENTS;
}

/**
 * Returns an array containing only the events marked as featured (isFeatured: true).
 * @returns {Array} An areeray of featured event objects.
 */
export function getFeaturedEvents() {
  return DUMMY_EVENTS.filter((event) => event.isFeatured);
}

/**
 * Returns a specific event object by its ID.
 * @param {string} id - The unique ID of the event to retrieve.
 * @returns {Object | undefined} The event object, or undefined if not found.
 */
export function getEventById(id) {
  return DUMMY_EVENTS.find((event) => event.id === id);
}

/**
 * Filters the events based on the year and month provided in the dateFilter object.
 * @param {Object} dateFilter - An object with 'year' (number) and 'month' (number, 1-12).
 * @returns {Array} An array of event objects matching the filter.
 */
export function getEventsByDate(dateFilter) {
  const { year, month } = dateFilter; // month is 1-based (1 for Jan, 12 for Dec)

  return DUMMY_EVENTS.filter((event) => {
    // Parse the ISO date string (YYYY-MM-DD) into a Date object
    const eventDate = new Date(event.date);

    // Check if the event date's year and month match the filter
    // getFullYear() returns the year (e.g., 2024)
    // getMonth() returns the month index (0-11), so we compare against (month - 1)
    return (
      eventDate.getFullYear() === year && eventDate.getMonth() === month - 1
    );
  });
}
