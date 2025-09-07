import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('cuentas_conceptos')
export class CuentasConceptos {
  @PrimaryGeneratedColumn()
  id_cuenta_concepto: number;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 350 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}