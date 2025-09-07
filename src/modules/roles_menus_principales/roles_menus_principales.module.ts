import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesMenusPrincipalesController } from './roles_menus_principales.controller';
import { RolesMenusPrincipalesService } from './roles_menus_principales.service';
import { RolesMenusPrincipales } from './entities/roles_menus_principales.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RolesMenusPrincipales])],
  controllers: [RolesMenusPrincipalesController],
  providers: [RolesMenusPrincipalesService],
  exports: [RolesMenusPrincipalesService],
})
export class RolesMenusPrincipalesModule {}