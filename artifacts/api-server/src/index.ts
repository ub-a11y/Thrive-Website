import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
import helmet from "helmet";
import { registerRoutes } from "./routes/routes";
import { serveStatic } from "./static";

const app = express();
app.set("trust proxy", 1);

const isDev = process.env.NODE_ENV !== "production";
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: isDev
        ? ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://assets.calendly.com"]
        : ["'self'", "'unsafe-inline'", "https://assets.calendly.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://assets.calendly.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "blob:"],
      connectSrc: ["'self'", "https://*.calendly.com", "https://calendly.com", ...(isDev ? ["ws:", "wss:"] : [])],
      frameSrc: ["'self'", "https://calendly.com", "https://*.calendly.com"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));
app.use(compression());

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).send("ok");
});

(async () => {
  await registerRoutes(app);

  if (!isDev) {
    serveStatic(app);
  }

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    console.error(err);
  });

  const port = Number(process.env.PORT || 3001);
  app.listen(port, "0.0.0.0", () => {
    console.log(`[api-server] listening on http://0.0.0.0:${port}`);
  });
})();
