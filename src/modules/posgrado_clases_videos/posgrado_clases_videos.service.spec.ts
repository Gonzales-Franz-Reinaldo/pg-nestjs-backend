import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoClasesVideosService } from './posgrado_clases_videos.service';
import { PosgradoClasesVideos } from './entities/posgrado_clases_videos.entity';

describe('PosgradoClasesVideosService', () => {
  let service: PosgradoClasesVideosService;
  let repository: Repository<PosgradoClasesVideos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoClasesVideosService,
        {
          provide: getRepositoryToken(PosgradoClasesVideos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoClasesVideosService>(PosgradoClasesVideosService);
    repository = module.get<Repository<PosgradoClasesVideos>>(getRepositoryToken(PosgradoClasesVideos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_clases_videos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_clases_videos', async () => {
      const result = new PosgradoClasesVideos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_clases_videos', async () => {
      const createDto = {};
      const result = new PosgradoClasesVideos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});