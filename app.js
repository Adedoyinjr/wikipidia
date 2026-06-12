const url =
    'https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=20&format=json&origin=*&srsearch=';
//   i change the url to be dynamic, so I can add the search value at the end of the url when I fetch the data.
const formDOM = document.querySelector('.form');
const inputDOM = document.querySelector('.form-input');
const resultDOM = document.querySelector('.results');
// console.log(formDOM, inputDOM, resultDOM);
formDOM.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = inputDOM.value;
    console.log(value);
    if(!value){
        resultDOM.innerHTML = `<div class="error">Please enter a search value</div>`;
        return;
    }
        fetchPages(value);
});
 
const fetchPages = async (searchValue) => {
    resultDOM.innerHTML = `<div class="loading"></div>`;
    try {
        const response = await fetch(`${url}${searchValue}`);
        const data = await response.json();
        console.log(data);
        const results = data.query.search;
        if(results.length < 1){
            resultDOM.innerHTML = `<div class="error">No matching pages found</div>`;
            return;
        }
        renderResults(results);
    } catch (error) {
        resultDOM.innerHTML = `<div class="error">Error fetching pages</div>`;
    }
};
const renderResults = (list) => { 
    // console.log(list);
    const cardsList = list.map((item) => {
        const { title, snippet, pageid } = item;
        return `<a href="http://en.wikipedia.org/?curid=${pageid}" target="_blank">
                    <h4>${title}</h4>
                    <p>${snippet}</p>
                </a>`;
    }).join('');
    resultDOM.innerHTML = `<div class="articles">${cardsList}</div>`;
    
}