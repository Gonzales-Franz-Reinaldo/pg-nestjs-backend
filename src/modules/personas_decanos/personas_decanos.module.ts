import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasDecanosController } from './personas_decanos.controller';
import { PersonasDecanosService } from './personas_decanos.service';
import { PersonasDecanos } from './entities/personas_decanos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasDecanos])],
  controllers: [PersonasDecanosController],
  providers: [PersonasDecanosService],
  exports: [PersonasDecanosService],
})
export class PersonasDecanosModule {}