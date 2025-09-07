import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HorasClasesController } from './horas_clases.controller';
import { HorasClasesService } from './horas_clases.service';
import { HorasClases } from './entities/horas_clases.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HorasClases])],
  controllers: [HorasClasesController],
  providers: [HorasClasesService],
  exports: [HorasClasesService],
})
export class HorasClasesModule {}