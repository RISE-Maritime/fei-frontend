import { atom } from "recoil"

export const infrastructureState = atom({
  key: "infrastructure-atom",
  default: {} as any,
})
