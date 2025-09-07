import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosContratosController } from './posgrados_contratos.controller';
import { PosgradosContratosService } from './posgrados_contratos.service';
import { PosgradosContratos } from './entities/posgrados_contratos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosContratos])],
  controllers: [PosgradosContratosController],
  providers: [PosgradosContratosService],
  exports: [PosgradosContratosService],
})
export class PosgradosContratosModule {}