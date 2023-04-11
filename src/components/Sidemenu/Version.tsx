import styled from "styled-components";

export default function Version() {
  return (
    <Container>
      <Text>FEIM v0.2.7</Text>
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  left: 0.2em;
  bottom: 0.2em;
`;

const Text = styled.p`
  font-size: 0.8em;
  margin: 0;
  font-weight: 700;
`;
