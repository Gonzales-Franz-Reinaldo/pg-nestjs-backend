import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('paises')
export class Paises {
  @PrimaryGeneratedColumn()
  id_pais: number;

  @Column({ type: 'varchar', nullable: false, length: 30 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}