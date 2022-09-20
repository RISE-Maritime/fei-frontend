import { useEffect, useState } from "react"
import { useRecoilValue, useSetRecoilState } from "recoil"
import {
  selectedInfrastructureState,
  selectedInfrastructureIndexState,
} from "../recoil/atoms"
import { Drawer, Box, Divider, IconButton, Typography } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"

export default function DescriptionDrawer({}) {
  const [open, setOpen] = useState(false)
  const setChosenInfrastructureIndex = useSetRecoilState(
    selectedInfrastructureIndexState
  )
  const chosenInfrastructure = useRecoilValue(selectedInfrastructureState)

  // Open when a infrastructure is chosen
  useEffect(() => {
    if (chosenInfrastructure) {
      setOpen(true)
    }
  }, [chosenInfrastructure])

  const handleDrawerClose = () => {
    setOpen(false)
    setChosenInfrastructureIndex(null)
  }

  return (
    <Drawer anchor="left" open={open} variant="persistent">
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
