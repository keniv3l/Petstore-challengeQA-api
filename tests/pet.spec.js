import { test, expect } from '@playwright/test';
import { createPet, getPet, updatePet, deletePet } from '../utils/apiPet';
import { petValido, petActualizado, petInvalido } from '../data/datosPet';
import { esperar200, esperar404, esperar400, esperar500 } from '../utils/assertions';

const baseUrl = 'https://petstore.swagger.io/v2';

test('01 - Flujo completo del pet', async ({ request }) => {

    //Crear poet
    const pet = petValido();
    const createRes = await createPet(request, baseUrl, pet);
    esperar200(createRes);

    const created = await createRes.json();
    const petId = created.id;

    //Obtenemos el pet
    await expect.poll(async () => {
        const res = await getPet(request, baseUrl, petId);
        return res.status();
    }).toBe(200);

    //Updateamos el pet
    const updatedPet = petActualizado(petId);
    const updateRes = await updatePet(request, baseUrl, updatedPet);
    esperar200(updateRes);

    //Validar pet
    const getUpdated = await getPet(request, baseUrl, petId);
    const updatedBody = await getUpdated.json();
    expect(updatedBody.name).toBe('UltraDoggi');

    //Eliminamos el pet
    const deleteRes = await deletePet(request, baseUrl, petId);
    esperar200(deleteRes);
});

test('02 - POST - crear pet con datos inválidos', async ({ request }) => {
    const pet = petInvalido(); 
    const res = await createPet(request, baseUrl, pet);
    esperar400(res); //la API debería devolver errpr 400 pero devuelve 200

});

test('03 - GET - obtener pet con ID inexistente', async ({ request }) => {
    const res = await getPet(request, baseUrl, 1213123);
    esperar404(res);
});

test('04 - GET - obtener pet con ID inválido', async ({ request }) => {
    const res = await request.get(`${baseUrl}/pet/abc`);
    esperar404(res);
});

test('05 - PUT - actualizar pet con ID inexistente', async ({ request }) => {
    const updated = petActualizado('93243a24'); //se esperaba un 400 pero devuelve 500, puede que no soporte string
    const res = await updatePet(request, baseUrl, updated);
    esperar400(res);
});

test('06 - DELETE - eliminar pet con ID inexistente', async ({ request }) => {
    const res = await deletePet(request, baseUrl, 'xddsdsd');
    esperar404(res);
});