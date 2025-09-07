import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('menus_principales')
export class MenusPrincipales {
  @PrimaryGeneratedColumn()
  id_menu_principal: number;

  @Column({ type: 'int', nullable: false })
  id_modulo: number;

  @Column({ type: 'varchar', nullable: false, length: 250 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 70 })
  icono: string | null;

  @Column({ type: 'int', nullable: true })
  orden: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}