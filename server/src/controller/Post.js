import cloudinary from "../config/Cloudinary.js";
import Post from "../models/Post.js";
import slug from "slugify";


export const createPostContoller = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            images,
            isAvailable,
            guest,
            price,
            nearArea,
            facilities,
        }=req.body;

     const files=req.files?.images;

            if( 
                !title || 
                !hotelLocation|| 
                !description || 
                !category ||
                 !images || 
                 !isAvailable || 
                 !guest ||
                  !nearArea ||
                   !facilities
                ) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

if(!files || files.length!==3){
    return res.status(400).json({
        message: "You must provide 3 images",
    });
}
 
const imageUrls=await Promise.all(
    files.map((file)=>
        cloudinary.uploader
        .upload(file.tempFilePath)
        .then((result)=>result.secure_url)
    )
);

const newPost=newPost({
     title,
     hotelLocation,
     description,
     category,
     isAvailable,
     guest,
     price,
     nearArea,
     facilities,
     images:imageUrls,
     slug: slug(title, {lower:true}),
});

   await newPost.save();

   return res.status(201).json({
    message:"Post created successfully",
    post: newPost,
   });

}  catch (error) {
    console.log(error);
    return res.status(500).json({
        message: "Something went wrong",
    });
}

};

export const getPostController=async(req, res)=>{
try{
    const post=await Post.findOne({slug:req.params.slug})
    .select("-photo")
     .populate("category");
     return res.status(200).send({
        success:true,
        message:"Post fetched successfully",
        post
     })

}  catch(error){
    console.log(error);
    return res.status(500).send({
        success:false,
        message:"Error while getting post",
        error,
    });
}
};

export const getAllPostController=async(req, res)=>{
try{
    const posts=await Post.find({});
    return res.status(200).send({
        success:true,
        message:"Posts fetched successfully",
        posts,
    });

}  catch(error){
    console.log(error) ;
        return res.status(500).send({
            success:false,
            message:"Error while getting all posts",
            error,
        });
    }
}


export const updatePostController=async(req, res)=>{
    try{
        const {id}=req.params;
        const {title, hotelLocation, description, facilities, nearArea, category, guest, isAvailable, price}=req.body;

        const files=req.files?.images;

        const post=await Post.findById(id);
        if(!post){
            return res.status(404).json({message: "Post not found"});
        }

        if(
            !title &&
            !hotelLocation &&
            !description &&
            !facilities &&
            !nearArea &&
            !category &&
            !guest &&
            !isAvailable===undefined &&
            !price  &&
            !files

        )  {
            return res.status(400).json({message: "No fields provided to update."});
        }

        let uploadImage=post.images;
        if(files && files.length===3){
            await Promise.all(
                post.images.map((url)=>{
                    const publicId=url.split("/").pop().split(".")[0];
                    return cloudinary.uploader.destroy(publicId);
                })
            )

            uploadImage=await Promise.all(
                files.map((file)=>
                cloudinary.uploader
            .upload(file.tempFilePath)
        .then((result)=> result.secure_url)
    )
            );
        }  else if(files && files.lenght===1){
             return res
             .status(400)
             .json({message: "Please upload exactly 3 images."});
        }

        const updatePost=await Post.findByIdAndUpdate(id,{
            ...(title && {title}),
            ...(hotelLocation && {hotelLocation}),
            ...(description && {description}),
            ...(facilities && {facilities}),
            ...(nearArea && {nearArea}),
            ...(category && {category}),
            ...(guest && {guest}),
            ...(price && {price}),
            ...(files && {images:uploadImage}),
            ...(title && {slug: slug(title, {lower:true})}),
        });

        await updatePost.save();
        return res.status(200).send({
            success: true,
            message: "Post updated successfully",
            updatePost,
        });
        
    }  catch(error){
        console.log(error);
        return res.status(500).send({
        success:false,
        message: "Error while updating post",
        error,
    });
}
}

export const deletePostController=async(req, res)=>{
    try{
        await Post.findByIdAndDelete(req.params.id);
        return res.status(200).send({
            success:true,
            message: "Post deleted successfully",
        });
    }   catch (error){
        console.log(error);
        return res.status(500).send({
        success:false,
        message: "Error while deleting posts",
        error
        });
    }
};

export const getRelatedPostController=async(req, res)=>{
  try {
    const {pid, cid}=req.params
    const relatedPost=await Post.findOne({
        category: cid,
        _id: {$ne: pid},
    })
    .select("-photo")
    .limit(2)
    .populate("category")
    return res.status(200).send({
        success: true,
        message: "Related posts fetched successfully",
        relatedPost,
    })
  }  catch (error) {
    return res.status(500).send({
        success: false,
        message: "Error while fetching related posts",
        error,
    })
  }
};

export const searchProductController=async(req, res)=>{
  try {
    const {keyword}=req.params;
    const words=keyword.split(" ");
    const regexString=words.join("|");

    const results=await Post.find({
        $or:[
            {title:{$regex: keyword, $options: "i"}},
           {
            description: {
                $regrex: regexString,
                $options: "i",
            }
            }
        ],
    })
    .select("title, hotelLocation, images. description")
    res.json(results);
  }  catch (error) {
    console.log(error);
    return res.status(500).send({
        success: false,
        message: "Error while searching posts",
        error,
    });
  }
};