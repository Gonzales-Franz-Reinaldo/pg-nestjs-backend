import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosTransaccionesDetallesController } from './posgrados_transacciones_detalles.controller';
import { PosgradosTransaccionesDetallesService } from './posgrados_transacciones_detalles.service';
import { PosgradosTransaccionesDetalles } from './entities/posgrados_transacciones_detalles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosTransaccionesDetalles])],
  controllers: [PosgradosTransaccionesDetallesController],
  providers: [PosgradosTransaccionesDetallesService],
  exports: [PosgradosTransaccionesDetallesService],
})
export class PosgradosTransaccionesDetallesModule {}