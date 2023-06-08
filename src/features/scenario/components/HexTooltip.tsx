import styled from 'styled-components';
import { latLngToCell } from 'h3-js';
import useScenarioData, { H3CellAggregation } from '../hooks/useScenarioData';
import useActiveFunctions from '../../../components/Sidemenu/useActiveFunctions';
import { useTranslation } from 'react-i18next';

type Props = {
  lat: number | undefined;
  lng: number | undefined;
  x: number | undefined;
  y: number | undefined;
  setSelectedHex: (cellAggregation: H3CellAggregation | null) => void;
};

export default function HexTooltip({ lat, lng, x, y, setSelectedHex }: Props) {
  const { data } = useScenarioData();
  const { isIndexActive } = useActiveFunctions();
  const { t } = useTranslation();

  if (!isIndexActive(1)) return null;

  if (!lat || !lng || !x || !y) return null;

  const cell = latLngToCell(lat, lng, 6);
  const entry = data?.h3cells.find((e) => e.h3cell.includes(cell));

  if (!entry) {
    setSelectedHex(null);
    return null;
  }

  setSelectedHex(entry);

  return (
    <Popup x={x} y={y}>
      <Row>
        <Label>{t('scenario.energy')}:</Label>
        <Text>
          <b>{Math.round(entry.energy).toLocaleString(t('locale'))} kWh</b>
        </Text>
      </Row>
      {/* <Row>
        <Text>ÖVERSÄTT: C02</Text>
        <Text>
          <b>{Math.round(entry.carbonDioxide)}</b>
        </Text>
      </Row> */}
    </Popup>
  );
}

const Popup = styled.div<{ x: number; y: number }>`
  position: absolute;
  padding: ${({ theme }) => theme.spacing.xxs}
    ${({ theme }) => theme.spacing.xs};
  background-color: ${({ theme }) => theme.colors.greyDark};
  color: ${({ theme }) => theme.colors.white};
  z-index: ${({ theme }) => theme.zIndex.popover};
  pointer-events: none;
  left: ${({ x }) => x + 20}px;
  top: ${({ y }) => y + 20}px;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Text = styled.p`
  color: white;
  padding: 0;
  margin: 0;
`;

const Label = styled(Text)`
  margin-right: ${({ theme }) => theme.spacing.xs};
`;
