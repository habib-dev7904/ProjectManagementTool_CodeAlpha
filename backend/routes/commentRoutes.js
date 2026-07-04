const express = require("express");

const router = express.Router();


const Comment = require("../models/Comment");
const Task = require("../models/Task");
const Project = require("../models/Project");


const authMiddleware = require("../middleware/authMiddleware");




// CREATE COMMENT

router.post("/", authMiddleware, async(req,res)=>{

try{


const {
text,
taskId
}=req.body;



const task = await Task.findByPk(taskId);



if(!task){

return res.status(404).json({
message:"Task not found"
});

}



const project = await Project.findByPk(
task.projectId
);



if(project.userId !== req.user.id){

return res.status(403).json({
message:"Not allowed"
});

}



const comment = await Comment.create({

text,
taskId,
userId:req.user.id

});



res.json({

message:"Comment created",
comment

});



}catch(error){

res.status(500).json({
message:error.message
});

}

});







// GET COMMENTS


router.get("/:taskId", authMiddleware, async(req,res)=>{


try{


const {taskId}=req.params;



const task = await Task.findByPk(taskId);



if(!task){

return res.status(404).json({

message:"Task not found"

});

}



const comments = await Comment.findAll({

where:{
taskId
}

});



res.json({

comments

});



}catch(error){


res.status(500).json({

message:error.message

});

}


});
// UPDATE COMMENT

router.put("/:id", authMiddleware, async (req, res) => {

    try {

        const { id } = req.params;
        const { text } = req.body;

        const comment = await Comment.findByPk(id);

        if (!comment) {

            return res.status(404).json({

                message: "Comment not found"

            });

        }

        if (comment.userId !== req.user.id) {

            return res.status(403).json({

                message: "Not authorized"

            });

        }

        comment.text = text;

        await comment.save();

        res.json({

            message: "Comment updated successfully",
            comment

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});
// DELETE COMMENT

router.delete("/:id", authMiddleware, async (req, res) => {

    try {

        const { id } = req.params;

        const comment = await Comment.findByPk(id);

        if (!comment) {

            return res.status(404).json({

                message: "Comment not found"

            });

        }

        if (comment.userId !== req.user.id) {

            return res.status(403).json({

                message: "Not authorized"

            });

        }

        await comment.destroy();

        res.json({

            message: "Comment deleted successfully"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});




module.exports = router;