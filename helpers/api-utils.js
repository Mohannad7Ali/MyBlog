export async function httpGetAllEvents() {
  const response = await fetch(
    "https://nextjs-events-1c70d-default-rtdb.europe-west1.firebasedatabase.app/events.json"
  );
  const data = await response.json();
  const events = [];
  for (const key in data) {
    events.push({
      ...data[key],
    });
  }
  return events;
}

export async function httpGetFeaturedEvents() {
  const events = await httpGetAllEvents();
  const featuredEvents = events.filter((event) => event.isFeatured);
  return featuredEvents;
}
export async function httpGetEventById(eventId) {
  const events = await httpGetAllEvents();
  const Event = events.find((event) => event.id === eventId);
  return Event;
}
export async function httpGetEventsByDate(dateFilter) {
  const events = await httpGetAllEvents();
  const { year, month } = dateFilter; // month is 1-based (1 for Jan, 12 for Dec)

  return events.filter((event) => {
    // Parse the ISO date string (YYYY-MM-DD) into a Date object
    const eventDate = new Date(event.date);

    return (
      eventDate.getFullYear() === year && eventDate.getMonth() === month - 1
    );
  });
}
