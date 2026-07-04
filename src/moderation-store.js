import fs from "node:fs/promises";
import path from "node:path";

export class ModerationStore {
  constructor(filePath) {
    this.filePath = filePath;
  }

  async read() {
    try {
      const raw = await fs.readFile(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      if (error.code === "ENOENT") {
        return {};
      }
      throw error;
    }
  }

  async write(data) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  }

  async addWarning({ guildId, userId, moderatorId, reason }) {
    const data = await this.read();
    const guildWarnings = data[guildId] ?? {};
    const userWarnings = guildWarnings[userId] ?? [];
    const warning = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      moderatorId,
      reason,
      createdAt: new Date().toISOString(),
    };

    guildWarnings[userId] = [...userWarnings, warning];
    data[guildId] = guildWarnings;
    await this.write(data);
    return warning;
  }

  async listWarnings({ guildId, userId }) {
    const data = await this.read();
    return data[guildId]?.[userId] ?? [];
  }

  async clearWarnings({ guildId, userId }) {
    const data = await this.read();
    const previous = data[guildId]?.[userId]?.length ?? 0;

    if (data[guildId]) {
      delete data[guildId][userId];
      if (Object.keys(data[guildId]).length === 0) {
        delete data[guildId];
      }
      await this.write(data);
    }

    return previous;
  }
}
