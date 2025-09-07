import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExtractosBancariosController } from './extractos_bancarios.controller';
import { ExtractosBancariosService } from './extractos_bancarios.service';
import { ExtractosBancarios } from './entities/extractos_bancarios.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ExtractosBancarios])],
  controllers: [ExtractosBancariosController],
  providers: [ExtractosBancariosService],
  exports: [ExtractosBancariosService],
})
export class ExtractosBancariosModule {}