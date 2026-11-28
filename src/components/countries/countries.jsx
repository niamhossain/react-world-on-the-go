import { use, useState } from "react"
import Country from "./Country"
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise)
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedCountryFlags, setVisitedCountryFlags] = useState([]);
    const countriesCount = (country) => {
        const visitedStatus = visitedCountries.some((checkCountry) => checkCountry.cca3.cca3 == country.cca3.cca3)
        if (visitedStatus) {
            const remainingCountries = visitedCountries.filter((checkCountry) => checkCountry.cca3.cca3 != country.cca3.cca3)
            setVisitedCountries(remainingCountries);
        }
        else {
            setVisitedCountries([...visitedCountries, country]);
        }
    }
    const handleVisitedCountries = (country) => {
        const flag = country.flags.flags.png;
        if (visitedCountryFlags.includes(flag)) {
            const reaminingFlags = visitedCountryFlags.filter((checkFlag) => checkFlag != flag)
            setVisitedCountryFlags(reaminingFlags)
        }
        else {
            setVisitedCountryFlags([...visitedCountryFlags, flag])
        }
    }
    return (<>
        <h2>This is a country of length {countriesData.length}</h2>
        <h2>Total Countries visited: {visitedCountries.length}</h2>
        <ol>
            {
                visitedCountries.map(country => <li>{country.name.common}</li>)
            }
        </ol>
        <div className="visited-flags-container">
            {
                visitedCountryFlags.map(country => <img src={country} alt="" height={80} width={150} />)
            }
        </div>
        <div className="countriesStyle">
            {
                countriesData.map(country => <Country country={country} key={country.cca3.cca3} countriesCount={countriesCount} handleVisitedCountries={handleVisitedCountries}></Country>)
            }
        </div>
    </>
    )
}
export default Countries 