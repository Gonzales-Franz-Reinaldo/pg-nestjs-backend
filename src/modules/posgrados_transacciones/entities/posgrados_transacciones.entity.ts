import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_transacciones')
export class PosgradosTransacciones {
  @PrimaryGeneratedColumn()
  id_posgrado_transaccion: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_contrato: number;

  @Column({ type: 'int', nullable: false })
  id_persona_alumno_posgrado: number;

  @Column({ type: 'date', nullable: true })
  fecha_transaccion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}