import { APIRequestContext, expect } from '@playwright/test';
import { TestUser } from '../data/test-users';

export type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
};

export type AuthSession = {
  token: string;
  refreshToken: string;
  user: {
    id: number;
    email: string;
  };
};

export class EcommerceApi {
  constructor(private readonly request: APIRequestContext) {}

  async health() {
    const response = await this.request.get('/health');
    await expect(response, 'health endpoint should be available').toBeOK();
    return response.json();
  }

  async products(): Promise<Product[]> {
    const response = await this.request.get('/api/products');
    await expect(response, 'products endpoint should be available').toBeOK();
    const body = await response.json();
    return body.data?.products ?? [];
  }

  async product(id: number): Promise<Product> {
    const response = await this.request.get(`/api/products/${id}`);
    await expect(response, `product ${id} should be available`).toBeOK();
    const body = await response.json();
    return body.data.product;
  }

  async register(user: TestUser): Promise<AuthSession> {
    const response = await this.request.post('/api/auth/register', {
      data: user,
    });
    await expect(response, 'register should create a new session').toBeOK();
    return response.json();
  }

  async login(user: TestUser): Promise<AuthSession> {
    const response = await this.request.post('/api/auth/login', {
      data: user,
    });
    await expect(response, 'login should create a new session').toBeOK();
    return response.json();
  }

  async addToCart(session: AuthSession, productId: number, quantity = 1) {
    const response = await this.request.post('/api/cart/add', {
      headers: this.authHeaders(session),
      data: { productId, quantity },
    });
    await expect(response, 'cart add should succeed').toBeOK();
    return response.json();
  }

  async cart(session: AuthSession) {
    const response = await this.request.get('/api/cart', {
      headers: this.authHeaders(session),
    });
    await expect(response, 'cart should load for authenticated user').toBeOK();
    return response.json();
  }

  async createOrder(session: AuthSession) {
    const response = await this.request.post('/api/orders', {
      headers: this.authHeaders(session),
      data: {},
    });
    await expect(response, 'order creation should succeed').toBeOK();
    return response.json();
  }

  private authHeaders(session: AuthSession) {
    return {
      Authorization: `Bearer ${session.token}`,
    };
  }
}
