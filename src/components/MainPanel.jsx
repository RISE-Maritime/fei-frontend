import {
  Paper,
  Typography,
  styled,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"

const Container = styled(Paper)`
  position: absolute;
  top: 3em;
  left: 10px;
  max-width: 20%;
  background-color: white;
  padding: 1em;
  z-index: 10;
`

const AccordionContainer = styled("div")`
  padding: 1em 0;
`

const FilterAccordion = ({ title, children }) => (
  <Accordion elevation={3}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography>{title}</Typography>
    </AccordionSummary>
    <AccordionDetails>{children}</AccordionDetails>
  </Accordion>
)

export default function TabPanel({}) {
  return (
    <Container>
      <Typography variant="h6" gutterBottom>
        Vätgas- och elinfrastruktur för sveriges kuster
      </Typography>
      <AccordionContainer>
        <FilterAccordion title="Fasta installationer">
          <Typography>Lite filter</Typography>
        </FilterAccordion>
        <FilterAccordion title="Scenarion">
          <Typography>What if...?</Typography>
        </FilterAccordion>
        <FilterAccordion title="Räkna">
          <Typography>1 + 1 = vätgas</Typography>
        </FilterAccordion>
      </AccordionContainer>
      <Typography variant="caption">
        Copyright © <a href="https://ri.se">RISE</a> {new Date().getFullYear()}{" "}
        FEI v0.0.1
      </Typography>
    </Container>
  )
}
