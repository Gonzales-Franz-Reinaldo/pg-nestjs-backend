import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_materias')
export class PosgradoMaterias {
  @PrimaryGeneratedColumn()
  id_posgrado_materia: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_programa: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_nivel: number;

  @Column({ type: 'varchar', nullable: false, length: 6 })
  sigla: string;

  @Column({ type: 'varchar', nullable: false, length: 100 })
  nombre: string;

  @Column({ type: 'int', nullable: true })
  nivel_curso: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_hora_teorica: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_hora_practica: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_hora_laboratorio: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_hora_plataforma: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_hora_virtual: number | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cantidad_credito: number | null;

  @Column({ type: 'varchar', nullable: true, length: 7, default: '#000000' })
  color: string | null;

  @Column({ type: 'varchar', nullable: true, length: 35, default: '' })
  icono: string | null;

  @Column({ type: 'varchar', nullable: true, length: 250, default: '' })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}