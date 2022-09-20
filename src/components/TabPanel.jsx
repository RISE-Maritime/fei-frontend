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
  background-color: white;
  padding: 1em;
`

const AccordionContainer = styled("div")`
  padding: 1em 0;
`

const FilterAccordion = ({ title, children }) => (
  <Accordion>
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
      <Typography>
        {"Copyright © RISE "} {new Date().getFullYear()} Future Energy
        Infrastructure v0.0.1
      </Typography>
    </Container>
  )
}
