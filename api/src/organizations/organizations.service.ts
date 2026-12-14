import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class OrganizationsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query(
      `SELECT id, name, comment, created_at, updated_at
       FROM organizations
       WHERE deleted_at IS NULL
       ORDER BY created_at DESC`,
    );
    return rows;
  }

  async findOne(id: string) {
    const { rows } = await this.db.query(
      `SELECT id, name, comment, created_at, updated_at
       FROM organizations
       WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Organization not found');
    return rows[0];
  }

  async create(dto: { name: string; comment?: string }) {
    const { rows } = await this.db.query(
      `INSERT INTO organizations (name, comment)
       VALUES ($1, $2)
       RETURNING id, name, comment, created_at, updated_at`,
      [dto.name, dto.comment ?? null],
    );
    return rows[0];
  }

  async update(id: string, dto: { name?: string; comment?: string }) {
    const current = await this.findOne(id);
    const { rows } = await this.db.query(
      `UPDATE organizations
       SET name = $1, comment = $2, updated_at = now()
       WHERE id = $3 AND deleted_at IS NULL
       RETURNING id, name, comment, created_at, updated_at`,
      [dto.name ?? current.name, dto.comment ?? current.comment, id],
    );
    return rows[0];
  }

  async softDelete(id: string) {
    const { rows } = await this.db.query(
      `UPDATE organizations
       SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Organization not found');
    return { deleted: true, id };
  }
}
