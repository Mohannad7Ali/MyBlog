import useSWR from "swr";

const url =
  "https://nextjs-events-1c70d-default-rtdb.europe-west1.firebasedatabase.app/events.json";
export async function swrGetAllEvents() {
  const { data, error, isLoading } = await useSWR(url);
  const res = await data.json();
  console.log(data);
  const events = [];
  for (const key in res) {
    events.push({
      ...res[key],
    });
  }
  console.log(res);
  return res;
}

export async function swrGetFeaturedEvents() {
  const events = await swrGetAllEvents();
  const featuredEvents = events.filter((event) => event.isFeatured);
  return featuredEvents;
}
