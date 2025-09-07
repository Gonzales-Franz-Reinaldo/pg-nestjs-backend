import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoClasesVideosController } from './posgrado_clases_videos.controller';
import { PosgradoClasesVideosService } from './posgrado_clases_videos.service';
import { PosgradoClasesVideos } from './entities/posgrado_clases_videos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoClasesVideos])],
  controllers: [PosgradoClasesVideosController],
  providers: [PosgradoClasesVideosService],
  exports: [PosgradoClasesVideosService],
})
export class PosgradoClasesVideosModule {}