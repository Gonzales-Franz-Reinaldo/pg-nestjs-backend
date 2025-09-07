import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposAmbientesController } from './tipos_ambientes.controller';
import { TiposAmbientesService } from './tipos_ambientes.service';
import { TiposAmbientes } from './entities/tipos_ambientes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TiposAmbientes])],
  controllers: [TiposAmbientesController],
  providers: [TiposAmbientesService],
  exports: [TiposAmbientesService],
})
export class TiposAmbientesModule {}