import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('gestiones_periodos')
export class GestionesPeriodos {
  @PrimaryGeneratedColumn()
  id_gestion_periodo: number;

  @Column({ type: 'int', nullable: false })
  gestion: number;

  @Column({ type: 'int', nullable: false })
  periodo: number;

  @Column({ type: 'varchar', nullable: false, length: 1 })
  tipo: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}