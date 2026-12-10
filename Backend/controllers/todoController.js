const Todo = require('../models/Todo');
const auditLogger = require('../utils/auditLogger');

exports.getTodo = async (req, res,next) => {
   try{
    const data = await Todo.find({user:req.user.id});
    res.status(200).json(data);

   }
   catch(err){
     next(err);

   }
};



exports.getTodoById = async (req, res,next) => {
    try{
        const data = await Todo.findById(
            {
                _id:req.params.id,
                user:req.user.id
            }
        );
        if(!data){
                return res.status(404).json({message: "Task not found"});
            }
        res.status(200).json(data);
    }
    catch(err){
       next(err);
    }
};



exports.createTodo = async (req, res,next) => {
   try{
         const { task, completed } = req.body;

        const data = await Todo.create({
            task,
            completed,
            user: req.user.id
        });
        res.status(201).json(data);
    }
    catch(err){
        next(err);
    }
};



exports.editTodo = async (req, res,next) => {
    try{
        const data = await Todo.findByIdAndUpdate(
            {
                _id:req.params.id,
                user:req.user.id
            },req.body,{
                new:true,
                runValidators:true
            }
        );
        if(!data){
                return res.status(404).json({message: "Task not found"});
            }

        res.status(200).json(data);
    }
    catch(err){
       next(err);
    }
};



exports.deleteTodo = async (req, res,next) => {
    try{
  const data= await Todo.findByIdAndDelete({
                _id:req.params.id,
                user:req.user.id
            });
            if(!data){
auditLogger.warn({
    userId : req.user.id,
    action : "DELETE_TODO",
    status : "Failed"

})
                return res.status(404).json({message: "Task not found"});
            }
         auditLogger.info({
            userId : req.user.id,
            action:"DELETE_TODO",
            resourceId: data._id,
            status: "SUCCESS"
         })   
   res.status(200).json({message: "Task deleted successfully"});

}catch(err){
    next(err);
}
}