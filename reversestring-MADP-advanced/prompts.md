Eres un Senior Frontend Engineer.
Crea una **página web con lógica en javascript que invierta el orden de una cadena de texto**.
La solucion generada debe tener dos archivos index.html y script.js.

La plantilla inicial para el index.html es:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>    
</head>
<body>
<script src="script.js"></script>
</body>
</html>

El mockup de la pantalla se adjunta como imagen. Se definen 5 elementos visuales:
* titulo -> 'Reverse String'
* text input -> para escribir el string a revertir
* boton reverse con label e icono -> boton para revertir el string
* texto revertido -> se muestra el texto revertido
* boton copy con label e icono -> boton para copiar el texto revertido

Si al procesar la imagen adjuntada NO identificas los elementos visuales que describi previamente entonces me describes que es lo que logras identificar.

Ajustemos los requerimientos con lo siguiente:
* Se elimina el boton reverse. La cadena invertida debe actualizarse en tiempo real.