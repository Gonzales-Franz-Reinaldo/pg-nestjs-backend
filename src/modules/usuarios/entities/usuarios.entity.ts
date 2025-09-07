import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Personas } from '../../personas/entities/personas.entity';


@Entity('usuarios')
export class Usuarios {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  nombre_email: string | null;

  @Column({ type: 'varchar', nullable: true, length: 350 })
  password: string | null;

  @Column({ type: 'int', nullable: true })
  tipo: number | null;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_finalizacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  observacion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;

  // Relación con Persona
  @ManyToOne(() => Personas)
  @JoinColumn({ name: 'id_persona' })
  personas: Personas;
}