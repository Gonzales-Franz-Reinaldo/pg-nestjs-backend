import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenusPrincipalesController } from './menus_principales.controller';
import { MenusPrincipalesService } from './menus_principales.service';
import { MenusPrincipales } from './entities/menus_principales.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MenusPrincipales])],
  controllers: [MenusPrincipalesController],
  providers: [MenusPrincipalesService],
  exports: [MenusPrincipalesService],
})
export class MenusPrincipalesModule {}