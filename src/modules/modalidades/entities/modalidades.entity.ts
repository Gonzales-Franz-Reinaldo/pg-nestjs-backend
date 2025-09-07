import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('modalidades')
export class Modalidades {
  @PrimaryGeneratedColumn()
  id_modalidad: number;

  @Column({ type: 'varchar', nullable: false, length: 100 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}