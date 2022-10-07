import {
  Paper,
  Typography,
  styled,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import InfrastructureListing from "./InfrastructureListing"

const Container = styled(Paper)`
  position: absolute;
  top: 10px;
  left: 10px;
  bottom: 10px;
  overflow-y: auto;
  max-width: 20%;
  background-color: white;
  padding: 1em;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

const AccordionContainer = styled("div")`
  padding: 1em 0;
`

const FilterAccordion = ({ title, children, ...props }) => (
  <Accordion elevation={3} {...props}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography>{title}</Typography>
    </AccordionSummary>
    <AccordionDetails>{children}</AccordionDetails>
  </Accordion>
)

export default function TabPanel({}) {
  return (
    <Container elevation={3}>
      <div>
        <Typography variant="h6" gutterBottom>
          Vätgas- och elinfrastruktur för sveriges kuster
        </Typography>
        <AccordionContainer>
          <FilterAccordion defaultExpanded title="Fasta installationer">
            <InfrastructureListing />
          </FilterAccordion>
          <FilterAccordion title="Scenarion">
            <Typography>What if...?</Typography>
          </FilterAccordion>
          <FilterAccordion title="Räkna">
            <Typography>1 + 1 = vätgas</Typography>
          </FilterAccordion>
        </AccordionContainer>
      </div>
      <Typography variant="caption">
        Copyright © <a href="https://ri.se">RISE</a> {new Date().getFullYear()}{" "}
        FEI v0.0.1
      </Typography>
    </Container>
  )
}
