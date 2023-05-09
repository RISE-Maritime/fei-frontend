import { useTranslation } from "react-i18next"
import { Grid } from "../../common/containers"
import { Input } from "../../common/input"
import Label from "../../common/input/Label"

type Props = {
  website?: string
  onWebsiteChanged: (website?: string) => void
}

const WebsiteInput = (props: Props) => {
  const { t } = useTranslation()

  return (
    <Grid gap="lg" columnsTemplate="1fr 1fr">
      <Label label={t("infrastructure.website")}>
        <Input
          type="url"
          value={props.website ?? ""}
          onChange={event => props.onWebsiteChanged(event.target.value)}
        />
      </Label>
    </Grid>
  )
}

export default WebsiteInput
