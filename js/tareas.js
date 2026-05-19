

        // 1. PRIMERO: Declaras el array de objetos (vacío o con ejemplos)
        const tareas = [

            {
                tarea: "Hacer examen",
                importancia: "Urgente",
                fechaTope: "2026-05-20",
           },

          {
                tarea: "Entregar ejercicios",
                importancia: "Alta",
                fechaTope: "2026-05-20",
         },

         { 
                tarea: "Revisar proyecto final",
                importancia: "Media",
                fechaTope: "2026-05-30",


          }


        ];

        // 2. Mapeamos los elementos necesarios
        const PANTALLA = document.getElementById("resultado");
       


        // Cogemos todos los botones para poder deshabilitarlos al final
        const BOTONES = document.querySelectorAll("button");


            function añadirtarea() {
               let listaTareas = prompt("Introduce una tarea:");
               let grado = document.getElementById("grado").value;
               let fecha = document.getElementById("fecha").value;

          

               if (listaTareas && fecha) {
              // asignamos esa variable a la propiedad 'tarea' del objeto 
              
                    const nuevaTareaObj = {
                    tarea: listaTareas,
                    importancia: grado,
                    fechaTope: fecha
                };

               tareas.push(nuevaTareaObj);
               PANTALLA.innerHTML = "✅ Añadida:" + listaTareas;

             } else {
         alert("Faltan datos por rellenar.");

         }

        }  

            function mostrartodaslastareas() {
            if (tareas.length === 0) {
                PANTALLA.innerHTML = "No hay tareas en la lista.";
                 PANTALLA.style.fontSize ="1em";

            } else {
               let tabla = "<b>LISTA DE TAREAS:</b><br>";


               for (let i = 0; i < tareas.length; i++) {
            // Accedemos a .tarea y .importancia de cada objeto
            tabla += (i + 1) + ". " + tareas[i].tarea + " [" + tareas[i].importancia + "] - " + tareas[i].fechaTope + "<br>"; 

        }

          PANTALLA.innerHTML = tabla;  
       }
    } 

                function eliminartarea() {
                    if (tareas.length > 0) {
                        let borrada = tareas.pop();
                        PANTALLA.innerHTML = "Se ha eliminado: " + borrada.tarea;
                        PANTALLA.style.fontSize =" 1.5em "

                    } else {
                        alert("No hay tareas para eliminar.");
                    }
         }

                    function salirdelaaplicacion() {
                        // 1. Mostrar la palabra Gracias
                        PANTALLA.innerHTML = "Gracias";
                         PANTALLA.style.fontSize =" 1.5em "

                        // 2. Deshabilitar todos los botones
                        // Buscamos todos los botones que hay en el HTML
                        const BOTONES = document.getElementsByTagName("button");
                        
                        // Los recorremos uno a uno para desactivarlos
                        for (let i = 0; i < BOTONES.length; i++) {
                            BOTONES[i].disabled = true;
                        }
         }

