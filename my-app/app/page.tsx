import Image from "next/image";
import Title from "./component/title";
import Grid from "./component/grid";
import { filmes } from "./src/libes/filmes";

export default function Home() {
  return (
    <>
    <Title title="Filmes em destaque"/>
    <Grid filmes={filmes} />
   
    
    </>
 
  );
}
  