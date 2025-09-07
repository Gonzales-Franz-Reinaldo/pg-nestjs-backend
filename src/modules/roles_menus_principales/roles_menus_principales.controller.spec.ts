import { Test, TestingModule } from '@nestjs/testing';
import { RolesMenusPrincipalesController } from './roles_menus_principales.controller';
import { RolesMenusPrincipalesService } from './roles_menus_principales.service';

describe('RolesMenusPrincipalesController', () => {
  let controller: RolesMenusPrincipalesController;
  let service: RolesMenusPrincipalesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesMenusPrincipalesController],
      providers: [
        {
          provide: RolesMenusPrincipalesService,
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

    controller = module.get<RolesMenusPrincipalesController>(RolesMenusPrincipalesController);
    service = module.get<RolesMenusPrincipalesService>(RolesMenusPrincipalesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of roles_menus_principales', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single roles_menus_principales', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new roles_menus_principales', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});