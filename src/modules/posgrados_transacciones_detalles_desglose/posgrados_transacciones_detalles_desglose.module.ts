import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosTransaccionesDetallesDesgloseController } from './posgrados_transacciones_detalles_desglose.controller';
import { PosgradosTransaccionesDetallesDesgloseService } from './posgrados_transacciones_detalles_desglose.service';
import { PosgradosTransaccionesDetallesDesglose } from './entities/posgrados_transacciones_detalles_desglose.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosTransaccionesDetallesDesglose])],
  controllers: [PosgradosTransaccionesDetallesDesgloseController],
  providers: [PosgradosTransaccionesDetallesDesgloseService],
  exports: [PosgradosTransaccionesDetallesDesgloseService],
})
export class PosgradosTransaccionesDetallesDesgloseModule {}