import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasRolesController } from './personas_roles.controller';
import { PersonasRolesService } from './personas_roles.service';
import { PersonasRoles } from './entities/personas_roles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasRoles])],
  controllers: [PersonasRolesController],
  providers: [PersonasRolesService],
  exports: [PersonasRolesService],
})
export class PersonasRolesModule {}