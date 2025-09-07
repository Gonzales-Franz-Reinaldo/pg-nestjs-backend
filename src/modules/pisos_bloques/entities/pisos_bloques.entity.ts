import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('pisos_bloques')
export class PisosBloques {
  @PrimaryGeneratedColumn()
  id_piso_bloque: number;

  @Column({ type: 'int', nullable: true })
  id_bloque: number | null;

  @Column({ type: 'int', nullable: true })
  id_piso: number | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'int', nullable: true })
  cantidad_ambientes: number | null;

  @Column({ type: 'varchar', nullable: true, length: 200 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}