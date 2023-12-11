import { TFunction } from 'i18next';
import { InfrastructureInstallation } from '../recoil/atoms';

export const unitForInstallationType = (
  type: InfrastructureInstallation['type'],
  subtype: InfrastructureInstallation['subtype'] | undefined,
  t: TFunction<'translation', undefined, 'translation'>
) => {
  const labelForType = {
    electricity: subtype === 'vessel' ? 'MWh' : 'MW',
    hydrogen:
      subtype === 'vessel'
        ? 'kgH2'
        : t('infrastructure.hydrogenCapacityPerDay'),
  }[type];

  return labelForType;
};
