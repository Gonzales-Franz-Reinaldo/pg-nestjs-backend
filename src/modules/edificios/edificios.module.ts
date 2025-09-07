import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EdificiosController } from './edificios.controller';
import { EdificiosService } from './edificios.service';
import { Edificios } from './entities/edificios.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Edificios])],
  controllers: [EdificiosController],
  providers: [EdificiosService],
  exports: [EdificiosService],
})
export class EdificiosModule {}