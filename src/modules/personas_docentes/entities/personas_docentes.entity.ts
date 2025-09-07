import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_docentes')
export class PersonasDocentes {
  @PrimaryGeneratedColumn()
  id_persona_docente: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'date', nullable: true })
  fecha_ingreso: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}