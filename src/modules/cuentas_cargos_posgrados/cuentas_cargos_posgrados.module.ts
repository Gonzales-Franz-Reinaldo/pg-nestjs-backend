import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasCargosPosgradosController } from './cuentas_cargos_posgrados.controller';
import { CuentasCargosPosgradosService } from './cuentas_cargos_posgrados.service';
import { CuentasCargosPosgrados } from './entities/cuentas_cargos_posgrados.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CuentasCargosPosgrados])],
  controllers: [CuentasCargosPosgradosController],
  providers: [CuentasCargosPosgradosService],
  exports: [CuentasCargosPosgradosService],
})
export class CuentasCargosPosgradosModule {}