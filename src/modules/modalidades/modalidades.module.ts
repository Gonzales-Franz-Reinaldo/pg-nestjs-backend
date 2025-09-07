import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModalidadesController } from './modalidades.controller';
import { ModalidadesService } from './modalidades.service';
import { Modalidades } from './entities/modalidades.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Modalidades])],
  controllers: [ModalidadesController],
  providers: [ModalidadesService],
  exports: [ModalidadesService],
})
export class ModalidadesModule {}