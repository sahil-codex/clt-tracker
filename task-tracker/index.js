import  getArgs  from "./Args.js";
import { loadTasks, saveTasks } from "./storage.js";

const args = getArgs();

if(!args[0]){
    console.error("Usage:node index.js <add|list|done|delete> [text]");
    process.exit(1);
}

if(args[0] === "add") { //add tasks
    const title = args.slice(1).join(" ");
      if (!title) {
        console.error("Please provide a task title.");
        process.exit(1);
    }
    const tasks = await loadTasks();

    tasks.push({
        id:Date.now(),
        title,
        done:false,
        createdAt:new Date().toISOString(),
    });
    await saveTasks(tasks);
    console.log("Added:", title);
}


if(args[0]=="list"){
    const tasks = await loadTasks();

    if(tasks.length === 0){
        console.log("No tasks found.");
    }else {
        tasks.forEach((task,index) => {
            const progress = task.done?"Complete" : "Pending";
                console.log(`${index+1}.${task.title} [${progress}] ID:${task.id}`);
        });
    }
}


if(args[0]=="done"){
    const tasks = await loadTasks();
    const id = Number(args[1]);
    const task = tasks.find(task => task.id ===id); //find task by id
     if (!task) { //check if it exist
    console.log("Task not found.");
    process.exit(1);
    }
    if (task.done) { //task is already completed
    console.log("Task is already completed.");
    process.exit(1);
    }
    task.done = true; //if yes put done = true
    await saveTasks(tasks);

    console.log("Task completed:", task.title);
}

 if(args[0]=="delete"){
    const tasks = await loadTasks();
    const id = Number(args[1]);
    const task = tasks.find(task => task.id === id);
    if (!task) { 
    console.log("Task not found.");
    process.exit(1);
    }
    const updatedTasks = tasks.filter(task =>task.id !== id);
    await saveTasks(updatedTasks);
    console.log("Task deleted:",task.title);
 }