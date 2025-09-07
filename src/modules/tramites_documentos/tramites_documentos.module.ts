import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TramitesDocumentosController } from './tramites_documentos.controller';
import { TramitesDocumentosService } from './tramites_documentos.service';
import { TramitesDocumentos } from './entities/tramites_documentos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TramitesDocumentos])],
  controllers: [TramitesDocumentosController],
  providers: [TramitesDocumentosService],
  exports: [TramitesDocumentosService],
})
export class TramitesDocumentosModule {}