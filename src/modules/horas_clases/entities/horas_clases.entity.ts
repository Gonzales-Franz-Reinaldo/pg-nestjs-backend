import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('horas_clases')
export class HorasClases {
  @PrimaryGeneratedColumn()
  id_hora_clase: number;

  @Column({ type: 'int', nullable: true })
  numero: number | null;

  @Column({ type: 'varchar', nullable: true })
  hora_inicio: any | null;

  @Column({ type: 'varchar', nullable: true })
  hora_fin: any | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}