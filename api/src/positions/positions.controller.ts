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
import { PositionsService } from './positions.service';

const createSchema = Joi.object({
  name: Joi.string().max(255).required(),
});

const updateSchema = Joi.object({
  name: Joi.string().max(255).optional(),
}).min(1);

@Controller('positions')
export class PositionsController {
  constructor(private readonly service: PositionsService) {}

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
  create(@Body() body: { name: string }) {
    return this.service.create(body);
  }

  @Patch(':id')
  @UsePipes(new JoiValidationPipe(updateSchema))
  update(@Param('id') id: string, @Body() body: { name?: string }) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
