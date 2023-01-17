export const getWsBaseUrl = () => {
  const protocol =
    !process.env.NODE_ENV || process.env.NODE_ENV === "development"
      ? "ws"
      : "wss";

  return `${protocol}://${window.location.host}`;
};
