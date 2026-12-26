import { Test, TestingModule } from '@nestjs/testing';
import {
  HealthCheckResult,
  HealthCheckService,
  MongooseHealthIndicator,
  TerminusModule,
} from '@nestjs/terminus';
import { ServiceUnavailableException } from '@nestjs/common';
import { createMock } from '@golevelup/ts-vitest';
import { HealthController } from '../health.controller';

describe('HealthController', () => {
  let module: TestingModule;
  let controller: HealthController;
  let healthCheckService: HealthCheckService;
  let mongoose: MongooseHealthIndicator;

  const healthyStatus: HealthCheckResult = {
    status: 'ok',
    info: {
      mongodb: {
        status: 'up',
        responseTime: 4,
      },
    },
    error: {},
    details: {
      mongodb: {
        status: 'up',
        responseTime: 4,
      },
    },
  };

  const faultyStatus: HealthCheckResult = {
    status: 'error',
    info: {
      mongodb: {
        status: 'down',
      },
    },
    error: {},
    details: {
      mongodb: {
        status: 'down',
      },
    },
  };

  const error = new ServiceUnavailableException(faultyStatus);

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [TerminusModule],
      controllers: [HealthController],
      providers: [
        {
          provide: MongooseHealthIndicator,
          useValue: createMock<MongooseHealthIndicator>(),
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
    healthCheckService = module.get<HealthCheckService>(HealthCheckService);
    mongoose = await module.resolve<MongooseHealthIndicator>(
      MongooseHealthIndicator,
    );
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  afterAll(async () => {
    await module.close();
  });

  it('controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('status', () => {
    it('should check if status method is defined', () => {
      expect(controller.status).toBeDefined();
    });

    it('returns the healthy status', async () => {
      vi.spyOn(mongoose, 'pingCheck').mockResolvedValue({
        mongodb: { status: 'up', responseTime: 4 },
      });

      vi.spyOn(healthCheckService, 'check').mockResolvedValueOnce(
        healthyStatus,
      );

      await expect(controller.status()).resolves.toEqual(healthyStatus);
    });

    it('returns the faulty status', async () => {
      vi.spyOn(mongoose, 'pingCheck').mockResolvedValue({
        mongodb: {
          status: 'down',
          responseTime: 26,
          message: 'Service Unavailable',
        },
      });

      vi.spyOn(healthCheckService, 'check').mockImplementationOnce(() => {
        throw error;
      });

      await expect(controller.status()).rejects.toThrow(error);
    });
  });
});
