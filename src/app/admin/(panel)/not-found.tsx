import Link from "next/link";

export default function NotFound() {
  return (
    <div className="ad-head">
      <h1>Not found</h1>
      <p>
        This store is not in your list. <Link href="/admin">See all customers</Link>
      </p>
    </div>
  );
}
