import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import styled from "styled-components/macro";
import { IconButton } from "../../common/buttons";
import { Grid } from "../../common/containers";
import { Input } from "../../common/input";
import Label from "../../common/input/Label";

type Props = {
  longitude?: number;
  latitude?: number;
  onLocationChanged: (longitude?: number, latitude?: number) => void;
};

const LocationInput = (props: Props) => {
  const { t } = useTranslation();

  return (
    <StyledGrid gap="lg" columnsTemplate="1fr 1fr 1fr">
      <div>
        <Label label={t("infrastructure.longitude")}>
          <Input
            type="number"
            value={props.longitude ?? ""}
            onChange={(event) =>
              props.onLocationChanged(
                parseFloat(event.target.value) || undefined,
                props.latitude
              )
            }
          />
        </Label>
      </div>
      <div>
        <Label label={t("infrastructure.latitude")}>
          <Input
            type="number"
            value={props.latitude ?? ""}
            onChange={(event) =>
              props.onLocationChanged(
                props.longitude,
                parseFloat(event.target.value) || undefined
              )
            }
          />
        </Label>
      </div>
      <div>
        <IconButton icon={faLocationDot} variant="primary">
          {t("infrastructure.addOnMap")}
        </IconButton>
      </div>
    </StyledGrid>
  );
};

const StyledGrid = styled(Grid)`
  align-items: flex-end;
`;

export default LocationInput;
