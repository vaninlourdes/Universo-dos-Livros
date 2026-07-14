import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <header className="menu">
        <h2>Universo dos Livros</h2>

        <nav>
          <Link href="/">Início</Link>
          <Link href="/livros">Livros</Link>
          <Link href="/autores">Autores</Link>
          <Link href="/classicos">Clássicos</Link>
        </nav>
      </header>

      <section className="hero">
        <Image
          src="/images/libray.png"
          alt="Biblioteca"
          fill
          priority
          className="heroImage"
        />

        <div className="heroText">
          <h1>Universo dos Livros</h1>

          <p>
            Explore um universo cheio de histórias, autores inesquecíveis e
            grandes clássicos da literatura.
          </p>
        </div>
      </section>
    </>
  );
}
