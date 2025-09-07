import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('cuentas_cargos_posgrados')
export class CuentasCargosPosgrados {
  @PrimaryGeneratedColumn()
  id_cuenta_cargo_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_programa: number;

  @Column({ type: 'varchar', nullable: true, length: 250 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 250 })
  numero_formulario: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}