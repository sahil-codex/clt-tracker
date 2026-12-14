import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TASKS_FILE = path.join(__dirname, "tasks.json");


export async function loadTasks(){
    try{
    const data = await fs.readFile(TASKS_FILE,"utf-8");
    return JSON.parse(data);
    }catch(err){
        if(err.code ==="ENOENT") return [];
        throw err;
    }
}

export async function saveTasks(tasks) {
    const data = JSON.stringify(tasks,null ,2);
    await fs.writeFile(TASKS_FILE, data, "utf-8");
}

