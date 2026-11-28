import { useState } from 'react';
import './Country.css';
const Country = ({ country, countriesCount, handleVisitedCountries }) => {
    const [visit, setVisit] = useState(false);
    const [flag, setFlag] = useState(false);
    const handleVisit = () => {
        countriesCount(country);
        setVisit(!visit);
    }
    const handleFlag = () => {
        setFlag(!flag);
    }
    return (
        <div className={`countryStyle ${visit ? 'countryVisited' : 'countryNotVisited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4> Name: {country.name.common}</h4>
            <p>Population is : {country.population.population} <br /> {country.area.area > 300000 ? 'Big country' : 'Small country'}</p>
            <div className='btn-design'>
            <button onClick={handleVisit}>{
                visit ? 'Visited' : 'Not Visited'
            }</button>
            <button onClick={() => { handleVisitedCountries(country), handleFlag()}}>{!flag ? "Add flag" : "Remove Flag"}</button>
            </div>
        </div>
    );
};

export default Country;