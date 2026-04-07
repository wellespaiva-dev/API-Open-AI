import Fastify from "fastify";
import cors from "@fastify/cors";
import { carsRouter } from "./modules/cars/cars.routes.js";

export const AppBuilder = async () => {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, { origin: true });

  app.get("/test", () => {
      return ({
        status: true,
        message: "Funcionou",
      });
    });

    app.register(carsRouter);

  return app;
};
