import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModulosController } from './modulos.controller';
import { ModulosService } from './modulos.service';
import { Modulos } from './entities/modulos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Modulos])],
  controllers: [ModulosController],
  providers: [ModulosService],
  exports: [ModulosService],
})
export class ModulosModule {}