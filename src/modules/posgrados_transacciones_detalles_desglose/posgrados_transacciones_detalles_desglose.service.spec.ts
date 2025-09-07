import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosTransaccionesDetallesDesgloseService } from './posgrados_transacciones_detalles_desglose.service';
import { PosgradosTransaccionesDetallesDesglose } from './entities/posgrados_transacciones_detalles_desglose.entity';

describe('PosgradosTransaccionesDetallesDesgloseService', () => {
  let service: PosgradosTransaccionesDetallesDesgloseService;
  let repository: Repository<PosgradosTransaccionesDetallesDesglose>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosTransaccionesDetallesDesgloseService,
        {
          provide: getRepositoryToken(PosgradosTransaccionesDetallesDesglose),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosTransaccionesDetallesDesgloseService>(PosgradosTransaccionesDetallesDesgloseService);
    repository = module.get<Repository<PosgradosTransaccionesDetallesDesglose>>(getRepositoryToken(PosgradosTransaccionesDetallesDesglose));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones_detalles_desglose', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones_detalles_desglose', async () => {
      const result = new PosgradosTransaccionesDetallesDesglose();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones_detalles_desglose', async () => {
      const createDto = {};
      const result = new PosgradosTransaccionesDetallesDesglose();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});