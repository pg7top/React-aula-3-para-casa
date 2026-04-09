import styled from "styled-components"

const ModeloTitulo = styled.div`
  background: linear-gradient(45deg, #cb356b, #bd3f32);
  color: white;
  padding: 32px;
`


const TituloNome = styled.div`
  font-size: 2rem;
  margin-top: 96px;
`


const TituloData = styled.div`
  font-size: 1.2rem;
  margin-top: 8px;
`

const dataHoje = new Date()

const dataFormato ={
    weekday: "long", 
    day: "numeric",
    month: "long"

}

const dataFinal = dataHoje
    .toLocaleDateString("pt-br", dataFormato)





export function Titulo({nome}){
    return <ModeloTitulo>
        <TituloNome>{nome}</TituloNome>
        <TituloData>{dataFinal}</TituloData>
        </ModeloTitulo>
}

