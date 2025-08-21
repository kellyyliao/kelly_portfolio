import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Since this is a static portfolio website, we don't need any additional routes
  // The static file serving is already handled by the Vite middleware
  const httpServer = createServer(app);
  return httpServer;
}
