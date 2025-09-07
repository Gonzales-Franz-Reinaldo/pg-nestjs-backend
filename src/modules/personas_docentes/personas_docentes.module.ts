import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasDocentesController } from './personas_docentes.controller';
import { PersonasDocentesService } from './personas_docentes.service';
import { PersonasDocentes } from './entities/personas_docentes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasDocentes])],
  controllers: [PersonasDocentesController],
  providers: [PersonasDocentesService],
  exports: [PersonasDocentesService],
})
export class PersonasDocentesModule {}