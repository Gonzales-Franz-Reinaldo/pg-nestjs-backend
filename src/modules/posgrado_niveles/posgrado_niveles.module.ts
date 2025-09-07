import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoNivelesController } from './posgrado_niveles.controller';
import { PosgradoNivelesService } from './posgrado_niveles.service';
import { PosgradoNiveles } from './entities/posgrado_niveles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoNiveles])],
  controllers: [PosgradoNivelesController],
  providers: [PosgradoNivelesService],
  exports: [PosgradoNivelesService],
})
export class PosgradoNivelesModule {}