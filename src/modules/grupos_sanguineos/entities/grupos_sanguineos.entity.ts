import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('grupos_sanguineos')
export class GruposSanguineos {
  @PrimaryGeneratedColumn()
  id_grupo_sanguineo: number;

  @Column({ type: 'varchar', nullable: false, length: 15 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}