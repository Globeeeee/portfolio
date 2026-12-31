import { ArrowLeft } from "../components/icons.jsx";

export default function NotFound() {
  return (
    <section className="wrap py-24 sm:py-36">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page does not exist</h1>
      <p className="mt-4 text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <a href="/" className="link mt-6">
        <ArrowLeft /> Go to the home page
      </a>
    </section>
  );
}
