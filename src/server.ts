import { AppBuilder } from "./app.js";
import { env } from "./config/env.js";

const bootstrap = async () => {;
  const app = await AppBuilder();

  try {
    app.listen({ port: env.PORT, host: "0.0.0.0" });
  } catch (err) {
    app.log.error(err, 'Falha ao iniciar o servidor');
    process.exit(1);
  }
}

void bootstrap();