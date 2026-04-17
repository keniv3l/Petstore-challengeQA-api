export function petValido() {
    return {
        id: Math.floor(Math.random() * 1000000),
        "category": {
            "id": 5,
            "name": "Dogo"
        },
        "name": "Doggi",
        "photoUrls": [
            "https://..."
        ],
        "tags": [
            {
                "id": 4,
                "name": "Verde"
            }
        ],
        "status": "available"
    };
}

export function petActualizado(petId) {
    return {
        id: petId,
        category: {
            id: 5,
            name: "Dogo"
        },
        name: "UltraDoggi",
        photoUrls: [
            "https://..."
        ],
        tags: [
            {
                id: 4,
                name: "Azul"
            }
        ],
        status: "available"
    };
}

export function petInvalido() {
    return {
        "id": 333,
        "category": {
            "id": 5,
            "name": 6
        },
        "name": 2,
        "photoUrls": [
            "https://..."
        ],
        "tags": [
            {
                "id": 4,
                "name": "Verde"
            }
        ],
        "status": true
    };
}