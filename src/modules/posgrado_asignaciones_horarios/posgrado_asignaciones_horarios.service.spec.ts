import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoAsignacionesHorariosService } from './posgrado_asignaciones_horarios.service';
import { PosgradoAsignacionesHorarios } from './entities/posgrado_asignaciones_horarios.entity';

describe('PosgradoAsignacionesHorariosService', () => {
  let service: PosgradoAsignacionesHorariosService;
  let repository: Repository<PosgradoAsignacionesHorarios>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoAsignacionesHorariosService,
        {
          provide: getRepositoryToken(PosgradoAsignacionesHorarios),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoAsignacionesHorariosService>(PosgradoAsignacionesHorariosService);
    repository = module.get<Repository<PosgradoAsignacionesHorarios>>(getRepositoryToken(PosgradoAsignacionesHorarios));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_asignaciones_horarios', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_asignaciones_horarios', async () => {
      const result = new PosgradoAsignacionesHorarios();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_asignaciones_horarios', async () => {
      const createDto = {};
      const result = new PosgradoAsignacionesHorarios();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});