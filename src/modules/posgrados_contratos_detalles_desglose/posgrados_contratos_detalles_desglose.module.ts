import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosContratosDetallesDesgloseController } from './posgrados_contratos_detalles_desglose.controller';
import { PosgradosContratosDetallesDesgloseService } from './posgrados_contratos_detalles_desglose.service';
import { PosgradosContratosDetallesDesglose } from './entities/posgrados_contratos_detalles_desglose.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosContratosDetallesDesglose])],
  controllers: [PosgradosContratosDetallesDesgloseController],
  providers: [PosgradosContratosDetallesDesgloseService],
  exports: [PosgradosContratosDetallesDesgloseService],
})
export class PosgradosContratosDetallesDesgloseModule {}