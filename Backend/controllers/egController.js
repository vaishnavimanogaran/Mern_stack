const getController = (req, res)=>{
    res.status(200).json({
       message: "Get route is working"})
}
const postController = (req, res)=>{
    res.status(200).json({
       message: "Get route is working"})
}
const putController = (req, res)=>{
    res.status(200).json({
       message: "Get route is working"})
}
const deleteController = (req, res)=>{
    res.status(200).json({
       message: "Get route is working"})
}
module.exports = {
    getController,
    postController,
    putController,
    deleteController
};