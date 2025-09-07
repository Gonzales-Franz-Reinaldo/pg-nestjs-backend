import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoClasesVideosDto } from './create-posgrado_clases_videos.dto';

export class UpdatePosgradoClasesVideosDto extends PartialType(CreatePosgradoClasesVideosDto) {}