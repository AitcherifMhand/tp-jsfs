import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageApp = () => {

  return (
    <div>    
    <ImageWall />
    <ImageDetails />
    </div>

  );
}
const ImageWall = () =>{
  return (
    <div id="mur">mur d'images</div>
  );
}
const ImageDetails = () => {
  return (
    <div id="details">details</div>
  );
};

export default ImageApp;


