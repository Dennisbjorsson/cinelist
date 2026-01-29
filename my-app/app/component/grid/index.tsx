import { Filme } from "@/app/src/types/types";
import Card from "@/app/component/card";

type Props = {

    filmes: Filme []
}

const Grid = ({filmes}: Props) => {

    return (

        <section>
            {filmes.map((filme) => <Card key={filme.id} filme={filme} />)}

        </section>



    );

}
export default Grid;