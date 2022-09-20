import { atom, selector } from "recoil"

export const selectedInfrastructureIndexState = atom({
  key: "chosen-infrastructure-index-atom",
  default: null,
})

export const infrastructureState = atom({
  key: "infrastructure-atom",
  default: [],
})

export const selectedInfrastructureState = selector({
  key: "chosen-infrastructure",
  get: ({ get }) => {
    const infrastructure = get(infrastructureState)
    const chosenInfrastructureIndex = get(selectedInfrastructureIndexState)
    if (infrastructure && chosenInfrastructureIndex !== null) {
      return infrastructure[chosenInfrastructureIndex]
    } else {
      return null
    }
  },
})
