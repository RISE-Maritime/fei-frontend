export const getTypeName = ({ type, subtype }) => {
  return {
    electricity: {
      "land current": "Landström",
      charging: "Laddning",
    },
    hydrogen: {
      liquid: "Flytande vätgas",
      compressed: "Trycksatt vätgas",
    },
  }[type][subtype]
}
