import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_contratos')
export class PosgradosContratos {
  @PrimaryGeneratedColumn()
  id_posgrado_contrato: number;

  @Column({ type: 'int', nullable: false })
  id_cuenta_cargo_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_persona_alumno_posgrado: number;

  @Column({ type: 'int', nullable: true })
  numero_cuotas: number | null;

  @Column({ type: 'int', nullable: false })
  id_persona_director_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_persona_facultad_administrador: number;

  @Column({ type: 'int', nullable: false })
  id_persona_decano: number;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}