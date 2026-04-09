import styled from "styled-components"
import { useState } from "react"


const ModeloConteudo = styled.div`
  background: ${({$estado }) => $estado ? "white" : "#eee"};
  margin-bottom: 16px;
  padding: 16px;
  text-align: center;
  text-decoration: ${({$estado }) => $estado ? "line-through" : "none"};
  cursor: pointer;
`


export function Conteudo({ texto }) {
    const [feito, setFeito] = useState(false)


    function Alterar() {
        setFeito((prev) => !prev)
    }


    return <ModeloConteudo onClick={Alterar} $estado={feito}>
        {texto}
    </ModeloConteudo>
}


