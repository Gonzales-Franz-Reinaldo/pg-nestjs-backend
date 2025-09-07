import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('cuentas_cargos_conceptos_posgrados')
export class CuentasCargosConceptosPosgrados {
  @PrimaryGeneratedColumn()
  id_cuenta_cargo_concepto_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_cuenta_cargo_posgrado_concepto: number;

  @Column({ type: 'double precision', nullable: true })
  costo: number | null;

  @Column({ type: 'int', nullable: true })
  porcentaje: number | null;

  @Column({ type: 'double precision', nullable: true })
  descuento: number | null;

  @Column({ type: 'double precision', nullable: true })
  monto_pagar: number | null;

  @Column({ type: 'date', nullable: true })
  fecha: Date | null;

  @Column({ type: 'boolean', nullable: true })
  desglose: boolean | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}