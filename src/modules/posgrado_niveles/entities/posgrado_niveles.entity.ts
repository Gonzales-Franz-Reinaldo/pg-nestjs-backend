import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_niveles')
export class PosgradoNiveles {
  @PrimaryGeneratedColumn()
  id_posgrado_nivel: number;

  @Column({ type: 'varchar', nullable: false, length: 100 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}