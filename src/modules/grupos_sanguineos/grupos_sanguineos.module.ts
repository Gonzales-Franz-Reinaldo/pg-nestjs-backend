import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GruposSanguineosController } from './grupos_sanguineos.controller';
import { GruposSanguineosService } from './grupos_sanguineos.service';
import { GruposSanguineos } from './entities/grupos_sanguineos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GruposSanguineos])],
  controllers: [GruposSanguineosController],
  providers: [GruposSanguineosService],
  exports: [GruposSanguineosService],
})
export class GruposSanguineosModule {}