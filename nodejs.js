// Nodejs//
/*
  NodeJS es un entorno de ejecución de JavaScript basado
 en el motor de V8 de Google. Permite ejcutar JavaScript fuera del navegador,
 lo que conviete en una de las bases principales del desarrollo web moderno y del backend.

 Este entorno fue creado con el objetivo de llevar Javascript más allá
 de las páginas web tradicionales, permitiendo desarrollar aplicaciones 
 rápidas, escalables y eficientes del lado del servidor.

 Inicialmete, NodeJs fue diseñado para arquitectura en tiempo real
 basadas en eventos y comunicación constante, como chats en línea, notificaciones
 en tiempo real, plataformas de streaming y herramientas de colaboración.
 Gracias a esto, los desarrolladores pueden crear aplicaciones capaces 
 de manejar múltiples conexiones simultáneamente de manera eficiente.

 Tradicionalmente, JavaSacript se utilizába para agregar interactividad a páginas
 web mediante funciones como amnimaciones, formularios dinámicos y menús 
 desplegables, utilizando etiquetas <sript>/<script> dentro de documentos 
 en HTML.

 Sin embargo, NodeJS revolucionó esta idea al permitir que JavaScript también
 pudiera ejecutarse en el servidor, Esro simplificó el desarrollo web,
 ya que ahora los programadores pueden utilizar un solo lenguaje en el frontend
 como en le backend. Actualmente, NodeJS es ampliamente utilizado para 
 crear APIs, aplicaciones web, servidores, sistema en tiempo real y aplicaciones
 escalables de alto rendimiento.
 
 NodeJS se utiliza para creaer sitios web dinámicos y aplicaciones eficientes 
 utilizando el lenguaje de programación JavaScript. Muchos desarrolladores 
 eligen este entorno de ejcución debido a su rapidez y capacidad para manejar múltiples
 procesos sin  bloqueos, incluso cuando existen miles de conexiones simultáneas.

 Gracias a su arquitectura basada en eventos y procesamiento asíncronico, NodeJS es ideal
 para aplicaciones que requieren comunicaciòn en tiempo real y tranmisión constante de 
 datos.

 Por ejemplo, NodeJS es ampliamente utilizado en aplicaciones de Internet de las 
 Cosas(loT), plataformas de streaming, APIs REST, sitemas de mensajeria instantánea y
 aplicaciones en tiempo real, ya que ofrece un rendimiento estable, rápido y escalable
 frente a grandes cantidades de usuarios conectados al mismo tiempo.

 CARACTERÍSTICAS

  Las características de NodeJS lo convierten en uno de los entornos de ejecución más 
 utilizados en el desarrollo web moderno. Su arquitectura basada en eventos y su 
 modelo de entrada y salida no bloqueante permite gestionar múltiples solicitudes 
 al mismo tiempo de manera rápida y eficiente, sin que el servidor se detenga esperando 
 respuestas.
 
 Una de las primcipales características de NodeJS es su arquitectura de un solo hilo, 
 que utiliza bucles de eventos y funciones de devolución para manejar varias conexiones
 simultáneamente, Gracias a esto, logra um excelente rendimiento y un mejor aprovechamiento
 de los recursos del sistema.

 Además, NodeJS es altamente escalable, por lo que puede manejar grandes cantidades de 
 usuarios y conexiones en tiempo real. Esto lo hace ideal para aplicaciones como chats 
 en línea, videojuegos multijugador, plataformas de streaming y sistemas de videoconferencia.

 Otra característica importante es su velocidad de ejcución, ya que utiliza el motor V8
 de Google Chrome, capaz de convertir el código de JavaScript en código máquina para mejorar
 el rendimiento de las aplicaciones. 

 NodeJ  también se destaca por su compatibilidad con diferentes sitemas operativos como 
 Windows, Linux y MacOs, permitiendo que los desarrolladores trabajen en distintas  
 plataformas sin difictutades.

 El hecho de utilizar JavaSript tanto como en el Fronted como en el backend facilita el
 aprendizaje, acelera el desarrollo y permite reutilizar el código de manera más eficiente.

 Fimalmente, NodeJs ofrece transsición rápida de datos y funcionamiento sin almacenamiento en 
 búfer, lo que significa que los datos se envían en tiempo real tan pronto como están disponible,
 reduciendo la latencia y mejorando la experiencia del usuario en aplicaciones dinámicas y de 
 comunicación constante.

 VENTAJAS 

  Una de sus principales ventajas es que se basa en JavaScript, uno de los lenguajes de programación
 más populares y utilizados en el mundo. Gracias a esto, los desarrolladores pueden aprenderlo con 
 mayor facilidad y utilizar el mismo lenguaje tanto en el frontend como en el backend, permitiendo 
 una mejor reutilización del código y un desarrollo más rápido. 

 Otra ventaja importante es que NodeJS es gratuito y de código abierto, lo que permite a empresas 
 y desarrolladores crear aplicaciones sin necesidad de pagar licencias. Esto lo convierte en una 
 opción accesible para proyectos pequeños, startups y grandes empresas.

 NodeJs permite trabajar con JavaSript Full Stack, es decir, utilizar JavaScript tanto en el lado
 del cliente como en el servidor. Esto facilita el mantenimiento de las aplicaciones y mejora la 
 productividad de los desarrollladores.

 NodeJS cuenta con una comunidad muy grande y activa que constantemente desarrolla herramientas, 
 librerías y paquetes que pueden integrarse facilmente en los proyectos. Gracias a esta comunidad,
 existen miles de recursos y soluciones disponibles para los desarrolladores.

 Finalmente, una de las ventajas más importantes de Node.js es su capacidad para manejar múltiples
 solicitudes al mismo tiempo mediante una arquitectura basada en eventos y procesamiento asíncrono. 
 Esto permite que las aplicaciones funcionen de manera rápida, eficiente y estable incluso cuando
 existen miles de usuarios conectados simultáneamente.

 DESVENTAJAS 
 
  NodeJs ofrece muchas ventajas; sin embargo presenta muchas desventajas. Una de ellas es que la 
 programación asíncronica puede hacer que el código sea más complejo y difícil de entender para 
 algunos desarrolladores, lo que puede aumentar el tiempo de desarrollo y depuración.

 Además, NodeJs no es la mejor opción para aplicaciones que requieren procesos muy pesados o 
 cáculos intensivos, como edición de videos o inteligencia artificial, debido a su arquitectura 
 de un solo hilo.

 Por último, algunas herramientas y librerías de NodeJs aún se encuentran en constante desarrollo,
 por lo que en cientos casos pueden tener documentación limitada o menor estabilidad en comparación 
 con tecnologías más antiguas y consolidadas.

 CONCLUSION

  En conclusión, Node Js es un entorno de ejcuciòn muy importante y utilizado en el desarrollo web 
 moderno. Gracias a su velocidad, eficiencia y capacidad para manejar mùltiples conexiones al mismo 
 tiempo, se ha convertido en una herramienta ideal para crear aplicaciones dinámica, escalables y en
 tiempo real.

 Además, al estar basado en JavaScript, facilita el desarrollo tanto en el Frontend como en el backend,
 permitiendo una mayor reutilización del código y un apendizaje más sencillo para los desarrolladores.
 Aunque presenta algunas desventajas, como la complejidad de la programación asíncrona y sus limitaciones 
 en tareas de procesamiento intensivos, NodeJs continúa siendo una de las tecnologías más populares y
 versátiles para la creación de aplicaciones y servicios web modernos.
*/
 //EJEMPLO

 const http = require('http');
 
 const servidor = http.createServer((req, res) => {
  res.write("Hola mundo desde Node.js");
  res.end();
 });
 
 servidor.listen(3000);
 console.log('Servidor ejecutándose en el puerto 3000');

 //COMANDOS NPM//

 /*
 Npm por sus siglas significan "Node package manager", es un gestor de paquetes utilizado en proyectos 
 NodeJs. Su función principal es permitir a los desarrolladores instalar, administrar y compartir
 librerías, herramientas y dependencias de manera sencilla y rápida.
 
 Los proyectos disponibles dentro del registro de npm son conocidos como "paquetes". Estos paquetes 
 contienen código desarrollados por otros programadores que puede reutilizarse en diferentes 
 aplicaciones, evitando así tener que escribir todo desde cero durante el desarrollo.

 Gracias a npm, los desarrolladores pueden acceder fácilmente a millones de librerías y herramientas 
 que ayudan a crear aplicaciones más completas y eficientes. Actualmente, el registro de npm cuenta 
 con más de 1,3 millones de paquetes utilizados por millones de desarrolladores en todo el mundo.

 Npm puede utizarse de dos formas: a nivel de proyecto y a nivel global. A nivel de proyecto, permite
 instalar y administrar dependencias específicas de una aplicación. A nivel global, permite instalar
 herramientas disponibles para todo el sistema y utilizarlas desde el terminal en cualquier proyecto.
 /*


 //EXPRESS//

 /*
 Express.JS es un framework para NodeJS que permite crear aplicaciones web y servidores de forma rápida, 
 organizada y estructuradas. Su objetivo principal es facilitar el desrrollo backend mediante herramientas
 y funciones que simplifican el manejo de rutas, solicitudes y respuesra HTTP.

  Express funciona utilizando un sistema de middleware, que consite en una serie de funciones que procesan 
 las solicitudes realizadas por los usuarios. Estas funciones pueden modificar la solicitud, la respuesta
 o finalizar el proceso de cominicaciñon entre el cliente y el servidor. Gracias a esto los desarrollladores
 pueden construir aplicaciones más modeulares organizadas y fáciles de mantener.

 El funcionamiento de Express.js se basa nela creación de rutas que responden a diferentes métodos HTTP, 
 como GET, POST, PUT y DELETE. Esto permite definir acciones específicas para cada URL y facilita la creación
 de APIs TESTful y aplicaciones web dinámicas.

 Una de las características más importante de express que es un sistema de routing 
 que ayuda a organizar las diferentes rutas de una aplización de forma clara y sencilla.
 Además el uso de middleware permite agregar funcionalidades como autenticación, validación 
 de manejos de datos, manejo de errores y seguridad.

 Express.JS también se destaca por su compatibilidad con diferentes bases de datos 
 como MongoDB y MySQL, así como también su integración con herramientas y librerías como
 Mongoose, utilizada para modelar datos en MongoDB

 Gracias a  su rapidez, flexibilidad y simplicidad, Express.JS se ha convertido en uno 
 de los frameworks más utilizados en el desarrollo de aplicaciones web modernas con 
 Node.JS.

 //Ventajas://
  
 /*
 Express.JS ofrece múltiples ventajas que lo convierten en uno de los frameworks más
 utilizados junto con Node.JS para el desarrollo de aplicaciones web. Una de sus principales 
 ventajas es que un framework minimalista y ligero, ya que proporciona únicamente las 
 herramientas necesarias para desarrollar aplicaciones rápidas y eficientes, permitiendo 
 agregar funcionalidades adicionales adicionales según las necesidades del proyecto.

 Otra ventaja importante es su facilidad de aprendizaje y uso. Express.JS cuenta con una
 sintaxis sencilla en intiuitiva, lo que facilita el desarrollo tanto para programadores 
 principiantes como experimentados. Además, al estar basado en el Node.Js, permite integrarse 
 fácilmenre con otros módulos y herramientas del ecosistema JavaSript.

 Express.Js también se destaca por su sistema de middleware, que permite agregar funcionalidades
 como autenticación, manejo de errores, validacion de datos y seguridad de manera modular y
 organizada.

 Además su potente sistema de enrutamiento facilita la gestión de diferentes solicitudes 
 HTTO yURLs dentro de una aplicación, permitiendo crear aplicaciones web y APIs y RESTful
 de forma clara y estructurada.
 
 Otra ventaja importante es su compatibilidad con motores de plantillas y bases de datos 
 como MongoDB y MySQL, facilitandola creación de aplicaciones dinámicas y completas. 

 Finalmente, Express.JS es altamente escalable gracias a su modelo asíncronico y basado 
 en eventos, lo que permite manejar múltiples conexiones simultáneamente y desarrollar 
*/
 
 //DESVENTAJAS//

 /*
 Una de las principales ventajas es que no ofrece una estructura estricta para organizar 
 el código, lo que puede provocar que algunas aplicaciones se vuelvan desordenadas y 
 difíciles de mantener si no se organiza correctamente.

 Además Express.js depende de Node.Js por lo que puede existir una pequeña sobre carga 
 de rendimientos en aplicaciones que requieren procesos extremadamente rápidos o complejos.

 Otra limitación es que incluye pocas funcionalidades avanzadas de forma predeterminada
 por lo que los desarrolladores suelen necesitar módulos adicionales para ampliar sus 
 capacidades.

 El sitema middleware, aunque es muy poderoso, puede resultar difícil de entender para 
 principiantes y generar errores si no se utiliza adecuadamente.

 Finalmente, Express.Js no cuenta con tipado fuerte de manera nativa, lo que puede 
 aumentar la posibilidad de errores en aplicaciones grandes como lògica compleja.
*/

  //FUNCIONAMIENTO DE EXPRESS.JS//
 /*
  Express.Js funciona mediante un sistema de solicitudes y respuestas HTTP en el cliente 
 y el servidor. Cuando un usuario realiza una petición, Express.Js la procesa utilizando
middleware y rutas previamente definidas por el desarrollador.

 El framework utiliza mètodos HTTP como GET, POST, PUT y DELETE para mejorar diferentes 
 acciones dentro de la aplicación. Además, Express.Js simplifica el trabajo con servidores 
 en Node.js, gracias a su sistema de routing y middleware, permitiendo desarrollar aplicaciones 
 web y APIs de forma más rápida, organizada y eficiente.

*/
 // PACKAGE.JSON//
 /*
  Package.son es un archivo en formato JSON ubicado en la carpeta principal de un proyecto
 en Node.Js. Este Archivo contiene información importante sobre el proyecto, como el nombre,
 versión, descripción, autor, dependencias y scripts utlizados durante el desarrollo.

 Su función principal es permitir que Node.js y npm administren de forma organizada las 
 librerías, paquetes y configuraciones necesarias para que el proyecto funcione correctamente.

 El archivo package.json es muy importante porque facilita la gestión de dependencias,
 mostrando todas las librerías utilizadas en el proyecto y permitiendo instalarlas 
 fácilmente en otros equipos o entornos de desarrollo.
 
 Además, este archivo almacena metadatos del proyecto, información el el repositorio
 y scripts personalizados que ayudan a automatizar tareas comunes como ejecutar la
 aplicación, realizar pruebas o compilar el proyecto.

 Gracias a package.json, los desarrolladores pueden mantener una mejor organización, 
 control de versiones y administración de configuraiones dentro de sus aplicaciones 
 desarrolladas con Node.js.*/




