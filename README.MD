PetStore challenge - Lucas Sorrentino 

Este challenge contiene pruebas automatizadas sobre la API de petstore usando playwright con JavaScript y Node.js

Se validan casos felices, negativos, validaciones de errores y flujo completo

Estructura: 
petstore / Data / datosPet.js -> datos de prueba 
		/tests / pet.spec.js -> Casos de prueba 
		/utils / apiPet.js -> Endpoints / requests
		/utils / assertions.js -> validaciones reutilizables (status codes)   
		/playwright.config.ts 
		/README.MD
		/package.json 
		/.gitignore
		/package-lock.json

Instalar dependencias: 
	-npm install
Para ejecutar tests: 
	-npx playwright test
Para ver el reporte: 
	-npx playwright show-report

Casos cubiertos: 
	-Flujo completo del pet (crear, leer, actualizar y eliminar)
	-POST - crear pet con datos inválidos 
	-GET - obtener pet con ID inexistente
	-GET - obtener pet con ID inválido
	-PUT - actualizar pet con ID inexistente
	-DELETE - eliminar pet con ID inexistente
	
Tener en cuenta que la api del swagger muestra comportamientos extraños respecto a lo estándar y se deja comentada esta evidencia en las pruebas!