import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('niveles_academicos_tramites_documentos')
export class NivelesAcademicosTramitesDocumentos {
  @PrimaryGeneratedColumn()
  id_nivel_academico_tramite_documento: number;

  @Column({ type: 'int', nullable: false })
  id_nivel_academico: number;

  @Column({ type: 'int', nullable: false })
  id_tramite_documento: number;

  @Column({ type: 'timestamp', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}