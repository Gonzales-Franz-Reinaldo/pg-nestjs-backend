import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasCargosConceptosPosgradosController } from './cuentas_cargos_conceptos_posgrados.controller';
import { CuentasCargosConceptosPosgradosService } from './cuentas_cargos_conceptos_posgrados.service';
import { CuentasCargosConceptosPosgrados } from './entities/cuentas_cargos_conceptos_posgrados.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CuentasCargosConceptosPosgrados])],
  controllers: [CuentasCargosConceptosPosgradosController],
  providers: [CuentasCargosConceptosPosgradosService],
  exports: [CuentasCargosConceptosPosgradosService],
})
export class CuentasCargosConceptosPosgradosModule {}