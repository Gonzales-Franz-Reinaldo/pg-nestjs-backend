import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProvinciasController } from './provincias.controller';
import { ProvinciasService } from './provincias.service';
import { Provincias } from './entities/provincias.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Provincias])],
  controllers: [ProvinciasController],
  providers: [ProvinciasService],
  exports: [ProvinciasService],
})
export class ProvinciasModule {}