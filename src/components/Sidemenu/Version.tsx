import styled from 'styled-components';

export default function Version() {
  return (
    <Container>
      <Text>FEIM v0.3.14</Text>
    </Container>
  );
}

const Container = styled.div`
  padding: ${({ theme }) => theme.spacing.sm};
  position: absolute;
  right: 0.3em;
  bottom: 1.3em;
  background-color: ${({ theme }) => theme.colors.white};
`;

const Text = styled.p`
  font-size: 0.8em;
  margin: 0;
  font-weight: 700;
`;
