import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmisionCedulasController } from './emision_cedulas.controller';
import { EmisionCedulasService } from './emision_cedulas.service';
import { EmisionCedulas } from './entities/emision_cedulas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EmisionCedulas])],
  controllers: [EmisionCedulasController],
  providers: [EmisionCedulasService],
  exports: [EmisionCedulasService],
})
export class EmisionCedulasModule {}