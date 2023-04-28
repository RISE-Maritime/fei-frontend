import styled from "styled-components"
import HeaderComponent from "../../common/text/Header"

type Props = {
  children?: React.ReactNode
  header: string
  step: number
}

const Section = (props: Props) => {
  return (
    <Container>
      <Header>
        <StepIndicator>{props.step}</StepIndicator>
        <HeaderComponent type="h3">{props.header}</HeaderComponent>
      </Header>
      <Content>{props.children}</Content>
    </Container>
  )
}

const Container = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
`

const Header = styled.div`
  display: flex;
  align-items: center;
`

const StepIndicator = styled.div`
  border-radius: 2rem;
  width: ${({ theme }) => theme.spacing.lg};
  height: ${({ theme }) => theme.spacing.lg};
  margin-right: ${({ theme }) => theme.spacing.default};
  background-color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
`
const Content = styled.div`
  margin-top: ${({ theme }) => theme.spacing.default};
  margin-left: ${({ theme }) => theme.spacing.xl};
`

export default Section
