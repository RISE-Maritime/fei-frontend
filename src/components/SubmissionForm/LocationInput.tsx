import { useTranslation } from "react-i18next";
import { Button } from "../../common/buttons";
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
    <div>
      <div>
        <Label label="Longitude">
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
        <Label label="Latitude">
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
        <Button variant="primary">Välj i karta</Button>
      </div>
    </div>
  );
};

export default LocationInput;
