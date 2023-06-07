import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { Select } from '../../../common/input';
import Label from '../../../common/input/Label';
import useScenarioData, { PAST_MONTHS } from '../hooks/useScenarioData';
import useSelectShipCategory from '../hooks/useSelectShipCategory';
import { Header } from '../../../common/text';

export default function Scenario({}) {
  const { data, isLoading } = useScenarioData();

  const { t } = useTranslation();

  const { getSelectedShipCategory, selectShipCategory } =
    useSelectShipCategory();

  const shipCategory = getSelectedShipCategory();

  return (
    <Container>
      <StyledHeader type="h3">
        {t('scenario.pastMonths', { count: PAST_MONTHS })}
      </StyledHeader>
      <Label label={t('scenario.shipCategoriesLabel')}>
        <Select
          side="bottom"
          items={[
            {
              key: 'high_speed_crafts',
              name: t('scenario.shipCategories.highSpeedCrafts'),
            },
            {
              key: 'special_crafts',
              name: t('scenario.shipCategories.specialCrafts'),
            },
            { key: 'passenger', name: t('scenario.shipCategories.passenger') },
            {
              key: 'general_cargo',
              name: t('scenario.shipCategories.generalCargo'),
            },
            { key: 'tanker', name: t('scenario.shipCategories.tanker') },
            { key: 'misc', name: t('scenario.shipCategories.misc') },
            { key: 'all', name: t('scenario.shipCategories.all') },
          ]}
          selectedItem={shipCategory ?? 'all'}
          onChange={selectShipCategory}
        />
      </Label>
      {isLoading && <p>{t('scenario.loading')}</p>}
      {!isLoading && (
        <p>
          <b>{t('scenario.totalEnergy')}: </b>
          {Math.round((data?.totalEnergy || 0) / 1000)} MWh
        </p>
      )}
    </Container>
  );
}

const Container = styled.section`
  margin: 1em 0;
`;

const StyledHeader = styled(Header)`
  padding-bottom: ${({ theme }) => theme.spacing.sm};
`;
