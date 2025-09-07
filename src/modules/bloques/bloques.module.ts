import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BloquesController } from './bloques.controller';
import { BloquesService } from './bloques.service';
import { Bloques } from './entities/bloques.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Bloques])],
  controllers: [BloquesController],
  providers: [BloquesService],
  exports: [BloquesService],
})
export class BloquesModule {}