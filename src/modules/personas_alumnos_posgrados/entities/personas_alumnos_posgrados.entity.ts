import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_alumnos_posgrados')
export class PersonasAlumnosPosgrados {
  @PrimaryGeneratedColumn()
  id_persona_alumno_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_programa: number;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: '0' })
  inscrito: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}