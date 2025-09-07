import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposPersonasController } from './tipos_personas.controller';
import { TiposPersonasService } from './tipos_personas.service';
import { TiposPersonas } from './entities/tipos_personas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TiposPersonas])],
  controllers: [TiposPersonasController],
  providers: [TiposPersonasService],
  exports: [TiposPersonasService],
})
export class TiposPersonasModule {}