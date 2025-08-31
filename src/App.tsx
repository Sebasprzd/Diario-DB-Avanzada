import React, { useState, useEffect } from 'react';
import { Calendar, ExternalLink, Database, User, Menu, X, ChevronRight } from 'lucide-react';

interface WeekContent {
  week: number;
  title: string;
  content: React.ReactNode;
}

function App() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const weeks: WeekContent[] = [
    {
      week: 1,
      title: "Orientación a Objetos en Bases de Datos (Modelo Objeto Relacional - MOR)",
      content: (
        <div className="space-y-8">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">📚 Información del Curso</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Detalles del Curso</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li><strong>Curso:</strong> Bases de Datos Avanzadas</li>
                  <li><strong>Profesor:</strong> Huber Fallas Romero</li>
                  <li><strong>Apoyo:</strong> Profesor York (algunas sesiones)</li>
                  <li><strong>Tema principal:</strong> Modelo Objeto Relacional (MOR)</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Contexto</h4>
                <p className="text-gray-700 text-sm">
                  Semana introductoria pero intensa, con apoyo del profesor York debido a 
                  incapacidad temporal del profesor Huber. El profesor York demostró conocimiento 
                  profundo y motivó la exploración de aplicaciones reales.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-green-900 text-xl mb-4">🎯 Modelo Objeto Relacional (MOR)</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              El MOR integra lo mejor del modelo relacional clásico con los principios de la programación 
              orientada a objetos (POO). A diferencia de las bases de datos relacionales puras donde los datos 
              se almacenan en tablas planas con relaciones basadas en claves foráneas, el MOR permite una 
              representación más rica y natural de información compleja.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-3">Características del MOR:</h4>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• <strong>Definición de tipos:</strong> Clases personalizadas con atributos y métodos (similar a Java/Python)</li>
                  <li>• <strong>Composición y agregación:</strong> Tipos que incluyen otros como partes integrales o referencias</li>
                  <li>• <strong>Herencia:</strong> Tipos que heredan de otros, reutilizando atributos y métodos</li>
                  <li>• <strong>Vectorización:</strong> Arrays o listas dentro de atributos, evitando tablas auxiliares</li>
                  <li>• <strong>Tablas tipadas y anidadas:</strong> Estructuras complejas con integridad referencial</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-3">Ventajas vs BD Relacionales:</h4>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Manejo flexible de datos no estructurados o semi-estructurados</li>
                  <li>• Mejor escalabilidad en aplicaciones modernas (e-commerce, CMS)</li>
                  <li>• Modelado más intuitivo: "empleado" con direcciones múltiples se vectoriza directamente</li>
                  <li>• Evita joins complejos para estructuras anidadas</li>
                  <li>• Resuelve limitaciones de rigidez de BD relacionales normales</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-green-900 mb-3">Ejemplo Práctico de MOR:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-gray-900">BD Relacional Tradicional:</strong>
                  <div className="bg-gray-100 p-3 rounded mt-2 text-xs font-mono">
                    <p>-- Tabla empleados</p>
                    <p>CREATE TABLE empleados (</p>
                    <p>&nbsp;&nbsp;id INT,</p>
                    <p>&nbsp;&nbsp;nombre VARCHAR(100)</p>
                    <p>);</p>
                    <p>-- Tabla direcciones separada</p>
                    <p>CREATE TABLE direcciones (</p>
                    <p>&nbsp;&nbsp;id INT,</p>
                    <p>&nbsp;&nbsp;empleado_id INT,</p>
                    <p>&nbsp;&nbsp;direccion VARCHAR(200)</p>
                    <p>);</p>
                  </div>
                </div>
                <div>
                  <strong className="text-gray-900">Modelo Objeto Relacional:</strong>
                  <div className="bg-gray-100 p-3 rounded mt-2 text-xs font-mono">
                    <p>-- Tipo direccion</p>
                    <p>CREATE TYPE tipo_direccion AS (</p>
                    <p>&nbsp;&nbsp;calle VARCHAR(100),</p>
                    <p>&nbsp;&nbsp;ciudad VARCHAR(50)</p>
                    <p>);</p>
                    <p>-- Tabla empleado con vectorización</p>
                    <p>CREATE TABLE empleados (</p>
                    <p>&nbsp;&nbsp;id INT,</p>
                    <p>&nbsp;&nbsp;nombre VARCHAR(100),</p>
                    <p>&nbsp;&nbsp;direcciones tipo_direccion[]</p>
                    <p>);</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-xs mt-3">
                <strong>Beneficio:</strong> En MOR se vectoriza directamente sin necesidad de JOINs para consultas simples, 
                manteniendo integridad referencial como JSON estructurado.
              </p>
            </div>

            <div className="bg-green-100 p-4 rounded-lg">
              <p className="text-green-800 text-sm">
                <strong>Implementaciones y comparaciones:</strong> Oracle (pionero con Oracle Database), PostgreSQL (extensiones CREATE TYPE e INHERITS), 
                IBM-DB2 (integración nativa). Permite migraciones fluidas desde sistemas relacionales legacy. Comparado con NoSQL 
                (MongoDB), mantiene ACIDidad y consultas SQL, pero añade flexibilidad OOP, siendo un híbrido ideal para entornos empresariales.
                Todo complementado con operaciones CRUD adaptadas a estructuras complejas.
              </p>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-yellow-900 text-xl mb-4">🔬 Laboratorio #01: Modelo Objeto Relacional</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Se asignó el Laboratorio_01, enfocado en demostrar el uso del MOR en PostgreSQL (elegido por conocimiento previo). 
              Las especificaciones del profesor fueron claras: conformar grupo máximo 3 personas, usar chat Moodle para dudas, 
              entregar PDF completo + video explicativo en 2 semanas.
            </p>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Especificaciones del Laboratorio</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Grupo:</strong> Máximo 3 personas ("Data Wizards" - trabajo individual por ahora)</li>
                  <li>• <strong>Motor:</strong> PostgreSQL (elegido por experiencia previa)</li>
                  <li>• <strong>Duración:</strong> 2 semanas</li>
                  <li>• <strong>Entregables:</strong> PDF con problemas, respuestas, pantallazos, scripts + Video explicativo paso a paso</li>
                  <li>• <strong>Comunicación:</strong> Chat en Moodle para consultas y dudas</li>
                </ul>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Planteo del Problema: Sistema de Gestión de Biblioteca</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Basado en material de Oracle suministrado, desarrollé una guía para demostrar MOR en PostgreSQL. 
                  Elegí un tema familiar: sistema de gestión de biblioteca, modelando libros, autores y préstamos con estructuras complejas.
                </p>
                
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <strong className="text-yellow-900">Definiciones de Tipos:</strong>
                    <ul className="text-gray-700 mt-1 space-y-1">
                      <li>• <strong>tipo_autor:</strong> (nombre, fecha_nacimiento)</li>
                      <li>• <strong>tipo_libro:</strong> (título, ISBN)</li>
                      <li>• <strong>tipo_prestamo:</strong> Composición con agregación</li>
                      <li>• <strong>tipo_libro_digital:</strong> Hereda de tipo_libro + URL</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-yellow-900">Funcionalidades Avanzadas:</strong>
                    <ul className="text-gray-700 mt-1 space-y-1">
                      <li>• <strong>REF:</strong> Referencias entre objetos</li>
                      <li>• <strong>Métodos:</strong> calcular_multa() dentro de tipos</li>
                      <li>• <strong>Vectorización:</strong> Arrays de tipo_autor</li>
                      <li>• <strong>Tablas anidadas:</strong> Columnas de tipos vectorizados</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Implementación Técnica Completa:</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <strong className="text-yellow-900">Procesos CRUD Implementados:</strong>
                    <ul className="text-gray-700 mt-1 space-y-1">
                      <li>• <strong>Insertar data:</strong> Scripts para poblar tablas (INSERT INTO libros VALUES(...))</li>
                      <li>• <strong>Actualizar data:</strong> UPDATE para modificar atributos en objetos heredados</li>
                      <li>• <strong>Recuperar data:</strong> SELECT con DEREF para estructuras base y derivadas</li>
                      <li>• <strong>Dependencias:</strong> Integridad referencial con FOREIGN KEY sobre tipos</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-100 p-3 rounded">
                    <p className="text-gray-800 text-xs">
                      <strong>Ejemplo de consulta MOR:</strong> SELECT DEREF(p.libro).titulo, p.fecha_prestamo 
                      FROM prestamos p WHERE p.usuario.nombre = 'Juan';
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-100 p-4 rounded-lg">
              <p className="text-yellow-800 text-sm">
                <strong>Resultado:</strong> Laboratorio realizado con éxito, demostrando uso completo del MOR en PostgreSQL 
                con todos los conceptos de orientación a objetos aplicados: herencia, vectorización, tablas anidadas y operaciones CRUD adaptadas.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 5,
      title: "Particionamiento de Bases de Datos",
      content: (
        <div className="space-y-8">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-purple-900 text-xl mb-4">📊 Particionamiento o Fragmentación</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              La semana 5 se centró en el particionamiento/fragmentación de bases de datos. Debido a la ausencia del profesor York, 
              las clases fueron impartidas por un suplente utilizando material preparado por <strong>Jorge Ruiz (York)</strong> para 
              <strong>Microsoft SQL Server 2019</strong>. El tema se extendió 2-3 semanas debido a la elaboración del trabajo y exposiciones de todos los grupos.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-purple-900 mb-3">¿Qué es el Particionamiento?</h4>
              <p className="text-gray-700 text-sm mb-3">
                <strong>Segmentar tablas muy grandes en pequeñas partes</strong> para mejorar no solo el mantenimiento, sino 
                disminuir tiempos de respuesta en procesos de lectura/recuperación. A diferencia de BD relacionales tradicionales 
                sin particionamiento, donde las tablas grandes se vuelven cuellos de botella, el particionamiento mejora:
              </p>
              <div className="grid md:grid-cols-4 gap-3 text-sm">
                <div className="text-center p-3 bg-purple-100 rounded-lg">
                  <strong className="text-purple-900">Rendimiento</strong>
                  <p className="text-purple-700">Consultas de lectura</p>
                </div>
                <div className="text-center p-3 bg-blue-100 rounded-lg">
                  <strong className="text-blue-900">Tiempo</strong>
                  <p className="text-blue-700">Respuesta del sistema</p>
                </div>
                <div className="text-center p-3 bg-green-100 rounded-lg">
                  <strong className="text-green-900">Mantenimiento</strong>
                  <p className="text-green-700">Mantenibilidad del esquema</p>
                </div>
                <div className="text-center p-3 bg-yellow-100 rounded-lg">
                  <strong className="text-yellow-900">Distribución</strong>
                  <p className="text-yellow-700">Física de datos</p>
                </div>
              </div>
              <p className="text-gray-600 text-xs mt-3">
                <strong>Nota:</strong> Dependiendo de la técnica implementada, los procesos de escritura/lectura pueden ser más complejos o simples.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-purple-900 mb-3">Contexto de la Semana:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-gray-900">Tareas entregadas:</strong>
                  <ul className="text-gray-700 mt-1 space-y-1">
                    <li>• GraphQL (2-9 julio 2025)</li>
                    <li>• Sentencias SQL - Fragmentación Vertical</li>
                    <li>• Segmentación Horizontal</li>
                    <li>• Ejemplos de segmentación de datos</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-gray-900">Modalidad extendida:</strong>
                  <ul className="text-gray-700 mt-1 space-y-1">
                    <li>• 2-3 semanas de duración</li>
                    <li>• Elaboración de trabajos grupales</li>
                    <li>• Exposiciones de todos los grupos</li>
                    <li>• Material por Jorge Ruiz (York)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">📋 Particionamiento Vertical</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-2">Concepto:</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Divide una tabla en dos o más tablas, <strong>manteniendo un campo común</strong> (clave primaria). 
                  Separa campos de uso frecuente de campos menos usados o pesados (como fotos, documentos).
                </p>
                <h4 className="font-semibold text-blue-900 mb-2">¿Para qué sirve?</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• Optimiza consultas que solo requieren ciertos campos</li>
                  <li>• <strong>Reduce carga de E/S</strong> (lectura de disco)</li>
                  <li>• Mejora rendimiento en accesos constantes a campos específicos</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-2">Demostración práctica:</h4>
                <p className="text-gray-700 text-xs mb-2">Consulta original sobre tabla completa:</p>
                <div className="bg-gray-100 p-3 rounded text-xs font-mono space-y-1 mb-3">
                  <p>-- Set statistics on</p>
                  <p>set statistics io on</p>
                  <p>set statistics time on</p>
                  <p>-- Query on table</p>
                  <p>select er.reportid, er.reportname, er.reportnumber</p>
                  <p>from dbo.employeereports er</p>
                  <p>where er.reportnumber like '%33%'</p>
                </div>
                <p className="text-gray-700 text-xs mb-2">Consulta optimizada en tabla particionada:</p>
                <div className="bg-gray-100 p-3 rounded text-xs font-mono space-y-1">
                  <p>-- Query on vertically partitioned table</p>
                  <p>select rd.reportid, rd.reportname, rd.reportnumber</p>
                  <p>from dbo.reportsdata rd</p>
                  <p>where rd.reportnumber like '%33%'</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-green-900 text-xl mb-4">📊 Particionamiento Horizontal</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-2">Concepto:</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Divide filas según un criterio definido (columna pivote): año, región, rango de fechas, etc. 
                  Los datos se distribuyen en particiones con copia completa de la definición de tabla original. 
                  SQL Server las maneja automáticamente como una sola tabla lógica.
                </p>
                
                <div className="bg-green-100 p-3 rounded-lg">
                  <p className="text-green-800 text-sm">
                    <strong>Ejemplo conceptual:</strong> Tabla Ventas con registros de 10 años particionada por año. 
                    Consultas sobre 2024 solo acceden a esa partición, reduciendo significativamente el tiempo de respuesta.
                  </p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-2">Ventajas:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• Acelera consultas específicas (por rango de fechas, región)</li>
                  <li>• Mejora manejo de grandes volúmenes de datos</li>
                  <li>• Reduce impacto de mantenimientos y eliminaciones masivas</li>
                  <li>• Optimiza consultas por rangos usando SET STATISTICS IO ON y TIME ON</li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-2">Comparación con BD Tradicionales:</h4>
                <p className="text-gray-700 text-sm">
                  A diferencia de sistemas relacionales tradicionales, el particionamiento horizontal permite optimizar 
                  consultas reduciendo filas escaneadas, mejorar escalabilidad y facilitar mantenimientos, similar a 
                  Cassandra con particionamiento automático pero manteniendo integridad ACID.
                </p>
              </div>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg flex items-start space-x-3">
              <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-blue-900">Material de Segmentación (Jorge Ruiz):</strong>
                <br />
                <a 
                  href="https://drive.google.com/drive/folders/1yGRQre1f9TuMODO2dmWd3VRQwWYmB57d?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-sm"
                >
                  Archivos de segmentación brindados por el suplente - Google Drive
                </a>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-yellow-900 text-xl mb-4">⚖️ Análisis Comparativo</h3>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white rounded-lg shadow-sm text-xs">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-900 font-semibold border-r">Aspecto</th>
                    <th className="px-4 py-3 text-left text-blue-900 font-semibold border-r">Vertical</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold">Horizontal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 text-gray-900 font-medium border-r bg-gray-50">División</td>
                    <td className="px-4 py-3 text-blue-700 border-r">Por columnas</td>
                    <td className="px-4 py-3 text-green-700">Por filas</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900 font-medium border-r bg-gray-50">Beneficio</td>
                    <td className="px-4 py-3 text-blue-700 border-r">Reduce I/O específico</td>
                    <td className="px-4 py-3 text-green-700">Acelera por rangos</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-900 font-medium border-r bg-gray-50">Uso ideal</td>
                    <td className="px-4 py-3 text-blue-700 border-r">Campos pesados</td>
                    <td className="px-4 py-3 text-green-700">Datos históricos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 6,
      title: "Bases de Datos Distribuidas y Réplicas",
      content: (
        <div className="space-y-8">
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-indigo-900 text-xl mb-4">🌐 Bases de Datos Distribuidas</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-indigo-900 mb-3">🎯 Definición:</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                <strong>Una base de datos distribuida</strong> almacena datos en múltiples ubicaciones físicas, pero los gestiona 
                como si fueran una sola base lógica. Estas bases permiten <strong>escalar horizontalmente</strong>, mejorar el 
                rendimiento y garantizar la disponibilidad ante fallos. La <strong>replicación de datos</strong>, donde un servidor 
                maestro distribuye copias a servidores esclavos, es clave para la tolerancia a fallos, balanceo de carga y respaldo 
                sin afectar el entorno de producción.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-indigo-900 mb-3">📋 Sistema Distribuido:</h4>
              <p className="text-gray-700 text-sm mb-3">
                Es un sistema en el que los datos se <strong>almacenan de manera física en múltiples ubicaciones</strong> 
                (servidores o centros de datos), pero se <strong>gestionan y acceden como si estuvieran en una sola base 
                de datos lógica</strong>.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-indigo-900 mb-2">📋 Características Clave:</h4>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>
                    <strong>• Distribución de datos:</strong> Se reparten entre diferentes nodos geográficos o servidores. 
                    Cada nodo puede contener una porción de los datos (partición) o una copia completa (replicación)
                  </li>
                  <li>
                    <strong>• Transparencia:</strong> Desde el punto de vista de aplicaciones o usuarios, parece que toda 
                    la información está centralizada, aunque en realidad está distribuida
                  </li>
                  <li>
                    <strong>• Escalabilidad horizontal:</strong> Permiten escalar añadiendo más nodos para soportar 
                    mayor carga o volumen de datos
                  </li>
                  <li>
                    <strong>• Tolerancia a fallos:</strong> Si un nodo falla, el sistema puede redirigir las solicitudes 
                    a otros nodos que contienen copias de los datos
                  </li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-indigo-900 mb-2">⚖️ Modelo CAP:</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-blue-100 rounded">
                    <strong className="text-blue-900">Consistencia:</strong> <span className="text-gray-700">Todos los nodos ven los mismos datos</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong className="text-green-900">Disponibilidad:</strong> <span className="text-gray-700">Sistema siempre operativo</span>
                  </div>
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Tolerancia a particiones:</strong> <span className="text-gray-700">Funciona ante fallos de red</span>
                  </div>
                </div>
                <p className="text-gray-600 text-xs mt-3">
                  Existen mecanismos de control de concurrencia y replicación para garantizar coherencia de datos. 
                  Algunos sistemas priorizan la <strong>disponibilidad sobre la consistencia inmediata</strong>.
                </p>
              </div>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg mt-4">
              <p className="text-gray-700 text-sm">
                <strong>Nota:</strong> Aunque ofrece muchas ventajas como alta disponibilidad y consultas más rápidas, 
                también implica retos como latencia, mayor complejidad técnica y limitaciones en las operaciones de escritura.
              </p>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-green-900 text-xl mb-4">🔄 Concepto de Réplica de Datos</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <p className="text-gray-700 text-sm leading-relaxed">
                <strong>La replicación de datos</strong> en bases de datos distribuidas es el proceso mediante el cual una 
                <strong>copia exacta</strong> de los datos almacenados en un servidor fuente (maestro) se mantiene sincronizada 
                en uno o varios servidores destino (esclavos o réplicas). El objetivo es garantizar la <strong>disponibilidad 
                de la información</strong>, la <strong>tolerancia a fallos</strong> y el <strong>balanceo de carga</strong>.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-400">
                <h4 className="font-semibold text-green-900 mb-3">✅ Ventajas Detalladas</h4>
                <ul className="text-gray-700 space-y-2 text-xs">
                  <li>
                    <strong>• Alta disponibilidad de los datos:</strong> En caso de que el servidor maestro falle por motivos 
                    de hardware, software o mantenimiento, las réplicas permiten que las aplicaciones sigan accediendo a la 
                    información desde otros servidores esclavos, evitando interrupciones en el servicio
                  </li>
                  <li>
                    <strong>• Balanceo de carga:</strong> Cuando las aplicaciones requieren muchas consultas de lectura, como 
                    en aplicaciones web, tiendas en línea o plataformas de contenido, se pueden distribuir las peticiones entre 
                    los servidores esclavos, reduciendo la presión sobre el servidor maestro
                  </li>
                  <li>
                    <strong>• Recuperación ante desastres:</strong> En caso de pérdida total o corrupción de datos en el maestro, 
                    las réplicas pueden utilizarse como fuente para restaurar la información y minimizar el tiempo de inactividad
                  </li>
                  <li>
                    <strong>• Reducción de latencia geográfica:</strong> En entornos geográficamente distribuidos, permite colocar 
                    copias de los datos cerca de los usuarios finales, reduciendo la latencia y mejorando tiempos de respuesta 
                    (fundamental para empresas multinacionales)
                  </li>
                  <li>
                    <strong>• Respaldos sin impacto:</strong> Las réplicas pueden utilizarse para realizar copias de seguridad sin 
                    afectar el rendimiento del servidor maestro, operaciones más rápidas y sin impacto en producción
                  </li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-400">
                <h4 className="font-semibold text-red-900 mb-3">⚠️ Desventajas Detalladas</h4>
                <ul className="text-gray-700 space-y-2 text-xs">
                  <li>
                    <strong>• Posible latencia en la replicación:</strong> Aunque en la mayoría de los casos la actualización 
                    ocurre en segundos o milisegundos, en sistemas con alta carga o redes lentas puede haber desfase entre 
                    maestro y réplicas, generando inconsistencias temporales
                  </li>
                  <li>
                    <strong>• Mayor complejidad técnica:</strong> Se requiere personal capacitado para configurar, monitorear 
                    y mantener el proceso de replicación, además de contar con herramientas adicionales de monitoreo y alertas
                  </li>
                  <li>
                    <strong>• Riesgo de inconsistencia temporal:</strong> Si ocurre un fallo en el maestro antes de que se 
                    complete la replicación de las últimas transacciones, podría producirse una pérdida de datos recientes 
                    en las réplicas
                  </li>
                  <li>
                    <strong>• Consumo adicional de ancho de banda:</strong> Especialmente en replicaciones en tiempo real o 
                    en entornos donde la red tiene limitaciones. La transferencia constante de cambios puede afectar el 
                    rendimiento de otras aplicaciones
                  </li>
                  <li>
                    <strong>• Limitación en escalabilidad de escrituras:</strong> Mientras que mejora el rendimiento en consultas 
                    de lectura, todas las operaciones de escritura siguen concentrándose en el maestro, convirtiéndose en cuello 
                    de botella en sistemas con alta carga de escritura
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">🏗️ Requerimientos Hardware y Software</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-3">🖥️ Hardware Mínimo Recomendado</h4>
                <div className="space-y-3">
                  <div className="border-l-4 border-green-400 pl-3">
                    <strong className="text-green-900">Servidor Maestro:</strong>
                    <ul className="text-gray-700 text-sm mt-1 space-y-1">
                      <li>• Procesador multinúcleo (4 núcleos o más)</li>
                      <li>• Memoria RAM suficiente (depende del volumen de datos y carga de trabajo)</li>
                      <li>• Discos rápidos (SSD recomendado)</li>
                      <li>• Conexión de red de alta velocidad</li>
                    </ul>
                  </div>
                  <div className="border-l-4 border-blue-400 pl-3">
                    <strong className="text-blue-900">Servidor(es) Esclavo(s):</strong>
                    <ul className="text-gray-700 text-sm mt-1 space-y-1">
                      <li>• Características similares o inferiores al maestro (depende de la carga de lectura esperada)</li>
                      <li>• Espacio en disco suficiente para almacenar la base completa</li>
                      <li>• Conexión estable y de baja latencia con el maestro</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-3">💾 Software Necesario</h4>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>
                    <strong>• Sistema gestor de bases de datos</strong> que soporte replicación: 
                    <div className="mt-1 text-xs bg-gray-100 p-2 rounded">
                      MySQL, MariaDB, PostgreSQL, MongoDB
                    </div>
                  </li>
                  <li>
                    <strong>• Sistema operativo compatible:</strong>
                    <div className="mt-1 text-xs bg-gray-100 p-2 rounded">
                      Linux o Windows Server
                    </div>
                  </li>
                  <li><strong>• Herramientas de monitoreo</strong> y gestión de replicación</li>
                  <li>
                    <strong>• Configuración de red</strong> con puertos habilitados:
                    <div className="mt-1 text-xs bg-gray-100 p-2 rounded">
                      Ejemplo: puerto 3306 para MySQL
                    </div>
                  </li>
                </ul>
                
                <div className="bg-gray-50 p-3 rounded-lg mt-3">
                  <p className="text-gray-700 text-xs">
                    <strong>Requerimiento clave:</strong> Su implementación requiere hardware adecuado, 
                    un sistema gestor compatible con replicación, y una red rápida y estable.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-purple-900 text-xl mb-4">🎯 Escenarios que Califican para Implementación</h3>
            <p className="text-gray-700 mb-4 text-sm leading-relaxed">
              Este enfoque es <strong>ideal en sistemas críticos, de alto tráfico de lectura o distribuidos geográficamente</strong>. 
              Los siguientes escenarios son candidatos perfectos:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">🏦 Sistemas Críticos con Alta Disponibilidad</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-red-100 rounded">
                    <strong className="text-red-900">Banca:</strong> <span className="text-gray-700">Transacciones financieras 24/7</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong className="text-green-900">Salud:</strong> <span className="text-gray-700">Sistemas de vida crítica</span>
                  </div>
                  <div className="p-2 bg-blue-100 rounded">
                    <strong className="text-blue-900">E-commerce:</strong> <span className="text-gray-700">Ventas sin interrupción</span>
                  </div>
                </div>
                <p className="text-gray-600 text-xs mt-2">
                  En sectores donde la <strong>interrupción del servicio puede tener consecuencias financieras, 
                  legales o incluso de seguridad</strong> para los usuarios, garantizar la continuidad operativa es fundamental.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">📊 Alto Volumen de Consultas de Lectura</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-yellow-100 rounded">
                    <strong className="text-yellow-900">Blogs:</strong> <span className="text-gray-700">Gran tráfico de lectores</span>
                  </div>
                  <div className="p-2 bg-orange-100 rounded">
                    <strong className="text-orange-900">Catálogos:</strong> <span className="text-gray-700">Productos en tiendas online</span>
                  </div>
                  <div className="p-2 bg-pink-100 rounded">
                    <strong className="text-pink-900">Redes sociales:</strong> <span className="text-gray-700">Millones de consultas simultáneas</span>
                  </div>
                </div>
                <p className="text-gray-600 text-xs mt-2">
                  Deben responder de manera rápida y eficiente a <strong>miles o millones de peticiones de usuarios simultáneos</strong>. 
                  La replicación permite distribuir estas consultas entre varios servidores esclavos.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">🌍 Entornos Geográficamente Distribuidos</h4>
                <p className="text-gray-700 text-sm">
                  Para <strong>reducir la latencia</strong> entre diferentes regiones. Sistemas donde usuarios acceden desde diferentes 
                  regiones o países, la replicación permite tener <strong>réplicas locales de la base de datos</strong>. Esto reduce 
                  la latencia en la consulta de datos, mejora los tiempos de respuesta y ofrece una experiencia de usuario más fluida, 
                  sin importar la ubicación física del cliente final.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">🔥 Sistemas que Requieren Respaldo en Caliente</h4>
                <p className="text-gray-700 text-sm">
                  Los sistemas que requieren realizar respaldos <strong>sin detener las operaciones en producción</strong> también se 
                  benefician de la replicación. Al ejecutar las tareas de backup sobre las réplicas, se evita la sobrecarga en el 
                  servidor maestro y se garantiza que los respaldos se realicen sin interrumpir el servicio.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">⚡ Recuperación Rápida ante Desastres</h4>
                <p className="text-gray-700 text-sm">
                  Plataformas que necesitan recuperación rápida ante <strong>desastres naturales, fallos de hardware o problemas 
                  críticos de infraestructura</strong> encuentran en la replicación una solución efectiva. Al contar con copias 
                  actualizadas de los datos en servidores externos o en ubicaciones geográficamente separadas, la organización puede 
                  <strong>activar una réplica como nuevo servidor maestro en cuestión de minutos</strong>, reduciendo el tiempo de 
                  recuperación y evitando pérdidas significativas de información.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-orange-900 text-xl mb-4">👑 Implementación de Maestro/Esclavo</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-orange-900 mb-2">🔄 Concepto del Modelo:</h4>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                Es un <strong>modelo ampliamente utilizado</strong> en bases de datos distribuidas, donde un servidor maestro 
                se encarga exclusivamente de procesar <strong>todas las operaciones de escritura</strong> como inserciones, 
                actualizaciones y eliminaciones de datos.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Los cambios realizados en el maestro se <strong>registran y se transmiten</strong> a uno o varios servidores esclavos, 
                que mantienen una copia actualizada de la base de datos y permiten <strong>únicamente consultas de lectura</strong>, 
                lo que ayuda a distribuir la carga y mejorar el rendimiento del sistema.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-400">
                <h4 className="font-semibold text-green-900 mb-2">✅ Ideal Para:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Entornos donde predominan las operaciones de lectura</strong> sobre las de escritura</li>
                  <li>• <strong>Permite escalar en la lectura</strong> sin sobrecargar el maestro</li>
                  <li>• <strong>Implementación relativamente sencilla</strong> comparado con otros modelos</li>
                  <li>• <strong>Facilita el control de la consistencia</strong> de los datos</li>
                  <li>• <strong>Garantiza disponibilidad, rendimiento y recuperación</strong> ante fallos</li>
                </ul>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-400">
                <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Limitaciones:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Dependencia de un único maestro</strong> para las escrituras</li>
                  <li>• <strong>Posibilidad de un pequeño desfase</strong> en la actualización de los esclavos</li>
                  <li>• <strong>Punto único de fallo</strong> en el servidor maestro</li>
                  <li>• <strong>Cuello de botella</strong> para sistemas con alta carga de escritura</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">🎓 Contexto del Laboratorio:</h4>
              <p className="text-gray-700 text-sm">
                En el <strong>laboratorio del curso</strong>, se practica la configuración de ambos servidores para comprender su funcionamiento. 
                A pesar de las limitaciones mencionadas, <strong>sigue siendo una solución efectiva</strong> para garantizar la disponibilidad, 
                el rendimiento y la recuperación ante fallos. Este material fue <strong>brindado por el profesor suplente</strong> como parte 
                de la semana VI sobre Bases de Datos Distribuidas y Réplicas.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 7,
      title: "Examen Parcial 1",
      content: (
        <div className="space-y-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-red-900 text-xl mb-4">📝 Examen Parcial 1 - Formulario</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                Se aplicó un <strong>formulario de evaluación</strong> con parte práctica, cubriendo temas de particionamiento, 
                replicación, modelo objeto-relacional y consultas XML. El examen combinó <strong>preguntas de opción múltiple</strong> 
                y <strong>preguntas de desarrollo</strong> para evaluar la comprensión integral.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-red-900 mb-3">📊 Resultados del Examen:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-3 bg-green-100 rounded-lg">
                  <span className="text-gray-700 font-medium">Preguntas de opción múltiple (1-14)</span>
                  <span className="text-green-700 font-bold">14/14 correctas ✅</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-100 rounded-lg">
                  <span className="text-gray-700 font-medium">Preguntas de desarrollo (15-24)</span>
                  <span className="text-yellow-700 font-bold">Parcialmente correctas ⚠️</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-100 rounded-lg">
                  <span className="text-gray-700 font-medium">Pregunta final de relación (24)</span>
                  <span className="text-blue-700 font-bold">10/10 puntos ✅</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-green-900 text-xl mb-4">✅ Preguntas de Opción Múltiple - Todas Correctas</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-3">🔧 Particionamiento (P1-P4):</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P1:</strong> Ventaja del particionamiento vertical: <span className="text-green-700">Mejora rendimiento en consultas a columnas específicas</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P2:</strong> Técnica para tablas separadas verticalmente: <span className="text-green-700">Uniones (JOIN) con campo común</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P3:</strong> Propósito del particionamiento horizontal: <span className="text-green-700">Dividir filas según criterio definido</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P4:</strong> Ventaja del particionamiento horizontal: <span className="text-green-700">Mayor rendimiento en consultas por rangos de fechas</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-3">🔄 Replicación (P5-P8):</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P5:</strong> Desventaja de la replicación: <span className="text-green-700">Posible inconsistencia temporal maestro/esclavos</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P6:</strong> Alta carga de escritura en maestro/esclavo: <span className="text-green-700">Se genera cuello de botella en el maestro</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P7:</strong> Fallo del servidor maestro: <span className="text-green-700">Consultas de lectura continúan desde esclavos</span>
                  </div>
                  <div className="p-2 bg-green-100 rounded">
                    <strong>P8:</strong> Razón técnica para replicación: <span className="text-green-700">Realizar respaldos sin afectar producción</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">🛠️ Tecnologías Avanzadas (P9-P13)</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-3">📄 XML y Oracle:</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-blue-100 rounded">
                    <strong>P9:</strong> Finalidad de XMLTYPE: <span className="text-blue-700">Permite almacenar y manipular documentos XML estructurados</span>
                  </div>
                  <div className="p-2 bg-blue-100 rounded">
                    <strong>P10:</strong> Función de EXTRACTVALUE: <span className="text-blue-700">Extrae el contenido específico de un nodo XML</span>
                  </div>
                  <div className="bg-gray-100 p-3 rounded mt-2">
                    <code className="text-xs">
                      create table tbl_xml_01(<br/>
                      &nbsp;&nbsp;id number generated always as identity,<br/>
                      &nbsp;&nbsp;pedido xmltype not null<br/>
                      );
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-3">🚀 GraphQL y Node.js:</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-blue-100 rounded">
                    <strong>P11:</strong> Función de Node.js: <span className="text-blue-700">Permitir ejecución de JavaScript del lado del servidor</span>
                  </div>
                  <div className="p-2 bg-blue-100 rounded">
                    <strong>P12:</strong> Uso de Visual Studio Code: <span className="text-blue-700">Editar archivos fuente como index.js y resolvers.js</span>
                  </div>
                  <div className="p-2 bg-blue-100 rounded">
                    <strong>P13:</strong> Tabla con tabla anidada: <span className="text-blue-700">tb_Prematri (nested table materias)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm mt-4">
              <h4 className="font-semibold text-blue-900 mb-2">⚠️ Pregunta Incorrecta (P14):</h4>
              <div className="p-3 bg-red-100 rounded">
                <p className="text-sm text-red-800 mb-2">
                  <strong>P14:</strong> ¿Qué ocurre con deref(ins.estudiante)?
                </p>
                <p className="text-xs text-gray-700">
                  <strong>Respuesta correcta:</strong> Devuelve el objeto completo referenciado por REF, permitiendo acceso a sus atributos y métodos.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-yellow-900 text-xl mb-4">📝 Preguntas de Desarrollo (P15-P23)</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-yellow-900 mb-3">❌ Respuestas Incorrectas - Áreas de Mejora:</h4>
                <div className="space-y-3 text-sm">
                  <div className="border-l-4 border-red-400 pl-3">
                    <strong className="text-red-900">P15:</strong> Elemento para mantener relación en particionamiento vertical
                    <p className="text-gray-700 mt-1"><strong>Mi respuesta:</strong> "clave primaria"</p>
                    <p className="text-green-700 mt-1"><strong>Correcta:</strong> Una clave común, generalmente la clave primaria</p>
                  </div>
                  
                  <div className="border-l-4 border-red-400 pl-3">
                    <strong className="text-red-900">P16:</strong> Ventaja del particionamiento horizontal por fechas
                    <p className="text-gray-700 mt-1"><strong>Mi respuesta:</strong> Mejora rendimiento, evita saturación...</p>
                    <p className="text-green-700 mt-1"><strong>Correcta:</strong> Permite que SQL Server acceda solo a la partición que contiene los datos del rango</p>
                  </div>
                  
                  <div className="border-l-4 border-red-400 pl-3">
                    <strong className="text-red-900">P17:</strong> ¿SQL Server requiere indicar manualmente la partición?
                    <p className="text-gray-700 mt-1"><strong>Mi respuesta:</strong> No requiere, pero hay que considerar condiciones WHERE...</p>
                    <p className="text-green-700 mt-1"><strong>Correcta:</strong> No, SQL Server gestiona automáticamente las particiones y trata la tabla como una sola entidad lógica</p>
                  </div>
                  
                  <div className="border-l-4 border-red-400 pl-3">
                    <strong className="text-red-900">P18:</strong> Qué ocurre en caso de fallo del servidor maestro
                    <p className="text-gray-700 mt-1"><strong>Mi respuesta:</strong> Escrituras se interrumpen, esclavos siguen con lectura...</p>
                    <p className="text-green-700 mt-1"><strong>Correcta:</strong> Las consultas de lectura pueden seguir funcionando desde los esclavos, pero no se pueden realizar nuevas escrituras</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-yellow-900 mb-3">📋 Preguntas Extensas Evaluadas:</h4>
                <div className="space-y-3 text-sm">
                  <div className="border-l-4 border-yellow-400 pl-3">
                    <strong className="text-yellow-900">P22:</strong> Particionamiento horizontal detallado (10 puntos)
                    <p className="text-gray-700 mt-1">
                      Explicación completa incluyendo: propósito principal, dos ventajas concretas, escenario realista, 
                      y consideración importante de implementación.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-yellow-400 pl-3">
                    <strong className="text-yellow-900">P23:</strong> Análisis de esquema XSD en Oracle (10 puntos)
                    <p className="text-gray-700 mt-1">
                      Explicación del propósito del esquema XSD, función de registerSchema, y importancia de validar documentos XML.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-purple-900 text-xl mb-4">✅ Pregunta de Relación - Perfecta (P24)</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-purple-900 mb-3">🔗 Conceptos y Definiciones Correctas:</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="space-y-2">
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Servidor maestro:</strong>
                    <span className="text-gray-700">Nodo responsable de realizar todas las operaciones de escritura</span>
                  </div>
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Servidor esclavo:</strong>
                    <span className="text-gray-700">Nodo que replica los datos del maestro y solo permite operaciones de lectura</span>
                  </div>
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Replicación:</strong>
                    <span className="text-gray-700">Copia de datos en varios nodos para asegurar disponibilidad y tolerancia a fallos</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Transparencia de ubicación:</strong>
                    <span className="text-gray-700">El usuario accede a los datos sin saber dónde están físicamente almacenados</span>
                  </div>
                  <div className="p-2 bg-purple-100 rounded">
                    <strong className="text-purple-900">Particionamiento horizontal:</strong>
                    <span className="text-gray-700">Distribución de filas de una tabla en distintos nodos según un criterio</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-lg mt-3">
                <p className="text-green-800 text-sm font-medium">
                  ✅ <strong>10/10 puntos</strong> - Todas las relaciones fueron correctamente identificadas
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 border-l-4 border-gray-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-gray-900 text-xl mb-4">📈 Análisis de Resultados</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-green-900 mb-2">🎯 Fortalezas Identificadas:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Excelente</strong> comprensión de conceptos de particionamiento</li>
                  <li>• <strong>Dominio completo</strong> de replicación maestro/esclavo</li>
                  <li>• <strong>Conocimiento sólido</strong> de tecnologías XML y Oracle</li>
                  <li>• <strong>Comprensión clara</strong> de GraphQL y Node.js</li>
                  <li>• <strong>Perfecta</strong> asociación de conceptos técnicos</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Áreas de Mejora:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Precisión</strong> en terminología técnica específica</li>
                  <li>• <strong>Concisión</strong> en respuestas de desarrollo</li>
                  <li>• <strong>Detalles específicos</strong> sobre automatización de SQL Server</li>
                  <li>• <strong>Funciones avanzadas</strong> de Oracle (DEREF)</li>
                  <li>• <strong>Estructura formal</strong> en respuestas extensas</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-blue-100 p-4 rounded-lg mt-4">
              <p className="text-blue-800 text-sm">
                <strong>Conclusión:</strong> El examen demostró una comprensión sólida de los conceptos fundamentales 
                de bases de datos avanzadas, con oportunidades de mejora en la expresión técnica específica y detalle 
                en implementaciones prácticas.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 8,
      title: "Arquitectura BDD y Análisis de Planes de Ejecución",
      content: (
        <div className="space-y-8">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-purple-900 text-xl mb-4">📖 Resumen Ejecutivo: Arquitectura BDD</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Lectura y análisis de artículos sobre Arquitectura BDD, Paralelismo en BD, Reliability y Share-Nothing. 
              Se desarrolló un resumen ejecutivo de 2+ páginas con estructura: Introducción, Desarrollo, Conclusiones.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">Arquitectura BDD:</h4>
                <p className="text-gray-700 text-sm">
                  Define componentes y reglas para diseño y operación de BD, incluyendo almacenamiento, 
                  índices, particionamiento y replicación para escalabilidad horizontal.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">Paralelismo en BD:</h4>
                <p className="text-gray-700 text-sm">
                  Permite operaciones simultáneas aprovechando procesadores multinúcleo. 
                  Degree of Parallelism (DoP) mejora rendimiento en operaciones complejas.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">Reliability:</h4>
                <p className="text-gray-700 text-sm">
                  Garantiza integridad y disponibilidad ante fallos mediante replicación, 
                  redundancia y técnicas como Always On Availability Groups.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-900 mb-2">Share-Nothing:</h4>
                <p className="text-gray-700 text-sm">
                  Arquitectura donde cada nodo tiene recursos propios (CPU, memoria, almacenamiento) 
                  sin compartir, maximizando escalabilidad horizontal.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">🔍 Laboratorio #3: Análisis de Planes de Ejecución</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Inicio del Laboratorio #3 enfocado en análisis de consultas por planes de ejecución en SQL Server, 
              utilizando la base de datos AdventureWorks2012.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">Configuración Inicial:</h4>
              <div className="bg-gray-100 p-3 rounded text-xs font-mono space-y-1">
                <p>-- Activar estadísticas de tiempo</p>
                <p>SET STATISTICS TIME ON</p>
                <p>SET STATISTICS IO ON</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-2">Operadores de Scan:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Table Scan:</strong> Recorre toda la tabla</li>
                  <li>• <strong>Index Scan:</strong> Recorre índice completo</li>
                  <li>• <strong>Index Seek:</strong> Busca registros específicos</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-2">Tipos de JOIN:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Nested Loops:</strong> Mejor rendimiento general</li>
                  <li>• <strong>Hash Join:</strong> Para tablas grandes</li>
                  <li>• <strong>Merge Join:</strong> Requiere datos ordenados</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-900 mb-2">Operadores Especiales:</h4>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• <strong>Key Lookup:</strong> Acceso a índice clustered</li>
                  <li>• <strong>Sort:</strong> Ordenamiento de datos</li>
                  <li>• <strong>Filter:</strong> Equivalente a HAVING</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 p-4 rounded-lg flex items-start space-x-3">
            <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong className="text-blue-900">Proyecto Final del Curso:</strong>
              <br />
              <a 
                href="https://drive.google.com/drive/folders/1alw8J7eYT8xmubHJ6fRjsmR_Kchk09zp?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline text-sm"
              >
                Explicación del proyecto final - Google Drive
              </a>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 9,
      title: "Semana 9: Búsqueda de Texto Completo",
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">FUNCIÓN</h3>
            <p className="text-gray-600 mb-4">
              Para el caso del SABD Microsoft SQL Server, la búsqueda de texto completo permite a los usuarios y aplicaciones 
              ejecutar consultas de texto completo en datos basados en caracteres en las tablas.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">REQUERIMIENTOS</h3>
            <p className="text-gray-600 mb-3">
              Para que las consultas de texto completo se puedan ejecutar en una tabla determinada, 
              se deben seguir los siguientes aspectos de importancia:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Crear un índice de texto completo en la tabla</li>
              <li>El índice de texto completo incluye una o varias columnas de caracteres en la tabla</li>
              <li>Estas columnas pueden tener cualquiera de los siguientes tipos de datos: char, varchar, nchar, nvarchar, text, ntext, image, xml o varbinary(max), y FILESTREAM</li>
              <li>Cada índice de texto completo indexa una o varias columnas de la tabla base y cada columna puede usar un idioma concreto</li>
            </ul>
            <p className="text-gray-600 mt-4">
              Las consultas de texto completo realizan las búsquedas lingüísticas en los datos de texto de los índices 
              de texto completo sobre palabras y frases basándose en las reglas de un idioma determinado, como inglés o español.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">CRITERIOS DE BÚSQUEDA DE TEXTO COMPLETO</h3>
            <p className="text-gray-600 mb-3">
              Una vez agregadas las columnas a un índice de texto completo, los usuarios y aplicaciones pueden ejecutar 
              las consultas de texto completo en el texto de las columnas. Estas consultas pueden buscar:
            </p>

            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Término Simple</h4>
                <p className="text-blue-700">Una o varias palabras o frases específicas</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Término de Prefijo</h4>
                <p className="text-green-700 mb-2">Una palabra o frase cuyas palabras empiezan con un texto determinado.</p>
                <p className="text-green-700 mb-2">
                  Ejemplo: el término prefijo "light bread*" encontrará filas que contengan "light breaded", 
                  "lightly breaded" o "light bread", pero no "Lightly toasted bread".
                </p>
                <div className="bg-white p-3 rounded border-l-4 border-green-400 mt-3">
                  <code className="text-sm">CONTAINS(column_name, '"top*"')</code>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Término de Generación (Inflectional)</h4>
                <p className="text-yellow-700 mb-2">
                  Busca los tiempos distintos de un verbo o las formas singular y plural de un nombre. 
                  La búsqueda de texto completo utiliza lematizadores.
                </p>
                <div className="bg-white p-3 rounded border-l-4 border-yellow-400 mt-3">
                  <code className="text-sm">CONTAINS(Comments, 'FORMSOF(INFLECTIONAL, "foot")')</code>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">Término de Proximidad</h4>
                <p className="text-purple-700 mb-2">
                  Una palabra o frase que esté cerca de otra palabra o frase. Un término de proximidad (NEAR) 
                  puede ser utilizado en un predicado CONTAINS o en una función CONTAINSTABLE.
                </p>
                <div className="bg-white p-3 rounded border-l-4 border-purple-400 mt-3 space-y-2">
                  <p className="text-sm font-mono">Sintaxis básica:</p>
                  <code className="text-sm block">
                    NEAR ( search_term [,…n] | (search_term [,…n]) [, &lt;distancia_máxima&gt; [, &lt;orden_coincidencia&gt;]])
                  </code>
                  <p className="text-sm font-mono mt-2">Ejemplo:</p>
                  <code className="text-sm">CONTAINS(column_name, 'NEAR((John, Smith), 2)')</code>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">EJEMPLOS DE CONSULTAS</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Búsqueda Inflectional</h4>
                <pre className="text-sm text-gray-700 overflow-x-auto">
{`USE AdventureWorks2008R2;
GO
SELECT Comments, ReviewerName
FROM Production.ProductReview
WHERE CONTAINS (Comments, 'FORMSOF(INFLECTIONAL, "foot")');
GO`}
                </pre>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Búsqueda de Frase Exacta</h4>
                <pre className="text-sm text-gray-700 overflow-x-auto">
{`USE AdventureWorks2008R2;
GO
SELECT Comments
FROM Production.ProductReview
WHERE CONTAINS(Comments, ' "learning curve" ');
GO`}
                </pre>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Búsqueda con CONTAINSTABLE y NEAR</h4>
                <pre className="text-sm text-gray-700 overflow-x-auto">
{`USE AdventureWorks2012
GO
SELECT DocumentNode, Title, DocumentSummary
FROM Production.Document AS DocTable 
INNER JOIN CONTAINSTABLE(Production.Document, Document,
  'NEAR(bracket, reflector)' ) AS KEY_TBL
  ON DocTable.DocumentNode = KEY_TBL.[KEY]
WHERE KEY_TBL.RANK > 50
ORDER BY KEY_TBL.RANK DESC`}
                </pre>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">CONCEPTOS CLAVE</h3>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-800 mb-2">Lematización</h4>
              <p className="text-indigo-700">
                La lematización es un proceso lingüístico que consiste en, dada una forma flexionada 
                (es decir, en plural, en femenino, conjugada, etc.), hallar el lema correspondiente.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">RECURSOS ADICIONALES</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-4 h-4 text-blue-600" />
                <a href="https://www.youtube.com/live/fE1YFUs3Bag?si=b7JJOUKqVuDMGy2E" 
                   className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Video explicativo por Huber
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-4 h-4 text-blue-600" />
                <a href="https://drive.google.com/drive/folders/1Erpk7mYY5jKLbeeAsaq0LU8cTgS28vF1?usp=sharing" 
                   className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Archivos importantes del curso
                </a>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4">
            <p className="text-amber-800">
              <strong>Nota importante:</strong> Las consultas de texto completo no distinguen entre mayúsculas y minúsculas. 
              Las consultas de texto completo usan un pequeño conjunto de predicados Transact-SQL (CONTAINS y FREETEXT) 
              y funciones Transact-SQL (CONTAINSTABLE y FREETEXTTABLE).
            </p>
          </div>
        </div>
      )
    },
    {
      week: 10,
      title: "Segundo Examen del Curso",
      content: (
        <div className="space-y-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-red-900 text-xl mb-4">📝 Segundo Examen del Curso</h3>
            <div className="flex items-center space-x-3 text-gray-600">
              <Calendar className="w-5 h-5" />
              <p className="leading-relaxed">
                Se realizó el segundo examen del curso, evaluando los conocimientos adquiridos 
                en las semanas anteriores sobre bases de datos distribuidas, particionamiento, 
                búsqueda de texto completo y análisis de planes de ejecución.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mt-4">
              <h4 className="font-semibold text-red-900 mb-2">Temas Evaluados:</h4>
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>• Arquitectura de bases de datos distribuidas</li>
                <li>• Técnicas de particionamiento horizontal y vertical</li>
                <li>• Búsqueda de texto completo en SQL Server</li>
                <li>• Análisis e interpretación de planes de ejecución</li>
                <li>• Optimización de consultas y uso de índices</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 11,
      title: "Semana 11: Vistas y Vistas Materializadas",
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">¿QUÉ SON LAS VISTAS?</h3>
            <p className="text-gray-600 mb-4">
              Son formas de asignar nombres a consultas predefinidas en un esquema de base de datos. 
              Se les puede llamar también <strong>tablas virtuales</strong>.
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Se requieren privilegios administrativos para crear una vista</li>
              <li>Algunos mecanismos de base de datos permiten comportamientos similares a las vistas</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">TIPOS SIMILARES A VISTAS</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Tablas Derivadas</h4>
                <p className="text-blue-700 mb-2">Se crean con la cláusula AS al nombrar una subconsulta.</p>
                <div className="bg-white p-3 rounded border-l-4 border-blue-400">
                  <code className="text-sm">SELECT * FROM (SELECT name, age FROM users) AS derived_table</code>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Tablas Temporales</h4>
                <p className="text-green-700 mb-2">Se crean y se llenan temporalmente durante una sesión o transacción.</p>
                <div className="bg-white p-3 rounded border-l-4 border-green-400">
                  <code className="text-sm">CREATE TEMPORARY TABLE temp_users AS SELECT * FROM users</code>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">VISTAS ACTUALIZABLES</h3>
            <p className="text-gray-600 mb-3">Una vista puede ser actualizable si cumple las siguientes condiciones:</p>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-3">Condiciones Requeridas:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-yellow-900">Estructura:</strong>
                  <ul className="list-disc pl-4 text-yellow-700 text-sm mt-2 space-y-1">
                    <li>Se crea sobre una sola tabla</li>
                    <li>La vista debe incluir la llave primaria de la tabla</li>
                    <li>Cualquier columna excluída debe poder ser NULL o tener un valor por defecto</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-yellow-900">Restricciones:</strong>
                  <ul className="list-disc pl-4 text-yellow-700 text-sm mt-2 space-y-1">
                    <li>No tiene cláusulas HAVING, GROUP BY</li>
                    <li>No utiliza funciones de agregación</li>
                    <li>No tiene columnas calculadas</li>
                    <li>No utiliza UNION, INTERSECT, EXCEPT</li>
                    <li>No utiliza DISTINCT</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">USOS PRINCIPALES DE LAS VISTAS</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 p-4 rounded-lg">
                <ul className="list-disc pl-4 text-indigo-700 space-y-2">
                  <li><strong>Regionalización de nombres</strong> de objetos de bases de datos</li>
                  <li><strong>Restricción de permisos</strong> de acceso para usuarios de aplicación y programadores</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <ul className="list-disc pl-4 text-purple-700 space-y-2">
                  <li><strong>Simplificación de consultas</strong> (escritura)</li>
                  <li><strong>Como capa de abstracción</strong> a las aplicaciones</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">WITH CHECK OPTION</h3>
            <p className="text-gray-600 mb-3">
              Esta opción al crear una vista obliga a que el WHERE de la consulta tenga que cumplirse 
              para que se puedan hacer modificaciones sobre las tablas bajo las vistas.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Ejemplo de Implementación:</h4>
              <pre className="text-sm text-gray-700 overflow-x-auto">
{`ALTER VIEW PruebaEditable (Nombre,Fecha,Nombre_Español) 
AS SELECT Name,ModifiedDate,Name_Spanish 
FROM [AdventureWorks2008R2].Person.ContactType
WHERE Name LIKE 'prueba%'
WITH CHECK OPTION`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">VISTAS COMUNES vs VISTAS MATERIALIZADAS</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Vistas Comunes</h4>
                <p className="text-blue-700 mb-3">
                  Simplemente una consulta que se sustituye por el nombre de la vista cuando se ejecuta. 
                  La vista no requiere almacenamiento más allá que de su sentencia.
                </p>
                <div className="bg-white p-3 rounded border-l-4 border-blue-400">
                  <strong className="text-blue-900">Características:</strong>
                  <ul className="list-disc pl-4 text-blue-700 text-sm mt-2">
                    <li>No almacena datos físicamente</li>
                    <li>Se ejecuta cada vez que se consulta</li>
                    <li>Siempre actualizada</li>
                    <li>Menor uso de espacio</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Vistas Materializadas</h4>
                <p className="text-green-700 mb-3">
                  El resultado de la consulta se almacena como en una tabla real, que será actualizada 
                  de forma periódica a partir de las tablas originales.
                </p>
                <div className="bg-white p-3 rounded border-l-4 border-green-400">
                  <strong className="text-green-900">Características:</strong>
                  <ul className="list-disc pl-4 text-green-700 text-sm mt-2">
                    <li>Almacena datos físicamente</li>
                    <li>Acceso más eficiente</li>
                    <li>Posible falta de sincronía</li>
                    <li>Mayor uso de espacio</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-emerald-50 p-4 rounded-lg">
                <h4 className="font-semibold text-emerald-800 mb-2">✅ Ventajas de Vistas Materializadas</h4>
                <ul className="list-disc pl-4 text-emerald-700 text-sm space-y-1">
                  <li>Acceso más eficiente</li>
                  <li>Incremento en el tamaño de la base de datos</li>
                  <li>Posibilidad de índices</li>
                  <li>Ideal para Data Warehouses con joins constantes</li>
                </ul>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">⚠️ Consideraciones</h4>
                <ul className="list-disc pl-4 text-red-700 text-sm space-y-1">
                  <li>Posible falta de sincronía</li>
                  <li>Mayor complejidad de mantenimiento</li>
                  <li>Requieren tiempo y recursos para actualizarse</li>
                  <li>Muy utilizadas cuando las tablas requieren mucho tiempo para ser consultadas</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">IMPLEMENTACIÓN EN DIFERENTES SGBD</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">Oracle</h4>
                <pre className="text-sm text-orange-700 overflow-x-auto">
{`-- Tabla base
CREATE TABLE MAT_VIEW_MASTER_TABLE
(
  COL1 NUMBER PRIMARY KEY,
  COL2 VARCHAR2(25)
);

-- Vista materializada
CREATE MATERIALIZED VIEW MAT_VIEW_1
AS
SELECT COL1, COL2 FROM MAT_VIEW_MASTER_TABLE;`}
                </pre>
              </div>

              <div className="bg-cyan-50 p-4 rounded-lg">
                <h4 className="font-semibold text-cyan-800 mb-2">SQL Server</h4>
                <pre className="text-sm text-cyan-700 overflow-x-auto">
{`-- Tabla base
CREATE TABLE dbo.MAT_VIEW_MASTER_TABLE
(
  COL1 INT PRIMARY KEY,
  COL2 VARCHAR(25)
);

-- Vista indexada (equivalente a materializada)
CREATE VIEW dbo.MAT_VIEW_1 WITH SCHEMABINDING
AS
SELECT COL1, COL2 FROM dbo.MAT_VIEW_MASTER_TABLE
GO

-- Índice que la "materializa"
CREATE UNIQUE CLUSTERED INDEX MAT_VIEW_INDX_1 
ON dbo.MAT_VIEW_1 (COL1)
GO`}
                </pre>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">DIFERENCIAS CLAVE ENTRE TIPOS DE VISTAS</h3>
            
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Característica</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Vista Común</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Vista Materializada</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Tabla Derivada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2 text-sm font-medium text-gray-900">Almacenamiento</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Solo definición</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Datos físicos</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Temporal</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2 text-sm font-medium text-gray-900">Rendimiento</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Variable</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Alto</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Alto (temporal)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm font-medium text-gray-900">Sincronización</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Siempre actual</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Periódica</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Punto en tiempo</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2 text-sm font-medium text-gray-900">Índices</td>
                    <td className="px-4 py-2 text-sm text-gray-700">No aplica</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Sí</td>
                    <td className="px-4 py-2 text-sm text-gray-700">Limitados</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">ESTRATEGIAS DE ACTUALIZACIÓN</h3>
            
            <div className="bg-violet-50 p-4 rounded-lg">
              <h4 className="font-semibold text-violet-800 mb-2">Métodos de Refresh</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-3 rounded border-l-4 border-violet-400">
                  <strong className="text-violet-900">ON DEMAND</strong>
                  <p className="text-violet-700 text-sm mt-1">Actualización manual o programada</p>
                  <code className="text-xs bg-gray-100 p-1 rounded block mt-2">
                    REFRESH MATERIALIZED VIEW vista_name;
                  </code>
                </div>
                <div className="bg-white p-3 rounded border-l-4 border-violet-400">
                  <strong className="text-violet-900">ON COMMIT</strong>
                  <p className="text-violet-700 text-sm mt-1">Actualización automática al hacer COMMIT</p>
                </div>
                <div className="bg-white p-3 rounded border-l-4 border-violet-400">
                  <strong className="text-violet-900">SCHEDULED</strong>
                  <p className="text-violet-700 text-sm mt-1">Actualización programada periódicamente</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 p-4">
            <p className="text-amber-800">
              <strong>Nota importante:</strong> Las vistas materializadas son especialmente útiles en entornos 
              de Data Warehouses donde existen tablas que deben ser unidas constantemente y que requieren 
              mucho tiempo y recursos para ser consultadas directamente.
            </p>
          </div>
        </div>
      )
    },
    {
      week: 12,
      title: "Quiz Final y Preparación de Exposiciones",
      content: (
        <div className="space-y-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-red-900 text-xl mb-4">📋 Quiz Final</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Se realizó el quiz final del curso, evaluando de manera integral todos los temas 
              cubiertos durante las 12 semanas del curso de Bases de Datos Avanzadas.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-red-900 mb-2">Temas Evaluados:</h4>
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>• Modelo Objeto Relacional (MOR)</li>
                <li>• Particionamiento horizontal y vertical</li>
                <li>• Bases de datos distribuidas y replicación</li>
                <li>• Búsqueda de texto completo</li>
                <li>• Análisis de planes de ejecución</li>
                <li>• Vistas y vistas materializadas</li>
                <li>• Optimización de consultas SQL</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">🎯 Preparación para Exposiciones</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Los equipos iniciaron la preparación de las exposiciones finales del proyecto, 
              organizando la presentación de los resultados obtenidos durante el desarrollo.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-blue-900 mb-2">Elementos de la Exposición:</h4>
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>• Demostración del proyecto desarrollado</li>
                <li>• Explicación de la metodología aplicada</li>
                <li>• Análisis de resultados obtenidos</li>
                <li>• Lecciones aprendidas durante el desarrollo</li>
                <li>• Documentación técnica generada</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-100 p-4 rounded-lg flex items-start space-x-3">
            <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong className="text-blue-900">Material de la semana:</strong>
              <br />
              <a 
                href="https://drive.google.com/drive/folders/1lELTB07z-nvCKiaITeEyAdQApg7a08gi?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline text-sm"
              >
                Archivos de la semana 12 - Google Drive
              </a>
            </div>
          </div>
        </div>
      )
    },
    {
      week: 13,
      title: "Exposición del Proyecto Final y Entrega del Diario",
      content: (
        <div className="space-y-8">
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-green-900 text-xl mb-4">🎤 Exposición del Proyecto Final</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Culminación del curso con la exposición del proyecto final, donde cada equipo presentó 
              los resultados de su trabajo aplicando los conceptos de bases de datos avanzadas aprendidos 
              durante el semestre.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <h4 className="font-semibold text-green-900 mb-3">Elementos de la Presentación:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-gray-900">Aspectos Técnicos:</strong>
                  <ul className="text-gray-700 mt-1 space-y-1">
                    <li>• Implementación del MOR</li>
                    <li>• Estrategias de particionamiento</li>
                    <li>• Optimización de consultas</li>
                    <li>• Análisis de planes de ejecución</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-gray-900">Resultados:</strong>
                  <ul className="text-gray-700 mt-1 space-y-1">
                    <li>• Demostración funcional</li>
                    <li>• Métricas de rendimiento</li>
                    <li>• Comparativas con enfoques tradicionales</li>
                    <li>• Lecciones aprendidas</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-blue-900 text-xl mb-4">📖 Entrega del Diario de Ingeniería</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Entrega final del diario de ingeniería, documentando todo el proceso de aprendizaje 
              y las actividades realizadas durante las 13 semanas del curso.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-blue-900 mb-2">Contenido del Diario:</h4>
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>• Resumen semanal de actividades y aprendizajes</li>
                <li>• Documentación de laboratorios realizados</li>
                <li>• Reflexiones sobre conceptos teóricos y prácticos</li>
                <li>• Enlaces a recursos y materiales consultados</li>
                <li>• Evidencias de los proyectos desarrollados</li>
                <li>• Análisis de resultados de exámenes y evaluaciones</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-100 border-l-4 border-gray-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-gray-900 text-xl mb-4">🎓 Conclusión del Curso</h3>
            <p className="text-gray-700 leading-relaxed">
              El curso de Bases de Datos Avanzadas proporcionó una comprensión profunda de conceptos 
              avanzados como el Modelo Objeto Relacional, particionamiento, bases de datos distribuidas, 
              búsqueda de texto completo y optimización de consultas. La combinación de teoría y práctica 
              a través de laboratorios y proyectos permitió aplicar estos conocimientos en escenarios reales, 
              preparando para enfrentar desafíos complejos en el diseño y gestión de sistemas de bases de datos 
              empresariales modernos.
            </p>
            
            <div className="mt-4 p-3 bg-blue-100 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Logros del curso:</strong> Dominio de técnicas avanzadas de BD, experiencia práctica 
                con PostgreSQL y SQL Server, y desarrollo de proyectos aplicando metodologías modernas.
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleWeekChange = (week: number) => {
    setSelectedWeek(week);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedWeekData = weeks.find(w => w.week === selectedWeek) || weeks[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Database className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-lg font-bold text-gray-900">Diario de Ingeniería</h1>
                <p className="text-sm text-gray-600 hidden sm:block">Bases de Datos Avanzadas</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>Sebastián Peraza Desanti</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Semanas 1-13</span>
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>Sebastián Peraza Desanti</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Semanas 1-13</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {weeks.map((week) => (
                  <button
                    key={week.week}
                    onClick={() => handleWeekChange(week.week)}
                    className={`p-2 text-sm rounded-lg font-medium transition-all ${
                      selectedWeek === week.week
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    S{week.week}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Sidebar Navigation */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Navegación por Semanas</h2>
                <nav className="space-y-2">
                  {weeks.map((week) => (
                    <button
                      key={week.week}
                      onClick={() => handleWeekChange(week.week)}
                      className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                        selectedWeek === week.week
                          ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                          : 'hover:bg-gray-50 text-gray-700 hover:text-blue-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Semana {week.week}</div>
                          <div className={`text-sm mt-1 ${selectedWeek === week.week ? 'text-blue-100' : 'text-gray-500'}`}>
                            {week.title.length > 30 ? `${week.title.substring(0, 30)}...` : week.title}
                          </div>
                        </div>
                        {selectedWeek === week.week && (
                          <ChevronRight className="w-4 h-4 ml-2" />
                        )}
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Week Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-white">Semana {selectedWeekData.week}</h1>
                    <p className="text-blue-100 mt-1">{selectedWeekData.title}</p>
                  </div>
                  <div className="flex space-x-2">
                    {selectedWeek > 1 && (
                      <button
                        onClick={() => handleWeekChange(selectedWeek === 5 ? 1 : selectedWeek === 6 ? 5 : selectedWeek === 7 ? 6 : selectedWeek === 8 ? 7 : selectedWeek === 9 ? 8 : selectedWeek === 10 ? 9 : selectedWeek === 11 ? 10 : selectedWeek === 12 ? 11 : selectedWeek - 1)}
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors text-sm"
                      >
                        ← Anterior
                      </button>
                    )}
                    {selectedWeek < 13 && (
                      <button
                        onClick={() => handleWeekChange(selectedWeek === 1 ? 5 : selectedWeek === 5 ? 6 : selectedWeek === 6 ? 7 : selectedWeek === 7 ? 8 : selectedWeek === 8 ? 9 : selectedWeek === 9 ? 10 : selectedWeek === 10 ? 11 : selectedWeek === 11 ? 12 : selectedWeek + 1)}
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors text-sm"
                      >
                        Siguiente →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Week Content */}
              <div className="p-8">
                {selectedWeekData.content}
              </div>
            </div>

            {/* Week Navigation at bottom */}
            <div className="lg:hidden mt-6 flex justify-center">
              <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
                {weeks.map((week) => (
                  <button
                    key={week.week}
                    onClick={() => handleWeekChange(week.week)}
                    className={`px-3 py-2 text-sm rounded-md transition-all ${
                      selectedWeek === week.week
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {week.week}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Database className="w-5 h-5" />
              <span className="font-semibold">Diario de Ingeniería</span>
            </div>
            <p className="text-gray-400 text-sm">
              Bases de Datos Avanzadas | Sebastián Peraza Desanti | Semanas 1-13
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Curso de Ingeniería en Sistemas de Información
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
