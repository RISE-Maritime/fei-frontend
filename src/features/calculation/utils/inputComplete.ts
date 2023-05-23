import { CalculationVessel, VoyageLeg } from "../types/calculationTypes";

const inputComplete = (
  simple: boolean,
  vessel: Partial<CalculationVessel>,
  voyage?: Array<Partial<VoyageLeg>>
) => {
  let simpleDone =
    simple &&
    vessel.average_fuel_consumption_lpnm != null &&
    vessel.propulsion_engine_fuel_type != null &&
    vessel.propulsion_power_kw != null;

  if (voyage) {
    simpleDone =
      simpleDone &&
      voyage.length > 0 &&
      voyage.every((leg) => leg.length != null && !Number.isNaN(leg.length));
  }

  let fullCalculationDone =
    !simple &&
    !!vessel.beam &&
    !!vessel.design_draft &&
    !!vessel.design_speed &&
    !!vessel.length &&
    !!vessel.number_of_propulsion_engines &&
    !!vessel.propulsion_engine_age &&
    !!vessel.propulsion_engine_power &&
    !!vessel.propulsion_engine_type &&
    !!vessel.propulsion_engine_fuel_type &&
    !!vessel.type &&
    !!vessel.size;

  if (voyage) {
    fullCalculationDone =
      fullCalculationDone &&
      voyage.length > 0 &&
      voyage.every(
        (leg) => leg.depth != null && leg.length != null && leg.speed != null
      );
  }

  return { simpleDone, fullCalculationDone };
};

export default inputComplete;
