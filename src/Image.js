function Image(props) {
  return (
    <img src={props.src} width={props.width} height={props.width} style={{margin: "10px", borderRadius: "50%", objectFit: "cover"}}/>
  );
}

export default Image;