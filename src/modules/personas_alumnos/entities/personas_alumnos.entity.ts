import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_alumnos')
export class PersonasAlumnos {
  @PrimaryGeneratedColumn()
  id_persona_alumno: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'int', nullable: false })
  id_carrera: number;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}