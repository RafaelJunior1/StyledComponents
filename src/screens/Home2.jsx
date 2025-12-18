import React from "react";
import { Button } from "react-native";
import styled from "styled-components";

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: #f0f0f0;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
`;

export default function TelaStyled(){
    return(
        <Container>
            <Title>Tela com Styled Components</Title>
            <Button title="Clique Aqui!" onPress={() => alert("Você clicou!")}></Button>
        </Container>
    );
}