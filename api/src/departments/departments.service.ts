import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class DepartmentsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query(
      `SELECT id, organization_id, parent_id, name, comment, created_at, updated_at
       FROM departments
       WHERE deleted_at IS NULL
       ORDER BY created_at DESC`,
    );
    return rows;
  }

  async findOne(id: string) {
    const { rows } = await this.db.query(
      `SELECT id, organization_id, parent_id, name, comment, created_at, updated_at
       FROM departments
       WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Department not found');
    return rows[0];
  }

  async create(dto: {
    organization_id: string;
    parent_id?: string | null;
    name: string;
    comment?: string;
  }) {
    if (dto.parent_id && dto.parent_id === dto.organization_id) {
      throw new BadRequestException('Invalid parent');
    }
    const { rows } = await this.db.query(
      `INSERT INTO departments (organization_id, parent_id, name, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING id, organization_id, parent_id, name, comment, created_at, updated_at`,
      [dto.organization_id, dto.parent_id ?? null, dto.name, dto.comment ?? null],
    );
    return rows[0];
  }

  async update(
    id: string,
    dto: { parent_id?: string | null; name?: string; comment?: string },
  ) {
    const current = await this.findOne(id);
    const { rows } = await this.db.query(
      `UPDATE departments
       SET parent_id = $1, name = $2, comment = $3, updated_at = now()
       WHERE id = $4 AND deleted_at IS NULL
       RETURNING id, organization_id, parent_id, name, comment, created_at, updated_at`,
      [
        dto.parent_id !== undefined ? dto.parent_id : current.parent_id,
        dto.name ?? current.name,
        dto.comment ?? current.comment,
        id,
      ],
    );
    return rows[0];
  }

  async softDelete(id: string) {
    const { rows } = await this.db.query(
      `UPDATE departments
       SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException('Department not found');
    return { deleted: true, id };
  }
}
