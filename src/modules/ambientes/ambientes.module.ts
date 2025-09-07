import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AmbientesController } from './ambientes.controller';
import { AmbientesService } from './ambientes.service';
import { Ambientes } from './entities/ambientes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ambientes])],
  controllers: [AmbientesController],
  providers: [AmbientesService],
  exports: [AmbientesService],
})
export class AmbientesModule {}