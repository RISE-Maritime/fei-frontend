import CloseIcon from "@mui/icons-material/Close"
import { Box, Divider, Drawer, IconButton, Typography } from "@mui/material"
import { useRecoilValue, useSetRecoilState } from "recoil"
import {
  selectedInfrastructureIndexState,
  selectedInfrastructureState,
} from "../recoil/atoms"

export default function DescriptionDrawer({}) {
  const setChosenInfrastructureIndex = useSetRecoilState(
    selectedInfrastructureIndexState
  )
  const chosenInfrastructure = useRecoilValue(selectedInfrastructureState)

  const handleDrawerClose = () => {
    setChosenInfrastructureIndex(null)
  }

  return (
    <Drawer anchor="right" open={!!chosenInfrastructure} variant="persistent">
      <Box sx={{ minWidth: 200, padding: "10px" }}>
        <Typography sx={{ fontSize: 16 }} color="text.primary" gutterBottom>
          Description
        </Typography>
        <IconButton
          size="small"
          onClick={handleDrawerClose}
          sx={{ position: "absolute", right: "1px", top: "4px" }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />
      <Box sx={{ padding: "10px" }}>
        {chosenInfrastructure && (
          <Box>
            <Typography variant="caption">Name</Typography>
            <Typography variant="button" display="block">
              {chosenInfrastructure.name}
            </Typography>

            <Typography variant="caption" gutterBottom>
              Capacity
            </Typography>
            <Typography variant="body2">
              {chosenInfrastructure.capacity}
            </Typography>

            <Typography variant="caption">Operational</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.operational ? "Yes" : "No"}
            </Typography>

            <Typography variant="caption">Public</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.public ? "Yes" : "No"}
            </Typography>

            <Typography variant="caption">Operational from year</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.operational_from_year}
            </Typography>

            <Typography variant="caption">Type</Typography>
            <Typography variant="body2">{chosenInfrastructure.type}</Typography>

            <Typography variant="caption">Subtype</Typography>
            <Typography variant="body2">
              {chosenInfrastructure.subtype}
            </Typography>

            {chosenInfrastructure.website && (
              <>
                <Typography variant="caption">Website</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.website}
                </Typography>
              </>
            )}

            {chosenInfrastructure.email && (
              <>
                <Typography variant="caption">Email</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.email}
                </Typography>
              </>
            )}

            {chosenInfrastructure.telephone && (
              <>
                <Typography variant="caption">Telephone</Typography>
                <Typography variant="body2">
                  {chosenInfrastructure.telephone}
                </Typography>
              </>
            )}
          </Box>
        )}
      </Box>
    </Drawer>
  )
}
