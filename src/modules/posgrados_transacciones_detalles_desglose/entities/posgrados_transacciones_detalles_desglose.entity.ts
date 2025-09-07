import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_transacciones_detalles_desglose')
export class PosgradosTransaccionesDetallesDesglose {
  @PrimaryGeneratedColumn()
  id_transaccion_desglose: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_contrato_detalle: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_transaccion_detalle: number;

  @Column({ type: 'double precision', nullable: true })
  monto_desglosado: number | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}