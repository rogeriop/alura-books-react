import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Opcoes = styled.ul`
    display: flex;
    justify-content: space-between;
    align-items: center;

`
const Opcao = styled.li`
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-width: 120px;
    font-size: 16px; 
    height: 100%;
    padding: 0 5px;
    cursor: pointer;

`
const textoOpcoes = ['CATEGORIAS', 'FAVORITOS', 'ESTANTE'];

function OpcoesHeader () {
    return (
        <Opcoes>
          {textoOpcoes.map((texto) => (
            <Link to={`/${texto.toLowerCase()}`}>
                <Opcao><p>{texto}</p></Opcao>
            </Link>
          ) ) }
        </Opcoes>

    )
}

export default OpcoesHeader;