import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><div><span>404 / OFF THE MAP</span><h1>This experiment<br />went elsewhere.</h1><Link className="button" href="/">Back to Enclaves</Link></div></section>;
}
