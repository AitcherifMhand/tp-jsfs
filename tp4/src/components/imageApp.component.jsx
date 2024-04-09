import '../assets/style/murImages.css';
import React, { useState } from "react";
import dataImages from "../data/dataImages.js"

const ImageApp = () => {
  const [image, setImage] = useState("../images/image5.jpg");
  const [text, setText] = useState("la plus belle....");
  const [filterText, setFilterText] = useState('');
  const imageChanged = (newImage, newText) => {
    setImage(newImage);
    setText(newText);
  };

  return (
    <div>    
    <ImageWall images={dataImages}  imageChanged={imageChanged} />
    <ImageDetails image={image} texte={text} filterText={filterText} setFilterText={setFilterText} />
    </div>

  );
}
const ImageWall = (props) => {
  const { images, imageChanged } = props;
  const handleImageMouseOver = (newImage, newText) => {
    imageChanged(newImage, newText);
  };
  const imageElements = images.map((imageData, index) => (
    <img 
      key={index} 
      src={imageData.image} 
      alt={imageData.texte} 
      onMouseOver={() => handleImageMouseOver(imageData.image, imageData.texte)} 
    />
  ));
  return (
    <div id="mur">
      {imageElements}
    </div>
  );
}                       

const ImageDetails = (props) => {
  const { image, texte, filterText, setFilterText } = props;

  const handleFilterTextChange = (event) => {
    setFilterText(event.target.value);
  };

  return (
    <div id="details">
      <input
        id="filtre" 
        type="text" 
        placeholder="filtre image..."
        value={filterText}
        onChange={handleFilterTextChange}
      />
      <img src={image} alt={texte} />
      <div className="legende">{texte}</div>
    </div>
  );
};


export default ImageApp;


