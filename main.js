let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let totle = document.getElementById('totle');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;
//get totle 
function getTotal()
{
 if(price.value != ''){
let result = (+price.value + +taxes.value + +ads.value - +discount.value)
    totle.innerHTML = result ;
    totle.style.background = '#040';
 }
 else{
totle.innerHTML = ' ';
totle.innerHTML = '#040' ; 
 }
}
//create produce
let dataPro ;
if(localStorage.product != null )
{
dataPro = JSON.parse(localStorage.product)
}
else
{
    dataPro = [] ;
}

submit.onclick = function(){
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        totle:totle.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }
    if( title.value != '' 
     && price.value != '' 
     && category.value != ''
     && newPro.count < 100 )
    {
        if(mood === 'create')
        {
            if(newPro.count > 1){
                for(let i = 0 ; i < newPro.count ;i++){
                    dataPro.push(newPro);
                }
            }else{
                dataPro.push(newPro);
            }
        }
        else
        {
            dataPro[tmp ] = newPro ;
            mood = 'create';
            submit.innerHTML = 'Create';
            count.style.display = 'block';
        }
        clearData();
 }
    // save localstorgae
    localStorage.setItem('product',JSON.stringify(dataPro));
    clearData()
    showData()
}

//clear inputs
function clearData()
{title.value = '';
price.value  = '';
taxes.value  = '';
ads.value    = '';
discount.value  = '';
totle.innerHTML = '';
count.value     = '';
category.value  = '';
}
//read
function showData(){
    getTotal();
let table = '';
for( let i = 0 ; i < dataPro.length;i++){
    table +=`
    <tr>
                <td>${i+1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].totle}</td>
                <td>${dataPro[i].count}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateData(${i})" id="updata">updata</button>
                </td>
                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
            </tr> ` ;
    
}
  document.getElementById('tbody').innerHTML = table ;
  let btnDelete = document.getElementById('deleteAll');
  if(dataPro.length > 0 ){
        btnDelete.innerHTML = `
        <button onclick="deleteAll()">Delete All  (${dataPro.length})</button>
        `;
  }else
  {
    btnDelete.innerHTML = '';
  }
}
showData()
//count
//delete
function deleteData(i)
{
    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro);
    showData();

  }
function deleteAll()
{
    localStorage.clear();
    dataPro.splice(0);
    showData();
 }
//updata
function updateData(i)
{
    title.value = dataPro[i].title ;
    price.value = dataPro[i].price ;
    taxes.value = dataPro[i].taxes ;
    ads.value = dataPro[i].ads ;
    discount.value = dataPro[i].discount ;
    getTotal()
    count.style.display = 'none';
    category.value = dataPro[i].category ;
    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i ;
    scroll({
        top:0,
        behavior:'smooth',
        
    })
 }
//search
let searchMood = 'title';
function getSearchMood(id)
{
    let search = document.getElementById('search');
if (id == 'SearchTitle')
{
    searchMood = 'title';
 }
else
{
    searchMood = 'category';
 }
 search.placeholder = 'Search By '+ searchMood; 
    search.focus();
    search.value = '';
    showData();
 }

function searchData(value)
{
    let table = '';
    for(let i = 0 ; i < dataPro.length ; i++){
     if(searchMood == 'title')
     {
         
             if(dataPro[i].title.includes(value.toLowerCase())){
                table +=`
                <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].totle}</td>
                            <td>${dataPro[i].count}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button onclick="updateData(${i})" id="updata">updata</button>
                            </td>
                            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                        </tr> ` ;
             }
         
     }
     else
     {
        
            if(dataPro[i].category.includes(value.toLowerCase())){
               table +=`
               <tr>
                           <td>${i}</td>
                           <td>${dataPro[i].title}</td>
                           <td>${dataPro[i].price}</td>
                           <td>${dataPro[i].taxes}</td>
                           <td>${dataPro[i].ads}</td>
                           <td>${dataPro[i].discount}</td>
                           <td>${dataPro[i].totle}</td>
                           <td>${dataPro[i].count}</td>
                           <td>${dataPro[i].category}</td>
                           <td><button onclick="updateData(${i})" id="updata">updata</button>
                           </td>
                           <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                       </tr> ` ;
            }
        
     }
    }
     document.getElementById('tbody').innerHTML = table ;

  } 
//clean data
