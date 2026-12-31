/** A star lattice, like the stone screens of Lahore, with light moving slowly behind it. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="backdrop">
      <span className="light light-accent" />
      <span className="light light-warm" />
      <span className="lattice" />
    </div>
  );
}
