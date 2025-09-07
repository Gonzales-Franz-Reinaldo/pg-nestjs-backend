import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradosProgramasController } from './posgrados_programas.controller';
import { PosgradosProgramasService } from './posgrados_programas.service';
import { PosgradosProgramas } from './entities/posgrados_programas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradosProgramas])],
  controllers: [PosgradosProgramasController],
  providers: [PosgradosProgramasService],
  exports: [PosgradosProgramasService],
})
export class PosgradosProgramasModule {}