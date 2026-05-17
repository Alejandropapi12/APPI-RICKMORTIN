# README - apprickmortin

Este proyecto es una aplicacion web en React que usa la API de Rick and Morty para mostrar los personajes de la serie.

## Librerias utilizadas
* React
* React Router Dom
* Librerias MUI

## Funcionamiento de la aplicacion
La ejecucion consiste en que el usuario abra la app-web. En ella encontrara un menu sencillo, con un header atractivo de la serie y la dimension.

Dentro de la aplicacion se encuentra:
* **Home:** Donde se pueden ver los personajes principales de la serie y algunos secundarios. El filtro por especie funciona en esta seccion.
* **Characters:** Muestra las especificaciones detalladas de los personajes que aparecen en esta parte.
* **About:** Se encuentra una descripcion de que se trata la serie.
* **Filtro:** Abajo del menu se encuentra el filtro de personajes para buscar por especie.

## Pasos para ejecutar
1. Entrar a la carpeta del proyecto:
   ```bash
   cd apprickmortin
2. instala npm install
3. ejecucion de npm run dev<
4. Entrar al servidor local que indica la terminal.

## Pruebas en el Front-End
* **Buscador:** En el Home hay un buscador por nombre. Si escribes un nombre que no existe (por ejemplo: Wilmer), saldra el mensaje: *"No hay personajes en esta dimensión con esos filtros"*.
* **Error 404:** Si el usuario inventa una ruta que no existe escribiendo cualquier cosa en la URL del navegador (por ejemplo: colocar "http://localhost:5173/7" o texto aleatorio despues de la barra), la aplicacion activara automaticamente la pantalla de **Error 404**. Esta pantalla muestra un aviso de error y tiene un contador que regresa al usuario de forma automatica al Home tras 5 segundos.
