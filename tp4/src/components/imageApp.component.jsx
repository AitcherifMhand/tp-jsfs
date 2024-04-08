import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageApp = () => {

  return (
    <div>    
    <ImageWall images={dataImages} />
    <ImageDetails />
    </div>

  );
}
const ImageWall = (props) => {
  const { images } = props;
  const imageElements = images.map((imageData) => (
    <img key={imageData.image} src={imageData.image} alt={imageData.texte} title={imageData.texte} />
  ));

  return (
    <div id="mur">
      {imageElements}
    </div>
  );
}
const ImageDetails = () => {
  return (
    <div id="details">details</div>
  );
};

export default ImageApp;


