import React, { useEffect, useMemo, useState } from "react"

type LocationSelection = {
  onSelectCoordinates?: (lat?: number, lng?: number) => void
  cancelSelection?: () => void
  isSelectingLocation: boolean
  startSelection?: () => void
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

  useEffect(() => {
    setIsSelecting(false)
  }, [selectedLocation])

  const contextValue = useMemo(
    () => ({
      isSelectingLocation: isSelecting,
      setIsSelectingLocation: setIsSelecting,
      selectedLocation,
      startSelection: () => setIsSelecting(true),
      cancelSelection: () => {
        setSelectedLocation({})
        setIsSelecting(false)
      },
      onSelectCoordinates: (lat?: number, lng?: number) =>
        setSelectedLocation({ lat, lng }),
    }),
    [isSelecting, selectedLocation, setSelectedLocation, setIsSelecting]
  )

  return (
    <LocationSelectionContext.Provider value={contextValue}>
      {children}
    </LocationSelectionContext.Provider>
  )
}

export default LocationSelectionHandler
