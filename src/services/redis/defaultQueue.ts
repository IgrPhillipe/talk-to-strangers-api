import { pubClient } from 'src/server';

export abstract class DefaultQueue<T extends { id: string }> {
  private queueKey: string;
  private mainQueue: Array<T> = [];

  constructor(queueKey: string) {
    this.queueKey = queueKey;
  }

  public getQueue = async () => {
    await this.syncQueue();
    return this.mainQueue;
  };

  private readonly syncQueue = async () => {
    const previousQueue = await pubClient.get(this.queueKey);
    if (previousQueue) this.mainQueue = JSON.parse(previousQueue);
    else this.mainQueue = [];
  };

  public addToQueue = async (data: T) => {
    await this.syncQueue();
    this.mainQueue.push(data);
    await pubClient.set(this.queueKey, JSON.stringify(this.mainQueue));
  };

  public removeFromQueue = async (id: string) => {
    await this.syncQueue();
    this.mainQueue = this.mainQueue.filter((item) => item.id !== id);
    pubClient.set(this.queueKey, JSON.stringify(this.mainQueue));
  };
}
