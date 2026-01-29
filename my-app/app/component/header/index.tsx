import Link from "next/link";

const Header = () => {

 return (

    <header>
        <Link href="/">
        
        <h1>CineList</h1>
        
        </Link>
        
        <nav>
            <Link href="/">Inicio</Link>
            <Link href="/filmes/em-alta">Em alta</Link>
            <Link href="/filmes/polulares">Polulares</Link>
            <Link href="/filmes/top-filmes">Top filmes</Link>
        </nav>
    </header>


 );

}

export default Header;