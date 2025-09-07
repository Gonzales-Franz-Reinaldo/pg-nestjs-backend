import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('extractos_bancarios')
export class ExtractosBancarios {
  @PrimaryGeneratedColumn()
  id_extracto_bancario: number;

  @Column({ type: 'varchar', nullable: true, length: 200 })
  nombre_completo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  carnet_identidad: string | null;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  numero_codigo: string | null;

  @Column({ type: 'double precision', nullable: true })
  monto: number | null;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'varchar', nullable: true })
  hora: any | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: '0' })
  procesando: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}