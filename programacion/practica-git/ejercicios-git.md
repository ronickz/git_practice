# Ejercicios de Git y GitHub

Estos ejercicios usan este mini proyecto como campo de practica.

## Nivel 0: empezar desde cero

### Ejercicio 1: mirar el estado

Entra a la carpeta:

```bash
cd /home/rnk/Escritorio/prog/programacion/practica-git
```

Mira el estado:

```bash
git status
```

Objetivo: entender si hay archivos nuevos, modificados o listos para commit.

### Ejercicio 2: crear un commit inicial

Agrega todos los archivos:

```bash
git add .
```

Crea un commit:

```bash
git commit -m "agrego proyecto de practica git"
```

Verifica el historial:

```bash
git log --oneline
```

## Nivel 1: cambios simples

### Ejercicio 3: editar HTML

Edita `index.html` y cambia el texto principal de la pagina.

Luego revisa:

```bash
git status
git diff
```

Guarda el cambio:

```bash
git add index.html
git commit -m "actualizo texto principal"
```

### Ejercicio 4: editar CSS

Cambia algun color en `style.css`.

Revisa el cambio:

```bash
git diff
```

Guarda:

```bash
git add style.css
git commit -m "cambio color principal"
```

## Nivel 2: ramas

### Ejercicio 5: crear una rama

Desde `main`, crea una rama:

```bash
git switch main
git switch -c feature/contador-tareas
```

Edita `src/app.js` para mostrar en pantalla cuantas tareas hay.

Guarda:

```bash
git add src/app.js
git commit -m "agrego contador de tareas"
```

### Ejercicio 6: volver a main

Volve a `main`:

```bash
git switch main
```

Mira si el cambio aparece o no en tus archivos.

Objetivo: entender que cada rama puede tener cambios distintos.

## Nivel 3: merge

### Ejercicio 7: unir una rama

Desde `main`, une la rama anterior:

```bash
git switch main
git merge feature/contador-tareas
```

Verifica el historial:

```bash
git log --oneline
```

## Nivel 4: GitHub

### Ejercicio 8: conectar con GitHub

Crea un repositorio vacio en GitHub.

Luego conecta este proyecto:

```bash
git remote add origin URL_DEL_REPO
git branch -M main
git push -u origin main
```

Verifica el remoto:

```bash
git remote -v
```

### Ejercicio 9: subir una rama

Crea una rama nueva:

```bash
git switch -c feature/mejoras-lista
```

Haz un cambio en `src/app.js` o `style.css`.

Guarda y sube:

```bash
git add .
git commit -m "mejoro listado de tareas"
git push origin feature/mejoras-lista
```

En GitHub, abre un Pull Request.

## Nivel 5: trabajo colaborativo

### Ejercicio 10: traer cambios

Simula que otra persona hizo cambios en GitHub.

Antes de trabajar:

```bash
git switch main
git pull
```

Objetivo: acostumbrarte a actualizar tu rama principal antes de crear ramas nuevas.

### Ejercicio 11: actualizar tu rama con main

Si estas en una rama y `main` avanzo:

```bash
git switch main
git pull
git switch feature/mejoras-lista
git merge main
```

Objetivo: meter los ultimos cambios de `main` en tu rama.

## Nivel 6: conflictos

### Ejercicio 12: crear un conflicto a proposito

1. Crea una rama:

```bash
git switch main
git switch -c feature/titulo-a
```

2. Cambia el `<h1>` de `index.html`.

3. Guarda:

```bash
git add index.html
git commit -m "cambio titulo version a"
```

4. Vuelve a `main`:

```bash
git switch main
```

5. Crea otra rama:

```bash
git switch -c feature/titulo-b
```

6. Cambia el mismo `<h1>` de `index.html`, pero con otro texto.

7. Guarda:

```bash
git add index.html
git commit -m "cambio titulo version b"
```

8. Vuelve a `main` y mezcla la primera rama:

```bash
git switch main
git merge feature/titulo-a
```

9. Mezcla la segunda rama:

```bash
git merge feature/titulo-b
```

Git deberia marcar un conflicto.

Para resolverlo:

```bash
git status
```

Abri `index.html`, elegi el titulo correcto y borra las marcas:

```txt
<<<<<<< HEAD
=======
>>>>>>>
```

Despues:

```bash
git add index.html
git commit -m "resuelvo conflicto de titulo"
```

## Nivel 7: stash

### Ejercicio 13: guardar cambios sin commit

Edita `style.css`, pero no hagas commit.

Guarda temporalmente:

```bash
git stash
```

Verifica:

```bash
git status
git stash list
```

Recupera:

```bash
git stash pop
```

## Nivel 8: deshacer cambios

### Ejercicio 14: descartar cambios de un archivo

Edita `README.md`.

Mira el cambio:

```bash
git diff README.md
```

Descartalo:

```bash
git restore README.md
```

### Ejercicio 15: sacar un archivo del stage

Edita `src/utils.js` y agregalo:

```bash
git add src/utils.js
```

Sacalo del stage:

```bash
git restore --staged src/utils.js
```

## Nivel 9: avanzado

### Ejercicio 16: rebase

Crea una rama y hace un cambio:

```bash
git switch main
git switch -c feature/rebase-practica
```

Edita `data/tareas.json`, guarda y commitea.

Luego actualiza tu rama con:

```bash
git switch main
git pull
git switch feature/rebase-practica
git rebase main
```

Objetivo: entender una forma alternativa a `merge`.

### Ejercicio 17: cambiar el ultimo commit

Hace un commit con un mensaje malo:

```bash
git commit -m "cambio"
```

Corrige el mensaje:

```bash
git commit --amend -m "mejoro datos de tareas"
```

Usalo solo antes de subir ese commit a GitHub.

### Ejercicio 18: ver diferencias entre ramas

Compara tu rama actual con `main`:

```bash
git diff main
```

Ver commits que estan en tu rama y no en `main`:

```bash
git log main..HEAD --oneline
```

## Rutina recomendada

Antes de empezar una tarea:

```bash
git switch main
git pull
git switch -c feature/nombre-de-la-tarea
```

Mientras trabajas:

```bash
git status
git diff
git add .
git commit -m "mensaje claro"
```

Para subir:

```bash
git push origin feature/nombre-de-la-tarea
```

Despues abris un Pull Request en GitHub.
