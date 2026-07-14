import Link from "next/link";
import Image from "next/image";

export default function Classicos() {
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
        <h1 className="titulo">Clássicos da Literatura</h1>

        <div className="cards">
          <div className="card">
            <Image
              src="/images/casmurro.jpg"
              alt="Dom Casmurro"
              width={260}
              height={340}
            />

            <h2>Dom Casmurro</h2>

            <p>
              Um dos maiores romances brasileiros, escrito por Machado de Assis.
            </p>
          </div>

          <div className="card">
            <Image
              src="/images/principe.jpg"
              alt="Pequeno Príncipe"
              width={260}
              height={340}
            />

            <h2>O Pequeno Príncipe</h2>

            <p>
              Obra de Antoine de Saint-Exupéry repleta de ensinamentos sobre
              amizade e amor.
            </p>
          </div>

          <div className="card">
            <Image
              src="/images/odisseia.jpg"
              alt="Odisseia"
              width={260}
              height={340}
            />

            <h2>Odisseia</h2>

            <p>Poema épico atribuído a Homero narrando a viagem de Odisseu.</p>
          </div>

          <div className="card">
            <Image
              src="/images/crimeecastigo.jpg"
              alt="Crime e Castigo"
              width={260}
              height={340}
            />

            <h2>Crime e Castigo</h2>

            <p>
              Romance psicológico de Fiódor Dostoiévski sobre culpa e redenção.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
