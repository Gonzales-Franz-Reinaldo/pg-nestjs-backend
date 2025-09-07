import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_contratos_detalles')
export class PosgradosContratosDetalles {
  @PrimaryGeneratedColumn()
  id_posgrado_contrato_detalle: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_contrato: number;

  @Column({ type: 'int', nullable: false })
  id_cuenta_cargo_concepto_posgrado: number;

  @Column({ type: 'boolean', nullable: true })
  pagado: boolean | null;

  @Column({ type: 'double precision', nullable: true })
  monto_pagado: number | null;

  @Column({ type: 'double precision', nullable: true })
  monto_adeudado: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}