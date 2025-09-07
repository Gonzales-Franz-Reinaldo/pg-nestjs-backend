import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_transacciones_detalles')
export class PosgradosTransaccionesDetalles {
  @PrimaryGeneratedColumn()
  id_posgrado_transaccion_detalle: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_transaccion: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_contrato_detalle: number;

  @Column({ type: 'date', nullable: true })
  fecha_deposito: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  numero_deposito: string | null;

  @Column({ type: 'double precision', nullable: true })
  monto_deposito: number | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  fotografia_deposito: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: '0' })
  usado_transaccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}