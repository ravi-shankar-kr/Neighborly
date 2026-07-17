import app from "./src/app.js";
import { config } from "./src/config/config.js";
import ConnectionDB from "./src/config/db.js";



const Port = config.PORT;

ConnectionDB();


app.listen(Port, () => {
    console.log(`Server is running on ${Port}`);
    
})