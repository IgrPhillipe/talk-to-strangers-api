import { pubClient } from 'src/server';

export abstract class DefaultQueue<T extends { id: string }> {
  private queueKey: string;
  private mainQueue: Record<string, T> = {};

  constructor(queueKey: string) {
    this.queueKey = queueKey;
  }

  private readonly syncQueue = async () => {
    const previousQueue = await pubClient.get(this.queueKey);
    if (previousQueue) this.mainQueue = JSON.parse(previousQueue);
    else this.mainQueue = {};
  }

  public addUserToQueue = async (data: T) => {
    await this.syncQueue();
    this.mainQueue[data.id] = data;
    await pubClient.set(this.queueKey, JSON.stringify(this.mainQueue));
  }

  public removeUserFromQueue = async (id: string) => {
    await this.syncQueue();
    delete this.mainQueue[id];
    pubClient.set(this.queueKey, JSON.stringify(this.mainQueue));
  }
}
