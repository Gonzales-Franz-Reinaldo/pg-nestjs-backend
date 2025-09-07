import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MontosExcedentesController } from './montos_excedentes.controller';
import { MontosExcedentesService } from './montos_excedentes.service';
import { MontosExcedentes } from './entities/montos_excedentes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MontosExcedentes])],
  controllers: [MontosExcedentesController],
  providers: [MontosExcedentesService],
  exports: [MontosExcedentesService],
})
export class MontosExcedentesModule {}