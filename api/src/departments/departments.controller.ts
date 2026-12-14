import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UsePipes,
} from '@nestjs/common';
import * as Joi from 'joi';
import { JoiValidationPipe } from '../common/joi-validation.pipe';
import { DepartmentsService } from './departments.service';

const createSchema = Joi.object({
  organization_id: Joi.string().uuid().required(),
  parent_id: Joi.string().uuid().allow(null).optional(),
  name: Joi.string().max(255).required(),
  comment: Joi.string().allow('', null).optional(),
});

const updateSchema = Joi.object({
  parent_id: Joi.string().uuid().allow(null).optional(),
  name: Joi.string().max(255).optional(),
  comment: Joi.string().allow('', null).optional(),
}).min(1);

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly service: DepartmentsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @UsePipes(new JoiValidationPipe(createSchema))
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Patch(':id')
  @UsePipes(new JoiValidationPipe(updateSchema))
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
