import { Test, TestingModule } from '@nestjs/testing';
import { MenusPrincipalesController } from './menus_principales.controller';
import { MenusPrincipalesService } from './menus_principales.service';

describe('MenusPrincipalesController', () => {
  let controller: MenusPrincipalesController;
  let service: MenusPrincipalesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MenusPrincipalesController],
      providers: [
        {
          provide: MenusPrincipalesService,
          useValue: {
            findAll: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<MenusPrincipalesController>(MenusPrincipalesController);
    service = module.get<MenusPrincipalesService>(MenusPrincipalesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of menus_principales', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single menus_principales', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new menus_principales', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});