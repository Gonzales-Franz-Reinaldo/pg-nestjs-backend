import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('tipos_ambientes')
export class TiposAmbientes {
  @PrimaryGeneratedColumn()
  id_tipo_ambiente: number;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}