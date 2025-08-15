type CommentEntity = {
  _id: string;
  user_id: string;
  video_id: string;
  text: string;
};

class Comment {
  _id: string;
  user_id: string;
  video_id: string;
  text: string;

  constructor({ user_id, video_id, text, _id }: CommentEntity) {
    this._id = _id;
    this.user_id = user_id;
    this.video_id = video_id;
    this.text = text;
  }

}

export default Comment;
