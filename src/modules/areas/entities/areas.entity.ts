import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('areas')
export class Areas {
  @PrimaryGeneratedColumn()
  id_area: number;

  @Column({ type: 'int', nullable: false })
  id_universidad: number;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  nombre_abreviado: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}