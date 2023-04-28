import { CalculationVessel, VoyageData } from "../types/calculationTypes";

export const saveToLocalStorage = (
  type: "vessel" | "voyage",
  name: string,
  data: Partial<CalculationVessel> | VoyageData
) => {
  const existingDataJson = localStorage.getItem(type);
  const existingData = existingDataJson ? JSON.parse(existingDataJson) : {};
  existingData[name] = data;
  localStorage.setItem(type, JSON.stringify(existingData));
};

export const getAllFromLocalStorage = (type: "vessel" | "voyage") => {
  const jsonData = localStorage.getItem(type);
  if (jsonData) {
    const data = JSON.parse(jsonData);
    return Object.keys(data);
  }
};

export const getFromLocalStorage = (
  type: "vessel" | "voyage",
  name: string
) => {
  const dataJson = localStorage.getItem(type);
  if (dataJson) {
    const data = JSON.parse(dataJson);
    return data?.[name];
  }
};

export const deleteFromLocalStorage = (
  type: "vessel" | "voyage",
  name: string
) => {
  const dataJson = localStorage.getItem(type);
  if (dataJson) {
    const data = JSON.parse(dataJson);
    delete data[name];

    localStorage.setItem(type, JSON.stringify(data));
    return Object.keys(data);
  }
};
