import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SexosController } from './sexos.controller';
import { SexosService } from './sexos.service';
import { Sexos } from './entities/sexos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sexos])],
  controllers: [SexosController],
  providers: [SexosService],
  exports: [SexosService],
})
export class SexosModule {}