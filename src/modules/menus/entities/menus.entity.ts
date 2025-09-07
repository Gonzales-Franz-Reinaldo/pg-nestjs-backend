import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('menus')
export class Menus {
  @PrimaryGeneratedColumn()
  id_menu: number;

  @Column({ type: 'int', nullable: false })
  id_menu_principal: number;

  @Column({ type: 'varchar', nullable: false, length: 250 })
  nombre: string;

  @Column({ type: 'varchar', nullable: false, length: 350 })
  directorio: string;

  @Column({ type: 'varchar', nullable: true, length: 70 })
  icono: string | null;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 25 })
  color: string | null;

  @Column({ type: 'int', nullable: true })
  orden: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}