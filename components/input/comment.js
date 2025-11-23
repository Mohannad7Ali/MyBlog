import { Fragment } from "react";
import NewComment from "./newComment";
import CommentList from "./commentList";

export default function Comment(props) {
  return (
    <Fragment>
      <br />
      <br />
      <br />
      <CommentList eventId={props.eventId} />
      <hr />
      <br />
      <br />
      <br />
      <NewComment eventId={props.eventId} />
    </Fragment>
  );
}
