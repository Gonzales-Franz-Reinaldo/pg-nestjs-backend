import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_roles')
export class PersonasRoles {
  @PrimaryGeneratedColumn()
  id_persona_rol: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'int', nullable: false })
  id_rol: number;

  @Column({ type: 'date', nullable: true })
  fecha_asignacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}