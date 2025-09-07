import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosTransaccionesController } from './posgrados_transacciones.controller';
import { PosgradosTransaccionesService } from './posgrados_transacciones.service';
import { PosgradosTransacciones } from './entities/posgrados_transacciones.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosTransacciones])],
  controllers: [PosgradosTransaccionesController],
  providers: [PosgradosTransaccionesService],
  exports: [PosgradosTransaccionesService],
})
export class PosgradosTransaccionesModule {}