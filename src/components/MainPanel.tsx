import {
  Paper,
  Typography,
  styled,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionProps,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InfrastructureListing from "./InfrastructureListing";
import Calculation from "../features/calculation/Components";
import { useTranslation } from "react-i18next";

const Container = styled(Paper)`
  overflow-y: auto;
  background-color: white;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1em;
`;

const AccordionContainer = styled("div")`
  padding: 1em 0;
`;

interface Props extends AccordionProps {
  title: string;
}

const FilterAccordion: React.FC<Props> = ({ title, children, ...props }) => (
  <Accordion elevation={3} {...props}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography>{title}</Typography>
    </AccordionSummary>
    <AccordionDetails>{children}</AccordionDetails>
  </Accordion>
);

export default function TabPanel() {
  const { t } = useTranslation();
  return (
    <Container elevation={3}>
      <div>
        <Typography variant="h6" gutterBottom>
          {t("mainPanel.header")}
        </Typography>
        <AccordionContainer>
          <FilterAccordion defaultExpanded title="Fasta installationer">
            <InfrastructureListing />
          </FilterAccordion>
          <FilterAccordion title="Scenarion">
            <Typography>What if...?</Typography>
          </FilterAccordion>
          <FilterAccordion title={t("mainPanel.actions.count", "Räkna")}>
            <Calculation />
          </FilterAccordion>
        </AccordionContainer>
      </div>
      <Typography variant="caption">
        Copyright © <a href="https://ri.se">RISE</a> {new Date().getFullYear()}{" "}
        FEI v0.0.2
      </Typography>
    </Container>
  );
}
