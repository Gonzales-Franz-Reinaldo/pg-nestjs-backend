import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_alumnos_documentos')
export class PosgradoAlumnosDocumentos {
  @PrimaryGeneratedColumn()
  id_posgrado_alumno_documento: number;

  @Column({ type: 'int', nullable: false })
  id_persona_alumno_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_nivel_academico_tramite_documento: number;

  @Column({ type: 'timestamp', nullable: true })
  fecha_subida: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  archivo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'N' })
  verificado: string | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_verificacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}