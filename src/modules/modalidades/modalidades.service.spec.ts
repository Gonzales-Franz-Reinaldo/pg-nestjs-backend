import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModalidadesService } from './modalidades.service';
import { Modalidades } from './entities/modalidades.entity';

describe('ModalidadesService', () => {
  let service: ModalidadesService;
  let repository: Repository<Modalidades>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModalidadesService,
        {
          provide: getRepositoryToken(Modalidades),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ModalidadesService>(ModalidadesService);
    repository = module.get<Repository<Modalidades>>(getRepositoryToken(Modalidades));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of modalidades', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single modalidades', async () => {
      const result = new Modalidades();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new modalidades', async () => {
      const createDto = {};
      const result = new Modalidades();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});