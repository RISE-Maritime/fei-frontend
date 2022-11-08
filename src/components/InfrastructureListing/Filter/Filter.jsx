import {
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Modal,
  Paper,
  Popover,
  styled,
  TextField,
} from "@mui/material"
import { Search, FilterList } from "@mui/icons-material"
import { useState } from "react"
import { useRef } from "react"

const Container = styled("div")`
  position: relative;
`

const FilterContainer = styled(Paper)`
  padding: 1em;
`

export default function Filter() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef()
  return (
    <Container>
      <Button
        ref={buttonRef}
        color="text"
        onClick={() => setOpen(!open)}
        startIcon={<FilterList />}
      >
        Filter
      </Button>
      <Popover
        anchorEl={buttonRef.current}
        open={open}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        onClose={() => setOpen(false)}
      >
        <FilterContainer elevation={3}>
          <TextField
            variant="standard"
            placeholder="Filtrera"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          <List>
            <ListItemButton>
              <ListItemText primary="Vätgas" />
            </ListItemButton>
            <List component="div" disablePadding>
              <ListItemButton>
                <ListItemText primary="Flytande" />
              </ListItemButton>
              <ListItemButton>
                <ListItemText primary="Trycksatt" />
              </ListItemButton>
            </List>
            <ListItemButton>
              <ListItemText primary="Electricitet" />
            </ListItemButton>
          </List>
        </FilterContainer>
      </Popover>
    </Container>
  )
}
