import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasRolesService } from './personas_roles.service';
import { PersonasRoles } from './entities/personas_roles.entity';

describe('PersonasRolesService', () => {
  let service: PersonasRolesService;
  let repository: Repository<PersonasRoles>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasRolesService,
        {
          provide: getRepositoryToken(PersonasRoles),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasRolesService>(PersonasRolesService);
    repository = module.get<Repository<PersonasRoles>>(getRepositoryToken(PersonasRoles));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_roles', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_roles', async () => {
      const result = new PersonasRoles();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_roles', async () => {
      const createDto = {};
      const result = new PersonasRoles();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});