import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PisosController } from './pisos.controller';
import { PisosService } from './pisos.service';
import { Pisos } from './entities/pisos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pisos])],
  controllers: [PisosController],
  providers: [PisosService],
  exports: [PisosService],
})
export class PisosModule {}