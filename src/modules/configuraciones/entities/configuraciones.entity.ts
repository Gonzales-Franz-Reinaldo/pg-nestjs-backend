import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('configuraciones')
export class Configuraciones {
  @PrimaryGeneratedColumn()
  id_configuracion: number;

  @Column({ type: 'int', nullable: false })
  id_universidad: number;

  @Column({ type: 'varchar', nullable: true, length: 200 })
  tipo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}