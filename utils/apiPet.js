export async function createPet(request, baseUrl, petData) {
    return await request.post(`${baseUrl}/pet`, { data: petData });
}

export async function getPet(request, baseUrl, id) {
    return await request.get(`${baseUrl}/pet/${id}`);
}

export async function updatePet(request, baseUrl, petData) {
    return await request.put(`${baseUrl}/pet`, { data: petData });
}

export async function deletePet(request, baseUrl, id) {
    return await request.delete(`${baseUrl}/pet/${id}`);
}