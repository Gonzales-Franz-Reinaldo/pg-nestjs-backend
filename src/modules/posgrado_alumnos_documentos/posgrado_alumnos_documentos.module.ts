import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoAlumnosDocumentosController } from './posgrado_alumnos_documentos.controller';
import { PosgradoAlumnosDocumentosService } from './posgrado_alumnos_documentos.service';
import { PosgradoAlumnosDocumentos } from './entities/posgrado_alumnos_documentos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoAlumnosDocumentos])],
  controllers: [PosgradoAlumnosDocumentosController],
  providers: [PosgradoAlumnosDocumentosService],
  exports: [PosgradoAlumnosDocumentosService],
})
export class PosgradoAlumnosDocumentosModule {}