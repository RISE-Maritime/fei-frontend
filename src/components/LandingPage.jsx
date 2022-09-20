import { useQuery } from "@tanstack/react-query"
import "maplibre-gl/dist/maplibre-gl.css"
import * as React from "react"
import { useSetRecoilState } from "recoil"
import { infrastructureState } from "../recoil/atoms"
import InfrastructureInsight from "./InfrastructureInsight"
import Map from "./Map"

const LandingPage = () => {
  const setInfrastructure = useSetRecoilState(infrastructureState)
  const { isLoading, isError, data, error } = useQuery(
    ["all_infrastructure"],
    () => fetch("/api/approved_infrastructure").then(res => res.json())
  )

  React.useEffect(() => {
    setInfrastructure(data)
  }, [data, setInfrastructure])

  if (isLoading) {
    return <h1>Loading ...</h1>
  }
  if (isError) {
    return <h1>Error: {error}</h1>
  }

  return (
    <>
      <Map infrastructure={data} />
      <InfrastructureInsight />
    </>
  )
}

export default LandingPage
