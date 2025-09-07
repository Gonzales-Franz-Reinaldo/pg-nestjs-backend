import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenusPrincipalesService } from './menus_principales.service';
import { MenusPrincipales } from './entities/menus_principales.entity';

describe('MenusPrincipalesService', () => {
  let service: MenusPrincipalesService;
  let repository: Repository<MenusPrincipales>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MenusPrincipalesService,
        {
          provide: getRepositoryToken(MenusPrincipales),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<MenusPrincipalesService>(MenusPrincipalesService);
    repository = module.get<Repository<MenusPrincipales>>(getRepositoryToken(MenusPrincipales));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of menus_principales', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single menus_principales', async () => {
      const result = new MenusPrincipales();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new menus_principales', async () => {
      const createDto = {};
      const result = new MenusPrincipales();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});