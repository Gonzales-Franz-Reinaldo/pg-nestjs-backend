import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasAdministrativosController } from './personas_administrativos.controller';
import { PersonasAdministrativosService } from './personas_administrativos.service';
import { PersonasAdministrativos } from './entities/personas_administrativos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasAdministrativos])],
  controllers: [PersonasAdministrativosController],
  providers: [PersonasAdministrativosService],
  exports: [PersonasAdministrativosService],
})
export class PersonasAdministrativosModule {}