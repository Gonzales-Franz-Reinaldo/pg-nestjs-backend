import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiasController } from './dias.controller';
import { DiasService } from './dias.service';
import { Dias } from './entities/dias.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dias])],
  controllers: [DiasController],
  providers: [DiasService],
  exports: [DiasService],
})
export class DiasModule {}