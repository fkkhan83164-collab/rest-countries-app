const countryName = new URLSearchParams(location.search).get('name')

const countryNameH1 = document.querySelector('.country-details h1')

const nativeName = document.querySelector('.native-name')
const population = document.querySelector('.population')
const region = document.querySelector('.region')
const subRegion = document.querySelector('.sub-region')
const capital = document.querySelector('.capital')
const topLevelDomain = document.querySelector('.top-level-domain')
const currencies = document.querySelector('.currencies')
const languages = document.querySelector('.languages')
const bordersCountry = document.querySelector('.borders-country')
const themeChanger = document.querySelector('.theme-changer')

fetch('data.json').then((res) => res.json())
.then((data) => {
    const country = data.find(c => c.name.common === countryName)
// console.log(country);

    document.querySelector('.country-details img').src = 
      `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`
      document.querySelector('h1').innerText = country.name.common
      population.innerText = `${country.population ? country.population.toLocalString() : 'N/A'}`

      region.innerText = country.region
      subRegion.innerText = country.subregion
      capital.innerText = country.capital?.[0]
      topLevelDomain.innerText = country.tld?.[0]

      if(country.capital){
        capital.innerText = country.capital?.[0]
      }

      if(country.subregion){
        subRegion.innerText = country.subregion
      }
      
console.log(country);
      if(country.name.nativeName){
        nativeName.innerText = Object.values(country.name.nativeName)[0].common
      }else{
        nativeName.innerText = country.name.common
      }

      if(country.currencies){
     currencies.innerText = Object.values(country.currencies).map((currency)=>currency.name).join(',')
      }

      if(country.languages){
        languages.innerText = Object.values(country.languages).join(',')
      }

      if(country.borders){
        country.borders.forEach((borderCode) => {
            // console.log(border);
            fetch('https://raw.githubusercontent.com/mledoze/countries/master/countries.json').then((res)=> res.json())
            .then((allCountries)=>{
               const found = allCountries.find(c => c.cca3 === borderCode);

        if (found) {
          const a = document.createElement('a');
          a.innerText = found.name.common;
          a.href = `country.html?name=${found.name.common}`;
          document.getElementById('borders').appendChild(a);
        }
            
        });
      })
    }

  
})


const savedMode = localStorage.getItem('darkMode')
if(savedMode === 'true'){
  document.body.classList.add('dark')
} else {
  document.body.classList.remove('dark')
}

themeChanger.addEventListener('click',() =>{
  document.body.classList.toggle('dark')
  localStorage.setItem('darkMode', document.body.classList.contains('dark'))
})