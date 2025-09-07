import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('roles_menus_principales')
export class RolesMenusPrincipales {
  @PrimaryGeneratedColumn()
  id_rol_menu_principal: number;

  @Column({ type: 'int', nullable: false })
  id_rol: number;

  @Column({ type: 'int', nullable: false })
  id_menu_principal: number;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}