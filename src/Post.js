import React from "react";
import PropTypes from 'prop-types'

function Post({id,title,deletePost}) {
   return(<div className="Post">
    <button className="Post__delete" onClick={() => deletePost(id)}>X</button>
        <div className="Post_title">{title}</div>
        <img className="Post_image" src={`https://picsum.photos/seed/${id}/200/200`} alt=""/>
    </div>)
}

Post.propTypes = {
    id:PropTypes.number.isRequired,
    title:PropTypes.string.isRequired,
    deletePost:PropTypes.func.isRequired
};

export default Post;