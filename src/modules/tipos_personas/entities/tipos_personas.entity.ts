import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('tipos_personas')
export class TiposPersonas {
  @PrimaryGeneratedColumn()
  id_tipo_persona: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'int', nullable: false })
  id_rol: number;

  @Column({ type: 'varchar', nullable: true, length: 1 })
  tipo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}