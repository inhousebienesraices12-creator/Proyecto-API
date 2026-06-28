const express = require("express");

const app = express();

app.use(express.json());

let usuarios = [
    {
        id:1,
        nombre:"Juan",
        correo:"juan@gmail.com"
    }
];


// GET
app.get("/api/usuarios", (req,res)=>{
    res.json(usuarios);
});


// POST
app.post("/api/usuarios",(req,res)=>{
    const nuevo = {
        id: usuarios.length + 1,
        nombre:req.body.nombre,
        correo:req.body.correo
    };

    usuarios.push(nuevo);

    res.json({
        mensaje:"Usuario creado correctamente",
        usuario:nuevo
    });
});


// PUT
app.put("/api/usuarios/:id",(req,res)=>{

    const usuario = usuarios.find(
        u=>u.id == req.params.id
    );

    usuario.nombre=req.body.nombre;
    usuario.correo=req.body.correo;

    res.json({
        mensaje:"Usuario actualizado correctamente"
    });

});


// DELETE
app.delete("/api/usuarios/:id",(req,res)=>{

    usuarios = usuarios.filter(
        u=>u.id != req.params.id
    );

    res.json({
        mensaje:"Usuario eliminado correctamente"
    });

});


app.listen(3000,()=>{
    console.log("API funcionando en puerto 3000");
});