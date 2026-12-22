import "reflect-metadata";
import { mkdirSync } from "node:fs";
import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import express from "express";
import { AppModule } from "./app.module";
import { getUploadDirectory } from "./common/upload-directory";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { validateEnv, appConfig } from "./config/app.config";

async function bootstrap(): Promise<void> {
  // Validate environment early
  validateEnv();

  const app = await NestFactory.create(AppModule, { bufferLogs: false });
  const config = app.get(ConfigService);

  const port = config.get<number>("app.port", 4000);
  const apiPrefix = config.get<string>("app.apiPrefix", "api");
  const apiVersion = config.get<number>("app.apiVersion", 1);
  const corsOrigins = config.get<string[]>("app.corsOrigins", []);
  const nodeEnv = config.get<string>("app.nodeEnv", "development");
  const uploadDirectory = getUploadDirectory();

  app.use(helmet());
  mkdirSync(uploadDirectory, { recursive: true });
  app.use(
    "/uploads",
    express.static(uploadDirectory, {
      dotfiles: "deny",
      index: false,
      maxAge: "1y",
      immutable: true,
      setHeaders: (response) => {
        response.setHeader("X-Content-Type-Options", "nosniff");
        response.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
      },
    }),
  );

  // Only the explicitly configured website/admin origins may call this API.
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    methods: ["GET", "HEAD", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  // Every route lives under /<apiPrefix>/v<apiVersion> so the contract can
  // evolve without breaking the two frontends.
  app.setGlobalPrefix(`${apiPrefix}/v${apiVersion}`);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.useGlobalFilters(new AllExceptionsFilter());

  // Swagger documentation (only in non-production environments)
  if (nodeEnv !== "production") {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("Qubic International Travel API")
      .setDescription("REST API for the public website and admin panel")
      .setVersion("1.0")
      .addTag("health", "Health check endpoints")
      .addTag("auth", "Authentication endpoints")
      .addTag("services", "Travel services")
      .addTag("destinations", "Travel destinations")
      .addTag("guides", "Visa guides and articles")
      .addTag("pages", "Content pages")
      .addTag("faqs", "Frequently asked questions")
      .addTag("testimonials", "Customer testimonials")
      .addTag("settings", "Site settings")
      .addTag("inquiries", "Customer inquiries")
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${apiPrefix}/v${apiVersion}/docs`, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: "alpha",
        operationsSorter: "alpha",
      },
    });
  }

  app.enableShutdownHooks();

  await app.listen(port, "0.0.0.0");

  const logger = new Logger("Bootstrap");
  logger.log(
    `API ready on http://localhost:${port}/${apiPrefix}/v${apiVersion}`,
  );
  logger.log(
    `Health check: http://localhost:${port}/${apiPrefix}/v${apiVersion}/health`,
  );
  if (nodeEnv !== "production") {
    logger.log(
      `Swagger docs: http://localhost:${port}/${apiPrefix}/v${apiVersion}/docs`,
    );
  }
  logger.log(`CORS origins: ${corsOrigins.join(", ")}`);
}

void bootstrap();
