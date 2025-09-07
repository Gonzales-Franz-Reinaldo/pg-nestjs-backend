import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('roles')
export class Roles {
  @PrimaryGeneratedColumn()
  id_rol: number;

  @Column({ type: 'varchar', nullable: false, length: 150 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}