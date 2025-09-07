import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_administrativos')
export class PersonasAdministrativos {
  @PrimaryGeneratedColumn()
  id_persona_administrativo: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  cargo: string | null;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}