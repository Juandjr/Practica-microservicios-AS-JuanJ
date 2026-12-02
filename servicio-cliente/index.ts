import fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { sequelize } from "./src/config/database";
import { clienteRouter } from "./src/routes/cliente.router";

const PORT = Number(process.env.PORT) || 3001;
const app = fastify({
  logger: true,
});

app.register(swagger, {
  openapi: {
    info: {
      title: "Servicio de clientes",
      description: "API para consultar y administrar clientes",
      version: "1.0.0",
    },
  },
});
app.register(swaggerUi, {
  routePrefix: "/docs/clientes",
});
app.register(clienteRouter, { prefix: "/api" });

const iniciar = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await app.listen({
      port: PORT,
      host: "0.0.0.0",
    });
    console.log("El microservicio cliente ejecutando en el puerto: " + PORT);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

iniciar();
