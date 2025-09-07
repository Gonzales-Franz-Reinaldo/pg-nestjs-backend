import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('estados_civiles')
export class EstadosCiviles {
  @PrimaryGeneratedColumn()
  id_estado_civil: number;

  @Column({ type: 'varchar', nullable: false, length: 15 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}