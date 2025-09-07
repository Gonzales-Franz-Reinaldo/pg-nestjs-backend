import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosContratosDetallesController } from './posgrados_contratos_detalles.controller';
import { PosgradosContratosDetallesService } from './posgrados_contratos_detalles.service';
import { PosgradosContratosDetalles } from './entities/posgrados_contratos_detalles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosContratosDetalles])],
  controllers: [PosgradosContratosDetallesController],
  providers: [PosgradosContratosDetallesService],
  exports: [PosgradosContratosDetallesService],
})
export class PosgradosContratosDetallesModule {}