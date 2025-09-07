import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasConceptosController } from './cuentas_conceptos.controller';
import { CuentasConceptosService } from './cuentas_conceptos.service';
import { CuentasConceptos } from './entities/cuentas_conceptos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CuentasConceptos])],
  controllers: [CuentasConceptosController],
  providers: [CuentasConceptosService],
  exports: [CuentasConceptosService],
})
export class CuentasConceptosModule {}