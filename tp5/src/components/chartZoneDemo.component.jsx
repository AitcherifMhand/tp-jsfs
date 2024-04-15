import { useState } from "react"
import meteoDataByCity from "../data/meteo-data";
import Chart   from 'chart.js/auto'
import { Bar } from "react-chartjs-2"


import '../assets/style/chartZone.style.css'

const LABELS = ['A','B','C','D','E','F','G']
const MONTHS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MIN_VALUE = -3;
const MAX_VALUE = 10;

// @return  entier aléatoire entre min et max
const randomInt = (min, max) => Math.floor( Math.random() * (max-min) + min )  
// @return une liste d'entiers aléatoires de même longueur que LABELS
const randomList = (min, max) => LABELS.map( label => randomInt(min, max))
const ChartZoneDemo = ( { meteoData , favoriteMeteoData } ) => {
const property = meteoDataByCity.data[1];

    // @return le jeux de données (datasets) du graphique
    const buildData = (property)  => {                                             
        return {
                labels: MONTHS,
                datasets: [{
                    label: `${property === 'temp_min' ? 'Températures minimales' : 'Températures maximales'} (${cityName})`,
                    data: extractPropertyValues(cityName, property),
                    backgroundColor: property === 'temp_min' ? 'rgb(255,128,128)' : 'gold',
                    borderColor: 'rgba(0, 0, 0, 0.5)',
                    borderWidth: 1
                }]
            };
        
    }

    const [chartData, setChartData] = useState(buildData(property))               // gestion des jeux de données affichées dans une variable d'état


    const chart = <div className="chartZone">                             
                    <Bar                                                  // type de graphiques (ici des barres, d'autres types existent bien sûr)
                        data = { chartData }                              // les jeux de données gérés par la variable d'état
                        options =  { {
                                        scales: {
                                            y: {
                                                min : MIN_VALUE,          // valeur minimale axe des ordonnées
                                                max : MAX_VALUE,          // valeur maximale axe des ordonnées
                                            }                        
                                        },
                                        animation: {                      // paramètres effets d'animation lors des changements de valeur
                                            duration : 500,
                                            easing : 'easeIn'
                                        },
                                        plugins : {
                                            title: {
                                                display : true,
                                                text : 'TITRE DU GRAPHIQUE'  // titre du graphique
                                            }
                                        },
                                        legend: {
                                            labels: {
                                                fontSize: 14
                                            }
                                        }
                                    }
                        }
                    />
                  </div>

    const changeData = (property) => {
        setChartData(buildData(cityName, property))     // génère de nouvelles données aléatoires et met à jour la variable d'état
    }
    // <button onClick = { () => changeData() }>CLIC pour générer nouvelles données aléatoires</button>  
    const hideCharte = () =>{
        let hide = document.getElementById("Charte");
        hide.style.display = "none";
    }
    return (
        <div>
            <button onClick={()=> hideCharte()}>Cacher</button>
        <div id="Charte">          
            <button onClick={() => changeData('temp_min')}>Température Minimale (°C)</button>
            <button onClick={() => changeData('temp_max')}>Température Maximale (°C)</button>
            <button onClick={() => changeData('pluviometrie')}>Pluviométrie (mm)</button>
            <button onClick={() => changeData('ensoleillement')}>Ensoleillés (Jours)</button>
            <button onClick={() => changeData('jours_gel')}>Jours de Gel (Jours)</button>
            { chart }
        </div>
        </div>
    )
}
export default ChartZoneDemo