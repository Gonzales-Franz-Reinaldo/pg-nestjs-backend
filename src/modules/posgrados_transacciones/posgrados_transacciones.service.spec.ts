import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosTransaccionesService } from './posgrados_transacciones.service';
import { PosgradosTransacciones } from './entities/posgrados_transacciones.entity';

describe('PosgradosTransaccionesService', () => {
  let service: PosgradosTransaccionesService;
  let repository: Repository<PosgradosTransacciones>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosTransaccionesService,
        {
          provide: getRepositoryToken(PosgradosTransacciones),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosTransaccionesService>(PosgradosTransaccionesService);
    repository = module.get<Repository<PosgradosTransacciones>>(getRepositoryToken(PosgradosTransacciones));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones', async () => {
      const result = new PosgradosTransacciones();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones', async () => {
      const createDto = {};
      const result = new PosgradosTransacciones();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});