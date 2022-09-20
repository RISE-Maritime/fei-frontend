import { atom, selector } from "recoil"

export const chosenInfrastructureIndexAtom = atom({
  key: "chosen-infrastructure-index-atom",
  default: null,
})

export const infrastructureAtom = atom({
  key: "infrastructure-atom",
  default: [],
})

export const chosenInfrastructureAtom = selector({
  key: "chosen-infrastructure",
  get: ({ get }) => {
    const infrastructure = get(infrastructureAtom)
    const chosenInfrastructureIndex = get(chosenInfrastructureIndexAtom)
    if (infrastructure && chosenInfrastructureIndex !== null) {
      return infrastructure[chosenInfrastructureIndex]
    } else {
      return null
    }
  },
})
