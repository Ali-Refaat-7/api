(function getApi() {
  let xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      let element = this.responseText;
      let data = JSON.parse(element);
      let mytext = "";
      for (let i = 0; i < data.length; i++) {
        let cartoona = `
                                    <div class="col-md-4 mb-4 text-center">
                                        <img src="${data[i].url}" style="height: 300px;" class='img-fluid' >
                                        <h2>${data[i].id}</h2>
                                        <h2>${data[i].title}</h2>
                                    </div>
                                 `;
        mytext = mytext + cartoona;
      }
      document.querySelector(".test").innerHTML = mytext;
    }
  };

  xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true);
  xhttp.send();
})();

//==========================================
//==========================================

(function getApi2() {
  fetch("https://forkify-api.herokuapp.com/api/search?q=pizza")
    .then(function (items) {
      return items.json();
    })
    .then(function (text) {
      let data2 = text.recipes;
      let mytext = "";
      for (let i = 0; i < data2.length; i++) {
        let cartoona = `
                                    <div class="col-md-4 mb-4 text-center">
                                        <img src="${data2[i].image_url}" style="height: 300px;" class='img-fluid'>
                                        <h2>${data2[i].recipe_id}</h2>
                                        <h2>${data2[i].title}</h2>
                                    </div>
                                 `;
        mytext = mytext + cartoona;
      }
      document.querySelector(".test2").innerHTML = mytext;
    });
})();

//==========================================
//==========================================

(async function getApi3() {
  let element3 = await fetch("https://dummyjson.com/products");
  let text3 = await element3.json();
  let data3 = text3.products;

  let mytext = "";
  for (let i = 0; i < data3.length; i++) {
    let cartoona = `
                                    <div class="col-md-4 mb-4 text-center">
                                        <img src="${data3[i].images[0]}" style="height: 300px;" class='img-fluid' >
                                        <h2>${data3[i].id}</h2>
                                        <h2>${data3[i].title}</h2>
                                    </div>
                                 `;
    mytext = mytext + cartoona;
  }
  document.querySelector(".test3").innerHTML = mytext;
})();
