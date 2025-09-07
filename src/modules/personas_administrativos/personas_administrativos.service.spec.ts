import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasAdministrativosService } from './personas_administrativos.service';
import { PersonasAdministrativos } from './entities/personas_administrativos.entity';

describe('PersonasAdministrativosService', () => {
  let service: PersonasAdministrativosService;
  let repository: Repository<PersonasAdministrativos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasAdministrativosService,
        {
          provide: getRepositoryToken(PersonasAdministrativos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasAdministrativosService>(PersonasAdministrativosService);
    repository = module.get<Repository<PersonasAdministrativos>>(getRepositoryToken(PersonasAdministrativos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_administrativos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_administrativos', async () => {
      const result = new PersonasAdministrativos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_administrativos', async () => {
      const createDto = {};
      const result = new PersonasAdministrativos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});