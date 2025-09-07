import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('tipos_evaluaciones_notas')
export class TiposEvaluacionesNotas {
  @PrimaryGeneratedColumn()
  id_tipo_evaluacion_nota: number;

  @Column({ type: 'varchar', nullable: false, length: 3 })
  nombre: string;

  @Column({ type: 'int', nullable: true, default: 0 })
  parcial: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  practica: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  laboratorio: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  examen_final: number | null;

  @Column({ type: 'int', nullable: true })
  nota_minima_aprobacion: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}