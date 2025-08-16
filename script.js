const container = document.querySelector('.container');
const body = document.querySelector('body');
const input = document.querySelector(".search_input");
const itemsContent = document.querySelector('.search_items');
const searchContent = document.querySelector('.search_bar');
const searchItems = document.querySelectorAll(".search_items .box");
const searchBtn = document.querySelector('.search_img');

const find = async () =>  {
  await fetch('country.json')
  .then(res => res.json())
  .then(data => {
    data.forEach(d => {
      let div = document.createElement('div');
      div.className = 'box';
      div.innerHTML = `<span>${d.nom}</span>`;
      itemsContent.appendChild(div);
      
      div.addEventListener('click', () => {
        searchContent.style.display = 'none';
        itemsContent.classList.add('info');
        itemsContent.innerHTML = `<h2>${d.nom}</h2>
                                <p>Continent <span>~ ${d.continent}</span>
                                <p>Superficie <span>~ ${d.superficie}</span>
                                <p>Population <span>~ ${d.population}</span>
                                <p class='description_title'>Description Historique</p>
                                <p class='description_content'> <span>${d.description_historique}</span>`;
        let btn = document.createElement('a');
        btn.className = 'returnBtn';
        btn.setAttribute('href',"index.html");
        btn.textContent = 'Retour';
        container.appendChild(btn);
      });
      
      searchBtn.addEventListener('click', () => search(div, d.nom));
      
    })
  })
  .catch(e => console.log(e));
}

const search = (elem, countryName) => {
  searchBtn.addEventListener('click', () => {
    let txt = input.value.toLowerCase().trim().replace('ô', 'o').replace('é', 'e');
    let word = countryName.toLowerCase().replace('ô','o').replace('é','e');
    if (word.includes(txt)){
      elem.style.display = 'flex';
    } else {
      elem.style.display = 'none';
    }
  })
}

find();