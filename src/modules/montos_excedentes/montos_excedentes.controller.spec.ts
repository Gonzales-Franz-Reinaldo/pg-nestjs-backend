import { Test, TestingModule } from '@nestjs/testing';
import { MontosExcedentesController } from './montos_excedentes.controller';
import { MontosExcedentesService } from './montos_excedentes.service';

describe('MontosExcedentesController', () => {
  let controller: MontosExcedentesController;
  let service: MontosExcedentesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MontosExcedentesController],
      providers: [
        {
          provide: MontosExcedentesService,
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

    controller = module.get<MontosExcedentesController>(MontosExcedentesController);
    service = module.get<MontosExcedentesService>(MontosExcedentesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of montos_excedentes', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single montos_excedentes', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new montos_excedentes', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});