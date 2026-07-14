import Link from "next/link";
import Image from "next/image";

export default function Livros() {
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
        <h1 className="titulo">Livros</h1>

        <div className="cards">
          <div className="card">
            <Image
              src="/images/harrypotter.jpg"
              alt="Harry Potter"
              width={260}
              height={340}
            />

            <h2>Harry Potter e a Pedra Filosofal</h2>

            <p>
              Conta a história de um garoto que descobre ser um bruxo e inicia seus estudos na Escola de Magia e Bruxaria de Hogwarts.
               Lá, ele faz novos amigos e enfrenta desafios para impedir que a Pedra Filosofal caia em mãos erradas.
            </p>
          </div>

          <div className="card">
            <Image
              src="/images/ohobbit.jpg"
              alt="O Hobbit"
              width={260}
              height={340}
            />

            <h2>O Hobbit</h2>

            <p>Narra a aventura de Bilbo Bolseiro, um hobbit que embarca em uma jornada para ajudar um grupo de anões a recuperar seu reino.
              Pelo caminho, ele enfrenta perigos, faz grandes descobertas e encontra o lendário Um Anel.</p>
          </div>

          <div className="card">
            <Image
              src="/images/janeeyre.jpg"
              alt="Jane Eyre"
              width={260}
              height={340}
            />

            <h2>Jane Eyre</h2>

            <p>
              Acompanha a vida de uma jovem órfã que supera diversas dificuldades em busca de independência e felicidade.
              O romance aborda temas como amor, coragem, justiça e superação.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
