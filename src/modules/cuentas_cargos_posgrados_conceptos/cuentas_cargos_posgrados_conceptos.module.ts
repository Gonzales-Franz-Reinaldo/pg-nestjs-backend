import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasCargosPosgradosConceptosController } from './cuentas_cargos_posgrados_conceptos.controller';
import { CuentasCargosPosgradosConceptosService } from './cuentas_cargos_posgrados_conceptos.service';
import { CuentasCargosPosgradosConceptos } from './entities/cuentas_cargos_posgrados_conceptos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CuentasCargosPosgradosConceptos])],
  controllers: [CuentasCargosPosgradosConceptosController],
  providers: [CuentasCargosPosgradosConceptosService],
  exports: [CuentasCargosPosgradosConceptosService],
})
export class CuentasCargosPosgradosConceptosModule {}