const Task=require("../models/Task")

const createTask=async(req,res)=>{
try{
const task=await Task.create({
title:req.body.title,
description:req.body.description,
priority:req.body.priority,
dueDate:req.body.dueDate,
user:req.user._id
})

res.status(201).json(task)
}catch(error){
res.status(500).json({message:error.message})
}
}

const getTasks=async(req,res)=>{
try{
const tasks=await Task.find({user:req.user._id}).sort({createdAt:-1})

res.status(200).json(tasks)
}catch(error){
res.status(500).json({message:error.message})
}
}

const updateTask=async(req,res)=>{
try{
const task=await Task.findOne({
_id:req.params.id,
user:req.user._id
})

if(!task){
return res.status(404).json({message:"Task not found"})
}

task.title=req.body.title||task.title
task.description=req.body.description||task.description
task.priority=req.body.priority||task.priority

if(req.body.completed!==undefined){
task.completed=req.body.completed
}

await task.save()

res.status(200).json(task)
}catch(error){
res.status(500).json({message:error.message})
}
}
const deleteTask=async(req,res)=>{
try{
const task=await Task.findOne({
_id:req.params.id,
user:req.user._id
})

if(!task){
return res.status(404).json({message:"Task not found"})
}

await task.deleteOne()

res.status(200).json({
message:"Task deleted successfully"
})
}catch(error){
res.status(500).json({message:error.message})
}
}
module.exports={
createTask,
getTasks,
updateTask,
deleteTask
}