import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('localidades')
export class Localidades {
  @PrimaryGeneratedColumn()
  id_localidad: number;

  @Column({ type: 'int', nullable: false })
  id_provincia: number;

  @Column({ type: 'varchar', nullable: false, length: 40 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}