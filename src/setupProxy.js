// For development only
const { createProxyMiddleware } = require("http-proxy-middleware");
module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "http://localhost:80",
      changeOrigin: true,
      ws: false,
    })
  );

  app.use(
    createProxyMiddleware("/api/ceto_ws", {
      target: "ws://localhost:80/",
      changeOrigin: true,
      ws: true,
    })
  );
};
