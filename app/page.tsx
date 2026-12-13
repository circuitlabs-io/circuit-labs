import HomeClient from "./components/HomeClient";

export default function Page() {
  return (
    <>
      <div className="sr-only">
        <h1>
          Circuit Labs | Quantum Security, Cryptography & Advanced Engineering
        </h1>
        <p>
          Circuit Labs develops quantum-security technologies, cryptographic
          protocols, confidential computing solutions and high-performance
          distributed systems for enterprises and financial institutions.
        </p>
        <h2>Quantum Security & Cryptographic Engineering</h2>
        <p>
          Specialised expertise in quantum key distribution integration,
          post-quantum cryptography, confidential computing and security-critical
          systems for banks, telecoms and enterprise infrastructure.
        </p>
        <h3>Focus areas</h3>
        <ul>
          <li>Quantum Last Mile and QKD integration</li>
          <li>Post-quantum readiness and cryptographic migration</li>
          <li>Confidential computing and hardware-backed security</li>
          <li>Financial and trading infrastructure engineering</li>
          <li>Distributed systems and protocol engineering</li>
          <li>Technical advisory and research services</li>
        </ul>
      </div>

      <HomeClient />
    </>
  );
}
