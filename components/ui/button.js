import Link from "next/link";
import style from "./button.module.css";
function Button(props) {
  if (!props.link) {
    return (
      <button onClick={props.onClick} className={style.button}>
        {props.children}
      </button>
    );
  }
  return (
    <Link href={props.link} className={style.button}>
      {props.children}
    </Link>
  );
}
export default Button;
