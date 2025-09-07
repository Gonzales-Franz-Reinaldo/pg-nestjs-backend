import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('montos_excedentes')
export class MontosExcedentes {
  @PrimaryGeneratedColumn()
  id_monto_excedente: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_transaccion_detalle: number;

  @Column({ type: 'double precision', nullable: true })
  monto_excedente: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: '0' })
  procesando: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}