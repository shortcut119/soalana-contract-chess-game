type AsyncCallback = () => Promise<void> | void;

export class Lifecycle {
  private startupFn: AsyncCallback | null = null;
  private shutdownFn: AsyncCallback | null = null;
  private timers: Array<{ interval: number; callback: AsyncCallback }> = [];
  private running = false;
  private stopping = false;

  onStartup(callback: AsyncCallback) {
    this.startupFn = callback;
  }

  onShutdown(callback: AsyncCallback) {
    this.shutdownFn = callback;
  }

  every(intervalSeconds: number, callback: AsyncCallback) {
    this.timers.push({ interval: intervalSeconds * 1000, callback });
  }

  async run() {
    if (this.running) return;
    this.running = true;

    process.once("SIGINT", () => this.stop());
    process.once("SIGTERM", () => this.stop());

    if (this.startupFn) {
      await this.startupFn();
    }

    const handles = this.timers.map(({ interval, callback }) => {
      return setInterval(async () => {
        if (this.stopping) return;
        await callback();
      }, interval);
    });

    await new Promise<void>((resolve) => {
      const check = setInterval(() => {
        if (this.stopping) {
          clearInterval(check);
          resolve();
        }
      }, 250);
    });

    handles.forEach(clearInterval);
    if (this.shutdownFn) {
      await this.shutdownFn();
    }
  }

  stop() {
    this.stopping = true;
  }
}

