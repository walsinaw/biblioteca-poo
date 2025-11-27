import fs from 'node:fs';
import path from 'node:path';

export class FileDB<T extends { id: string }> {

  constructor(private file: string) {}

  private ensure() {
    const dir = path.dirname(this.file);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(this.file)) {
      fs.writeFileSync(this.file, '[]', 'utf-8');
    }
  }

  private safeReadRaw(): string {
    this.ensure();
    try {
      return fs.readFileSync(this.file, 'utf-8');
    } catch {
      return '[]'; 
    }
  }

  readAll(): T[] {
    const raw = this.safeReadRaw().trim();

    if (raw === '') {
      this.writeAll([] as any);
      return [] as T[];
    }

    try {
      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed)) return parsed as T[];

      this.writeAll([] as any);
      return [] as T[];

    } catch {
      this.writeAll([] as any);
      return [] as T[];
    }
  }

  writeAll(items: T[]) {
    this.ensure();
    const tmp = this.file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(items, null, 2), 'utf-8');
    fs.renameSync(tmp, this.file);
  }
}
