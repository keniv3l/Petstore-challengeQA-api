import { expect } from '@playwright/test';

export function esperar200(res) {
    expect(res.status()).toBe(200);
}

export function esperar404(res) {
    expect(res.status()).toBe(404);
}

export function esperar400(res) {
    expect(res.status()).toBe(400);
}

export function esperar500(res) {
    expect(res.status()).toBe(500);
}