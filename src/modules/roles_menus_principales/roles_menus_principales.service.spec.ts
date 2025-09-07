import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RolesMenusPrincipalesService } from './roles_menus_principales.service';
import { RolesMenusPrincipales } from './entities/roles_menus_principales.entity';

describe('RolesMenusPrincipalesService', () => {
  let service: RolesMenusPrincipalesService;
  let repository: Repository<RolesMenusPrincipales>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesMenusPrincipalesService,
        {
          provide: getRepositoryToken(RolesMenusPrincipales),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<RolesMenusPrincipalesService>(RolesMenusPrincipalesService);
    repository = module.get<Repository<RolesMenusPrincipales>>(getRepositoryToken(RolesMenusPrincipales));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of roles_menus_principales', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single roles_menus_principales', async () => {
      const result = new RolesMenusPrincipales();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new roles_menus_principales', async () => {
      const createDto = {};
      const result = new RolesMenusPrincipales();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});