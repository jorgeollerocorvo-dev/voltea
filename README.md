# Voltea

Escáner de cartas de Magic: The Gathering. Pasa cartas por delante de la cámara, o sube un vídeo, y muestra el precio de cada una y la guarda en tu colección.

- Todo ocurre en el navegador. No hay servidor ni claves, y los vídeos no salen del dispositivo.
- Sigue varias cartas a la vez, montadas unas sobre otras o en la hoja de una carpeta.
- Lee el nombre con Tesseract.js y elige sola la edición por el número de coleccionista, el año del copyright, el borde, el símbolo, el texto y el dibujo. Si no puede confirmarla, pone la más parecida y la marca como probable.
- Admite vídeos de cualquier calidad. Si el navegador no abre el formato (HEVC, AVI, WMV, MKV…), lo convierte en el propio dispositivo con ffmpeg.
- Precios de Cardmarket (€) y TCGplayer ($) a través de [Scryfall](https://scryfall.com/docs/api), que los renueva una vez al día.
- Cada escaneo se graba en el navegador en cuanto se lee el nombre, aunque no haya red; el precio llega después. Si no consigue leer una carta, guarda su foto para que le pongas nombre. Las unidades de una carta son siempre la suma de sus escaneos.
- Desde el menú de la colección se exportan cartas y escaneos a CSV y se hacen copias de seguridad.
- Cada carta enlaza con su ficha en Cardmarket, CardTrader, eBay y Card Kingdom para venderla. «Vender», en la colección, prepara la lista del lote completo y enlaza con tiendas que compran colecciones.
- `prueba.html` pasa cartas reales de Scryfall por una cámara simulada y comprueba reconocimiento, precio y guardado, sin tocar tu colección.

## Usarla en local

```
python3 -m http.server 8000
```

Abre http://localhost:8000. La cámara solo funciona en localhost o con https.

## Aviso

Voltea es contenido de fans no oficial, permitido por la Política de contenido para fans de Wizards of the Coast. No está aprobado ni respaldado por Wizards. Partes de los materiales usados son propiedad de Wizards of the Coast. ©Wizards of the Coast LLC.
