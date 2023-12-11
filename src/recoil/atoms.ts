import { atom } from "recoil";

export type InfrastructureInstallation = {
  approved: boolean;
  capacity: number;
  email: string;
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  operational: boolean;
  operational_from_year: number;
  public: boolean;
  subtype: "liquid" | "compressed" | "charging" | "land current" | "vessel";
  telephone: string;
  type: "hydrogen" | "electricity";
  website: string;
};

export const infrastructureState = atom({
  key: "infrastructure-atom",
  default: {} as { [key: string]: InfrastructureInstallation },
});
