import React, { useState } from "react"

type LocationSelection = {
  onSelectCoordinates?: (lat?: number, lng?: number) => void
  onCancel?: () => void
  isSelectingLocation: boolean
  selectedLocation?: {
    lat?: number
    lng?: number
  }
}

export const LocationSelectionContext = React.createContext<LocationSelection>({
  isSelectingLocation: false,
})

const LocationSelectionHandler = ({
  children,
}: {
  children?: React.ReactNode
}) => {
  const [selectedLocation, setSelectedLocation] = useState<
    LocationSelection["selectedLocation"]
  >({})
  const [isSelecting, setIsSelecting] = useState(false)

  const onCancel = () => {
    setSelectedLocation({})
    setIsSelecting(false)
  }

  return (
    <LocationSelectionContext.Provider
      value={{
        isSelectingLocation: isSelecting,
        selectedLocation,
        onCancel,
        onSelectCoordinates: (lat, lng) => setSelectedLocation({ lat, lng }),
      }}
    >
      {children}
    </LocationSelectionContext.Provider>
  )
}

export default LocationSelectionHandler
