import { useTranslation } from "react-i18next"
import { Grid } from "../../common/containers"
import { Input } from "../../common/input"
import Label from "../../common/input/Label"

type Props = {
  name?: string
  onNameChanged: (name?: string) => void
}

const NameInput = (props: Props) => {
  const { t } = useTranslation()

  return (
    <Grid gap="lg" columnsTemplate="1fr 1fr">
      <Label label={t("infrastructure.name")}>
        <Input
          value={props.name ?? ""}
          onChange={event => props.onNameChanged(event.target.value)}
        />
      </Label>
    </Grid>
  )
}

export default NameInput
