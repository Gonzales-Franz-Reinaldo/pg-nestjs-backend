import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosTransaccionesDetallesService } from './posgrados_transacciones_detalles.service';
import { PosgradosTransaccionesDetalles } from './entities/posgrados_transacciones_detalles.entity';

describe('PosgradosTransaccionesDetallesService', () => {
  let service: PosgradosTransaccionesDetallesService;
  let repository: Repository<PosgradosTransaccionesDetalles>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosTransaccionesDetallesService,
        {
          provide: getRepositoryToken(PosgradosTransaccionesDetalles),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosTransaccionesDetallesService>(PosgradosTransaccionesDetallesService);
    repository = module.get<Repository<PosgradosTransaccionesDetalles>>(getRepositoryToken(PosgradosTransaccionesDetalles));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones_detalles', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones_detalles', async () => {
      const result = new PosgradosTransaccionesDetalles();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones_detalles', async () => {
      const createDto = {};
      const result = new PosgradosTransaccionesDetalles();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});