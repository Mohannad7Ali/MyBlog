import Link from "next/link";

export default function MainHeader() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          My Event App
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/events" className="hover:underline">
                Show All Events
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:underline">
                Show Featured Events
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
