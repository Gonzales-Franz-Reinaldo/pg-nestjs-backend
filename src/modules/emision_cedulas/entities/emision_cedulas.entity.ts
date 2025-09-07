import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('emision_cedulas')
export class EmisionCedulas {
  @PrimaryGeneratedColumn()
  id_emision_cedula: number;

  @Column({ type: 'varchar', nullable: false, length: 15 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 45 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}