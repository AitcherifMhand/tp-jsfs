import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageApp = () => {
  const imageSrc = "../images/image5.jpg";
  const imageText = "la plus belle....";
  return (
    <div>    
    <ImageWall images={dataImages} />
    <ImageDetails image={imageSrc} texte={imageText} />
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

const ImageDetails = (props) => {
  const { image, texte } = props;

  return (
    <div id="details">
      <img src={image} alt={texte} />
      <div className="legende">{texte}</div>
    </div>
  );
};

export default ImageApp;


