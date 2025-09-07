import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_tipos_evaluaciones_notas')
export class PosgradoTiposEvaluacionesNotas {
  @PrimaryGeneratedColumn()
  id_posgrado_tipo_evaluacion_nota: number;

  @Column({ type: 'varchar', nullable: false, length: 3 })
  nombre: string;

  @Column({ type: 'jsonb', nullable: false })
  configuracion: any;

  @Column({ type: 'int', nullable: true })
  nota_minima_aprobacion: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}