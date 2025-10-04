import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

let userId = 1;

const user = {
  id: userId,
  name: 'JohnDoe',
  email: 'gago@mail.ru',
  age: 23,
  picture: 'https://my-bucket.s3.amazonaws.com/profile.jpg',
  country: 'USA',
  region: 'California',
  city: 'Los Angeles',
  postalCode: 90001,
  isPrivate: false,
  role: [
    {
      type: 'moderator'
    }
  ],
};

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: { 
            signUp: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService)
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should register a new user successfully', async () => {
      (service.signUp as jest.Mock).mockResolvedValue([user])
  })
});
