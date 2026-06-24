import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true});

server.register(cors,{
    origin: "*",
});

const teams = [
  {id: 1, name: "McLaren", base: "Woking, United Kingdom"},
  {id: 2, name: "Mercedes", base: "Brackley, United Kingdom"},
  {id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom"},
  {id: 4, name: "Ferrari", base: "Maranello, Italy"},
  {id: 5, name: "Aston Martin", base: "Silverstone, United Kingdom"},
  {id: 6, name: "Williams", base: "Grove, United Kingdom"},
  {id: 7, name: "Alpine", base: "Enstone, United Kingdom"},
  {id: 8, name: "Haas", base: "Kannapolis, United States"},
  {id: 9, name: "Racing Bulls", base: "Faenza, Italy"},
  {id: 10, name: "Audi", base: "Hinwil, Switzerland"}
]

const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Isack Hadjar", team: "Red Bull Racing" },
  { id: 3, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },
  { id: 5, name: "Lando Norris", team: "McLaren" },
  { id: 6, name: "Oscar Piastri", team: "McLaren" },
  { id: 7, name: "George Russell", team: "Mercedes" },
  { id: 8, name: "Kimi Antonelli", team: "Mercedes" },
  { id: 9, name: "Carlos Sainz", team: "Williams" },
  { id: 10, name: "Alex Albon", team: "Williams" },
  { id: 11, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 12, name: "Lance Stroll", team: "Aston Martin" },
  { id: 13, name: "Pierre Gasly", team: "Alpine" },
  { id: 14, name: "Franco Colapinto", team: "Alpine" },
  { id: 15, name: "Esteban Ocon", team: "Haas" },
  { id: 16, name: "Oliver Bearman", team: "Haas" },
  { id: 17, name: "Nico Hülkenberg", team: "Audi" },
  { id: 18, name: "Gabriel Bortoleto", team: "Audi" },
  { id: 19, name: "Liam Lawson", team: "Racing Bulls" },
  { id: 20, name: "Arvid Lindblad", team: "Racing Bulls" },
  { id: 21, name: "Sergio Pérez", team: "Cadillac" },
  { id: 22, name: "Valtteri Bottas", team: "Cadillac" }
]
server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);

return {teams};
});

server.get("/drivers", async (request, response) =>{
    response.type("application/json").code(200);
    return{drivers}
})

interface DriveParams{
    id: string;
}

server.get<{Params:DriveParams}>("/drivers/:id", async(request, response) =>{
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);

    if(!driver){
        response.type("application/json").code(404);
        return {message: "Driver not found"}
    } else {
        response.type("application/json").code(200);
        return {driver}
    }
})

server.listen({port:3333}, ()=>{
    console.log("Server init");
});