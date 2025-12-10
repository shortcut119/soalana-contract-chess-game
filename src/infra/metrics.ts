import express from "express";
import client from "prom-client";

export class Metrics {
  private readonly registry = new client.Registry();
  private readonly app = express();
  private server?: ReturnType<typeof this.app.listen>;

  constructor(port: number) {
    client.collectDefaultMetrics({ register: this.registry });
    this.app.get("/metrics", async (_req, res) => {
      res.set("Content-Type", this.registry.contentType);
      res.end(await this.registry.metrics());
    });
    this.server = this.app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.info(`Metrics server listening on ${port}`);
    });
  }

  stop() {
    this.server?.close();
  }
}

