import Link from "next/link";
import Image from "next/image";

export default function Autores() {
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

      <div className="container">
        <h1 className="titulo">Autores</h1>

        <div className="cards">
          <div className="card">
            <Image
              src="/images/assis.jpg"
              alt="Machado"
              width={260}
              height={340}
            />

            <h2>Machado de Assis</h2>

            <p>
              Principal escritor do Realismo brasileiro e autor de Dom Casmurro.
            </p>
          </div>

          <div className="card">
            <Image
              src="/images/jkr.jpg"
              alt="Rowling"
              width={260}
              height={340}
            />

            <h2>J. K. Rowling</h2>

            <p>Autora britânica responsável pela famosa série Harry Potter.</p>
          </div>

          <div className="card">
            <Image
              src="/images/agatha.jpg"
              alt="Rick"
              width={260}
              height={340}
            />

            <h2>Agatha Christie</h2>

            <p>Escritora britânica e autora de romances policiais mundialmente famosos, como a obra E não sobrou nenhum..</p>
          </div>
        </div>
      </div>
    </>
  );
}
