import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class PositionsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query(
      `SELECT id, name, created_at, updated_at
       FROM positions
       WHERE deleted_at IS NULL
       ORDER BY created_at DESC`,
    );
    return rows;
  }

  async findOne(id: string) {
    const { rows } = await this.db.query(
      `SELECT id, name, created_at, updated_at
       FROM positions
       WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Position not found');
    return rows[0];
  }

  async create(dto: { name: string }) {
    const { rows } = await this.db.query(
      `INSERT INTO positions (name)
       VALUES ($1)
       RETURNING id, name, created_at, updated_at`,
      [dto.name],
    );
    return rows[0];
  }

  async update(id: string, dto: { name?: string }) {
    const current = await this.findOne(id);
    const { rows } = await this.db.query(
      `UPDATE positions
       SET name = $1, updated_at = now()
       WHERE id = $2 AND deleted_at IS NULL
       RETURNING id, name, created_at, updated_at`,
      [dto.name ?? current.name, id],
    );
    return rows[0];
  }

  async softDelete(id: string) {
    const { rows } = await this.db.query(
      `UPDATE positions
       SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Position not found');
    return { deleted: true, id };
  }
}
