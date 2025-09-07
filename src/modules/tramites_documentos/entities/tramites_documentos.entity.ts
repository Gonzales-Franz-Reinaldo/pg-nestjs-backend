import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('tramites_documentos')
export class TramitesDocumentos {
  @PrimaryGeneratedColumn()
  id_tramite_documento: number;

  @Column({ type: 'varchar', nullable: true, length: 80 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 250 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}