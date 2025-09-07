import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('cuentas_cargos_posgrados_conceptos')
export class CuentasCargosPosgradosConceptos {
  @PrimaryGeneratedColumn()
  id_cuenta_cargo_posgrado_concepto: number;

  @Column({ type: 'int', nullable: false })
  id_cuenta_cargo_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_cuenta_concepto: number;

  @Column({ type: 'varchar', nullable: true, length: 1 })
  tiene_descuento: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}