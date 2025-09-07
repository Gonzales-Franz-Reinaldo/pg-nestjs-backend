import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_contratos_detalles_desglose')
export class PosgradosContratosDetallesDesglose {
  @PrimaryGeneratedColumn()
  id_posgrado_desglose: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_contrato_detalle: number;

  @Column({ type: 'double precision', nullable: true })
  monto: number | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  descripcion: string | null;

  @Column({ type: 'boolean', nullable: true })
  pagado: boolean | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}