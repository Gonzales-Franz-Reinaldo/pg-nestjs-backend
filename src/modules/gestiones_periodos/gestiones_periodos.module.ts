import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GestionesPeriodosController } from './gestiones_periodos.controller';
import { GestionesPeriodosService } from './gestiones_periodos.service';
import { GestionesPeriodos } from './entities/gestiones_periodos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GestionesPeriodos])],
  controllers: [GestionesPeriodosController],
  providers: [GestionesPeriodosService],
  exports: [GestionesPeriodosService],
})
export class GestionesPeriodosModule {}