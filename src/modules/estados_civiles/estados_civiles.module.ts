import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstadosCivilesController } from './estados_civiles.controller';
import { EstadosCivilesService } from './estados_civiles.service';
import { EstadosCiviles } from './entities/estados_civiles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstadosCiviles])],
  controllers: [EstadosCivilesController],
  providers: [EstadosCivilesService],
  exports: [EstadosCivilesService],
})
export class EstadosCivilesModule {}